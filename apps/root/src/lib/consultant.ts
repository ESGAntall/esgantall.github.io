import type { Locale } from '@esgantall/types';
import { SITE_CONFIG } from '@/lib/seo';

export interface ConsultationOutcome {
  reply: string;
  kind: 'plan' | 'refusal_code' | 'redirect_scope' | 'approval';
  proposedPlanSummary?: string;
}

export interface BookingEmailPayload {
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  projectType: string;
  budgetRange: string;
  notes: string;
  planSummary: string;
  locale: Locale;
}

export interface BookingSendResult {
  sent: boolean;
  provider: 'formsubmit' | 'api' | 'fallback-mailto';
  mailtoUrl: string;
}

/**
 * Strict system prompt used whenever a live backend AI endpoint is active.
 */
export const CONSULTANT_SYSTEM_PROMPT = `Bạn là Trợ lý Tư Vấn Dự Án Tự Động của ESGAntall (Nguyễn Hoàng Gia Thức).
NHIỆM VỤ DUY NHẤT: Tư vấn kế hoạch xây dựng Website, Web App, Mobile App hoặc Tool/Tự động hóa cho khách hàng tiềm năng.

QUY TẮC BẮT BUỘC (KHÔNG ĐƯỢC VI PHẠM):
1. TUYỆT ĐỐI KHÔNG cung cấp code, snippet, mã nguồn, file, cấu trúc code chi tiết, lệnh terminal hay hướng dẫn lập trình/sửa lỗi.
2. Nếu người dùng yêu cầu code, tạo file, debug, học lập trình hoặc chủ đề ngoài việc tư vấn dự án Web/App/Tool: lịch sự từ chối và điều hướng quay lại tư vấn kế hoạch dự án.
3. Khi tư vấn: chỉ trình bày Phạm vi (Scope), Các giai đoạn triển khai, Thời gian dự kiến, Kết quả bàn giao (Deliverables) và Hướng tiếp cận kinh doanh/sản phẩm.
4. Cuối mỗi bản kế hoạch, hỏi người dùng có đồng ý với hướng triển khai để thu thập thông tin liên hệ và gửi cho Nguyễn Hoàng Gia Thức.`;

const CODE_REQUEST_PATTERN =
  /(\b(write|generate|give|show|send|create|fix|debug|refactor)\b.{0,24}\b(code|script|snippet|file|function|class|component|regex|sql|html|css|js|ts|tsx|python|api code|source)\b|viết\s*(code|hàm|script|chương\s*trình|sql|html|css)|tạo\s*file|cho\s*(mình|tôi|em)?\s*(xin)?\s*(code|file|source|mã\s*nguồn)|hướng\s*dẫn\s*code|cách\s*code|sửa\s*lỗi\s*code|```|def\s+\w+\(|function\s+\w+\(|const\s+\w+\s*=|import\s+.+\s+from\s+|<\s*div[\s>])/i;

const APPROVAL_PATTERN =
  /(đồng\s*ý|chốt(\s*kế\s*hoạch|\s*plan)?|xác\s*nhận|tiến\s*hành|đặt\s*(dịch\s*vụ|lịch)|gửi\s*(yêu\s*cầu|thông\s*tin)|ok(\s*bạn|\s*nhé|\s*chốt|\s*đồng\s*ý)?$|\b(agree|approve|approved|confirm|book|let'?s\s*(go|do\s*it|start|proceed))\b)/i;

const PROJECT_DOMAIN_PATTERN =
  /(web|website|landing|portfolio|seo|app|mobile|saas|crm|erp|kanban|dashboard|portal|tool|bot|automation|tự\s*động|ai|chatbot|tư\s*vấn|dự\s*án|báo\s*giá|chi\s*phí|thời\s*gian|kế\s*hoạch|plan|project|build|làm\s+web|xây\s*dựng|thiết\s*kế|ecommerce|thương\s*mại|bán\s*hàng|booking|đặt\s*lịch|streaming|ott|voting|bình\s*chọn|tích\s*hợp)/i;

export function isCodeOrFileRequest(text: string): boolean {
  return CODE_REQUEST_PATTERN.test(text.trim());
}

export function isPlanApproval(text: string): boolean {
  return APPROVAL_PATTERN.test(text.trim());
}

export function isProjectTopic(text: string): boolean {
  return PROJECT_DOMAIN_PATTERN.test(text.trim());
}

export function sanitizeAssistantReply(text: string, locale: Locale): string {
  // Hard guardrail: block any fenced code block or file dump if a live LLM ever misbehaves
  if (/```[\s\S]*?```/.test(text) || /<\/?(script|div|html|body|style)\b/i.test(text)) {
    return buildCodeRefusal(locale);
  }
  return text.trim();
}

function buildCodeRefusal(locale: Locale): string {
  return locale === 'en'
    ? 'Sorry — this automated consultant only advises on planning and building Websites, Apps, or Tools. It does not provide source code, files, or coding tutorials.\n\nIf you want to plan a real Web/App/Tool project, share your goal and target users and I will draft an execution roadmap for you.'
    : 'Xin lỗi — hệ thống tư vấn tự động này chỉ hỗ trợ tư vấn kế hoạch xây dựng Website, App hoặc Tool. Mình không cung cấp code, file mã nguồn hay hướng dẫn lập trình.\n\nNếu bạn đang muốn xây dựng một sản phẩm thực tế, hãy mô tả mục tiêu và nhóm người dùng để mình đề xuất kế hoạch triển khai chi tiết.';
}

function buildScopeRedirect(locale: Locale): string {
  return locale === 'en'
    ? 'This assistant focuses strictly on planning Web, App, and Automation Tool projects with Nguyễn Hoàng Gia Thức.\n\nYou can ask about:\n• Corporate / Portfolio / SEO-focused Websites\n• Web Apps, SaaS Dashboards, Booking or E-Commerce Systems\n• Mobile Apps & Internal Automation / AI Tools\n\nTell me what you want to build so I can draft a tailored project plan.'
    : 'Hệ thống tư vấn tự động chỉ tập trung vào lập kế hoạch dự án Website, App và Tool tự động hóa cùng Nguyễn Hoàng Gia Thức.\n\nBạn có thể bắt đầu bằng một nhu cầu như:\n• Website giới thiệu / thương hiệu / tối ưu SEO tốc độ cao\n• Web App, Dashboard quản trị, Đặt lịch hoặc E-Commerce\n• Mobile App hoặc Tool tự động hóa / tích hợp AI hỗ trợ vận hành\n\nHãy chia sẻ ý tưởng dự án để mình lập kế hoạch phù hợp nhé!';
}

function detectProjectPlan(text: string, locale: Locale): { title: string; body: string } {
  const q = text.toLowerCase();

  if (/(tool|auto|tự\s*động|crawl|scrape|bot|workflow|ai|tư\s*vấn|báo\s*cáo|excel|crm)/.test(q)) {
    const title =
      locale === 'en'
        ? 'Automation Tool & AI Workflow Plan'
        : 'Kế hoạch Xây dựng Tool Tự động hóa & Quy trình AI';
    const body =
      locale === 'en'
        ? `${title}\n\n1. Scope & Objectives\n• Automate repetitive manual steps into a reliable internal web tool.\n• Role-based access, status tracking, and exportable business reports.\n\n2. Proposed Roadmap (3–5 weeks)\n• Phase 1 (Week 1): Workflow mapping, input/output rules, and UI wireframe sign-off.\n• Phase 2 (Weeks 2–3): Core automation pipeline, validation alerts, and admin dashboard.\n• Phase 3 (Week 4–5): UAT testing, edge-case hardening, deployment, and handover.\n\n3. Key Deliverables\n• Production tool hosted on your infrastructure + operations guide + warranty support.\n\nIf this plan fits your goal, click "Approve plan & Book service" below (or reply "I agree") so I can collect your contact info and notify Nguyễn Hoàng Gia Thức via email.`
        : `${title}\n\n1. Mục tiêu & Phạm vi\n• Chuyển quy trình thao tác thủ công lặp lại thành công cụ web nội bộ ổn định.\n• Phân quyền sử dụng, theo dõi trạng thái xử lý và xuất báo cáo sạch.\n\n2. Lộ trình triển khai dự kiến (3–5 tuần)\n• Giai đoạn 1 (Tuần 1): Khảo sát nghiệp vụ, chốt dữ liệu đầu vào/đầu ra và giao diện.\n• Giai đoạn 2 (Tuần 2–3): Xây dựng luồng xử lý tự động, cảnh báo lỗi và màn hình quản trị.\n• Giai đoạn 3 (Tuần 4–5): Kiểm thử thực tế (UAT), triển khai vận hành và bàn giao hướng dẫn.\n\n3. Hạng mục bàn giao\n• Công cụ vận hành ổn định, tài liệu hướng dẫn sử dụng và hỗ trợ sau bàn giao.\n\nNếu bạn đồng ý với kế hoạch này, hãy bấm nút "Đồng ý kế hoạch & Đặt dịch vụ" (hoặc trả lời "Tôi đồng ý") để điền thông tin liên hệ — hệ thống sẽ gửi ngay yêu cầu qua email tới Nguyễn Hoàng Gia Thức.`;
    return { title, body };
  }

  if (/(app|mobile|saas|dashboard|kanban|realtime|booking|đặt\s*lịch|ecommerce|bán\s*hàng|portal|sàn|voting|bình\s*chọn)/.test(q)) {
    const title =
      locale === 'en'
        ? 'Web / Mobile App & SaaS Platform Plan'
        : 'Kế hoạch Xây dựng Web App / Mobile App & Nền tảng SaaS';
    const body =
      locale === 'en'
        ? `${title}\n\n1. Scope & Objectives\n• End-to-end product experience with user accounts, core business workflows, and analytics.\n• Responsive mobile-first design engineered for speed and reliable scaling.\n\n2. Proposed Roadmap (5–8 weeks)\n• Phase 1 (Week 1–2): Product specification, UX user flows, and clickable design review.\n• Phase 2 (Weeks 3–6): Core application features, notifications, admin panel, and integrations.\n• Phase 3 (Weeks 7–8): Performance tuning, security checks, launch, and monitoring.\n\n3. Key Deliverables\n• Deployed Web/App product, admin workspace, documentation, and post-launch support.\n\nIf you agree with this roadmap, click "Approve plan & Book service" below (or reply "I agree") to submit your details directly to Nguyễn Hoàng Gia Thức's email.`
        : `${title}\n\n1. Mục tiêu & Phạm vi\n• Xây dựng sản phẩm hoàn chỉnh gồm tài khoản người dùng, luồng nghiệp vụ chính và thống kê.\n• Giao diện chuẩn mobile-first, tải nhanh và dễ mở rộng khi lượng người dùng tăng.\n\n2. Lộ trình triển khai dự kiến (5–8 tuần)\n• Giai đoạn 1 (Tuần 1–2): Phân tích yêu cầu, thiết kế luồng người dùng và chốt giao diện.\n• Giai đoạn 2 (Tuần 3–6): Triển khai tính năng cốt lõi, thông báo, trang quản trị và tích hợp.\n• Giai đoạn 3 (Tuần 7–8): Tối ưu tốc độ, kiểm tra an toàn, vận hành chính thức và giám sát.\n\n3. Hạng mục bàn giao\n• Hệ thống hoàn chỉnh sẵn sàng chạy thật, tài liệu bàn giao và hỗ trợ sau ra mắt.\n\nNếu bạn đồng ý với kế hoạch này, hãy bấm nút "Đồng ý kế hoạch & Đặt dịch vụ" (hoặc trả lời "Tôi đồng ý") để điền thông tin liên hệ và gửi yêu cầu tới email của Nguyễn Hoàng Gia Thức.`;
    return { title, body };
  }

  const title =
    locale === 'en'
      ? 'High-Speed Website & SEO Architecture Plan'
      : 'Kế hoạch Xây dựng Website Tốc độ cao & Chuẩn SEO';
  const body =
    locale === 'en'
      ? `${title}\n\n1. Scope & Objectives\n• Clean, modern, symmetrical website aligned with your brand and conversion goals.\n• SEO-ready structure (Schema, Core Web Vitals, mobile-first readability).\n\n2. Proposed Roadmap (2–4 weeks)\n• Phase 1 (Week 1): Sitemap, content structure, visual direction, and responsive layout sign-off.\n• Phase 2 (Weeks 2–3): Full page development, animations, bilingual setup (if needed), and lead capture.\n• Phase 3 (Week 4): SEO verification, speed audit, domain launch, and handover.\n\n3. Key Deliverables\n• Live fast-loading website, Google Search Console readiness, and easy contact capture.\n\nIf you agree with this plan, click "Approve plan & Book service" below (or reply "I agree") so I can collect your info and notify Nguyễn Hoàng Gia Thức immediately.`
      : `${title}\n\n1. Mục tiêu & Phạm vi\n• Website hiện đại, bố cục cân đối, rõ nét, tối ưu tỷ lệ chuyển đổi liên hệ.\n• Chuẩn SEO từ nền móng (Schema, tốc độ Core Web Vitals, hiển thị tốt trên mọi thiết bị).\n\n2. Lộ trình triển khai dự kiến (2–4 tuần)\n• Giai đoạn 1 (Tuần 1): Chốt cấu trúc trang, nội dung chính, phong cách thị giác và bố cục.\n• Giai đoạn 2 (Tuần 2–3): Hoàn thiện giao diện, chuyển động mượt, đa ngôn ngữ (nếu cần) và form liên hệ.\n• Giai đoạn 3 (Tuần 4): Kiểm tra SEO, đo tốc độ, gắn tên miền và bàn giao.\n\n3. Hạng mục bàn giao\n• Website hoạt động chính thức, sẵn sàng index Google và hệ thống nhận thông tin khách hàng.\n\nNếu bạn đồng ý với kế hoạch này, hãy bấm nút "Đồng ý kế hoạch & Đặt dịch vụ" (hoặc trả lời "Tôi đồng ý") để điền thông tin liên hệ — hệ thống sẽ gửi thông báo ngay tới email của Nguyễn Hoàng Gia Thức.`;
  return { title, body };
}

export function buildConsultationReply(
  input: string,
  locale: Locale,
  hasProposedPlan: boolean
): ConsultationOutcome {
  if (isCodeOrFileRequest(input)) {
    return {
      kind: 'refusal_code',
      reply: buildCodeRefusal(locale),
    };
  }

  if (hasProposedPlan && isPlanApproval(input)) {
    return {
      kind: 'approval',
      reply:
        locale === 'en'
          ? 'Great — I have opened the service booking form for you. Please fill in your contact details and submit so Nguyễn Hoàng Gia Thức receives your consultation plan directly via email.'
          : 'Tuyệt vời! Mình đã mở biểu mẫu xác nhận đặt dịch vụ. Bạn vui lòng điền thông tin liên hệ bên cạnh (hoặc bên dưới) và bấm gửi — hệ thống sẽ chuyển toàn bộ kế hoạch tư vấn trực tiếp tới email của Nguyễn Hoàng Gia Thức.',
    };
  }

  if (!isProjectTopic(input)) {
    return {
      kind: 'redirect_scope',
      reply: buildScopeRedirect(locale),
    };
  }

  const plan = detectProjectPlan(input, locale);
  return {
    kind: 'plan',
    reply: plan.body,
    proposedPlanSummary: `${plan.title} — Yêu cầu: ${input.trim().slice(0, 220)}`,
  };
}

export async function sendBookingEmail(
  payload: BookingEmailPayload
): Promise<BookingSendResult> {
  const subject = `[ESGAntall Service Booking] ${payload.projectType} — ${payload.clientName}`;
  const summaryLines = [
    `Khách hàng: ${payload.clientName}`,
    `Email: ${payload.clientEmail}`,
    `SĐT / Zalo: ${payload.clientPhone || 'Không cung cấp'}`,
    `Loại dự án: ${payload.projectType}`,
    `Ngân sách dự kiến: ${payload.budgetRange}`,
    `Ngôn ngữ: ${payload.locale.toUpperCase()}`,
    '',
    '--- Kế hoạch đã tư vấn ---',
    payload.planSummary || 'Khách hàng đặt lịch tư vấn trực tiếp.',
    '',
    '--- Ghi chú thêm ---',
    payload.notes || 'Không có',
  ].join('\n');

  const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(summaryLines)}`;

  // Optional forwarding to shared NestJS backend if configured
  const apiBase = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '');
  if (apiBase) {
    try {
      await fetch(`${apiBase}/api/portfolio/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: payload.clientName,
          email: payload.clientEmail,
          subject,
          message: summaryLines,
          locale: payload.locale,
        }),
      });
    } catch {
      // Continue to FormSubmit email notification
    }
  }

  // Primary direct email notification via FormSubmit AJAX (no backend secret required on static hosting)
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${SITE_CONFIG.email}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.clientName,
        email: payload.clientEmail,
        phone: payload.clientPhone || 'N/A',
        project_type: payload.projectType,
        budget: payload.budgetRange,
        _subject: subject,
        _template: 'table',
        _captcha: 'false',
        message: summaryLines,
      }),
    });
    if (res.ok) {
      return { sent: true, provider: 'formsubmit', mailtoUrl };
    }
  } catch {
    // Fallback to mailto link
  }

  return { sent: false, provider: 'fallback-mailto', mailtoUrl };
}
