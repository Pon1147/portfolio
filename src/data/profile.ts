// ALL site content lives here. Every visible string is { en, vi }.
// Anything that starts with "TODO:" is missing data — run `npm run todos` to list them.
import type { Profile } from './types';

export const profile: Profile = {
  site: {
    name: 'Lê Phạm Đăng Khoa',
    title: {
      en: 'Lê Phạm Đăng Khoa — Full-Stack Software Engineer (Backend)',
      vi: 'Lê Phạm Đăng Khoa — Kỹ sư phần mềm Full-Stack (thiên Backend)',
    },
    description: {
      en: 'Portfolio of Lê Phạm Đăng Khoa, a backend-leaning full-stack engineer in Ho Chi Minh City building multi-tenant B2B SaaS with Node.js, NestJS, TypeScript and PostgreSQL.',
      vi: 'Portfolio của Lê Phạm Đăng Khoa, kỹ sư full-stack thiên backend tại TP.HCM, xây dựng B2B SaaS multi-tenant với Node.js, NestJS, TypeScript và PostgreSQL.',
    },
    ogImage: '/og.png',
  },

  person: {
    name: 'Lê Phạm Đăng Khoa',
    handle: 'khoa.le',
    headline: {
      en: 'Full-Stack Software Engineer — Backend (Node.js, NestJS, TypeScript)',
      vi: 'Full-Stack Software Engineer — Backend (Node.js, NestJS, TypeScript)',
    },
    pitch: {
      en: 'Backend-leaning full-stack engineer. I build multi-tenant B2B SaaS on Node.js, NestJS, TypeScript and PostgreSQL, and I test what I ship.',
      vi: 'Kỹ sư full-stack thiên backend. Tôi xây dựng B2B SaaS multi-tenant với Node.js, NestJS, TypeScript và PostgreSQL, và kiểm chứng những gì mình bàn giao bằng test.',
    },
    location: { en: 'Ho Chi Minh City, Vietnam', vi: 'TP. Hồ Chí Minh, Việt Nam' },
    email: 'lekhoa1132@gmail.com',
    github: 'https://github.com/Pon1147',
    linkedin: 'TODO: LinkedIn URL',
    phone: '(+84) 903 082 908',
    showPhone: false,
    cv: { en: '/cv.pdf', vi: '/cv.pdf' }, // no Vietnamese CV yet
  },

  stats: [
    { value: '2.5', label: { en: 'years building one B2B SaaS', vi: 'năm xây dựng một B2B SaaS' } },
    { value: '200', label: { en: 'test cases authored', vi: 'test case tự viết' } },
    { value: '1,300+', label: { en: 'automated tests in an OSS project', vi: 'test tự động trong dự án mã nguồn mở' } },
    { value: '10,000+', label: { en: 'users of my Discord bot', vi: 'người dùng Discord bot của tôi' } },
  ],

  about: {
    en: 'Full-Stack Software Engineer with 2.5 years of experience building B2B SaaS products, focused on backend development with TypeScript, Node.js (NestJS, Fastify) and PostgreSQL. I delivered multi-tenant RBAC, automated payment reconciliation and event-driven services for the SellingSync enterprise platform, and authored 200 structured test cases across its gateway, contract and payment modules. My Angular background lets me deliver features end to end and write clear API contracts for cross-functional teams.',
    vi: 'Kỹ sư phần mềm Full-Stack với 2.5 năm xây dựng sản phẩm B2B SaaS, tập trung vào backend với TypeScript, Node.js (NestJS, Fastify) và PostgreSQL. Đã làm multi-tenant RBAC, đối soát thanh toán tự động và các service hướng sự kiện cho nền tảng doanh nghiệp SellingSync, đồng thời tự viết 200 test case cho các module gateway, hợp đồng và thanh toán. Nền tảng Angular giúp tôi làm trọn tính năng từ đầu đến cuối và viết API contract rõ ràng cho các team phối hợp.',
  },

  skills: [
    {
      group: { en: 'Backend', vi: 'Backend' },
      items: ['Node.js', 'NestJS', 'Express.js', 'Fastify', 'TypeScript', 'TypeORM', 'RESTful API design', 'Multi-tenancy', 'CASL (RBAC)', 'JWT (RS256/JWKS)', 'Rate limiting', 'discord.js'],
    },
    {
      group: { en: 'Data & Messaging', vi: 'Dữ liệu & Messaging' },
      items: ['PostgreSQL', 'Redis', 'Kafka', 'MongoDB', 'SQLite (WAL)'],
    },
    {
      group: { en: 'Frontend', vi: 'Frontend' },
      items: ['Angular (v16+)', 'RxJS', 'Reactive Forms', 'SCSS', 'Astro', 'GA4', 'Schema.org JSON-LD'],
    },
    {
      group: { en: 'Cloud & DevOps', vi: 'Cloud & DevOps' },
      items: ['Docker', 'Docker Compose', 'GitHub Actions', 'GitLab CI', 'CI pipelines', 'Ubuntu VPS', 'AWS S3', 'Cloudflare Pages / D1', 'Prometheus', 'Pino'],
    },
    {
      group: { en: 'Testing', vi: 'Testing' },
      items: ['Jest', 'Playwright', 'Test case design', 'Regression testing', 'Contract & RBAC testing', 'Security testing (XSS, SQL injection)'],
    },
    {
      group: { en: 'AI-assisted dev', vi: 'Phát triển với AI' },
      items: ['AI coding agents', 'Test-verified changes'],
    },
  ],

  experience: [
    {
      company: 'HEMIDI Corporation',
      companyNote: 'HMD Group',
      period: { en: '06/2024 – 12/2026', vi: '06/2024 – 12/2026' },
      roles: [
        {
          title: { en: 'Software Engineer — Backend & Quality', vi: 'Software Engineer — Backend & Quality' },
          period: { en: '05/2025 – 12/2026', vi: '05/2025 – 12/2026' },
          bullets: [
            {
              en: "Built the SellingSync Core Gateway with NestJS, TypeORM and PostgreSQL, enforcing tenant-level data isolation through CASL-based RBAC guards that block IDOR access between tenants.",
              vi: "Xây SellingSync Core Gateway bằng NestJS, TypeORM, PostgreSQL; tách dữ liệu theo tenant bằng guard RBAC dựa trên CASL, chặn truy cập IDOR giữa các tenant.",
            },
            {
              en: "Engineered a multi-currency invoice reconciliation engine (PENDING → PROCESSING → PAID) with cached FX rates and TypeORM optimistic locking, eliminating double-billing race conditions; added a PostgreSQL fallback that keeps billing running when the upstream CMS parameter is unpublished.",
              vi: "Xây engine đối soát hoá đơn đa tiền tệ (PENDING → PROCESSING → PAID) với tỷ giá FX được cache và TypeORM optimistic locking, loại bỏ lỗi tính tiền hai lần; thêm fallback PostgreSQL để billing vẫn chạy khi parameter trên CMS chưa được publish.",
            },
            {
              en: "Secured contract proof uploads with AWS S3 presigned URLs plus MIME and magic-byte validation, closing a file-spoofing attack vector.",
              vi: "Bảo vệ upload minh chứng hợp đồng bằng S3 presigned URL, kiểm tra MIME và magic-byte, chặn giả mạo loại file.",
            },
            {
              en: "Authored 200 structured test cases (113 RBAC, 87 contract & payment lifecycle) and executed 300+ regression tests; uncovered critical unhandled HTTP 500 errors caused by a UUID validation bypass in permission guards, and verified HTTP 409 duplicate-trial protection and Redis cache invalidation.",
              vi: "Tự viết 200 test case (113 RBAC, 87 vòng đời hợp đồng & thanh toán) và thực thi 300+ regression test; phát hiện lỗi HTTP 500 nghiêm trọng do lọt kiểm tra UUID trong permission guard, xác minh chặn dùng thử trùng (HTTP 409) và Redis cache invalidation.",
            },
            {
              en: "Specified ingestion gateway endpoints and telemetry tracing for the MCIP Events Hub (Fastify, Kafka, Redis); wrote API contracts, activity flow diagrams and error specifications (HTTP 401/422/500) and integrated Prometheus metrics.",
              vi: "Đặc tả endpoint và telemetry tracing cho ingestion gateway của MCIP Events Hub (Fastify, Kafka, Redis); viết API contract, activity flow diagram, đặc tả lỗi (HTTP 401/422/500) và tích hợp Prometheus metrics.",
            },
            {
              en: "Containerized services with Docker Compose and configured CI pipelines (strict TypeScript compilation, Jest and Playwright suites) for automated deployment to Ubuntu VPS servers.",
              vi: "Đóng gói service bằng Docker Compose, cấu hình CI pipeline (strict TypeScript, Jest, Playwright) để deploy tự động lên Ubuntu VPS.",
            },
          ],
        },
        {
          title: { en: 'Front-End Developer — Angular', vi: 'Front-End Developer — Angular' },
          period: { en: '06/2024 – 05/2025', vi: '06/2024 – 05/2025' },
          bullets: [
            {
              en: "Developed modular Angular (v16+) contract and billing management interfaces with Reactive Forms and RxJS-based asynchronous state handling.",
              vi: "Phát triển các màn hình quản lý hợp đồng và billing dạng module bằng Angular v16+ (Reactive Forms, xử lý state bất đồng bộ với RxJS).",
            },
            {
              en: "Led the V2 frontend redesign of the SellingSync marketing portal, adding responsive SCSS layouts, Google Analytics 4 (GA4) event tracking and Schema.org JSON-LD structured data for SEO.",
              vi: "Dẫn dắt redesign marketing portal SellingSync V2: layout SCSS responsive, event tracking GA4 và dữ liệu có cấu trúc Schema.org JSON-LD cho SEO.",
            },
          ],
        },
      ],
    },
  ],

  projects: [
    {
      name: 'Bot Delta',
      description: {
        en: 'Open-source Discord platform on discord.js v14, serving 10,000+ users across 20+ servers, 680+ commits. PayOS (HMAC-SHA256) + VietQR payments, SQLite WAL + MongoDB, AES-256-GCM encryption, 1,300+ Jest tests on GitHub Actions.',
        vi: 'Discord platform mã nguồn mở trên discord.js v14, phục vụ 10.000+ người dùng trên 20+ server, 630+ commit. Thanh toán PayOS (HMAC-SHA256) + VietQR, SQLite WAL + MongoDB, mã hoá AES-256-GCM, 1.300+ Jest test chạy trên GitHub Actions.',
      },
      tech: ['discord.js', 'Node.js', 'MongoDB', 'SQLite', 'Jest', 'GitHub Actions'],
      repo: 'https://github.com/Pon1147/bot-klb',
      demo: 'TODO: demo URL (or leave empty)',
      image: '/projects/bot-delta.jpg',
    },
    {
      name: 'LewLewStore',
      description: {
        en: 'Personal web store built and deployed with Astro 5 on Cloudflare Pages, using Cloudflare D1 (serverless SQLite) as the database.',
        vi: 'Web store cá nhân xây và deploy bằng Astro 5 trên Cloudflare Pages, dùng Cloudflare D1 (serverless SQLite) làm database.',
      },
      tech: ['Astro 5', 'Cloudflare Pages', 'Cloudflare D1'],
      repo: 'TODO: repo URL',
      demo: 'https://lewlewshop.com/',
      image: '/projects/lewlewstore.jpg',
    },
    {
      name: 'This portfolio',
      description: {
        en: 'Bilingual (EN/VI) static portfolio. Astro 5, TypeScript strict, Tailwind; all content in one typed file; deployed on Cloudflare Pages.',
        vi: 'Portfolio tĩnh song ngữ (EN/VI). Astro 5, TypeScript strict, Tailwind; toàn bộ nội dung nằm trong một file có kiểu; deploy trên Cloudflare Pages.',
      },
      tech: ['Astro 5', 'TypeScript', 'Tailwind CSS', 'Cloudflare Pages'],
      repo: 'https://github.com/Pon1147/portfolio',
      demo: 'https://lekhoa-portfolio.pages.dev/',
      image: '/projects/portfolio.jpg',
    },
  ],

  education: {
    degree: { en: "Bachelor's degree in Information Technology", vi: 'Cử nhân Công nghệ thông tin' },
    school: { en: 'Lac Hong University', vi: 'Đại học Lạc Hồng' },
    period: '09/2019 – 10/2023',
    award: {
      en: 'Second Prize, Student Scientific Research — 37th Science & Technology Conference (06/2023)',
      vi: 'Giải Nhì Nghiên cứu khoa học sinh viên — Hội nghị KH&CN lần thứ 37 (06/2023)',
    },
    cert: {
      en: 'Critical Infrastructure Protection Associate (5 modules) — OPSWAT Academy (10/2019)',
      vi: 'Chứng chỉ Critical Infrastructure Protection Associate (5 module) — OPSWAT Academy (10/2019)',
    },
  },

  ui: {
    about: { en: 'About', vi: 'Giới thiệu' },
    skills: { en: 'Skills', vi: 'Kỹ năng' },
    experience: { en: 'Experience', vi: 'Kinh nghiệm' },
    projects: { en: 'Projects', vi: 'Dự án' },
    contact: { en: 'Contact', vi: 'Liên hệ' },
    education: { en: 'Education', vi: 'Học vấn' },
    downloadCv: { en: 'Download CV', vi: 'Tải CV' },
    github: { en: 'GitHub', vi: 'GitHub' },
    emailMe: { en: 'Email me', vi: 'Gửi email' },
    linkedin: { en: 'LinkedIn', vi: 'LinkedIn' },
    source: { en: 'Source', vi: 'Mã nguồn' },
    live: { en: 'Live', vi: 'Demo' },
    switchLang: { en: 'Tiếng Việt', vi: 'English' },
    toggleTheme: { en: 'Toggle dark / light theme', vi: 'Đổi giao diện sáng / tối' },
    skipToContent: { en: 'Skip to content', vi: 'Chuyển đến nội dung' },
    nav: { en: 'Main navigation', vi: 'Điều hướng chính' },
    contactTitle: { en: "Let's build something reliable.", vi: 'Cùng xây dựng thứ đáng tin cậy.' },
  },
};
