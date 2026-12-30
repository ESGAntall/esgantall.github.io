'use client';

import { useEffect, useState, type FormEvent } from 'react';
import {
  Alert,
  Button,
  ChatBubble,
  EmptyState,
  Input,
  InputBar,
  Select,
  Textarea,
} from '@esgantall/ui';
import { useI18n } from '@esgantall/i18n';
import type { ChatMessage } from '@esgantall/types';
import {
  buildConsultationReply,
  CONSULTANT_SYSTEM_PROMPT,
  sanitizeAssistantReply,
  sendBookingEmail,
} from '@/lib/consultant';
import { SITE_CONFIG } from '@/lib/seo';
import { portfolioCopy } from '@/lib/i18n';
import styles from './ChatWorkspace.module.scss';
import type { ChatWorkspaceProps } from './ChatWorkspace.types';

const STARTER_TOPICS = {
  vi: [
    'Tư vấn xây dựng Website chuẩn SEO cho doanh nghiệp',
    'Tư vấn làm Web App quản trị & đặt lịch',
    'Tư vấn xây dựng Tool tự động hóa báo cáo nội bộ',
    'Tư vấn làm Mobile App / nền tảng tương tác thời gian thực',
  ],
  en: [
    'Plan a high-speed SEO Website for my brand',
    'Plan a Web App / SaaS dashboard with booking',
    'Plan an internal Automation Tool with AI workflow',
    'Plan a Mobile App / real-time platform',
  ],
};

export default function ChatWorkspace({ className }: ChatWorkspaceProps) {
  const { pick, locale, common } = useI18n();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [streaming, setStreaming] = useState(false);
  const [planSummary, setPlanSummary] = useState('');
  const [showBooking, setShowBooking] = useState(false);

  // Booking form state
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [projectType, setProjectType] = useState('Website / Landing Page');
  const [budgetRange, setBudgetRange] = useState('15 – 40 triệu VNĐ / $600–$1,600');
  const [notes, setNotes] = useState('');
  const [sending, setSending] = useState(false);
  const [bookingResult, setBookingResult] = useState<{
    status: 'idle' | 'sent' | 'fallback';
    mailtoUrl?: string;
  }>({ status: 'idle' });

  const streamTextIntoMessage = async (aiId: string, fullText: string) => {
    const safeText = sanitizeAssistantReply(fullText, locale);
    for (const token of safeText.split(/(\s+)/)) {
      setMessages((prev) =>
        prev.map((m) => (m.id === aiId ? { ...m, content: m.content + token } : m))
      );
      await new Promise((r) => setTimeout(r, 10));
    }
  };

  const handleSend = async (content: string) => {
    const trimmed = content.trim();
    if (!trimmed || streaming) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      createdAt: new Date().toISOString(),
    };
    const aiId = `a-${Date.now()}`;
    const aiMsg: ChatMessage = {
      id: aiId,
      role: 'assistant',
      content: '',
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setStreaming(true);

    try {
      // Deterministic guardrail & project consultation engine FIRST
      const outcome = buildConsultationReply(trimmed, locale, Boolean(planSummary));

      if (outcome.kind === 'approval') {
        setShowBooking(true);
        await streamTextIntoMessage(aiId, outcome.reply);
        return;
      }

      if (outcome.kind === 'refusal_code' || outcome.kind === 'redirect_scope') {
        await streamTextIntoMessage(aiId, outcome.reply);
        return;
      }

      if (outcome.proposedPlanSummary) {
        setPlanSummary(outcome.proposedPlanSummary);
      }

      // Optional live Gemini backend refinement (strictly guarded — zero code output allowed)
      const apiBase = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '');
      if (apiBase) {
        try {
          const res = await fetch(`${apiBase}/api/chat/stream`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              locale,
              messages: [
                { role: 'system', content: CONSULTANT_SYSTEM_PROMPT },
                ...messages.map((m) => ({ role: m.role, content: m.content })),
                { role: 'user', content: trimmed },
              ],
            }),
          });
          if (res.ok && res.body) {
            const reader = res.body.getReader();
            const decoder = new TextDecoder();
            let buf = '';
            let assembled = '';
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              buf += decoder.decode(value, { stream: true });
              const lines = buf.split('\n');
              buf = lines.pop() ?? '';
              for (const line of lines) {
                if (!line.startsWith('data: ')) continue;
                const payload = JSON.parse(line.slice(6));
                if (payload.type === 'delta') assembled += payload.text;
              }
            }
            if (assembled.trim()) {
              await streamTextIntoMessage(aiId, assembled);
              return;
            }
          }
        } catch {
          // Gracefully fall back to structured local plan
        }
      }

      await streamTextIntoMessage(aiId, outcome.reply);
    } finally {
      setStreaming(false);
    }
  };

  // Support deep links from Services cards: /chat/?topic=...
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const topic = params.get('topic');
    if (topic && topic.trim().length > 4) {
      void handleSend(topic.trim());
      window.history.replaceState({}, '', window.location.pathname);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleBookingSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientEmail.trim()) return;
    setSending(true);
    const res = await sendBookingEmail({
      clientName: clientName.trim(),
      clientEmail: clientEmail.trim(),
      clientPhone: clientPhone.trim(),
      projectType,
      budgetRange,
      notes: notes.trim(),
      planSummary: planSummary || 'Khách hàng đặt lịch tư vấn trực tiếp từ trang /chat/.',
      locale,
    });
    setSending(false);
    if (res.sent) {
      setBookingResult({ status: 'sent', mailtoUrl: res.mailtoUrl });
      setClientName('');
      setClientEmail('');
      setClientPhone('');
      setNotes('');
    } else {
      setBookingResult({ status: 'fallback', mailtoUrl: res.mailtoUrl });
    }
  };

  return (
    <div className={`${styles.shell} ${className ?? ''}`}>
      <header className={styles.header}>
        <div className={styles.headerCopy}>
          <p className={styles.eyebrow}>{pick(portfolioCopy.consultant.eyebrow)}</p>
          <h1 className={styles.title}>{pick(portfolioCopy.consultant.title)}</h1>
          <p className={styles.subtitle}>{pick(portfolioCopy.consultant.subtitle)}</p>
        </div>
        <span className={styles.scopePill}>{pick(portfolioCopy.consultant.scopeBadge)}</span>
      </header>

      <div className={styles.layout}>
        {/* Left: Consultation Conversation */}
        <section className={styles.chatPane} aria-label="Automated consultation chat">
          <div className={styles.starters}>
            {STARTER_TOPICS[locale].map((topic) => (
              <button
                key={topic}
                type="button"
                className={styles.starterBtn}
                disabled={streaming}
                onClick={() => void handleSend(topic)}
              >
                {topic}
              </button>
            ))}
          </div>

          <div className={styles.messages}>
            {messages.length === 0 ? (
              <EmptyState
                icon="◈"
                title={pick(portfolioCopy.consultant.title)}
                description={pick(portfolioCopy.consultant.subtitle)}
              />
            ) : (
              messages.map((msg, idx) => (
                <ChatBubble
                  key={msg.id}
                  message={msg}
                  isStreaming={streaming && idx === messages.length - 1}
                />
              ))
            )}
          </div>

          {planSummary && !showBooking && (
            <div className={styles.approveBanner}>
              <span className={styles.approveText}>
                {locale === 'vi'
                  ? 'Hài lòng với kế hoạch dự án này?'
                  : 'Happy with this proposed roadmap?'}
              </span>
              <Button size="sm" onClick={() => setShowBooking(true)}>
                {pick(portfolioCopy.consultant.approveBtn)} →
              </Button>
            </div>
          )}

          <InputBar
            onSend={(msg) => void handleSend(msg)}
            disabled={streaming}
            placeholder={pick(portfolioCopy.consultant.placeholder)}
            sendLabel={common.actions.send}
          />
        </section>

        {/* Right: Process & Booking Intake Form (emailed to nguyenhoanggiathuc1999@gmail.com) */}
        <aside className={styles.sidePane}>
          <div className={styles.panelCard}>
            <h2 className={styles.panelTitle}>
              {showBooking
                ? pick(portfolioCopy.consultant.bookingTitle)
                : locale === 'vi'
                ? 'Quy trình 3 bước'
                : 'How it works'}
            </h2>

            {!showBooking ? (
              <>
                <ol className={styles.stepList}>
                  {portfolioCopy.consultant.processSteps.map((step) => (
                    <li key={step.title.en} className={styles.stepItem}>
                      <strong>{pick(step.title)}</strong>
                      <span>{pick(step.desc)}</span>
                    </li>
                  ))}
                </ol>
                <Button variant="secondary" fullWidth onClick={() => setShowBooking(true)}>
                  {locale === 'vi' ? 'Đặt lịch tư vấn trực tiếp →' : 'Book directly →'}
                </Button>
              </>
            ) : (
              <form onSubmit={handleBookingSubmit} className={styles.bookingForm}>
                <p className={styles.subtitle}>
                  {pick(portfolioCopy.consultant.bookingSubtitle)}
                </p>
                {planSummary && (
                  <div className={styles.planPreview}>
                    <strong>{locale === 'vi' ? 'Kế hoạch đính kèm:' : 'Attached plan:'}</strong>{' '}
                    {planSummary}
                  </div>
                )}
                <Input
                  required
                  label={locale === 'vi' ? 'Họ và tên' : 'Full Name'}
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                />
                <Input
                  required
                  type="email"
                  label="Email"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                />
                <Input
                  label={locale === 'vi' ? 'Số điện thoại / Zalo' : 'Phone / Zalo'}
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                />
                <Select
                  label={locale === 'vi' ? 'Loại dự án' : 'Project Type'}
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  options={[
                    { label: 'Website / Landing Page / SEO', value: 'Website / Landing Page' },
                    { label: 'Web App / SaaS / Dashboard', value: 'Web App / SaaS' },
                    { label: 'Mobile App / Realtime System', value: 'Mobile App / Realtime' },
                    { label: 'Automation Tool / AI Workflow', value: 'Automation Tool / AI' },
                  ]}
                />
                <Select
                  label={locale === 'vi' ? 'Ngân sách dự kiến' : 'Estimated Budget'}
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  options={[
                    { label: '< 15 triệu VNĐ (< $600)', value: '< 15 triệu VNĐ / <$600' },
                    { label: '15 – 40 triệu VNĐ ($600 – $1,600)', value: '15 – 40 triệu VNĐ / $600–$1,600' },
                    { label: '40 – 100 triệu VNĐ ($1,600 – $4,000)', value: '40 – 100 triệu VNĐ / $1,600–$4,000' },
                    { label: '> 100 triệu VNĐ (> $4,000)', value: '> 100 triệu VNĐ / >$4,000' },
                  ]}
                />
                <Textarea
                  label={locale === 'vi' ? 'Ghi chú / Thời hạn mong muốn' : 'Notes / Desired timeline'}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
                <Button type="submit" loading={sending} fullWidth>
                  {locale === 'vi'
                    ? 'Xác nhận & Gửi email tới Gia Thức'
                    : 'Confirm & Email Request'}
                </Button>
                {bookingResult.status === 'sent' && (
                  <Alert status="success">
                    {pick(portfolioCopy.contact.successLive)}
                  </Alert>
                )}
                {bookingResult.status === 'fallback' && bookingResult.mailtoUrl && (
                  <Alert status="warning">
                    {pick(portfolioCopy.contact.successFallback)}{' '}
                    <a
                      href={bookingResult.mailtoUrl}
                      style={{ fontWeight: 700, textDecoration: 'underline' }}
                    >
                      Email →
                    </a>
                  </Alert>
                )}
              </form>
            )}

            <div className={styles.sideLinks}>
              <a href="/" className={styles.sideLink}>
                ← {common.nav.backToPortfolio}
              </a>
              <a
                href={SITE_CONFIG.cvUrl}
                download={SITE_CONFIG.cvFileName}
                className={styles.sideLink}
              >
                ↓ {pick(portfolioCopy.hero.ctaDownloadCv)}
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
