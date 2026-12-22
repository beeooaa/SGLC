import type { FaqItem, LocalizedText } from '../types';

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: {
      en: 'Who are SGLC executive programs designed for?',
      zh: 'SGLC 高管课程主要面向哪些人群？',
      vi: 'Các chương trình điều hành của SGLC được thiết kế dành cho ai?',
    },
    answer: {
      en: 'SGLC serves CEOs and founders of leading Asian enterprises, SME founders, second-generation family business leaders, C-suite executives, and senior government leaders preparing for digital, AI, and global transformation.',
      zh: 'SGLC 面向亚洲领军企业 CEO 与创始人、中小企业主、家族企业二代接班人、C-Suite 高管团队，以及致力于推进数字化与国际合作的政府与公共部门领袖。',
      vi: 'SGLC phục vụ các CEO và nhà sáng lập doanh nghiệp hàng đầu châu Á, chủ doanh nghiệp SME, thế hệ lãnh đạo thứ hai của doanh nghiệp gia đình, đội ngũ C-Suite và lãnh đạo khu vực công chuẩn bị cho kỷ nguyên chuyển đổi số và AI.',
    },
  },
  {
    id: 'faq-2',
    question: {
      en: 'Where are SGLC programs delivered and in what languages?',
      zh: '课程在何处授课？支持哪些教学语言？',
      vi: 'Chương trình được tổ chức ở đâu và bằng ngôn ngữ nào?',
    },
    answer: {
      en: 'Flagship cohorts are hosted across Singapore and Vietnam (Ho Chi Minh City and Hanoi), with hybrid and live virtual modules where appropriate. Sessions are delivered in English with localized Vietnamese or Chinese executive support as required by the cohort.',
      zh: '旗舰班级主要在新加坡及越南（胡志明市、河内）开展，并结合线上线下混合模块。课程以英文为主，可根据班级需要配备越南语或中文同声/交传及本土化辅导支持。',
      vi: 'Các khóa trọng điểm diễn ra tại Singapore và Việt Nam (TP. HCM và Hà Nội), kết hợp hình thức trực tiếp và trực tuyến linh hoạt. Ngôn ngữ giảng dạy chính là tiếng Anh, có thể hỗ trợ phiên dịch và tài liệu bản địa hóa tiếng Việt hoặc tiếng Trung theo nhu cầu từng khóa.',
    },
  },
  {
    id: 'faq-3',
    question: {
      en: 'Can organizations commission custom corporate or public-sector tracks?',
      zh: '企业或政府机构是否可以定制专属培训项目？',
      vi: 'Doanh nghiệp hoặc cơ quan nhà nước có thể đặt chương trình thiết kế riêng không?',
    },
    answer: {
      en: 'Yes. SGLC co-designs customized executive tracks and Living Labs tailored to an organization’s strategic priorities in AI adoption, sustainability, cross-border expansion, brand leadership, and institutional governance.',
      zh: '可以。SGLC 可围绕机构的 AI 转型、可持续发展、跨境扩张、品牌重塑及公共治理等核心议题，量身定制高管课程与实战共创实验室（Living Labs）。',
      vi: 'Có. SGLC thiết kế riêng các lộ trình đào tạo và Living Labs phù hợp với mục tiêu chiến lược của từng tổ chức về ứng dụng AI, phát triển bền vững, mở rộng quốc tế, thương hiệu và quản trị.',
    },
  },
  {
    id: 'faq-4',
    question: {
      en: 'How do I request brochures, cohort dates, and tuition fees?',
      zh: '如何获取课程手册、开班日程与学费信息？',
      vi: 'Làm thế nào để nhận tài liệu, lịch khai giảng và học phí?',
    },
    answer: {
      en: 'Click “Request Program Details” on any flagship program card or email our team directly at le-anh.nguyentran@sglc.sg. Our admissions advisors will follow up with the relevant brochure and cohort schedule.',
      zh: '您可在任意旗舰课程卡片点击“获取课程详情”，或直接发送邮件至 le-anh.nguyentran@sglc.sg，招生顾问团队将为您发送最新课程简章与开班时间表。',
      vi: 'Vui lòng nhấn “Yêu cầu thông tin chi tiết” tại bất kỳ chương trình nào hoặc gửi email trực tiếp tới le-anh.nguyentran@sglc.sg để đội ngũ tư vấn gửi tài liệu và lịch khai giảng mới nhất.',
    },
  },
];

export const LEGAL_CONTENT: {
  termsTitle: LocalizedText;
  termsUpdated: LocalizedText;
  termsSections: { heading: LocalizedText; body: LocalizedText }[];
  privacyTitle: LocalizedText;
  privacyUpdated: LocalizedText;
  privacySections: { heading: LocalizedText; body: LocalizedText }[];
} = {
  termsTitle: {
    en: 'Terms and Conditions',
    zh: '条款与细则',
    vi: 'Điều khoản và Điều kiện',
  },
  termsUpdated: {
    en: 'Last updated: September 2026',
    zh: '最近更新：2026 年 9 月',
    vi: 'Cập nhật lần cuối: Tháng 9 năm 2026',
  },
  termsSections: [
    {
      heading: { en: '1. Use of Website', zh: '1. 网站使用说明', vi: '1. Sử dụng website' },
      body: {
        en: 'This website provides information on Stamford Global Leadership Center (SGLC) executive programs, advisory board members, faculty, research insights, and community initiatives. By accessing this site, you agree to use its content strictly for lawful informational and inquiry purposes.',
        zh: '本网站旨在展示斯坦福全球领导力中心（SGLC）的高管课程、顾问委员会、师资阵容、研究洞察与社群动态。访问本网站即表示您同意仅将相关内容用于合法的信息查阅与咨询用途。',
        vi: 'Website này cung cấp thông tin về các chương trình điều hành, hội đồng cố vấn, giảng viên, báo cáo nghiên cứu và hoạt động cộng đồng của Stamford Global Leadership Center (SGLC). Khi truy cập, bạn đồng ý sử dụng nội dung đúng mục đích hợp pháp.',
      },
    },
    {
      heading: { en: '2. Program Information & Enrollment', zh: '2. 课程信息与报名安排', vi: '2. Thông tin chương trình & Đăng ký' },
      body: {
        en: 'Program schedules, faculty rosters, venues, and curricula are subject to periodic updates to preserve academic quality and regional relevance. Formal enrollment and tuition obligations apply only upon written confirmation issued by SGLC or its authorized university partners.',
        zh: '为保障学术质量与区域前沿性，课程日程、师资安排、授课地点及大纲可能适时调整。正式录取及学费条款以 SGLC 或其授权合作高校发出的书面确认文件为准。',
        vi: 'Lịch trình, đội ngũ giảng viên, địa điểm và nội dung chương trình có thể được cập nhật để đảm bảo chất lượng học thuật và tính thực tiễn. Việc nhập học và nghĩa vụ học phí chỉ có hiệu lực sau khi có xác nhận chính thức bằng văn bản từ SGLC hoặc đối tác đại học.',
      },
    },
    {
      heading: { en: '3. Intellectual Property', zh: '3. 知识产权保护', vi: '3. Quyền sở hữu trí tuệ' },
      body: {
        en: 'All SGLC brand marks, course frameworks, original research papers, photography, and editorial materials remain the property of SGLC or respective third-party contributors and may not be reproduced or redistributed without prior written consent.',
        zh: '本网站上的 SGLC 品牌标识、课程体系、原创研究报告、摄影图像及编辑内容均归 SGLC 或相关权利人所有，未经书面许可不得擅自转载或用于商业传播。',
        vi: 'Mọi nhãn hiệu, khung chương trình, nghiên cứu gốc, hình ảnh và nội dung biên tập trên website thuộc quyền sở hữu của SGLC hoặc các đối tác liên quan và không được sao chép, phân phối lại khi chưa có sự đồng ý bằng văn bản.',
      },
    },
  ],
  privacyTitle: {
    en: 'Privacy Policy',
    zh: '隐私政策',
    vi: 'Chính sách Bảo mật',
  },
  privacyUpdated: {
    en: 'Last updated: September 2026',
    zh: '最近更新：2026 年 9 月',
    vi: 'Cập nhật lần cuối: Tháng 9 năm 2026',
  },
  privacySections: [
    {
      heading: { en: '1. Information We Collect', zh: '1. 我们收集的信息', vi: '1. Thông tin chúng tôi thu thập' },
      body: {
        en: 'When you submit a program inquiry, contact form, or network registration, we collect the details you voluntarily provide — such as your name, email address, organization, position, phone number, and message.',
        zh: '当您提交课程咨询、联系表单或加入社群网络时，我们会收集您自愿提供的信息，包括姓名、电子邮箱、所属机构、职务、联系电话及留言内容。',
        vi: 'Khi bạn gửi yêu cầu chương trình, liên hệ hoặc đăng ký gia nhập mạng lưới, chúng tôi thu thập các thông tin bạn chủ động cung cấp như họ tên, email, tổ chức, chức vụ, số điện thoại và nội dung trao đổi.',
      },
    },
    {
      heading: { en: '2. How We Use Your Data', zh: '2. 信息的使用方式', vi: '2. Cách chúng tôi sử dụng dữ liệu' },
      body: {
        en: 'Your information is used solely to respond to your inquiries, deliver requested program brochures, coordinate institutional partnerships, and share relevant SGLC forums or cohort updates when you opt in. We never sell personal data to third parties.',
        zh: '您的信息仅用于回复咨询、发送课程手册、对接机构合作，或在您同意的情况下推送 SGLC 论坛与招生信息。我们绝不向任何第三方出售您的个人数据。',
        vi: 'Thông tin được sử dụng duy nhất để phản hồi yêu cầu, gửi tài liệu chương trình, phối hợp hợp tác và chia sẻ thông tin sự kiện phù hợp khi bạn đồng ý. SGLC tuyệt đối không bán dữ liệu cá nhân cho bên thứ ba.',
      },
    },
    {
      heading: { en: '3. Data Protection & Contact', zh: '3. 数据安全与联络方式', vi: '3. Bảo vệ dữ liệu & Liên hệ' },
      body: {
        en: 'SGLC applies reasonable administrative and technical safeguards aligned with Singapore’s Personal Data Protection Act (PDPA). To request access, correction, or deletion of your information, contact le-anh.nguyentran@sglc.sg.',
        zh: 'SGLC 参照新加坡《个人数据保护法》（PDPA）采取合理的管理与技术安全措施。如需查阅、更正或删除您的个人资料，请联系 le-anh.nguyentran@sglc.sg。',
        vi: 'SGLC áp dụng các biện pháp bảo vệ phù hợp theo Đạo luật Bảo vệ Dữ liệu Cá nhân của Singapore (PDPA). Để yêu cầu truy cập, chỉnh sửa hoặc xóa thông tin, vui lòng liên hệ le-anh.nguyentran@sglc.sg.',
      },
    },
  ],
};
