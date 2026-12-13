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
    cv: { en: '/cv.pdf', vi: '/cv-vi.pdf' },
  },

  stats: [
    { value: '2.5', label: { en: 'years building one B2B SaaS', vi: 'năm xây dựng một B2B SaaS' } },
    { value: '200', label: { en: 'test cases authored', vi: 'test case tự viết' } },
    { value: '1,300+', label: { en: 'automated tests in an OSS project', vi: 'test tự động trong dự án mã nguồn mở' } },
    { value: '20+', label: { en: 'Discord servers served', vi: 'server Discord đang phục vụ' } },
  ],

  about: {
    en: 'Backend-leaning full-stack engineer with 2.5 years building SellingSync, a multi-tenant B2B SaaS platform (Node.js, NestJS, TypeScript, PostgreSQL). I have built multi-tenant RBAC, a multi-currency invoice reconciliation engine, and an event-driven ingestion hub (Kafka, Redis, Prometheus). I bring depth in QA: I wrote 200 test cases myself and executed 300+. I use AI coding agents daily and verify every change with automated tests.',
    vi: 'Kỹ sư full-stack thiên backend, 2.5 năm xây dựng SellingSync, một nền tảng B2B SaaS multi-tenant (Node.js, NestJS, TypeScript, PostgreSQL). Đã làm multi-tenant RBAC, engine đối soát hoá đơn đa tiền tệ và một ingestion hub hướng sự kiện (Kafka, Redis, Prometheus). Có chiều sâu về QA: tự viết 200 test case và thực thi 300+. Dùng AI coding agent hằng ngày và kiểm chứng mọi thay đổi bằng test tự động.',
  },

  skills: [
    {
      group: { en: 'Backend', vi: 'Backend' },
      items: ['Node.js', 'NestJS', 'Fastify', 'TypeScript', 'TypeORM', 'CASL (RBAC)', 'discord.js'],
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
      items: ['Docker', 'Docker Compose', 'GitHub Actions', 'CI pipelines', 'Ubuntu VPS', 'AWS S3', 'Cloudflare Pages / D1', 'Prometheus'],
    },
    {
      group: { en: 'Testing', vi: 'Testing' },
      items: ['Jest', 'Playwright', 'Test case design', 'Regression testing', 'Contract & RBAC testing'],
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
      period: { en: '06/2024 – TODO: end month', vi: '06/2024 – TODO: tháng nghỉ' },
      roles: [
        {
          title: { en: 'Software Engineer — Backend & Quality', vi: 'Software Engineer — Backend & Quality' },
          period: { en: '05/2025 – TODO: end month', vi: '05/2025 – TODO: tháng nghỉ' },
          bullets: [
            {
              en: 'Built the Core Gateway in NestJS, TypeORM and PostgreSQL, isolating data per tenant with CASL-based RBAC (blocks IDOR).',
              vi: 'Xây Core Gateway bằng NestJS, TypeORM, PostgreSQL; tách dữ liệu theo tenant bằng RBAC dựa trên CASL (chặn được IDOR).',
            },
            {
              en: 'Built a multi-currency invoice reconciliation engine (PENDING → PROCESSING → PAID) with cached FX rates and optimistic locking to prevent double charging.',
              vi: 'Xây engine đối soát hoá đơn đa tiền tệ (PENDING → PROCESSING → PAID) với tỷ giá FX được cache và optimistic locking, chống tính tiền hai lần.',
            },
            {
              en: 'Added a PostgreSQL fallback for CMS parameters.',
              vi: 'Thêm fallback sang PostgreSQL cho parameter CMS.',
            },
            {
              en: 'Implemented uploads through S3 presigned URLs with MIME and magic-byte checks.',
              vi: 'Làm upload qua S3 presigned URL, kiểm tra MIME và magic-byte.',
            },
            {
              en: 'Wrote the specification of the MCIP Events Hub ingestion gateway (Fastify, Kafka, Redis, Prometheus).',
              vi: 'Viết đặc tả ingestion gateway của MCIP Events Hub (Fastify, Kafka, Redis, Prometheus).',
            },
            {
              en: 'Authored 200 test cases (113 RBAC, 87 contract/payment) and executed 300+ regression tests.',
              vi: 'Tự viết 200 test case (113 RBAC, 87 contract/payment) và thực thi 300+ regression test.',
            },
            {
              en: 'Set up Docker/Compose and a CI pipeline (strict TypeScript build, Jest, Playwright); deployed to an Ubuntu VPS.',
              vi: 'Dựng Docker/Compose và CI pipeline (strict TS build, Jest, Playwright); deploy lên Ubuntu VPS.',
            },
          ],
        },
        {
          title: { en: 'Front-End Developer — Angular', vi: 'Front-End Developer — Angular' },
          period: { en: '06/2024 – 05/2025', vi: '06/2024 – 05/2025' },
          bullets: [
            {
              en: 'Built contract and billing management screens with Angular v16+ (Reactive Forms, RxJS).',
              vi: 'Xây màn hình quản lý hợp đồng và billing bằng Angular v16+ (Reactive Forms, RxJS).',
            },
            {
              en: 'Led the V2 redesign of the marketing site (responsive SCSS, GA4, Schema.org JSON-LD).',
              vi: 'Dẫn dắt redesign marketing site V2 (SCSS responsive, GA4, Schema.org JSON-LD).',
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
        en: 'Open-source Discord platform on discord.js v14, serving 20+ servers, 630+ commits (TODO: confirm latest count). PayOS (HMAC-SHA256) + VietQR payments, SQLite WAL + MongoDB, AES-256-GCM encryption, 1,300+ Jest tests on GitHub Actions.',
        vi: 'Discord platform mã nguồn mở trên discord.js v14, phục vụ 20+ server, 630+ commit (TODO: xác nhận số mới nhất). Thanh toán PayOS (HMAC-SHA256) + VietQR, SQLite WAL + MongoDB, mã hoá AES-256-GCM, 1.300+ Jest test chạy trên GitHub Actions.',
      },
      tech: ['discord.js', 'Node.js', 'MongoDB', 'SQLite', 'Jest', 'GitHub Actions'],
      repo: 'https://github.com/Pon1147/bot-klb',
      demo: 'TODO: demo URL (or leave empty)',
      image: 'TODO: screenshot /projects/bot-delta.png',
    },
    {
      name: 'LewLewStore',
      description: {
        en: 'E-commerce website built with Astro 5 on Cloudflare Pages and D1. TODO: what it sells and one real number.',
        vi: 'Website thương mại điện tử xây bằng Astro 5 trên Cloudflare Pages và D1. TODO: bán gì và một con số thật.',
      },
      tech: ['Astro 5', 'Cloudflare Pages', 'Cloudflare D1'],
      repo: 'TODO: repo URL',
      demo: 'TODO: live URL',
      image: 'TODO: screenshot /projects/lewlewstore.png',
    },
    {
      name: 'This portfolio',
      description: {
        en: 'Bilingual (EN/VI) static portfolio. Astro 5, TypeScript strict, Tailwind; all content in one typed file; deployed on Cloudflare Pages.',
        vi: 'Portfolio tĩnh song ngữ (EN/VI). Astro 5, TypeScript strict, Tailwind; toàn bộ nội dung nằm trong một file có kiểu; deploy trên Cloudflare Pages.',
      },
      tech: ['Astro 5', 'TypeScript', 'Tailwind CSS', 'Cloudflare Pages'],
      repo: 'https://github.com/Pon1147/portfolio',
      demo: 'TODO: live URL (custom domain)',
      image: 'TODO: screenshot /projects/portfolio.png',
    },
  ],

  education: {
    degree: { en: "Bachelor's degree in Information Technology", vi: 'Cử nhân Công nghệ thông tin' },
    school: { en: 'Lac Hong University', vi: 'Đại học Lạc Hồng' },
    period: '2019–2023',
    award: {
      en: 'Second Prize, Student Scientific Research — 37th Science & Technology Conference (06/2023)',
      vi: 'Giải Nhì Nghiên cứu khoa học sinh viên — Hội nghị KH&CN lần thứ 37 (06/2023)',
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
