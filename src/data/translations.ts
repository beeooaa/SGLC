import type { Lang, LocalizedText } from '../types';

export const OFFICIAL_EMAIL = 'le-anh.nguyentran@sglc.sg';
export const OFFICIAL_LINKEDIN = 'https://www.linkedin.com/company/stamford-global-leadership-center';

export const UI_COPY: Record<string, LocalizedText> = {
  // Navigation
  'nav.about': { en: 'About Us', zh: '关于我们', vi: 'Về chúng tôi' },
  'nav.programs': { en: 'Our Programs', zh: '课程项目', vi: 'Chương trình' },
  'nav.faculty': { en: 'Faculty', zh: '师资与导师', vi: 'Giảng viên & Chuyên gia' },
  'nav.facultyFull': { en: 'Our Faculty and Practitioners', zh: '师资与行业导师', vi: 'Giảng viên & Chuyên gia thực tiễn' },
  'nav.insights': { en: 'Insights', zh: '洞察与媒体', vi: 'Tin tức & Góc nhìn' },
  'nav.insightsFull': { en: 'Insights and Media', zh: '洞察与媒体', vi: 'Tin tức & Truyền thông' },
  'nav.contact': { en: 'Contact', zh: '联系我们', vi: 'Liên hệ' },
  'nav.explore': { en: 'Explore Programs', zh: '探索课程', vi: 'Khám phá chương trình' },

  // Hero Home
  'hero.kicker': {
    en: 'Stamford Global Leadership Center · Singapore',
    zh: '斯坦福全球领导力中心 · 新加坡',
    vi: 'Trung tâm Lãnh đạo Toàn cầu Stamford · Singapore',
  },
  'hero.titleLine1': {
    en: 'Asia’s Premier Hub for',
    zh: '亚洲培育全球领导者的',
    vi: 'Trung tâm Hàng đầu Châu Á về',
  },
  'hero.titleLine2': {
    en: 'Developing Global Leaders',
    zh: '核心枢纽与领导力平台',
    vi: 'Phát triển Lãnh đạo Toàn cầu',
  },
  'hero.subtitle': {
    en: 'Connecting East and West to develop future-ready Asian leaders for global impact.',
    zh: '融汇东西方智慧，培养面向未来、具备全球影响力的亚洲新一代商业与公共领袖。',
    vi: 'Kết nối Đông và Tây nhằm phát triển thế hệ lãnh đạo châu Á sẵn sàng cho tương lai và tạo tác động toàn cầu.',
  },
  'hero.discover': { en: 'Discover SGLC', zh: '了解 SGLC', vi: 'Khám phá SGLC' },
  'hero.secondary': { en: 'View Flagship Programs', zh: '查看旗舰课程', vi: 'Xem chương trình trọng điểm' },

  // Hero About / Faculty sub-banner
  'aboutHero.title': {
    en: 'Asia’s Premier Hub for Leadership Excellence',
    zh: '亚洲卓越领导力核心枢纽',
    vi: 'Trung tâm Hàng đầu Châu Á về Lãnh đạo Xuất sắc',
  },
  'aboutHero.kicker': {
    en: 'GLOBAL VISION. ASIAN ESSENCE.',
    zh: '全球视野 · 亚洲底蕴',
    vi: 'TẦM NHÌN TOÀN CẦU. BẢN SẮC CHÂU Á.',
  },

  // About band
  'about.title': {
    en: 'Stamford Global Leadership Center – SGLC',
    zh: '斯坦福全球领导力中心（SGLC）',
    vi: 'Trung tâm Lãnh đạo Toàn cầu Stamford – SGLC',
  },
  'about.lead': {
    en: 'SGLC is created to nurture ASEAN business leaders who are future-ready, globally competitive, and deeply rooted in Asian values.',
    zh: 'SGLC 致力于培养面向未来、具备全球竞争力并深植亚洲价值观的东盟商业领袖。',
    vi: 'SGLC được thành lập nhằm nuôi dưỡng các nhà lãnh đạo doanh nghiệp ASEAN sẵn sàng cho tương lai, có năng lực cạnh tranh toàn cầu và gắn bó sâu sắc với các giá trị châu Á.',
  },
  'about.body': {
    en: 'Inspired by Sir Stamford Raffles’ pioneering spirit and Singapore’s standard of excellence, SGLC brings together global academic wisdom, regional business insight, and an immersive learning experience designed for the changing world.',
    zh: '传承莱佛士爵士的开拓精神与新加坡的卓越标准，SGLC 汇聚全球学术智慧、区域商业洞察与沉浸式学习体验，助力领袖从容应对时代变革。',
    vi: 'Lấy cảm hứng từ tinh thần tiên phong của Ngài Stamford Raffles và chuẩn mực xuất sắc của Singapore, SGLC hội tụ tri thức học thuật toàn cầu, hiểu biết kinh doanh khu vực và trải nghiệm học tập chuyên sâu cho một thế giới không ngừng biến đổi.',
  },
  'about.readMore': { en: 'Meet our leadership & board', zh: '了解顾问委员会与创始人', vi: 'Xem Hội đồng Cố vấn & Nhà sáng lập' },

  // Vision & Mission
  'vision.title': { en: 'Vision', zh: '愿景', vi: 'Tầm nhìn' },
  'vision.text': {
    en: 'To become Asia’s premier hub for leadership excellence, where East–West values converge to shape transformative global leaders who create meaningful impact worldwide.',
    zh: '成为亚洲卓越领导力的核心枢纽，融汇东西方价值观，塑造能够引领变革、在全球创造深远影响的领袖。',
    vi: 'Trở thành trung tâm hàng đầu châu Á về lãnh đạo xuất sắc, nơi giá trị Đông – Tây hội tụ để kiến tạo những nhà lãnh đạo toàn cầu mang lại tác động tích cực và bền vững trên thế giới.',
  },
  'mission.title': { en: 'Mission', zh: '使命', vi: 'Sứ mệnh' },
  'mission.text': {
    en: 'To empower global-ready business leaders by integrating world-class academic insight with practical GLOCAL leadership experience. At the crossroads of leadership, innovation, technology, sustainability and branding, we develop future-ready professionals who can thrive in a rapidly evolving global environment and create lasting, meaningful impact.',
    zh: '通过将世界一流的学术洞察与务实的“全球本土化（GLOCAL）”领导力实践相结合，赋能具备全球视野的商业领袖。我们在领导力、创新、科技、可持续发展与品牌的交汇点，培养能够在快速演变的全球环境中脱颖而出并创造持久价值的专业人士。',
    vi: 'Trao quyền cho các nhà lãnh đạo doanh nghiệp sẵn sàng toàn cầu thông qua việc kết hợp tri thức học thuật đẳng cấp thế giới với kinh nghiệm lãnh đạo GLOCAL thực tiễn. Tại giao điểm của lãnh đạo, đổi mới sáng tạo, công nghệ, phát triển bền vững và thương hiệu, chúng tôi phát triển những nhà chuyên môn vững vàng trong môi trường toàn cầu biến đổi nhanh chóng.',
  },

  // Board / Founder / Faculty
  'board.title': { en: 'Advisory Board', zh: '顾问委员会', vi: 'Hội đồng Cố vấn' },
  'board.lead': {
    en: 'Distinguished scholars, policy leaders, and global executives guiding SGLC across Asia, Europe, and North America.',
    zh: '来自亚洲、欧洲与北美的杰出学者、政策领袖与全球高管，共同指引 SGLC 的战略方向。',
    vi: 'Các học giả, nhà hoạch định chính sách và lãnh đạo toàn cầu uy tín từ châu Á, châu Âu và Bắc Mỹ đồng hành định hướng sứ mệnh của SGLC.',
  },
  'board.viewAll': { en: 'View full biographies', zh: '查看完整履历', vi: 'Xem tiểu sử chi tiết' },
  'board.tierChair': { en: 'Honorable Chair', zh: '荣誉主席', vi: 'Chủ tịch Danh dự' },
  'board.tierHonorable': { en: 'Honorable Advisor', zh: '荣誉顾问', vi: 'Cố vấn Danh dự' },
  'board.tierAdvisor': { en: 'Advisory Board Member', zh: '顾问委员会成员', vi: 'Thành viên Hội đồng Cố vấn' },

  'founder.title': { en: 'Founder & CEO', zh: '创始人兼首席执行官', vi: 'Nhà sáng lập & CEO' },
  'founder.name': { en: 'Tran Tue Tri', zh: '陈慧智（Tran Tue Tri）', vi: 'Trần Tuệ Tri' },
  'founder.honorific': { en: 'Ms.', zh: '女士', vi: 'Bà' },
  'founder.role': { en: 'Founder & CEO, SGLC', zh: 'SGLC 创始人兼首席执行官', vi: 'Nhà sáng lập & CEO, SGLC' },
  'founder.summary': {
    en: 'Author of “Brand Vietnam – The Moment” and “The Blue Dragon Dream - Brand Vietnam 2045”; Founder & Chair, Advisory Board, Rồng Xanh Fellowship.',
    zh: '《越南品牌——此刻》及《青龙之梦——越南品牌 2045》作者；青龙学者计划（Rồng Xanh Fellowship）创始人兼顾问委员会主席。',
    vi: 'Tác giả “Thương hiệu Việt Nam – Thời khắc vàng” và “Giấc mơ Rồng Xanh – Thương hiệu Việt Nam 2045”; Nhà sáng lập & Chủ tịch Hội đồng Cố vấn Rồng Xanh Fellowship.',
  },
  'founder.bioExtra': {
    en: '30 years of global brand leadership at Unilever (Global VP, CLEAR Hair Care), P&G and Samsung. Board Member, Unilever Indonesia & Vietnam. Kotler Marketing Award winner. MBA, University of Chicago Booth.',
    zh: '拥有 30 年跨国品牌领导经验，曾任联合利华清扬（CLEAR）全球副总裁、宝洁与三星高管，以及联合利华印尼与越南董事会成员；科特勒营销奖得主；芝加哥大学布斯商学院 MBA。',
    vi: 'Hơn 30 năm lãnh đạo thương hiệu toàn cầu tại Unilever (Phó Chủ tịch Toàn cầu CLEAR Hair Care), P&G và Samsung; Thành viên HĐQT Unilever Indonesia & Việt Nam; Giải thưởng Kotler Marketing; MBA, Đại học Chicago Booth.',
  },

  'faculty.title': { en: 'Our Faculty and Practitioners', zh: '师资与行业导师', vi: 'Giảng viên & Chuyên gia thực tiễn' },
  'faculty.lead': {
    en: 'Top academics and seasoned practitioners combining global frameworks with real Asian enterprise execution.',
    zh: '汇聚顶尖学者与资深产业实践者，将全球框架与亚洲企业落地经验深度融合。',
    vi: 'Hội tụ các học giả uy tín và chuyên gia thực tiễn dày dạn kinh nghiệm, kết nối khung tư duy toàn cầu với thực thi tại doanh nghiệp châu Á.',
  },
  'faculty.linkedin': { en: 'LinkedIn Profile', zh: 'LinkedIn 主页', vi: 'Hồ sơ LinkedIn' },
  'faculty.expertiseLabel': { en: 'Areas of Focus', zh: '核心领域', vi: 'Lĩnh vực chuyên môn' },

  // Differentiators
  'diff.eyebrow': { en: 'Why SGLC', zh: '为何选择 SGLC', vi: 'Vì sao chọn SGLC' },
  'diff.title': { en: 'WHAT MAKES US DIFFERENT?', zh: '我们的独特优势', vi: 'ĐIỀU GÌ TẠO NÊN SỰ KHÁC BIỆT?' },

  // Press & Partners
  'press.title': { en: 'PRESS & MEDIA', zh: '媒体报道', vi: 'BÁO CHÍ & TRUYỀN THÔNG' },
  'partners.title': { en: 'PARTNERS', zh: '合作伙伴', vi: 'ĐỐI TÁC' },
  'partners.academicTitle': { en: 'ACADEMIC & INDUSTRY PARTNERS', zh: '学术与产业合作伙伴', vi: 'ĐỐI TÁC HỌC THUẬT & DOANH NGHIỆP' },

  // Programs
  'programs.heroTitle': { en: 'OUR PROGRAMS', zh: '我们的课程项目', vi: 'CHƯƠNG TRÌNH CỦA CHÚNG TÔI' },
  'programs.marquee': {
    en: 'FUTURE-READY GLOBAL ASIAN LEADERS',
    zh: '面向未来的全球亚洲领袖',
    vi: 'LÃNH ĐẠO CHÂU Á TOÀN CẦU SẴN SÀNG CHO TƯƠNG LAI',
  },
  'programs.eyebrow': { en: 'Executive Education', zh: '高管教育', vi: 'Đào tạo lãnh đạo' },
  'programs.title': { en: 'FLAGSHIP PROGRAMS', zh: '旗舰课程项目', vi: 'CHƯƠNG TRÌNH TRỌNG ĐIỂM' },
  'programs.lead': {
    en: 'Each program blends global academic insights with practical Asian business wisdom.',
    zh: '每一项课程都融合全球学术洞察与务实的亚洲商业智慧。',
    vi: 'Mỗi chương trình đều kết hợp sâu sắc tri thức học thuật toàn cầu với kinh nghiệm kinh doanh thực tiễn tại châu Á.',
  },
  'programs.filterAll': { en: 'All Programs', zh: '全部课程', vi: 'Tất cả' },
  'programs.filterPublic': { en: 'Public Sector', zh: '公共治理与市长', vi: 'Khu vực công' },
  'programs.filterAiCeo': { en: 'CEO & AI Strategy', zh: 'CEO 与 AI 转型', vi: 'CEO & Chuyển đổi AI' },
  'programs.filterMasterclass': { en: 'Masterclasses', zh: '大师课系列', vi: 'Chuỗi Masterclass' },
  'programs.searchPlaceholder': { en: 'Search programs...', zh: '搜索课程名称或对象...', vi: 'Tìm kiếm chương trình...' },
  'programs.requestDetails': { en: 'Request Program Details', zh: '获取课程详情', vi: 'Yêu cầu thông tin chi tiết' },
  'programs.audienceLabel': { en: 'Audience', zh: '面向人群', vi: 'Đối tượng' },
  'programs.durationLabel': { en: 'Duration', zh: '学制周期', vi: 'Thời lượng' },
  'programs.formatLabel': { en: 'Format', zh: '授课形式', vi: 'Hình thức' },
  'programs.empty': {
    en: 'No programs match your current filter. Try resetting your search.',
    zh: '未找到符合条件的课程，请尝试清除筛选条件。',
    vi: 'Không tìm thấy chương trình phù hợp. Vui lòng thử đặt lại bộ lọc.',
  },
  'programs.whoTitle': { en: 'WHO SHOULD ATTEND', zh: '适合参与人群', vi: 'ĐỐI TƯỢNG THAM DỰ' },
  'programs.whoLead': {
    en: 'The rising generation of CEOs, founders, and public sector leaders who seek to grow, scale, and lead with impact.',
    zh: '致力于实现企业跃升、规模化成长并创造持久影响力的CEO、创始人及公共部门新一代领袖。',
    vi: 'Thế hệ CEO, nhà sáng lập và lãnh đạo khu vực công đang vươn lên, mong muốn mở rộng quy mô và dẫn dắt tạo tác động.',
  },
  'programs.coreGroups': { en: 'Our Core Learner Groups', zh: '核心学员群体', vi: 'Nhóm học viên trọng tâm' },
  'programs.becomeTitle': { en: 'Become a global-ready leader', zh: '成为具备全球胜任力的领袖', vi: 'Trở thành nhà lãnh đạo sẵn sàng toàn cầu' },
  'programs.becomeSub': {
    en: 'Join a new generation shaping the future of Asia.',
    zh: '与塑造亚洲未来的新一代领袖同行。',
    vi: 'Gia nhập thế hệ mới đang kiến tạo tương lai châu Á.',
  },
  'programs.joinNetwork': { en: 'Join the SGLC Network', zh: '加入 SGLC 领袖网络', vi: 'Gia nhập mạng lưới SGLC' },
  'programs.resetFilter': { en: 'Reset filters', zh: '重置筛选', vi: 'Đặt lại bộ lọc' },

  // Insights
  'insights.eyebrow': { en: 'Latest', zh: '最新动态', vi: 'Mới nhất' },
  'insights.title': { en: 'Insights and Media', zh: '洞察与媒体', vi: 'Tin tức & Truyền thông' },
  'insights.lead': {
    en: 'Ideas, collaborations, research briefings, and leadership gatherings across Singapore, Vietnam, and the wider region.',
    zh: '汇聚新加坡、越南及亚太区域的思想洞察、合作动态、研究报告与高端论坛纪要。',
    vi: 'Các ý tưởng, hợp tác quốc tế, báo cáo nghiên cứu và sự kiện lãnh đạo tại Singapore, Việt Nam và khu vực.',
  },
  'insights.all': { en: 'All', zh: '全部', vi: 'Tất cả' },
  'insights.news': { en: 'News', zh: '动态资讯', vi: 'Tin tức' },
  'insights.event': { en: 'Events', zh: '活动纪要', vi: 'Sự kiện' },
  'insights.research': { en: 'Research', zh: '深度研究', vi: 'Nghiên cứu' },
  'insights.readMore': { en: 'Read More', zh: '阅读全文', vi: 'Đọc thêm' },
  'insights.viewAll': { en: 'View all insights', zh: '查看全部文章', vi: 'Xem tất cả bài viết' },
  'insights.back': { en: 'Back to all insights', zh: '返回列表', vi: 'Quay lại danh sách' },
  'insights.prev': { en: 'Previous article', zh: '上一篇', vi: 'Bài trước' },
  'insights.next': { en: 'Next article', zh: '下一篇', vi: 'Bài tiếp theo' },
  'insights.originalNotice': {
    en: 'Full article body is published in the original English edition.',
    zh: '完整正文保留官方英文原稿，以上为中文摘要与导读。',
    vi: 'Nội dung chi tiết được hiển thị theo bản gốc tiếng Anh từ SGLC.',
  },

  // Contact & FAQ
  'contact.eyebrow': { en: 'Get in touch', zh: '联系我们', vi: 'Kết nối với chúng tôi' },
  'contact.title': { en: 'Let’s start a conversation', zh: '开启合作与对话', vi: 'Hãy bắt đầu cuộc trò chuyện' },
  'contact.lead': {
    en: 'Questions about a flagship program, institutional partnership, custom corporate track, or speaking opportunity? Our Singapore & Vietnam team is ready to help.',
    zh: '如对旗舰课程、机构合作、企业定制项目或演讲邀请有疑问，欢迎联系我们的新加坡与越南团队。',
    vi: 'Bạn có câu hỏi về chương trình trọng điểm, hợp tác tổ chức, đào tạo doanh nghiệp thiết kế riêng hay cơ hội diễn giả? Đội ngũ tại Singapore và Việt Nam luôn sẵn sàng hỗ trợ.',
  },
  'contact.infoTitle': { en: 'Official Channels', zh: '官方联络渠道', vi: 'Kênh liên hệ chính thức' },
  'contact.hubsLabel': { en: 'Regional Presence', zh: '区域布局', vi: 'Hiện diện khu vực' },
  'contact.hubsValue': { en: 'Singapore & Ho Chi Minh City / Hanoi, Vietnam', zh: '新加坡及越南（胡志明市 / 河内）', vi: 'Singapore & TP. Hồ Chí Minh / Hà Nội, Việt Nam' },
  'contact.emailLabel': { en: 'Program Inquiries', zh: '课程咨询邮箱', vi: 'Email tư vấn chương trình' },
  'contact.linkedinLabel': { en: 'Official Community', zh: '官方社区', vi: 'Cộng đồng chính thức' },
  'contact.formTitle': { en: 'Send us a message', zh: '在线留言', vi: 'Gửi tin nhắn cho chúng tôi' },
  'contact.formLead': { en: 'Fields marked with * are required.', zh: '标有 * 的为必填项。', vi: 'Các trường có dấu * là bắt buộc.' },
  'contact.name': { en: 'Full name', zh: '姓名', vi: 'Họ và tên' },
  'contact.email': { en: 'Email address', zh: '电子邮箱', vi: 'Địa chỉ email' },
  'contact.company': { en: 'Company / Position', zh: '机构 / 职务', vi: 'Công ty / Chức vụ' },
  'contact.phone': { en: 'Phone (optional)', zh: '联系电话（选填）', vi: 'Số điện thoại (tùy chọn)' },
  'contact.message': { en: 'How can we help?', zh: '请简要说明您的需求', vi: 'Chúng tôi có thể hỗ trợ gì?' },
  'contact.consent': {
    en: 'I agree to be contacted by the SGLC team regarding my inquiry.',
    zh: '我同意 SGLC 团队就本次咨询与我联系。',
    vi: 'Tôi đồng ý để đội ngũ SGLC liên hệ lại về yêu cầu này.',
  },
  'contact.send': { en: 'Send message', zh: '提交咨询', vi: 'Gửi yêu cầu' },
  'contact.sendAnother': { en: 'Send another message', zh: '发送新留言', vi: 'Gửi tin nhắn khác' },
  'contact.directMail': { en: 'Or email directly', zh: '或直接发送邮件', vi: 'Hoặc gửi email trực tiếp' },
  'contact.faqTitle': { en: 'Frequently Asked Questions', zh: '常见问题', vi: 'Câu hỏi thường gặp' },
  'contact.faqLead': {
    en: 'Key details on admissions, program languages, schedules, and custom executive collaborations.',
    zh: '关于招生对象、授课语言、课程安排与企业定制合作的常见说明。',
    vi: 'Thông tin quan trọng về tuyển sinh, ngôn ngữ giảng dạy, lịch học và hợp tác doanh nghiệp.',
  },

  // Join Network Page
  'join.eyebrow': { en: 'Community', zh: '社群网络', vi: 'Cộng đồng' },
  'join.title': { en: 'Join the SGLC Network', zh: '加入 SGLC 网络', vi: 'Tham gia mạng lưới SGLC' },
  'join.lead': {
    en: 'A simple way to stay connected with SGLC. Leave your details and we will share upcoming executive programs, forums, and gatherings.',
    zh: '与 SGLC 保持联系的简单方式。留下您的信息，我们将及时分享即将推出的课程与活动。',
    vi: 'Cách đơn giản để kết nối cùng SGLC. Để lại thông tin của bạn để nhận cập nhật về các chương trình và sự kiện sắp tới.',
  },
  'join.note': {
    en: 'Submissions are saved locally in this preview and appear under Admin preview.',
    zh: '提交内容将保存在本地预览中，并同步显示在“后台预览”的表单记录中。',
    vi: 'Thông tin được lưu cục bộ trong bản xem trước và hiển thị trong mục Xem trước quản trị.',
  },

  // Admin CMS Preview
  'admin.title': { en: 'Content management', zh: '内容管理', vi: 'Quản lý nội dung' },
  'admin.cms': { en: 'SGLC CMS', zh: 'SGLC 内容管理', vi: 'SGLC CMS' },
  'admin.banner': {
    en: 'Internal preview only — no login link is exposed in visitor navigation.',
    zh: '仅供内部预览 — 访客导航栏不会显示登录入口。',
    vi: 'Chỉ dành cho xem trước nội bộ — không hiển thị nút đăng nhập trên thanh điều hướng.',
  },
  'admin.content': { en: 'Content', zh: '内容', vi: 'Nội dung' },
  'admin.records': { en: 'Form records', zh: '表单记录', vi: 'Bản ghi biểu mẫu' },
  'admin.settings': { en: 'Settings', zh: '设置', vi: 'Cài đặt' },
  'admin.post': { en: 'Title', zh: '标题', vi: 'Tiêu đề' },
  'admin.type': { en: 'Type', zh: '类型', vi: 'Loại' },
  'admin.date': { en: 'Date', zh: '日期', vi: 'Ngày' },
  'admin.status': { en: 'Status', zh: '状态', vi: 'Trạng thái' },
  'admin.published': { en: 'Published', zh: '已发布', vi: 'Đã đăng' },
  'admin.noRecords': {
    en: 'No form submissions saved yet in this browser. Submit an inquiry on Contact, Join, or the program modal to see it here.',
    zh: '当前浏览器暂无提交记录。在“联系我们”、“加入网络”或课程弹窗提交后将在此显示。',
    vi: 'Chưa có bản ghi nào trong trình duyệt này. Hãy gửi biểu mẫu tại Liên hệ, Tham gia hoặc cửa sổ chương trình để xem tại đây.',
  },
  'admin.clearRecords': { en: 'Clear local records', zh: '清空本地记录', vi: 'Xóa bản ghi cục bộ' },
  'admin.settingsLead': {
    en: 'Configure the notification email and floating chat links (WhatsApp / Zalo) stored in your browser.',
    zh: '在此配置通知邮箱与浮动聊天按钮链接（WhatsApp / Zalo），保存于当前浏览器。',
    vi: 'Cấu hình email thông báo và liên kết chat nổi (WhatsApp / Zalo) được lưu trên trình duyệt của bạn.',
  },
  'admin.email': { en: 'Notification email', zh: '通知邮箱', vi: 'Email nhận thông báo' },
  'admin.whatsapp': { en: 'WhatsApp link', zh: 'WhatsApp 链接', vi: 'Liên kết WhatsApp' },
  'admin.zalo': { en: 'Zalo link (leave blank to hide)', zh: 'Zalo 链接（留空则隐藏）', vi: 'Liên kết Zalo (để trống để ẩn)' },
  'admin.save': { en: 'Save settings', zh: '保存设置', vi: 'Lưu cài đặt' },
  'admin.saved': { en: 'Settings saved locally.', zh: '设置已保存至本地。', vi: 'Đã lưu cài đặt cục bộ.' },
  'admin.invalidUrl': { en: 'Use a valid https:// link or leave blank.', zh: '请输入有效的 https:// 链接或留空。', vi: 'Vui lòng nhập đường dẫn https:// hợp lệ hoặc để trống.' },

  // Chat Toast
  'chat.waUnconfigured': {
    en: 'Configure your WhatsApp link under Admin preview or send a message directly.',
    zh: '可在“后台预览”配置 WhatsApp 链接，或直接提交咨询表单。',
    vi: 'Bạn có thể cấu hình liên kết WhatsApp trong mục Xem trước quản trị hoặc gửi yêu cầu trực tiếp.',
  },

  // Modals & Validation
  'modal.programTitle': { en: 'Request Program Details', zh: '获取课程详情与简章', vi: 'Yêu cầu thông tin chương trình' },
  'modal.programLead': {
    en: 'Leave your contact information and we will send the brochure, cohort dates, and tuition details.',
    zh: '填写您的联系信息，我们将为您发送课程手册、开班日程与学费说明。',
    vi: 'Để lại thông tin liên hệ, chúng tôi sẽ gửi tài liệu giới thiệu, lịch khai giảng và học phí chi tiết.',
  },
  'modal.networkTitle': { en: 'Join the SGLC Network', zh: '加入 SGLC 领袖网络', vi: 'Gia nhập mạng lưới SGLC' },
  'modal.networkLead': {
    en: 'Connect with ASEAN executives, faculty, and alumni for upcoming forums and masterclasses.',
    zh: '连接东盟高管、导师学者与校友社群，及时获取论坛与大师课邀请。',
    vi: 'Kết nối cùng cộng đồng CEO, giảng viên và cựu học viên ASEAN để nhận thông tin diễn đàn và khóa học mới.',
  },
  'modal.programSelect': { en: 'Program of interest', zh: '意向课程', vi: 'Chương trình quan tâm' },
  'modal.submit': { en: 'Submit request', zh: '提交申请', vi: 'Gửi đăng ký' },
  'modal.close': { en: 'Close', zh: '关闭', vi: 'Đóng' },
  'modal.successTitle': { en: 'Thank you for reaching out', zh: '已收到您的请求', vi: 'Cảm ơn bạn đã liên hệ' },
  'modal.successText': {
    en: 'Your inquiry has been saved locally in this preview. For immediate brochure delivery, you can also open a pre-filled email directly to our program team.',
    zh: '您的信息已在本站成功登记。如需立即联系招生团队获取简章，也可点击下方按钮直接发送预填邮件。',
    vi: 'Thông tin của bạn đã được lưu thành công trong phiên xem trước này. Để nhận tài liệu nhanh nhất, bạn cũng có thể gửi email trực tiếp tới bộ phận tuyển sinh.',
  },
  'modal.openMail': { en: 'Open Email to SGLC Team', zh: '向 SGLC 团队发送邮件', vi: 'Gửi email trực tiếp tới SGLC' },

  'err.name': { en: 'Please enter your full name (at least 2 characters).', zh: '请输入姓名（至少 2 个字符）。', vi: 'Vui lòng nhập họ tên (ít nhất 2 ký tự).' },
  'err.email': { en: 'Please enter a valid email address.', zh: '请输入有效的电子邮箱地址。', vi: 'Vui lòng nhập địa chỉ email hợp lệ.' },
  'err.message': { en: 'Please enter a short message (at least 8 characters).', zh: '请输入咨询内容（至少 8 个字符）。', vi: 'Vui lòng nhập nội dung (ít nhất 8 ký tự).' },
  'err.consent': { en: 'Please confirm your consent to be contacted.', zh: '请勾选同意联系选项。', vi: 'Vui lòng xác nhận đồng ý để SGLC liên hệ.' },

  // CTA Band
  'cta.title': { en: 'Lead Globally, Act Locally', zh: '放眼全球，立足本土', vi: 'Lãnh đạo Toàn cầu, Hành động Địa phương' },
  'cta.sub': {
    en: 'Connect with Singapore and ASEAN’s next generation of transformative executives, founders, and public leaders.',
    zh: '与新加坡及东盟新一代具有变革精神的企业领袖、创始人与公共管理者同行。',
    vi: 'Kết nối với thế hệ lãnh đạo doanh nghiệp, nhà sáng lập và lãnh đạo khu vực công tiếp theo của Singapore và ASEAN.',
  },
  'cta.enroll': { en: 'Request Program Details', zh: '咨询课程项目', vi: 'Yêu cầu thông tin' },

  // Legal
  'legal.eyebrow': { en: 'Governance & Policies', zh: '治理与政策', vi: 'Quản trị & Chính sách' },
  'legal.termsTab': { en: 'Terms and Conditions', zh: '条款与细则', vi: 'Điều khoản và Điều kiện' },
  'legal.privacyTab': { en: 'Privacy Policy', zh: '隐私政策', vi: 'Chính sách Bảo mật' },

  // Footer
  'footer.rights': {
    en: 'Stamford Global Leadership Center',
    zh: '斯坦福全球领导力中心（Stamford Global Leadership Center）',
    vi: 'Trung tâm Lãnh đạo Toàn cầu Stamford',
  },
  'footer.terms': { en: 'Terms and Conditions', zh: '条款与细则', vi: 'Điều khoản và Điều kiện' },
  'footer.privacy': { en: 'Privacy Policy', zh: '隐私政策', vi: 'Chính sách Bảo mật' },
  'footer.contact': { en: 'Contact', zh: '联系我们', vi: 'Liên hệ' },
  'footer.faq': { en: 'FAQs', zh: '常见问题', vi: 'Hỏi đáp' },
  'footer.admin': { en: 'Admin preview', zh: '后台预览', vi: 'Xem trước quản trị' },
};

export function tr(key: string, lang: Lang): string {
  const entry = UI_COPY[key];
  if (!entry) return key;
  return entry[lang] || entry.en;
}
