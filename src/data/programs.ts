import type { LocalizedText, ProgramItem } from '../types';

export const FLAGSHIP_PROGRAMS: ProgramItem[] = [
  {
    id: 'mayor-basic',
    code: '01',
    category: 'public',
    title: {
      en: 'Vietnam – Singapore Mayor Global Leadership Executive Program – Basic',
      zh: '越新市长全球领导力高管项目（基础班）',
      vi: 'Chương trình Lãnh đạo Toàn cầu dành cho Thị trưởng Việt Nam – Singapore – Cơ bản',
    },
    summary: {
      en: 'Foundational executive immersion connecting Vietnamese municipal leaders with Singapore’s public governance, urban planning, and digital service standards.',
      zh: '面向越南地方治理核心管理者的基础研习项目，系统借鉴新加坡公共治理、城市规划与数字政务最佳实践。',
      vi: 'Chương trình nền tảng kết nối lãnh đạo đô thị Việt Nam với chuẩn mực quản trị công, quy hoạch đô thị và dịch vụ số của Singapore.',
    },
    audience: {
      en: 'Municipal & Provincial Leaders, Public Sector Directors',
      zh: '市级及省级政府领导、公共部门负责人',
      vi: 'Lãnh đạo địa phương, Giám đốc các sở ngành công',
    },
    duration: { en: 'Executive Cohort', zh: '高管集训班', vi: 'Khóa điều hành' },
    format: { en: 'In-Person Immersion', zh: '线下沉浸式研习', vi: 'Thực địa trực tiếp' },
    location: { en: 'Singapore & Vietnam', zh: '新加坡与越南', vi: 'Singapore & Việt Nam' },
    highlights: {
      en: ['Public governance & institutional trust', 'Smart city & sustainable urban frameworks', 'Dialogue with Singapore policy practitioners'],
      zh: ['公共治理与制度信任建设', '智慧城市与可持续城市规划框架', '与新加坡政策实务专家面对面交流'],
      vi: ['Quản trị công và niềm tin thể chế', 'Khung đô thị thông minh và phát triển bền vững', 'Đối thoại trực tiếp với chuyên gia chính sách Singapore'],
    },
    officialMailSubject: 'Request for Vietnam – Singapore Mayor Global Leadership Executive Program - Basic',
  },
  {
    id: 'mayor-advanced',
    code: '02',
    category: 'public',
    title: {
      en: 'Vietnam – Singapore Mayor Global Leadership Executive Program – Advanced',
      zh: '越新市长全球领导力高管项目（进阶班）',
      vi: 'Chương trình Lãnh đạo Toàn cầu dành cho Thị trưởng Việt Nam – Singapore – Nâng cao',
    },
    summary: {
      en: 'Strategic policy lab equipping senior civic leaders to attract international capital, steward green-digital transitions, and build globally competitive cities.',
      zh: '高阶政策共创实验室，助力资深地方主政者统筹国际资本引入、绿色数字化转型与城市全球竞争力打造。',
      vi: 'Phòng thí nghiệm chiến lược giúp lãnh đạo cấp cao thu hút vốn quốc tế, dẫn dắt chuyển đổi xanh – số và xây dựng đô thị cạnh tranh toàn cầu.',
    },
    audience: {
      en: 'Senior Mayors, Deputy Chairpersons & Policy Makers',
      zh: '高级市长、副职领导与核心政策制定者',
      vi: 'Thị trưởng, Phó Chủ tịch UBND & Nhà hoạch định chính sách cấp cao',
    },
    duration: { en: 'Advanced Cohort', zh: '高阶研修班', vi: 'Khóa nâng cao' },
    format: { en: 'Policy Lab & Field Visits', zh: '政策实验室与实地参访', vi: 'Policy Lab & Thực địa' },
    location: { en: 'Singapore & Vietnam', zh: '新加坡与越南', vi: 'Singapore & Việt Nam' },
    highlights: {
      en: ['Cross-border investment & PPP governance', 'Data infrastructure & AI-enabled public services', 'Applied regional transformation roadmap'],
      zh: ['跨境投资与公私合作（PPP）治理', '数据基础设施与 AI 赋能政务服务', '区域转型落地路线图设计'],
      vi: ['Thu hút đầu tư xuyên biên giới và quản trị PPP', 'Hạ tầng dữ liệu và dịch vụ công ứng dụng AI', 'Lộ trình chuyển đổi địa phương khả thi'],
    },
    officialMailSubject: 'Request for Vietnam – Singapore Mayor Global Leadership Executive Program - Advanced',
  },
  {
    id: 'global-ceo-ai',
    code: '03',
    category: 'ai-ceo',
    title: {
      en: 'Vietnam Global CEO – AI Future Fit to Win',
      zh: '越南全球 CEO 领航项目——AI 赋能决胜未来',
      vi: 'Vietnam Global CEO – Sẵn sàng AI để Bứt phá Toàn cầu',
    },
    summary: {
      en: 'Flagship leadership track for enterprise CEOs scaling beyond domestic borders through AI-driven strategy, governance, and global brand positioning.',
      zh: '面向立志出海的领军企业 CEO 的旗舰项目，以 AI 战略、公司治理与全球品牌定位驱动跨国竞争优势。',
      vi: 'Chương trình trọng điểm dành cho CEO doanh nghiệp vươn ra quốc tế thông qua chiến lược AI, quản trị hiện đại và định vị thương hiệu toàn cầu.',
    },
    audience: {
      en: 'CEOs & Founders of Top Asian Enterprises',
      zh: '亚洲领军企业 CEO 与创始人',
      vi: 'CEO & Nhà sáng lập các doanh nghiệp hàng đầu châu Á',
    },
    duration: { en: 'Modular Executive Track', zh: '模块化高管课程', vi: 'Lộ trình mô-đun' },
    format: { en: 'Hybrid & Singapore Immersion', zh: '混合式 + 新加坡沉浸营', vi: 'Kết hợp & Thực địa Singapore' },
    location: { en: 'Singapore & Vietnam', zh: '新加坡与越南', vi: 'Singapore & Việt Nam' },
    highlights: {
      en: ['Enterprise AI strategy & board-level governance', 'GLOCAL market expansion across ASEAN', 'Peer mentoring with global executives'],
      zh: ['企业级 AI 战略与董事会治理', '面向东盟的 GLOCAL 市场扩张路径', '与全球高管同行者的导师共学'],
      vi: ['Chiến lược AI doanh nghiệp và quản trị hội đồng', 'Mở rộng thị trường GLOCAL khắp ASEAN', 'Cố vấn ngang hàng cùng lãnh đạo toàn cầu'],
    },
    officialMailSubject: 'Request for Vietnam Global CEO - AI Future Fit to Win',
  },
  {
    id: 'sme-ceo-ai',
    code: '04',
    category: 'ai-ceo',
    title: {
      en: 'Vietnam SME CEO – AI Transformation for Growth',
      zh: '越南中小企业 CEO 项目——AI 转型驱动增长',
      vi: 'Vietnam SME CEO – Chuyển đổi AI để Tăng trưởng',
    },
    summary: {
      en: 'Action-focused transformation program turning AI tools and data workflows into measurable revenue growth, productivity gains, and operational resilience for SMEs.',
      zh: '以成果为导向的转型项目，帮助中小企业将 AI 工具与数据流程转化为可衡量的营收增长、效率跃升与经营韧性。',
      vi: 'Chương trình thực chiến giúp SME biến công cụ AI và quy trình dữ liệu thành tăng trưởng doanh thu, năng suất và sức bền vận hành rõ rệt.',
    },
    audience: {
      en: 'SME Founders & Second-Generation Business Leaders',
      zh: '中小企业创始人与家族企业二代接班人',
      vi: 'Nhà sáng lập SME & Thế hệ kế thừa doanh nghiệp gia đình',
    },
    duration: { en: 'Applied Living Lab', zh: '实战共创营', vi: 'Phòng lab thực chiến' },
    format: { en: 'Hybrid Workshops', zh: '混合式工作坊', vi: 'Workshop kết hợp' },
    location: { en: 'Vietnam & Singapore', zh: '越南与新加坡', vi: 'Việt Nam & Singapore' },
    highlights: {
      en: ['Practical AI workflows for sales & operations', 'Cost-disciplined technology roadmapping', 'Real company case clinics with SGLC faculty'],
      zh: ['销售与运营场景的 AI 落地工作流', '严控成本的渐进式科技路线图', 'SGLC 导师主持的真实企业案例诊所'],
      vi: ['Quy trình AI ứng dụng ngay cho kinh doanh & vận hành', 'Lộ trình công nghệ tối ưu chi phí', 'Phiên tư vấn ca bệnh doanh nghiệp cùng giảng viên SGLC'],
    },
    officialMailSubject: 'Request for Vietnam SME CEO - AI Transformation for Growth',
  },
  {
    id: 'ai-brand-marketing',
    code: '05',
    category: 'ai-ceo',
    title: {
      en: 'AI for Brand Management & Marketing',
      zh: 'AI 赋能品牌管理与市场营销',
      vi: 'Ứng dụng AI trong Quản trị Thương hiệu & Marketing',
    },
    summary: {
      en: 'Bridges SGLC’s global brand-building heritage with agentic commerce and generative AI workflows for CMOs, brand directors, and commercial leaders.',
      zh: '融合 SGLC 的全球品牌塑造积淀与智能体商业（Agentic Commerce）、生成式 AI 工作流，赋能 CMO 与品牌总监。',
      vi: 'Kết nối di sản xây dựng thương hiệu toàn cầu của SGLC với thương mại tác tử (Agentic Commerce) và AI tạo sinh cho CMO và giám đốc thương hiệu.',
    },
    audience: {
      en: 'CMOs, Brand Leaders & Growth Executives',
      zh: 'CMO、品牌负责人与商业增长高管',
      vi: 'CMO, Lãnh đạo Thương hiệu & Quản lý Tăng trưởng',
    },
    duration: { en: 'Intensive Executive Program', zh: '高管强化课程', vi: 'Khóa chuyên sâu' },
    format: { en: 'Interactive Studio', zh: '互动式实战坊', vi: 'Studio tương tác' },
    location: { en: 'Singapore & Vietnam', zh: '新加坡与越南', vi: 'Singapore & Việt Nam' },
    highlights: {
      en: ['Brand equity & storytelling in the AI era', 'Preparing brands for Agentic Commerce discovery', 'Measuring marketing ROI with intelligent analytics'],
      zh: ['AI 时代的品牌资产与全球叙事', '面向智能体商业时代的品牌发现策略', '以智能分析衡量营销投资回报'],
      vi: ['Tài sản thương hiệu và kể chuyện trong kỷ nguyên AI', 'Định vị thương hiệu cho kỷ nguyên Agentic Commerce', 'Đo lường ROI tiếp thị bằng phân tích thông minh'],
    },
    officialMailSubject: 'Request for AI for Brand Management & Marketing',
  },
  {
    id: 'gen-ai-masterclass',
    code: '06',
    category: 'masterclass',
    title: {
      en: 'Stamford Global Generative AI Masterclass',
      zh: '斯坦福全球生成式 AI 大师课',
      vi: 'Lớp học Chuyên sâu Toàn cầu về AI Tạo sinh (GenAI)',
    },
    summary: {
      en: 'Executive masterclass moving leaders from “using AI” to “mastering AI” — covering sovereignty, cybersecurity, workforce readiness, and responsible deployment.',
      zh: '助力管理者从“使用 AI”跃升至“驾驭 AI”，系统覆盖 AI 主权、网络安全、组织能力重塑与负责任部署。',
      vi: 'Khóa masterclass giúp nhà lãnh đạo chuyển từ “sử dụng AI” sang “làm chủ AI” — bao gồm chủ quyền AI, an ninh mạng, nhân lực số và triển khai có trách nhiệm.',
    },
    audience: {
      en: 'Senior Executives, Tech & Transformation Leads',
      zh: '高层管理者、技术与数字化转型负责人',
      vi: 'Lãnh đạo cấp cao, Giám đốc Công nghệ & Chuyển đổi',
    },
    duration: { en: 'Executive Masterclass', zh: '高管大师课', vi: 'Masterclass chuyên sâu' },
    format: { en: 'In-Person / Live Virtual', zh: '线下 / 线上直播互动', vi: 'Trực tiếp / Trực tuyến' },
    location: { en: 'Singapore & Regional Hubs', zh: '新加坡及区域中心', vi: 'Singapore & Khu vực' },
    highlights: {
      en: ['Enterprise GenAI architectures & guardrails', 'ISO-aligned ethics & responsible AI governance', 'Hands-on executive prompting & workflow lab'],
      zh: ['企业级生成式 AI 架构与安全护栏', '对齐 ISO 标准的伦理与负责任 AI 治理', '高管提示词与工作流实操实验室'],
      vi: ['Kiến trúc GenAI doanh nghiệp và rào chắn an toàn', 'Quản trị AI đạo đức theo chuẩn quốc tế ISO', 'Thực hành ứng dụng trực tiếp vào công việc điều hành'],
    },
    officialMailSubject: 'Request for Stamford Global Generative AI Masterclass',
  },
  {
    id: 'ifc-masterclass',
    code: '07',
    category: 'masterclass',
    title: {
      en: 'Vietnam IFC Executive Masterclass Series',
      zh: '越南国际金融中心（IFC）高管大师课系列',
      vi: 'Chuỗi Masterclass Điều hành Trung tâm Tài chính Quốc tế Việt Nam (IFC)',
    },
    summary: {
      en: 'Specialized executive series addressing digital finance, regulatory architecture, cross-border capital flows, and Singapore-style financial hub governance.',
      zh: '聚焦数字金融、监管架构、跨境资本流动及新加坡国际金融中心治理经验的专题高管系列课程。',
      vi: 'Chuỗi chuyên đề cấp cao về tài chính số, khung pháp lý, dòng vốn xuyên biên giới và kinh nghiệm quản trị trung tâm tài chính chuẩn Singapore.',
    },
    audience: {
      en: 'Financial Executives, Regulators & Institutional Investors',
      zh: '金融机构高管、监管代表与机构投资者',
      vi: 'Lãnh đạo tài chính, Cơ quan quản lý & Nhà đầu tư tổ chức',
    },
    duration: { en: 'Executive Series', zh: '系列大师课', vi: 'Chuỗi chuyên đề' },
    format: { en: 'Forum & Roundtable', zh: '专题论坛与圆桌研习', vi: 'Diễn đàn & Bàn tròn' },
    location: { en: 'Singapore & Ho Chi Minh City', zh: '新加坡与胡志明市', vi: 'Singapore & TP. HCM' },
    highlights: {
      en: ['Digital finance, fintech & tokenized infrastructure', 'Regulatory sandboxes & investor confidence', 'Comparative lessons from Singapore’s IFC journey'],
      zh: ['数字金融、金融科技与代币化基础设施', '监管沙盒与国际投资者信心构建', '新加坡金融中心建设经验对标'],
      vi: ['Tài chính số, fintech và hạ tầng tài sản số', 'Cơ chế sandbox và củng cố niềm tin nhà đầu tư', 'Bài học đối sánh từ hành trình IFC Singapore'],
    },
    officialMailSubject: 'Request for Vietnam IFC Executive Masterclass Series',
  },
  {
    id: 'sme-csuite-series',
    code: '08',
    category: 'masterclass',
    title: {
      en: 'AI for SME C-Suite Masterclass Series',
      zh: '面向中小企业 C-Suite 的 AI 高管大师课系列',
      vi: 'Chuỗi Masterclass AI dành cho Đội ngũ C-Suite Doanh nghiệp SME',
    },
    summary: {
      en: 'Focused sessions designed for the entire leadership bench — CFO, COO, CMO, and CHRO — to align operations, finance, marketing, and talent around practical AI.',
      zh: '专为 CFO、COO、CMO 与 CHRO 等高管团队打造的系列课程，推动运营、财务、营销与组织人才协同落地 AI。',
      vi: 'Các phiên học trọng tâm dành cho toàn bộ ban điều hành — CFO, COO, CMO, CHRO — đồng bộ vận hành, tài chính, marketing và nhân sự xoay quanh AI thực tiễn.',
    },
    audience: {
      en: 'C-Suite Teams & Functional Heads of SMEs',
      zh: '中小企业 C-Suite 团队与职能部门负责人',
      vi: 'Ban điều hành C-Suite & Trưởng bộ phận SME',
    },
    duration: { en: 'Focused Multi-Session', zh: '多场次专题系列', vi: 'Nhiều phiên chuyên sâu' },
    format: { en: 'Team-Based Executive Track', zh: '团队协同式高管课程', vi: 'Đào tạo theo nhóm lãnh đạo' },
    location: { en: 'Vietnam & Singapore', zh: '越南与新加坡', vi: 'Việt Nam & Singapore' },
    highlights: {
      en: ['Cross-functional AI adoption blueprint', 'Workforce upskilling & change management', 'Quick-win pilot selection for 90-day impact'],
      zh: ['跨部门协同的 AI 采纳蓝图', '团队技能升级与变革管理', '面向 90 天成效的速赢试点选择'],
      vi: ['Bản thiết kế ứng dụng AI liên phòng ban', 'Nâng cao kỹ năng nhân lực và quản trị thay đổi', 'Lựa chọn dự án thí điểm tạo tác động trong 90 ngày'],
    },
    officialMailSubject: 'Request for AI for SME C-Suite Masterclass Series',
  },
];

export const CORE_LEARNER_GROUPS: { title: LocalizedText; desc: LocalizedText }[] = [
  {
    title: {
      en: 'CEOs & Founders of Top Companies in Asia',
      zh: '亚洲领军企业 CEO 与创始人',
      vi: 'CEO & Nhà sáng lập các công ty hàng đầu châu Á',
    },
    desc: {
      en: 'Scaling established market leaders across ASEAN and global supply chains.',
      zh: '带领行业领军企业跨越周期、深耕东盟并布局全球价值链。',
      vi: 'Mở rộng các doanh nghiệp dẫn đầu thị trường ra khu vực ASEAN và chuỗi giá trị toàn cầu.',
    },
  },
  {
    title: {
      en: 'SME Founders',
      zh: '中小企业创始人',
      vi: 'Nhà sáng lập Doanh nghiệp SME',
    },
    desc: {
      en: 'Building institutional capability, technology readiness, and resilient growth engines.',
      zh: '夯实组织治理能力、技术就绪度与可持续增长引擎。',
      vi: 'Xây dựng năng lực quản trị bài bản, sẵn sàng công nghệ và động lực tăng trưởng bền vững.',
    },
  },
  {
    title: {
      en: 'Second-Generation Family Business Leaders',
      zh: '家族企业二代接班人',
      vi: 'Thế hệ Lãnh đạo Thứ hai của Doanh nghiệp Gia đình',
    },
    desc: {
      en: 'Bridging founding heritage with modern AI, brand, and global governance standards.',
      zh: '传承创业精神与家族底蕴，融合现代 AI、品牌与全球治理标准。',
      vi: 'Kết nối giá trị di sản gia đình với AI, thương hiệu hiện đại và chuẩn quản trị toàn cầu.',
    },
  },
  {
    title: {
      en: 'Government Leaders Preparing for the Next Era',
      zh: '面向新时代的政府与公共部门领袖',
      vi: 'Lãnh đạo Chính phủ chuẩn bị cho kỷ nguyên mới',
    },
    desc: {
      en: 'Advancing smart urban development, digital public services, and international cooperation.',
      zh: '推进智慧城市治理、数字公共服务及跨境创新合作。',
      vi: 'Thúc đẩy đô thị thông minh, dịch vụ công số và hợp tác quốc tế sâu rộng.',
    },
  },
];
