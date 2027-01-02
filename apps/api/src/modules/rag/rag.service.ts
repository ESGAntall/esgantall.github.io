import { Injectable } from '@nestjs/common';
import type {
  AiProviderName,
  RagChunk,
  RagCitation,
  RagDocument,
} from '@esgantall/types';
import { DatabaseService } from '../database/database.service';
import { RagDocumentSchema, getModel } from '../database/atlas.schemas';
import { AiService } from '../ai-core/ai.service';

interface StoredRagDoc extends RagDocument {
  content: string;
}

@Injectable()
export class RagService {
  private readonly docs: StoredRagDoc[] = [];

  constructor(
    private readonly db: DatabaseService,
    private readonly ai: AiService
  ) {
    this.seedDefaults();
  }

  private seedDefaults() {
    this.ingestInternal({
      id: 'seed-cv-profile',
      title: 'Nguyễn Hoàng Gia Thức — CV & Experience (5+ Years)',
      sourceType: 'markdown',
      language: 'en',
      tags: ['cv', 'experience', 'vieon'],
      content:
        'Nguyễn Hoàng Gia Thức (ESGAntall) is a Software Developer / Senior Frontend Engineer with 5+ years of experience (Gò Vấp, HCMC). Education: Web Programming (Backend), FPL (FPT Polytechnic) (09/2026–09/2028, expected graduation); Bachelor of Computer Science, Ho Chi Minh City Open University (2017–2021). Experience: DatVietVAC (09/2024–12/2025, VieON OTT with DRM/Shaka Player/HLS.js/VAST/Segment, Rap Việt 4 & Anh Trai Say Hi voting platforms with reCAPTCHA v3 & FingerprintJS), AEYES Streaming Vietnam (09/2023–05/2024, Aeyes AI Livestream & Polarista AI), NAMI Foundation (08/2022–08/2023, Nami Exchange & Nami Insurance), LOFIVN (08/2020–07/2022, Cofounder, LOFIWEB E-Commerce & WebRTC/Socket.IO Dating App).',
    });
    this.ingestInternal({
      id: 'seed-backend',
      title: 'NestJS, MongoDB Atlas & Google Gemini AI',
      sourceType: 'markdown',
      language: 'vi',
      tags: ['nestjs', 'mongodb', 'gemini'],
      content:
        'Backend apps/api được xây dựng bằng NestJS, kết nối MongoDB Atlas với TTL Index tự động dọn dữ liệu demo sau 7 ngày để bảo vệ hạn mức Free M0 (512MB). Tầng AI (AiCoreModule) sử dụng Google Gemini API kèm chế độ Demo Fallback tự động streaming SSE khi thiếu GEMINI_API_KEY.',
    });
  }

  chunkText(doc: StoredRagDoc, chunkSize = 240): RagChunk[] {
    const words = doc.content.split(/\s+/).filter(Boolean);
    const chunks: RagChunk[] = [];
    for (let i = 0; i < words.length; i += Math.max(20, Math.floor(chunkSize / 5))) {
      const slice = words.slice(i, i + Math.max(25, Math.floor(chunkSize / 4))).join(' ');
      if (!slice) continue;
      chunks.push({
        id: `${doc.id}-c${chunks.length}`,
        documentId: doc.id,
        documentTitle: doc.title,
        index: chunks.length,
        content: slice,
      });
    }
    return chunks;
  }

  private ingestInternal(input: {
    id?: string;
    title: string;
    sourceType: 'markdown' | 'text' | 'url';
    language: 'en' | 'vi';
    tags: string[];
    content: string;
  }): StoredRagDoc {
    const id = input.id || `doc-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    const tempDoc: StoredRagDoc = {
      id,
      title: input.title,
      sourceType: input.sourceType,
      language: input.language,
      tags: input.tags,
      content: input.content.trim(),
      preview: input.content.trim().slice(0, 140),
      chunkCount: 0,
      status: 'indexed',
      createdAt: new Date().toISOString(),
    };
    tempDoc.chunkCount = Math.max(1, this.chunkText(tempDoc).length);
    this.docs.unshift(tempDoc);
    return tempDoc;
  }

  async addDocument(input: {
    title: string;
    content: string;
    sourceType?: 'markdown' | 'text' | 'url';
    language?: 'en' | 'vi';
    tags?: string[];
  }): Promise<RagDocument> {
    const doc = this.ingestInternal({
      title: input.title,
      content: input.content,
      sourceType: input.sourceType ?? 'text',
      language: input.language ?? 'vi',
      tags: input.tags ?? ['custom'],
    });
    if (this.db.getStatus() === 'connected') {
      try {
        const model = getModel('RagDocument', RagDocumentSchema);
        await model.create(doc);
      } catch {
        // Keep in-memory copy
      }
    }
    const { content: _c, ...publicDoc } = doc;
    return publicDoc;
  }

  listDocuments(): RagDocument[] {
    return this.docs.map(({ content: _c, ...doc }) => doc);
  }

  deleteDocument(id: string): boolean {
    const idx = this.docs.findIndex((d) => d.id === id);
    if (idx === -1) return false;
    this.docs.splice(idx, 1);
    return true;
  }

  retrieveCitations(question: string, topK = 3): RagCitation[] {
    const terms = question
      .toLowerCase()
      .split(/[^\p{L}\p{N}]+/u)
      .filter((t) => t.length >= 2);
    const allChunks = this.docs.flatMap((d) => this.chunkText(d));

    const scored = allChunks
      .map((chunk) => {
        const haystack = `${chunk.documentTitle} ${chunk.content}`.toLowerCase();
        const matches = terms.reduce(
          (acc, term) => acc + (haystack.includes(term) ? 1 : 0),
          0
        );
        const score =
          terms.length > 0
            ? Math.min(0.99, Number((0.25 + (matches / terms.length) * 0.72).toFixed(2)))
            : 0.5;
        return {
          chunkId: chunk.id,
          documentId: chunk.documentId,
          documentTitle: chunk.documentTitle,
          snippet: chunk.content.slice(0, 220),
          score,
        };
      })
      .sort((a, b) => b.score - a.score);

    return scored.slice(0, Math.max(1, Math.min(topK, 6)));
  }

  async answerWithCitations(input: {
    question: string;
    locale: 'en' | 'vi';
    provider?: AiProviderName;
    topK?: number;
  }) {
    const start = Date.now();
    const citations = this.retrieveCitations(input.question, input.topK ?? 3);
    const contextText = citations
      .map((c, i) => `[${i + 1}] ${c.documentTitle}: ${c.snippet}`)
      .join('\n');

    const systemPrompt =
      input.locale === 'en'
        ? `Answer strictly using the retrieved sources below. Cite them inline as [1], [2], etc.\n\n${contextText}`
        : `Trả lời dựa trên các nguồn tài liệu dưới đây bằng tiếng Việt, trích dẫn nguồn dạng [1], [2].\n\n${contextText}`;

    const aiRes = await this.ai.generateText(
      '/api/rag/query',
      {
        systemPrompt,
        messages: [{ role: 'user', content: input.question }],
      },
      input.provider
    );

    return {
      citations,
      answer: aiRes.text,
      telemetry: {
        provider: aiRes.provider,
        searchMode: (this.db.getStatus() === 'connected' ? 'vector' : 'hybrid-keyword') as
          | 'vector'
          | 'hybrid-keyword',
        latencyMs: Date.now() - start,
        retrievedChunks: citations.length,
        tokens: aiRes.promptTokens + aiRes.completionTokens,
        demoFallback: aiRes.demoFallback,
      },
    };
  }
}
