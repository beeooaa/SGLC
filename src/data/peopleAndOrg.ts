import type { BoardMember, FacultyMember, LocalizedText, MediaMention, PartnerItem } from '../types';

export interface DifferentiatorItem {
  num: string;
  title: LocalizedText;
  desc: LocalizedText;
}

export const DIFFERENTIATORS: DifferentiatorItem[] = [
  {
    num: '01',
    title: {
      en: 'Rooted in Vietnam & Asia',
      zh: '深耕越南与亚洲',
      vi: 'Gắn kết Việt Nam & Châu Á',
    },
    desc: {
      en: 'Built in Singapore & Vietnam — bringing world-class education to Asia, with deep understanding of Vietnamese and ASEAN business culture.',
      zh: '立足新加坡与越南，将世界一流教育引入亚洲，深刻洞察越南及东盟商业文化。',
      vi: 'Xây dựng tại Singapore & Việt Nam — mang nền giáo dục đẳng cấp thế giới đến châu Á với sự thấu hiểu sâu sắc văn hóa kinh doanh Việt Nam và ASEAN.',
    },
  },
  {
    num: '02',
    title: {
      en: 'Customized & Localized',
      zh: '定制化与本土化',
      vi: 'Tùy chỉnh & Bản địa hóa',
    },
    desc: {
      en: 'Global best-practice content shaped to Vietnamese and Asian cultural context — not generic global programmes.',
      zh: '拒绝千篇一律的通用课程，将全球最佳实践深度融入越南及亚洲本土语境。',
      vi: 'Nội dung thực tiễn tốt nhất toàn cầu được thiết kế phù hợp bối cảnh văn hóa Việt Nam và châu Á — không phải chương trình đại trà.',
    },
  },
  {
    num: '03',
    title: {
      en: 'Living Labs',
      zh: '实战共创实验室',
      vi: 'Phòng thí nghiệm Thực tiễn',
    },
    desc: {
      en: 'Real enterprise projects with tangible transformation results — not just certificates.',
      zh: '围绕真实企业课题开展实践共创，交付可衡量的转型成果，而不仅仅是一纸证书。',
      vi: 'Các dự án doanh nghiệp thực tế với kết quả chuyển đổi rõ rệt — không chỉ dừng lại ở chứng chỉ.',
    },
  },
  {
    num: '04',
    title: {
      en: 'Leader-Led',
      zh: '领袖亲授引领',
      vi: 'Dẫn dắt bởi Nhà lãnh đạo',
    },
    desc: {
      en: 'Vietnam’s and Asia’s top leaders as mentors, coaches and curriculum advisors.',
      zh: '由越南及亚洲顶尖商界与公共领袖亲自担任导师、教练及课程顾问。',
      vi: 'Những nhà lãnh đạo hàng đầu Việt Nam và châu Á trực tiếp đồng hành với vai trò cố vấn, huấn luyện viên và định hướng chương trình.',
    },
  },
  {
    num: '05',
    title: {
      en: 'Best-in-Class Institutions',
      zh: '顶尖学术与产业联动',
      vi: 'Tổ chức Hàng đầu',
    },
    desc: {
      en: 'Content from Top Academia and Industry Experts — delivered as one integrated programme.',
      zh: '融合顶尖学府与行业领军专家的智慧，打造体系化、一体化的高管培养项目。',
      vi: 'Nội dung từ các trường đại học hàng đầu và chuyên gia thực tiễn — tích hợp trong một chương trình thống nhất.',
    },
  },
  {
    num: '06',
    title: {
      en: 'Relationship-First',
      zh: '长期信任与社群生态',
      vi: 'Đặt Mối quan hệ lên Hàng đầu',
    },
    desc: {
      en: 'The network and community are the most enduring asset of every alumnus.',
      zh: '高信任度的领袖网络与校友社群，是每一位学员最长久的核心资产。',
      vi: 'Mạng lưới kết nối và cộng đồng là tài sản bền vững nhất của mỗi cựu học viên.',
    },
  },
];

export const BOARD_MEMBERS: BoardMember[] = [
  {
    id: 'vu-minh-khuong',
    name: 'Vu Minh Khuong',
    honorific: { en: 'Prof. Dr.', zh: '教授、博士', vi: 'GS. TS.' },
    tier: 'chair',
    image: '/assets/sglc/advisor1.png',
    role: {
      en: 'Professor in Practice at the Lee Kuan Yew School of Public Policy. Honorable Chair of the Advisory Board, SGLC.',
      zh: '新加坡国立大学李光耀公共政策学院实务教授；SGLC 顾问委员会荣誉主席。',
      vi: 'Giáo sư Thực hành tại Trường Chính sách Công Lý Quang Diệu. Chủ tịch Danh dự Hội đồng Cố vấn, SGLC.',
    },
    bio: {
      en: [
        'Dr. Vu Minh Khuong is a Professor in Practice at the Lee Kuan Yew School of Public Policy since 2006, specializing in economic growth, digital transformation, green transition, and ASEAN economic integration.',
        'With over 50 international publications, he is ranked among the top 2% of scientists worldwide and has extensive experience advising governments and multinational corporations on economic policy and transformative development. He holds a BA from Hanoi National University, and an MBA and PhD from Harvard University.',
      ],
      zh: [
        '武明姜博士自 2006 年起担任新加坡国立大学李光耀公共政策学院实务教授，专注经济增长、数字化转型、绿色转型与东盟经济一体化研究。',
        '已发表超过 50 篇国际学术论文，位列全球前 2% 科学家榜单，长期为多国政府与跨国企业提供经济政策与发展转型咨询。拥有河内国家大学学士学位及哈佛大学 MBA 与博士学位。',
      ],
      vi: [
        'TS. Vũ Minh Khương là Giáo sư Thực hành tại Trường Chính sách Công Lý Quang Diệu từ năm 2006, chuyên sâu về tăng trưởng kinh tế, chuyển đổi số, chuyển đổi xanh và hội nhập kinh tế ASEAN.',
        'Với hơn 50 công bố quốc tế, ông nằm trong top 2% nhà khoa học có ảnh hưởng nhất thế giới và giàu kinh nghiệm tư vấn chính sách cho chính phủ cùng các tập đoàn đa quốc gia. Ông có bằng Cử nhân tại Đại học Quốc gia Hà Nội, MBA và Tiến sĩ tại Đại học Harvard.',
      ],
    },
  },
  {
    id: 'edward-tay',
    name: 'Edward Tay',
    honorific: { en: 'Prof.', zh: '教授', vi: 'GS.' },
    tier: 'honorable',
    image: '/assets/sglc/advisor2.jpg',
    role: {
      en: 'Director, School of Computing Furnace; Adjunct Associate Professor at NUS School of Computing. Honorable Advisor of SGLC.',
      zh: '新加坡国立大学计算学院 Furnace 主任、兼职副教授；SGLC 荣誉顾问。',
      vi: 'Giám đốc School of Computing Furnace; Phó Giáo sư thỉnh giảng tại Trường Máy tính NUS. Cố vấn Danh dự, SGLC.',
    },
    bio: {
      en: [
        'He received his Honours degree from the School of Engineering in 1998 and has served as former CEO of Sistema Asia Capital, a top European venture capital, and in senior leadership at British Telecommunication & IBM. A seasoned venture capitalist with 4 deep tech unicorns and more than 100 investments in AI, digital economy and food tech, Prof. Tay founded his first startup as a NUS undergraduate and built more than 300 applications since.',
      ],
      zh: [
        '1998 年获新加坡国立大学工程学院荣誉学位，曾任欧洲顶级风投 Sistema Asia Capital 首席执行官，并任职于英国电信与 IBM 高管团队。深耕人工智能、数字经济与食品科技投资，参与培育 4 家硬科技独角兽及逾百项投资项目；本科期间即创办首家初创企业，累计打造超过 300 款应用。',
      ],
      vi: [
        'Ông tốt nghiệp danh dự ngành Kỹ thuật năm 1998, từng là CEO của quỹ đầu tư mạo hiểm châu Âu Sistema Asia Capital và giữ các vị trí lãnh đạo cấp cao tại British Telecommunication & IBM. Với 4 kỳ lân công nghệ sâu và hơn 100 thương vụ đầu tư vào AI, kinh tế số và công nghệ thực phẩm, GS. Tay khởi nghiệp từ khi còn là sinh viên NUS và đã xây dựng hơn 300 ứng dụng.',
      ],
    },
  },
  {
    id: 'dinh-xuan-anh-tuan',
    name: 'Dinh Xuan Anh Tuan',
    honorific: { en: 'Prof. Dr.', zh: '教授、博士', vi: 'GS. TS.' },
    tier: 'advisor',
    image: '/assets/sglc/advisor10.jpg',
    role: {
      en: 'Professor of Medicine and Head of the Clinical Physiology Unit at Cochin Hospital, University of Paris. Advisory Board Member, SGLC.',
      zh: '巴黎大学科尚医院医学教授、临床生理学主任；SGLC 顾问委员会成员。',
      vi: 'Giáo sư Y khoa và Trưởng đơn vị Sinh lý Lâm sàng, Bệnh viện Cochin, Đại học Paris. Thành viên Hội đồng Cố vấn, SGLC.',
    },
    bio: {
      en: [
        'A leading medical expert in respiratory physiology with extensive international academic and clinical experience in France and Europe. He currently serves as Professor of Medicine and Head of the Clinical Physiology Unit at Cochin Hospital, University of Paris.',
      ],
      zh: [
        '呼吸生理学领域知名医学专家，在法国及欧洲拥有丰富的国际学术与临床经验，现任巴黎大学科尚医院医学教授兼临床生理学科主任。',
      ],
      vi: [
        'Chuyên gia y khoa hàng đầu trong lĩnh vực sinh lý hô hấp với bề dày kinh nghiệm học thuật và lâm sàng tại Pháp và châu Âu. Hiện ông là Giáo sư Y khoa và Trưởng đơn vị Sinh lý Lâm sàng tại Bệnh viện Cochin, Đại học Paris.',
      ],
    },
  },
  {
    id: 'hoang-huu-hanh',
    name: 'Hoang Huu Hanh',
    honorific: { en: 'Assoc. Prof. Dr.', zh: '副教授、博士', vi: 'PGS. TS.' },
    tier: 'advisor',
    image: '/assets/sglc/advisor11.png',
    role: {
      en: 'Deputy Director General of the National Digital Transformation Authority under the Ministry of Science and Technology (MST). Advisory Board Member, SGLC.',
      zh: '越南科学技术部国家数字化转型局副局长；SGLC 顾问委员会成员。',
      vi: 'Phó Cục trưởng Cục Chuyển đổi số Quốc gia, Bộ Khoa học và Công nghệ (MST). Thành viên Hội đồng Cố vấn, SGLC.',
    },
    bio: {
      en: [
        'Assoc. Professor Hoang Huu Hanh (PhD) is Deputy Director General of the National Digital Transformation Authority under the Ministry of Science and Technology (MST). He received his PhD in Information Systems from Vienna University of Technology, Austria in 2007 and was awarded the title of Associate Professor in 2012. He has published numerous international research papers in Semantic Web, ontological engineering, MIS, Business Intelligence, Linked Data, and Semantic Data Modelling.',
      ],
      zh: [
        '2007 年获奥地利维也纳工业大学信息系统博士学位，2012 年获授副教授职称。在语义网、本体工程、管理信息系统、商业智能与关联数据领域发表大量国际研究论文，并著有或合著四部越南语专著。',
      ],
      vi: [
        'PGS. TS. Hoàng Hữu Hạnh nhận bằng Tiến sĩ Hệ thống Thông tin tại Đại học Công nghệ Vienna (Áo) năm 2007 và được phong hàm Phó Giáo sư năm 2012. Ông có nhiều công trình nghiên cứu quốc tế về Semantic Web, MIS, Business Intelligence, Linked Data và là tác giả/đồng tác giả của 4 cuốn sách tiếng Việt.',
      ],
    },
  },
  {
    id: 'bangdao-chen',
    name: 'Bangdao Chen',
    honorific: { en: 'Dr.', zh: '博士', vi: 'TS.' },
    tier: 'advisor',
    image: '/assets/sglc/advisor3.jpg',
    role: {
      en: 'Co-Founder, Oxford Blockchain Research Centre. Advisory Board Member, SGLC.',
      zh: '牛津区块链研究中心联合创始人；SGLC 顾问委员会成员。',
      vi: 'Đồng sáng lập Trung tâm Nghiên cứu Blockchain Oxford. Thành viên Hội đồng Cố vấn, SGLC.',
    },
    bio: {
      en: [
        'Dr. Bangdao Chen received his Bachelor degree of Computer Science from Shanghai Jiao Tong University, and both his Master’s and PhD in Computer Science from University of Oxford, where he also served as postdoctoral researcher. His main research directions include decentralised identity, payment security and communication security.',
        'Together with his supervisor, Professor Bill Roscoe, he co-founded Shenzhen Hexin China-Europe Financial Technology Research Institute, The Blockhouse Technology Ltd. (UK), Oxford University College Blockchain Research Center, and Oxford Hainan Blockchain Research Institute.',
      ],
      zh: [
        '上海交通大学计算机科学学士，牛津大学计算机科学硕士、博士及博士后。主要研究方向包括去中心化身份、支付安全与通信安全。',
        '与导师 Bill Roscoe 教授共同创立英国 Blockhouse Technology、牛津大学区块链研究中心、牛津海南区块链研究院及中欧金融科技研究机构。',
      ],
      vi: [
        'TS. Bangdao Chen tốt nghiệp Cử nhân Khoa học Máy tính tại Đại học Giao thông Thượng Hải, Thạc sĩ và Tiến sĩ tại Đại học Oxford. Nghiên cứu chính tập trung vào danh tính phi tập trung, bảo mật thanh toán và bảo mật truyền thông.',
        'Cùng GS. Bill Roscoe, ông đồng sáng lập The Blockhouse Technology Ltd. (Anh), Trung tâm Nghiên cứu Blockchain Oxford và nhiều viện nghiên cứu công nghệ tài chính quốc tế.',
      ],
    },
  },
  {
    id: 'nguyen-thi-bich-lan',
    name: 'Nguyen Thi Bich Lan',
    honorific: { en: 'Dr.', zh: '博士', vi: 'TS.' },
    tier: 'advisor',
    image: '/assets/sglc/advisor4.png',
    role: {
      en: 'President, Institute for Innovation and Digital Transformation (VIDTI). Advisory Board Member, SGLC.',
      zh: '越南创新与数字化转型研究院（VIDTI）院长；SGLC 顾问委员会成员。',
      vi: 'Viện trưởng Viện Sáng tạo và Chuyển đổi số (VIDTI). Thành viên Hội đồng Cố vấn, SGLC.',
    },
    bio: {
      en: [
        'A visionary leader in Vietnam’s digital sector, she has been the driving force behind several national initiatives, including Smart City, DigiFest, I4 Impacts Awards and the Vietnam EdTech Forum. She specialises in innovation management and human-centric digital strategies, bridging global advancements with Vietnam’s sustainable growth.',
      ],
      zh: [
        '越南数字领域远见型领军人物，推动了智慧城市、DigiFest、I4 Impacts Awards 与越南教育科技论坛等多项国家级倡议，专注创新管理与以人为本的数字化战略。',
      ],
      vi: [
        'Nhà lãnh đạo tiên phong trong lĩnh vực chuyển đổi số tại Việt Nam, khởi xướng nhiều chương trình quốc gia như Smart City, DigiFest, I4 Impacts Awards và Diễn đàn EdTech Việt Nam. Bà chuyên sâu về quản trị đổi mới sáng tạo và chiến lược số lấy con người làm trung tâm.',
      ],
    },
  },
  {
    id: 'tran-hoang',
    name: 'Tran Hoang',
    honorific: { en: 'Mr.', zh: '先生', vi: 'Ông' },
    tier: 'advisor',
    image: '/assets/sglc/advisor5.png',
    role: {
      en: 'Chairman, Vietnam Marketing Association (VMA) | Founder, VietnamMarcom. Advisory Board Member, SGLC.',
      zh: '越南营销协会（VMA）主席 | VietnamMarcom 创始人；SGLC 顾问委员会成员。',
      vi: 'Chủ tịch Hiệp hội Marketing Việt Nam (VMA) | Nhà sáng lập VietnamMarcom. Thành viên Hội đồng Cố vấn, SGLC.',
    },
    bio: {
      en: [
        'A veteran marketing and communications leader with over 25 years of experience shaping Vietnam’s marketing and advertising industry. He is the Chairman of the Vietnam Marketing Association (VMA) and Founder of VietnamMarcom, a pioneering institution in marketing and brand education.',
      ],
      zh: [
        '拥有逾 25 年市场营销与传播领导经验，深刻塑造越南现代营销与广告产业，现任越南营销协会主席及 VietnamMarcom 创始人。',
      ],
      vi: [
        'Chuyên gia kỳ cựu với hơn 25 năm kinh nghiệm định hình ngành marketing và truyền thông Việt Nam. Ông hiện là Chủ tịch Hiệp hội Marketing Việt Nam (VMA) và Nhà sáng lập VietnamMarcom.',
      ],
    },
  },
  {
    id: 'jonathan-donner',
    name: 'Jonathan Donner',
    honorific: { en: 'Mr.', zh: '先生', vi: 'Ông' },
    tier: 'advisor',
    image: '/assets/sglc/advisor6.jpg',
    role: {
      en: 'Global expert in Leadership Development & Learning. Advisory Board Member, SGLC.',
      zh: '全球领导力发展与组织学习专家；SGLC 顾问委员会成员。',
      vi: 'Chuyên gia toàn cầu về Phát triển Lãnh đạo & Học tập. Thành viên Hội đồng Cố vấn, SGLC.',
    },
    bio: {
      en: [
        'Former Director of Executive Development at Amazon. Strategic Advisor at UN World Food Programme (Rome). Faculty at Harvard Business School & IMD. Featured in Harvard Business Review & MIT Sloan. B.A. Penn, M.A. Cambridge.',
      ],
      zh: [
        '前亚马逊高管发展总监、联合国世界粮食计划署（罗马）战略顾问、哈佛商学院与 IMD 教授；研究成果见诸《哈佛商业评论》与《麻省理工斯隆管理评论》。宾夕法尼亚大学学士、剑桥大学硕士。',
      ],
      vi: [
        'Nguyên Giám đốc Phát triển Lãnh đạo Cấp cao tại Amazon; Cố vấn Chiến lược tại Chương trình Lương thực Thế giới của Liên Hợp Quốc (Rome); Giảng viên tại Harvard Business School & IMD. Cử nhân Đại học Pennsylvania, Thạc sĩ Đại học Cambridge.',
      ],
    },
  },
  {
    id: 'nguyen-tam-trang',
    name: 'Nguyen Tam Trang',
    honorific: { en: 'Ms.', zh: '女士', vi: 'Bà' },
    tier: 'advisor',
    image: '/assets/sglc/advisor7.png',
    role: {
      en: 'Vice Chairwoman of the Executive Board and Chief Human Resources Officer of GREENFEED Group. Advisory Board Member, SGLC.',
      zh: 'GREENFEED 集团执行董事会副主席兼首席人力资源官；SGLC 顾问委员会成员。',
      vi: 'Phó Chủ tịch Ban Điều hành kiêm Giám đốc Nhân sự Tập đoàn GREENFEED. Thành viên Hội đồng Cố vấn, SGLC.',
    },
    bio: {
      en: [
        'Ms. Nguyen Tam Trang brings over 25 years of experience in human resources management, having held senior HR leadership roles across major multinational and diversified corporations.',
        'Prior to GREENFEED, she served as Global Senior Human Resources Director at Unilever International and Unilever Asia Pte Ltd, following her tenure as Vice President of Human Resources at Unilever Vietnam.',
      ],
      zh: [
        '拥有超过 25 年跨国及多元化企业人力资源管理高管经验。',
        '加入 GREENFEED 前，曾任联合利华国际及亚洲区全球高级人力资源总监、联合利华越南人力资源副总裁，专长于人才管理、领导力发展与组织转型。',
      ],
      vi: [
        'Bà Nguyễn Tâm Trang có hơn 25 năm kinh nghiệm quản trị nhân sự cấp cao tại các tập đoàn đa quốc gia và đa ngành lớn.',
        'Trước GREENFEED, bà từng giữ vị trí Giám đốc Nhân sự Cấp cao Toàn cầu tại Unilever International và Unilever Asia Pte Ltd, cũng như Phó Chủ tịch Nhân sự Unilever Việt Nam.',
      ],
    },
  },
  {
    id: 'duong-ngoc-tu',
    name: 'Duong Ngoc Tu',
    honorific: { en: 'Mr.', zh: '先生', vi: 'Ông' },
    tier: 'advisor',
    image: '/assets/sglc/advisor8.png',
    role: {
      en: 'Founder & Managing Director, Silver Lion Investment, General Director, Wisdomland World School. Advisory Board Member, SGLC.',
      zh: 'Silver Lion Investment 创始人兼董事总经理、Wisdomland World School 总经理；SGLC 顾问委员会成员。',
      vi: 'Nhà sáng lập & Giám đốc Điều hành Silver Lion Investment; Tổng Giám đốc Wisdomland World School. Thành viên Hội đồng Cố vấn, SGLC.',
    },
    bio: {
      en: [
        'An executive in technology and finance with over 20 years of leadership experience across Microsoft, Millicom, and PwC. Currently, he is the CEO of Wisdomland and a Partner at Silver Lion.',
      ],
      zh: [
        '深耕科技与金融领域超过 20 年，曾就职于微软、Millicom 与普华永道，现任 Wisdomland 首席执行官及 Silver Lion 合伙人。',
      ],
      vi: [
        'Nhà điều hành trong lĩnh vực công nghệ và tài chính với hơn 20 năm kinh nghiệm lãnh đạo tại Microsoft, Millicom và PwC. Hiện ông là CEO của Wisdomland và Đối tác tại Silver Lion.',
      ],
    },
  },
  {
    id: 'betty-lau',
    name: 'Betty Lau',
    honorific: { en: 'Ms.', zh: '女士', vi: 'Bà' },
    tier: 'advisor',
    image: '/assets/sglc/advisor9.jpg',
    role: {
      en: 'Global Expert in Leadership & Talent Development. Advisory Board Member, SGLC.',
      zh: '全球领导力与人才发展专家；SGLC 顾问委员会成员。',
      vi: 'Chuyên gia toàn cầu về Lãnh đạo & Phát triển Nhân tài. Thành viên Hội đồng Cố vấn, SGLC.',
    },
    bio: {
      en: [
        'Betty is a seasoned global talent development leader with over 20 years of experience shaping organizational culture, building leadership capability, and driving strategic people initiatives globally. She served on the Singapore Government’s Lifelong Learning Council and currently serves on the EQUIS Accreditation Board.',
      ],
      zh: [
        '拥有超过 20 年全球人才发展与组织文化建设经验。曾任新加坡政府终身学习理事会成员，现任欧洲管理发展基金会 EQUIS 认证委员会委员。',
      ],
      vi: [
        'Chuyên gia phát triển nhân tài toàn cầu với hơn 20 năm kinh nghiệm xây dựng văn hóa tổ chức và năng lực lãnh đạo. Bà từng là thành viên Hội đồng Học tập Suốt đời của Chính phủ Singapore và hiện tham gia Hội đồng Kiểm định EQUIS.',
      ],
    },
  },
];

export const FACULTY_MEMBERS: FacultyMember[] = [
  {
    id: 'bangdao-chen',
    name: 'Bangdao Chen',
    honorific: { en: 'Dr.', zh: '博士', vi: 'TS.' },
    image: '/assets/sglc/advisor3.jpg',
    title: { en: 'Adjunct Associate Professor', zh: '客座副教授', vi: 'Phó Giáo sư Thỉnh giảng' },
    position: {
      en: 'Co-Founder, Oxford Blockchain Research Centre',
      zh: '牛津区块链研究中心联合创始人',
      vi: 'Đồng sáng lập Trung tâm Nghiên cứu Blockchain Oxford',
    },
    expertise: {
      en: 'Decentralised Identity · Payment & Communication Security · Blockchain & AI Sovereignty',
      zh: '去中心化身份 · 支付与通信安全 · 区块链与 AI 主权',
      vi: 'Danh tính phi tập trung · Bảo mật thanh toán & truyền thông · Blockchain & Chủ quyền AI',
    },
    bio: {
      en: [
        'Dr. Bangdao Chen received his Bachelor degree of Computer Science from Shanghai Jiao Tong University, and both his Master’s and PhD in Computer Science from University of Oxford, where he also served as postdoctoral researcher. His main research directions include decentralised identity, payment security and communication security.',
        'Together with his supervisor, Professor Bill Roscoe, he co-founded Shenzhen Hexin China-Europe Financial Technology Research Institute, The Blockhouse Technology Ltd. (UK), Oxford University College Blockchain Research Center, and Oxford Hainan Blockchain Research Institute.',
      ],
      zh: [
        '上海交通大学计算机科学学士，牛津大学硕士、博士及博士后，专注去中心化身份、支付安全与通信安全研究。',
        '与导师 Bill Roscoe 教授共同创立英国 Blockhouse Technology、牛津大学区块链研究中心及多所金融科技研究机构。',
      ],
      vi: [
        'TS. Bangdao Chen tốt nghiệp Đại học Giao thông Thượng Hải, Thạc sĩ và Tiến sĩ tại Đại học Oxford. Nghiên cứu tập trung vào danh tính phi tập trung, bảo mật thanh toán và bảo mật truyền thông.',
        'Ông là đồng sáng lập The Blockhouse Technology Ltd. (Anh), Trung tâm Nghiên cứu Blockchain Oxford và nhiều viện nghiên cứu fintech quốc tế.',
      ],
    },
  },
  {
    id: 'sanjey-chandran',
    name: 'Sanjey Chandran',
    honorific: { en: 'Mr.', zh: '先生', vi: 'Ông' },
    image: '/assets/sglc/fac-chandran.jpg',
    linkedin: 'https://www.linkedin.com/in/sanjeychandran/?originalSubdomain=sg',
    title: { en: 'Adjunct Assistant Professor', zh: '客座助理教授', vi: 'Trợ lý Giáo sư Thỉnh giảng' },
    position: {
      en: 'Managing Partner, CSD Venture',
      zh: 'CSD Venture 管理合伙人',
      vi: 'Đối tác Quản lý, CSD Venture',
    },
    expertise: {
      en: 'Venture Capital · Private Equity · Family Office Strategy · Start-up Leadership',
      zh: '风险投资 · 私募股权 · 家族办公室战略 · 创业领导力',
      vi: 'Đầu tư mạo hiểm · Vốn cổ phần tư nhân · Chiến lược Family Office · Lãnh đạo khởi nghiệp',
    },
    bio: {
      en: [
        'Mr. Sanjey Chandran is an investment director, entrepreneur, and educator with over 15 years of experience in venture capital, private equity, and family office strategy. His work focuses on education, healthcare, and longevity innovation across Asia, India, and the United States.',
        'Previously, he drove the global expansion of Modern Montessori International across 11 countries and co-founded Kiddet, a B2B edtech platform that scaled successfully before exit. He also lectures at SMU Academy and serves on the board of SICCI.',
      ],
      zh: [
        '拥有超过 15 年风险投资、私募股权与家族办公室战略经验，聚焦教育、医疗健康与长寿科技领域的跨境投资。',
        '曾推动 Modern Montessori International 拓展至 11 个国家，并联合创办 B2B 教育科技平台 Kiddet 成功退出；现兼任新加坡管理大学学院讲师及 SICCI 理事。',
      ],
      vi: [
        'Ông Sanjey Chandran có hơn 15 năm kinh nghiệm trong lĩnh vực đầu tư mạo hiểm, vốn tư nhân và chiến lược family office tại châu Á, Ấn Độ và Mỹ.',
        'Ông từng dẫn dắt mở rộng toàn cầu Modern Montessori International tại 11 quốc gia, đồng sáng lập nền tảng edtech Kiddet, đồng thời giảng dạy tại SMU Academy và tham gia HĐQT SICCI.',
      ],
    },
  },
  {
    id: 'sirish-kumar',
    name: 'Sirish Kumar',
    honorific: { en: 'Mr.', zh: '先生', vi: 'Ông' },
    image: '/assets/sglc/fac-kumar.jpg',
    linkedin: 'https://www.linkedin.com/in/sirish-kumar/?originalSubdomain=sg',
    title: { en: 'Senior Lecturer', zh: '高级讲师', vi: 'Giảng viên Cao cấp' },
    position: {
      en: 'Managing Director, Saacash & Sirrista · ExCo Member, Singapore Enterprise Chapter, SGTech',
      zh: 'Saacash 与 Sirrista 董事总经理 · SGTech 新加坡企业分会执委',
      vi: 'Giám đốc Điều hành Saacash & Sirrista · Ủy viên Ban Điều hành SGTech',
    },
    expertise: {
      en: 'Fintech Scaling · Regional Expansion · Regulatory Strategy · Go-To-Market Ecosystems',
      zh: '金融科技规模化 · 区域扩张 · 合规牌照策略 · 市场生态合作',
      vi: 'Mở rộng Fintech · Phát triển thị trường khu vực · Pháp lý đa quốc gia · Hệ sinh thái Go-To-Market',
    },
    bio: {
      en: [
        'Mr. Sirish Kumar is a fintech entrepreneur and senior business leader with extensive experience across growth strategy, finance, operations, and market expansion. He held leadership roles at Cargill, Motorola, Nokia, and PayPal (Head of Finance, Southeast Asia and India).',
        'He later co-founded Telr, an international payment gateway for SMEs in emerging markets, recognized by The Asian Banker. Currently, he leads Saacash, helping digital platforms scale with strong financial and operational foundations.',
      ],
      zh: [
        '资深金融科技创业者与企业高管，曾任职嘉吉、摩托罗拉、诺基亚及 PayPal（东南亚与印度区财务负责人）。',
        '随后联合创办面向新兴市场中小企业的国际支付网关 Telr，获《亚洲银行家》年度创业者与最佳支付产品等荣誉；现创立并执掌 Saacash。',
      ],
      vi: [
        'Ông Sirish Kumar là doanh nhân fintech dày dạn kinh nghiệm, từng giữ vai trò lãnh đạo tại Cargill, Motorola, Nokia và PayPal (Giám đốc Tài chính khu vực Đông Nam Á & Ấn Độ).',
        'Ông đồng sáng lập cổng thanh toán quốc tế Telr (được The Asian Banker vinh danh) và hiện sáng lập, điều hành Saacash.',
      ],
    },
  },
  {
    id: 'mayuresh-godse',
    name: 'Mayuresh Godse',
    honorific: { en: 'Mr.', zh: '先生', vi: 'Ông' },
    image: '/assets/sglc/fac-godse.jpg',
    linkedin: 'https://www.linkedin.com/in/mayureshgodse/?originalSubdomain=sg',
    title: { en: 'Adjunct Lecturer', zh: '客座讲师', vi: 'Giảng viên Thỉnh giảng' },
    position: {
      en: 'Singapore Certified Management Consultant · Founder-Director, Content Factory',
      zh: '新加坡注册管理顾问 · Content Factory 创始人兼总监',
      vi: 'Chuyên gia Tư vấn Quản trị được chứng nhận tại Singapore · Nhà sáng lập Content Factory',
    },
    expertise: {
      en: 'Business Strategy · Digital Transformation · Sustainability · Branding & Process Redesign',
      zh: '商业战略 · 数字化转型 · 可持续发展 · 品牌与流程再造',
      vi: 'Chiến lược kinh doanh · Chuyển đổi số · Phát triển bền vững · Thương hiệu & Tái thiết quy trình',
    },
    bio: {
      en: [
        'Mr. Mayuresh Godse is a Singapore-Certified Management Consultant with over 25 years of cross-industry experience in business strategy, digital transformation, sustainability, branding, and digital marketing.',
        'His consulting spans IT, manufacturing, logistics, blockchain, automotive, education, real estate, finance, non-profit, and government. He is also affiliated with Singapore Management University, Singapore Polytechnic, and Symbiosis International University.',
      ],
      zh: [
        '拥有超过 25 年跨行业战略咨询经验，覆盖 IT、制造、物流、区块链、汽车、教育、地产、金融与公共部门。',
        '兼任新加坡管理大学、新加坡理工学院及共生国际大学客座教职，专注企业战略与成人高管教育。',
      ],
      vi: [
        'Ông Mayuresh Godse có hơn 25 năm kinh nghiệm tư vấn đa ngành về chiến lược, chuyển đổi số, bền vững và marketing số tại nhiều lĩnh vực trọng yếu.',
        'Ông cũng cộng tác giảng dạy với Đại học Quản lý Singapore (SMU), Trường Bách khoa Singapore và Đại học Quốc tế Symbiosis.',
      ],
    },
  },
  {
    id: 'lionel-otsuka',
    name: 'Lionel Otsuka',
    honorific: { en: 'Mr.', zh: '先生', vi: 'Ông' },
    image: '/assets/sglc/fac-otsuka.jpg',
    linkedin: 'https://www.linkedin.com/in/lionel-otsuka-3611251b0/?originalSubdomain=sg',
    title: { en: 'Adjunct Lecturer', zh: '客座讲师', vi: 'Giảng viên Thỉnh giảng' },
    position: {
      en: 'Founder, OTECH',
      zh: 'OTECH 创始人',
      vi: 'Nhà sáng lập, OTECH',
    },
    expertise: {
      en: 'Audit-Grade Carbon MRV Infrastructure · Scope 3 Traceability · Regulatory Compliance',
      zh: '审计级碳核算 MRV 基础设施 · 范围三溯源 · 监管合规',
      vi: 'Hạ tầng MRV Carbon chuẩn kiểm toán · Truy xuất Scope 3 · Tuân thủ pháp lý',
    },
    bio: {
      en: [
        'Mr. Lionel Otsuka is the Founder of OTECH, building MRV (Monitoring, Reporting & Verification) systems that make carbon data verifiable, certifiable, and regulator-defensible.',
        'His work sits at the intersection of carbon accounting, industrial operations, audit certification, and Verra-aligned compliance readiness as carbon management moves from voluntary disclosure to enforceable regulation.',
      ],
      zh: [
        'OTECH 创始人，专注于打造可核查、可认证且经得起监管审计的碳监测、报告与核查（MRV）数字化基础设施。',
        '深耕碳核算、工业运营、Verra 标准对齐与预审计风险识别，助力企业应对强制性碳披露与合规挑战。',
      ],
      vi: [
        'Ông Lionel Otsuka là Nhà sáng lập OTECH, xây dựng hệ thống MRV giúp dữ liệu carbon minh bạch, có thể kiểm chứng và đáp ứng chuẩn cơ quan quản lý.',
        'Ông tập trung vào kế toán carbon, truy xuất Scope 3, cấu trúc MRV theo chuẩn Verra và quản trị rủi ro kiểm toán cho doanh nghiệp.',
      ],
    },
  },
  {
    id: 'kaylene-wong',
    name: 'Kaylene Wong',
    honorific: { en: 'Ms.', zh: '女士', vi: 'Bà' },
    image: '/assets/sglc/fac-wong.jpg',
    linkedin: 'https://www.linkedin.com/in/kaylenewong/?originalSubdomain=sg',
    title: { en: 'Adjunct Lecturer', zh: '客座讲师', vi: 'Giảng viên Thỉnh giảng' },
    position: {
      en: 'Managing Director, John Ethans International',
      zh: 'John Ethans International 董事总经理',
      vi: 'Giám đốc Điều hành, John Ethans International',
    },
    expertise: {
      en: 'Digital Workforce Transformation · Responsible AI · ISO Governance & Sustainability',
      zh: '数字化劳动力转型 · 负责任 AI · ISO 治理与可持续发展',
      vi: 'Chuyển đổi nhân lực số · AI có trách nhiệm · Quản trị ISO & Bền vững',
    },
    bio: {
      en: [
        'Ms. Kaylene Wong works at the intersection of people, technology, and sustainability, drawing on ISO 26000, ISO 30406, and ISO 30408 frameworks to strengthen ethical alignment, transparency, and responsible AI adoption.',
        'She also serves on SGTech’s AI, Cloud & Data Chapter, as Honorary Secretary of the Singapore Enterprise Chapter, and Vice President of the People & Career Development Association.',
      ],
      zh: [
        '长期致力于人才、科技与可持续发展的交叉领域，依托 ISO 26000、ISO 30406 与 ISO 30408 国际标准推进负责任 AI 与组织转型。',
        '同时担任 SGTech AI/云与数据分会执委、新加坡企业分会荣誉秘书及人才与职业发展协会副会长。',
      ],
      vi: [
        'Bà Kaylene Wong hoạt động tại giao điểm của con người, công nghệ và bền vững, ứng dụng các chuẩn ISO 26000, ISO 30406 và ISO 30408 nhằm thúc đẩy ứng dụng AI có trách nhiệm và quản trị minh bạch.',
        'Bà là Ủy viên Ban Điều hành phân ban AI, Cloud & Data của SGTech, Thư ký Danh dự Singapore Enterprise Chapter và Phó Chủ tịch PCDA.',
      ],
    },
  },
  {
    id: 'siraj-salman',
    name: 'Siraj Salman',
    honorific: { en: 'Mr.', zh: '先生', vi: 'Ông' },
    image: '/assets/sglc/fac-salman.jpg',
    linkedin: 'https://www.linkedin.com/in/siraj-salman-25a83487/?originalSubdomain=sg',
    title: { en: 'Adjunct Lecturer', zh: '客座讲师', vi: 'Giảng viên Thỉnh giảng' },
    position: {
      en: 'Founder & Principal Consultant, Torch Group · Director of Fundraising, JAMIYAH Singapore',
      zh: 'Torch Group 创始人兼首席顾问 · 新加坡 JAMIYAH 筹款总监',
      vi: 'Nhà sáng lập & Tư vấn trưởng Torch Group · Giám đốc Gây quỹ JAMIYAH Singapore',
    },
    expertise: {
      en: 'Practising Management Consultant (PMC) · Fundraising · Social Enterprise & Education',
      zh: '注册执业管理顾问（PMC）· 筹资拓展 · 社会企业与终身学习',
      vi: 'Tư vấn quản trị chứng nhận PMC · Gây quỹ · Doanh nghiệp xã hội & Giáo dục',
    },
    bio: {
      en: [
        'Accredited as a Practising Management Consultant by Enterprise Singapore and ACTA-qualified educator, Mr. Siraj Salman brings cross-sector experience across Singapore’s Ministry of Education, the Singapore Malay Chamber of Commerce & Industry, commerce, and social service.',
        'Guided by his philosophy of being FIT, FAIR, and FIRM, he brings a practical, values-driven approach to leadership, enterprise development, and lifelong learning.',
      ],
      zh: [
        '获新加坡企业发展局认证的执业管理顾问（PMC）及 ACTA 资格导师，拥有新加坡教育部、新加坡马来商会及社会企业等跨界经历。',
        '秉持“Fit, Fair, Firm”专业理念，将务实方法论与价值观驱动的领导力带入高管培养与企业发展。',
      ],
      vi: [
        'Được Enterprise Singapore công nhận là Chuyên gia Tư vấn Quản trị Thực hành (PMC) cùng chứng chỉ ACTA, ông có kinh nghiệm liên ngành tại Bộ Giáo dục Singapore, Phòng Thương mại & Công nghiệp Mã Lai Singapore và khối doanh nghiệp xã hội.',
        'Theo đuổi triết lý FIT, FAIR và FIRM, ông mang đến cách tiếp cận thực tiễn và giàu giá trị trong phát triển lãnh đạo và học tập suốt đời.',
      ],
    },
  },
];

export const MEDIA_MENTIONS: MediaMention[] = [
  {
    label: 'New book highlights vision of prosperous Vietnam',
    source: 'Vietnam Today',
    url: 'https://www.youtube.com/watch?v=gGiUo1RgPcY',
  },
  {
    label: 'Blue Dragon Dream 2045',
    source: 'Vietnam Today VTV',
    url: 'https://vietnamtoday.vtv.vn/blue-dragon-dream-2045-talk-vietnam-100260130164332174.htm',
  },
  {
    label: '25 Năm di sản Trịnh: Điều gì neo giữ hồn Việt giữa biển lớn?',
    source: 'Vietcetera',
    url: 'https://vietcetera.com/vn/25-nam-di-san-trinh-dieu-gi-neo-giu-hon-viet-giua-bien-lon',
  },
  {
    label: 'Trinh Cong Son tribute concert to be held in Singapore',
    source: 'Vietnamnet',
    url: 'https://vietnamnet.vn/en/trinh-cong-son-tribute-concert-to-be-held-in-singapore-2503508.html',
  },
  {
    label: 'Đêm nhạc tưởng nhớ nhạc sĩ Trịnh Công Sơn tại Singapore',
    source: 'Báo Thanh Niên',
    url: 'https://thanhnien.vn/dem-nhac-tuong-nho-nhac-si-trinh-cong-son-tai-singapore-18526040212051557.htm',
  },
  {
    label: "'Nối vòng tay lớn' đến Singapore: Di sản Trịnh Công Sơn ra thế giới",
    source: 'Tạp chí Một Thế Giới',
    url: 'https://motthegioi.vn/',
  },
  {
    label: 'Mỹ Linh, Trần Mạnh Tuấn đưa âm nhạc Trịnh Công Sơn ra thế giới',
    source: 'VTC News',
    url: 'https://amp.vtcnews.vn/my-linh-tran-manh-tuan-dua-am-nhac-trinh-cong-son-ra-the-gioi-ar1010839.html',
  },
  {
    label: 'Chương trình nghệ thuật đặc biệt tôn vinh 25 năm di sản Trịnh Công Sơn',
    source: 'Bộ Văn hóa Thể thao & Du lịch',
    url: 'https://bvhttdl.gov.vn/chuong-trinh-nghe-thuat-dac-biet-ton-vinh-25-nam-di-san-trinh-cong-son.htm',
  },
  {
    label: 'Trịnh Công Sơn, 25 năm “Em còn nhớ hay em đã quên”',
    source: 'Báo ảnh Việt Nam',
    url: 'https://vietnam.vnanet.vn/vietnamese/tin-van/trinh-cong-son-25-nam-em-con-nho-hay-em-da-quen-438094.html',
  },
  {
    label: '“Nối vòng tay lớn” tôn vinh di sản âm nhạc Trịnh Công Sơn tại Singapore',
    source: 'Báo Văn Hóa',
    url: 'https://baovanhoa.vn/nghe-thuat/noi-vong-tay-lon-ton-vinh-di-san-am-nhac-trinh-cong-son-tai-singapore-216379.html',
  },
];

export const PARTNERS: PartnerItem[] = [
  { id: 'vidti', name: 'VIDTI', logo: '/assets/sglc/brand_Logo-vidti.jpg' },
  { id: 'vma', name: 'Vietnam Marketing Association', logo: '/assets/sglc/brand_logo-VMA-ngang-750x304.png' },
  { id: 'vbp', name: 'Vietnam Brand Purpose', logo: '/assets/sglc/brand_logo_Vietnam_Brand_Purpose.jpg' },
  { id: 'hoang-lam', name: 'Hoang Lam', logo: '/assets/sglc/brand_Logo-Hoang-Lam.png' },
  { id: 'silver-lion', name: 'Silver Lion Enterprise Impact', logo: '/assets/sglc/brand_SILVER_LION_ENTERPRISE_IMPACT_400_x_200.png' },
  { id: 'john-ethans', name: 'John Ethans International', logo: '/assets/sglc/brand_John_Ethans_International.jpg' },
  { id: 'otech', name: 'OTECH', logo: '/assets/sglc/brand_OTECH.jpg' },
  { id: 'saacash', name: 'Saacash', logo: '/assets/sglc/brand_Saacash.png' },
  { id: 'neugenm', name: 'NeuGenM.AI', logo: '/assets/sglc/brand_NeuGenM.AI.jpg' },
  { id: 'innotech', name: 'Innotech', logo: '/assets/sglc/brand_logo_innotech.jpg' },
  { id: 'partner-sg', name: 'Ecosystem Partner', logo: '/assets/sglc/brand_1630609469463.jpg' },
];
