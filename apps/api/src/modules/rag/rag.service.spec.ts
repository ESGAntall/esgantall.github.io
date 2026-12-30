import { RagService } from './rag.service';
import type { DatabaseService } from '../database/database.service';
import type { AiService } from '../ai-core/ai.service';

describe('RagService', () => {
  const createRag = () => {
    const db = { getStatus: () => 'memory-fallback' } as unknown as DatabaseService;
    const ai = {
      generateText: jest.fn().mockResolvedValue({
        text: 'Mock grounded answer [1]',
        provider: 'mock',
        promptTokens: 20,
        completionTokens: 10,
        demoFallback: true,
      }),
    } as unknown as AiService;
    return new RagService(db, ai);
  };

  it('seeds default bilingual documents and retrieves ranked citations', () => {
    const rag = createRag();
    const docs = rag.listDocuments();
    expect(docs.length).toBeGreaterThanOrEqual(2);

    const citations = rag.retrieveCitations('MongoDB Atlas TTL index', 2);
    expect(citations.length).toBe(2);
    expect(citations[0].score).toBeGreaterThan(0);
    expect(citations[0].documentTitle).toContain('NestJS');
  });

  it('adds and removes custom documents', async () => {
    const rag = createRag();
    const doc = await rag.addDocument({
      title: 'Custom Doc',
      content: 'Custom technical guide for ESGAntall showcase.',
    });
    expect(rag.listDocuments().some((d) => d.id === doc.id)).toBe(true);
    expect(rag.deleteDocument(doc.id)).toBe(true);
  });
});
