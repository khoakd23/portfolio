import { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from "react";

export type Language = "vi" | "en";

const translations: Record<string, string> = {
  "GIỚI THIỆU": "ABOUT",
  "DỰ ÁN": "PROJECTS",
  "LIÊN HỆ": "CONTACT",
  "Về bản thân": "About me",
  "Tôi bắt đầu từ việc đồng sáng lập một phòng Marketing thuê ngoài, nơi tôi học cách cân bằng giữa chiến lược, nguồn lực và kết quả kinh doanh.": "I began by co-founding an outsourced Marketing agency, where I learned to balance strategy, resources, and business results.",
  "Qua các dự án hàng tiêu dùng, giáo dục, công nghệ và sự kiện, tôi phát triển khả năng chuyển hóa nghiên cứu khách hàng thành định vị, trải nghiệm thương hiệu và chiến lược tăng trưởng có thể đo lường.": "Across consumer goods, education, technology, and events, I have developed the ability to turn customer research into positioning, brand experiences, and measurable growth strategies.",
  "Tôi đặc biệt quan tâm đến việc ứng dụng AI để cải tiến phương pháp làm việc, thay vì chỉ tăng tốc sản xuất nội dung.": "I am especially interested in applying AI to improve how work gets done, rather than simply speeding up content production.",
  "Định hướng của tôi là chuyên sâu Brand Marketing trong môi trường doanh nghiệp lớn, từ đó phát triển thành Strategic Growth Marketer kết hợp giá trị thương hiệu với hiệu quả thương mại.": "My goal is to specialize in Brand Marketing within a large organization and grow into a Strategic Growth Marketer who connects brand value with commercial performance.",
  "TÔI MANG LẠI": "WHAT I BRING",
  "Giá trị": "Value",
  "Nghiên cứu động cơ mua, xây dựng định vị và trải nghiệm.": "Research purchase motivations and build positioning and experiences.",
  "Commercial Growth — Liên kết ngân sách, chất lượng khách hàng và doanh thu.": "Commercial Growth — Connecting budget, customer quality, and revenue.",
  "Xây dựng đội ngũ, phân quyền, triển khai dự án.": "Build teams, delegate responsibilities, and deliver projects.",
  "AI & Innovation — Thiết kế hệ thống tự động hóa có thể nhân bản.": "AI & Innovation — Design scalable automation systems.",
  "Hành trình": "Career",
  "sự nghiệp": "journey",
  "Hiện tại": "Present",
  "Xây mô hình kinh doanh, quản lý đội ngũ và chiến lược khách hàng.": "Built the business model, managed the team, and developed client strategy.",
  "Phát triển concept và quản trị triển khai sự kiện.": "Developed event concepts and managed execution.",
  "Xây dựng tổ chức truyền thông sinh viên từ 0 lên 80 thành viên; chiến dịch tuyển sinh đạt 2,81 triệu lượt xem trong 37 ngày.": "Built a student communications organization from 0 to 80 members; an admissions campaign reached 2.81 million views in 37 days.",
  "Phát triển trải nghiệm tại 8 điểm thi và chiến dịch advocacy với 30 KOL, tạo 800.000 lượt xem tự nhiên trong hai tháng.": "Created experiences at 8 exam sites and an advocacy campaign with 30 KOLs, generating 800,000 organic views in two months.",
  "Cải tiến thông điệp và phễu chuyển đổi; giảm CPL 45%, tăng tỷ lệ Demo 25% và tái thiết kế sản xuất nội dung bằng AI.": "Improved messaging and the conversion funnel; reduced CPL by 45%, increased the demo rate by 25%, and redesigned content production with AI.",
  "Tái định vị thương hiệu trà Việt, phát triển trà sen theo mùa, giải quyết 75% hàng tồn và tạo 524 triệu đồng doanh thu trong 8 tháng.": "Repositioned a Vietnamese tea brand and developed seasonal lotus tea, resolving 75% of inventory and generating VND 524 million in revenue over 8 months.",
  "Xây dựng mạng lưới 20 freelancer phục vụ 15 khách hàng": "Built a network of 20 freelancers serving 15 clients",
  "Phát triển cơ chế quản lý dự án và kiểm soát rủi ro": "Developed project management and risk control processes",
  "Phát triển concept cho PVcomBank và Đại sứ quán Hà Lan": "Developed concepts for PVcomBank and the Embassy of the Netherlands",
  "Điều phối thực thi sự kiện quy mô hơn 1.000 người": "Coordinated events for more than 1,000 attendees",
  "Xử lý thay đổi sản xuất sát giờ": "Handled last-minute production changes",
  "Quản lý ngân sách 50 triệu trong ba tháng": "Managed a VND 50 million budget over three months",
  "Thu hút 350 thành viên nhóm tư vấn trong 30 ngày": "Attracted 350 members to the consultation group in 30 days",
  "Phụ trách chiến lược truyền thông": "Led communications strategy",
  "Phối hợp Ads, Sales và CSKH": "Coordinated with Ads, Sales, and Customer Support",
  "Tạo 100 nội dung": "Produced 100 pieces of content",
  "Quản lý 200 triệu đồng quảng cáo": "Managed VND 200 million in advertising spend",
  "Tăng lead fit 35%, tỷ lệ Demo 25% và tỷ lệ ra đơn 20%": "Increased qualified leads by 35%, demo rate by 25%, and close rate by 20%",
  "Phát triển định vị, sản phẩm, giá, phân phối và trải nghiệm": "Developed positioning, product, pricing, distribution, and customer experience",
  "Trà sen ghi nhận 280 triệu đồng doanh thu": "Lotus tea generated VND 280 million in revenue",
  "Đại sứ quán Hà Lan": "Embassy of the Netherlands",
  "1.000+ người": "1,000+ attendees",
  "50 triệu đồng": "VND 50 million",
  "2,81 triệu lượt xem": "2.81 million views",
  "800.000 lượt xem tự nhiên": "800,000 organic views",
  "200 triệu đồng quảng cáo": "VND 200 million in ad spend",
  "75% hàng tồn được giải quyết": "75% of inventory resolved",
  "280 triệu đồng trà sen": "VND 280 million from lotus tea",
  "Sự kiện PVcomBank, Đại sứ quán Hà Lan và chương trình phòng chống đột quỵ": "Events for PVcomBank, the Embassy of the Netherlands, and a stroke-prevention campaign",
  "Xưởng in bao bì": "Packaging Print Shop",
  "Khoảng 2 triệu lượt tiếp cận tháng đầu, CPA giảm 15%.": "Approximately 2 million people reached in the first month; CPA decreased by 15%.",
  "Marketing thuê ngoài": "Outsourced Marketing",
  "Chủ nhiệm CLB & Trưởng dự án truyền thông vệ tinh · 08/2025–07/2026": "Club President & Satellite Communications Project Lead · 08/2025–07/2026",
  "Chủ nhiệm CLB & Trưởng dự án truyền thông vệ tinh": "Club President & Satellite Communications Project Lead",
  "Công cụ chuyên môn": "Tools",
  "Dự án": "Projects",
  "tiêu biểu": "featured",
  "Dự án tiêu biểu": "Featured projects",
  "Dự án nổi bật": "Featured projects",
  "HỒ SƠ": "RESUME",
  "Tải CV": "Download CV",
  "Công cụ và tính năng": "Tools and features",
  "Khám phá dự án": "Explore projects",
  "Các dự án tiêu biểu": "Selected projects",
  "Xem chi tiết dự án": "View project details",
  "Trang chủ": "Home",
  "← Trang chủ": "← Home",
  "← Về trang chủ": "← Back to home",
  "Liên hệ trực tiếp": "Contact",
  "Mạng xã hội": "Social",
  "Dự án thuộc DDAY Agency": "A project by DDAY Agency",
  "Tái định vị để mở khóa giá trị thương mại": "Repositioning to unlock commercial value",
  "Marketing Leader · 12 tháng": "Marketing Leader · 12 months",
  "Marketing Leader · Dự án thuộc DDAY Agency": "Marketing Leader · A project by DDAY Agency",
  "Tôi dẫn dắt quá trình chuyển đổi Vshantea thành Trà Shan Tuyết Phù Hoa, xây dựng định vị trung–cao cấp và phát triển sản phẩm mới nhằm giải quyết bài toán tồn kho mà không đánh đổi hình ảnh thương hiệu.": "I led Vshantea's transformation into Shan Tuyet Phu Hoa tea, building a mid-to-premium position and developing new products to address inventory challenges without compromising the brand image.",
  "Tái định vị thương hiệu trà Việt, chuyển hóa nguồn gốc và văn hóa thành giá trị cảm nhận; phát triển trà sen theo mùa để giải quyết 75% hàng tồn và tạo 524 triệu đồng doanh thu trong 8 tháng.": "Repositioned a Vietnamese tea brand, turning its heritage and culture into perceived value; developed seasonal lotus tea to resolve 75% of inventory and generate VND 524 million in revenue over 8 months.",
  "Premium Branding & Product Innovation": "Premium Branding & Product Innovation",
  "Senior Marketing Executive · 03–05/2026 full-time; 07–08/2026 remote": "Senior Marketing Executive · 03–05/2026 full-time; 07–08/2026 remote",
  "Từ insight về hành vi kiểm chứng của học sinh, phát triển trải nghiệm tại 8 điểm thi và mạng lưới 30 KOL tạo 800.000 lượt xem tự nhiên.": "Using insights into how students validate information, created experiences at 8 exam sites and a network of 30 KOLs that generated 800,000 organic views.",
  "Growth Marketing · 08–11/2026": "Growth Marketing · 08–11/2026",
  "Quản lý 200 triệu đồng quảng cáo, cải tiến thông điệp và phễu chuyển đổi; giảm CPL 45%, tăng tỷ lệ Demo 25% và tái thiết kế sản xuất nội dung bằng AI.": "Managed VND 200 million in ad spend and improved messaging and the conversion funnel; reduced CPL by 45%, increased the demo rate by 25%, and redesigned content production with AI.",
  "Co-founder & Business Lead · 12/2024–02/2026": "Co-founder & Business Lead · 12/2024–02/2026",
  "Xây dựng mạng lưới 20 freelancer phục vụ 15 khách hàng, đạt doanh thu tháng cao nhất 80 triệu đồng; phát triển cơ chế quản lý dự án và kiểm soát rủi ro.": "Built a network of 20 freelancers serving 15 clients, reaching a peak monthly revenue of VND 80 million; developed project management and risk control processes.",
  "Integrated Admission Marketing": "Integrated Admissions Marketing",
  "Event Executive": "Event Executive",
  "Phát triển concept cho PVcomBank và Đại sứ quán Hà Lan, điều phối thực thi sự kiện quy mô hơn 1.000 người và xử lý thay đổi sản xuất sát giờ.": "Developed concepts for PVcomBank and the Embassy of the Netherlands, coordinated events for more than 1,000 attendees, and handled last-minute production changes.",
  "Selected client work · DDAY Agency": "Selected client work · DDAY Agency",
  "Bài toán thương mại": "The commercial challenge",
  "Thương hiệu trà thuộc mô hình hợp tác xã từng ghi nhận đơn hàng 1 tỷ đồng nhưng phụ thuộc vào quan hệ cá nhân. Khi tiếp nhận, sản phẩm chưa có nền tảng thương hiệu rõ ràng, tồn 500 kg trà nguyên liệu và 250 hộp thành phẩm. Áp lực chất lượng nguyên liệu và vốn tồn kho đòi hỏi một giải pháp thương mại không dựa vào bán tháo.": "The cooperative-run tea brand had once secured a VND 1 billion order, but relied on personal relationships. When I took over, it lacked a clear brand foundation and held 500 kg of raw tea and 250 finished boxes in inventory. Quality concerns and tied-up capital called for a commercial solution that did not rely on clearance sales.",
  "Nghiên cứu & định vị": "Research & positioning",
  "Tôi sử dụng báo cáo ngành hàng thương mại điện tử mua từ bên thứ ba, phỏng vấn khách hàng cũ và quan sát thị hiếu. Nhóm khách trung–cao cấp có thể không am hiểu sâu về trà, nhưng họ tìm kiếm trải nghiệm giúp thể hiện gu sống, sự tao nhã và chiều sâu văn hóa.": "I used a third-party e-commerce category report, interviewed past customers, and observed market preferences. Mid-to-high-end customers may not be tea experts, but they seek experiences that express personal taste, refinement, and cultural depth.",
  "Big Idea: Shan Tuyết Phù Hoa – Tinh hoa trà Việt, tôn tầm thưởng thức. Định vị kết hợp giá trị nguyên bản, văn hóa và trải nghiệm thưởng trà tinh tế.": "Big Idea: Shan Tuyet Phu Hoa — The essence of Vietnamese tea, elevating the art of tea appreciation. The positioning brings together authenticity, culture, and a refined tea experience.",
  "Sản phẩm & trải nghiệm": "Product & experience",
  "Từ áp lực tồn kho và nhu cầu quà tặng mùa Vu Lan, tôi tham gia phát triển trà sen búp vào tháng 7–8/2025. Tôi trực tiếp tìm nguyên liệu, lựa chọn nhà cung cấp sen, tham gia đóng gói, định giá và kết nối phân phối.": "In response to inventory pressure and demand for Vu Lan gifts, I helped develop lotus-bud tea in July–August 2025. I sourced ingredients, selected lotus suppliers, supported packaging and pricing, and built distribution partnerships.",
  "Tôi phát triển website bằng Vibe Coding, Facebook và các điểm chạm trải nghiệm. Các buổi thiền trà private 20–50 người tiếp cận cộng đồng doanh nhân và người quan tâm văn hóa trà; gian hàng tại các sự kiện ở Phú Thọ, Bắc Ninh, Hà Nội kết hợp trải nghiệm với bán hàng.": "I built a website using Vibe Coding and developed Facebook and experiential touchpoints. Private tea meditation sessions for 20–50 people reached entrepreneurs and tea-culture enthusiasts; event booths in Phu Tho, Bac Ninh, and Hanoi combined experience with sales.",
  "Tác động thương mại": "Commercial impact",
  "Trong 8 tháng, dự án ghi nhận 524 triệu đồng doanh thu từ hàng tồn, giải quyết 75% tồn kho; riêng trà sen ghi nhận 280 triệu đồng doanh thu tại các điểm chùa và đơn hàng quà tặng số lượng lớn.": "Over 8 months, the project generated VND 524 million in revenue from inventory and resolved 75% of stock; lotus tea alone generated VND 280 million through pagoda locations and bulk gift orders.",
  "Một chiến lược thương hiệu hiệu quả cần bảo vệ giá trị cảm nhận đồng thời giải quyết bài toán thương mại.": "An effective brand strategy must protect perceived value while solving commercial challenges.",
  "Từ thành tích học viên đến niềm tin thương hiệu": "Turning student achievements into brand trust",
  "Senior Marketing Executive · Phụ trách chiến lược truyền thông, phối hợp Ads, Sales và CSKH": "Senior Marketing Executive · Led communications strategy and coordinated with Ads, Sales, and Customer Support",
  "12 tháng": "12 months",
  "03–05/2026 full-time; 07–08/2026 remote": "03–05/2026 full-time; 07–08/2026 remote",
  "Tôi chuyển hóa lợi thế tiên phong của HSA Education thành trải nghiệm thương hiệu, social proof và chiến dịch advocacy, kết nối hoạt động Branding với hành trình chuyển đổi khóa học.": "I turned HSA Education's first-mover advantage into brand experiences, social proof, and an advocacy campaign, connecting branding with the course conversion journey.",
  "Bài toán thương hiệu": "The brand challenge",
  "HSA có uy tín và lợi thế tiên phong nhưng cạnh tranh thành tích ngày càng cao. Truyền thông tại điểm thi chủ yếu đưa tin, nội dung tiếp cận phụ huynh nhiều trong khi học sinh là điểm chạm có thể thúc đẩy quyết định mua.": "HSA had a strong reputation and first-mover advantage, but competition around student results was intensifying. Exam-site communications focused mainly on reporting and reached parents more often, even though students could influence purchase decisions.",
  "Khoảng 30–42% học sinh từng xem review hoặc cần tác động bên thứ ba trước khi tin tưởng; nhóm được học viên cũ giới thiệu có tỷ lệ chốt tới 75%. Insight: uy tín của đơn vị chưa đủ, học sinh còn cần sự xác thực từ người từng trải nghiệm.": "Around 30–42% of students had read reviews or needed third-party validation before trusting a provider; referrals from former students converted at up to 75%. The insight: institutional reputation alone was not enough—students also needed validation from people with first-hand experience.",
  "Kích hoạt thương hiệu": "Brand activation",
  "Tôi củng cố định vị tiên phong bằng hoạt động trải nghiệm tại điểm thi, vinh danh học viên theo thời gian thực và Student Advocacy. Tại 8 điểm thi, tôi phát triển các hoạt động nhận diện phù hợp ngữ cảnh, gồm quầy kem mang logo HSA và vinh danh học viên đạt điểm cao ngay khi kỳ thi kết thúc.": "I reinforced HSA's first-mover positioning through exam-site experiences, real-time student recognition, and Student Advocacy. At 8 exam sites, I created context-appropriate brand activations, including HSA-branded ice cream stands and recognition for high-scoring students as exams ended.",
  "UGC & Micro-KOL": "UGC & micro-KOLs",
  "Từ insight về tác động bên thứ ba, tôi triển khai chiến dịch tháng 7–8 với 30 KOL trên hơn 30 kênh. Quy trình gồm giới hạn phạm vi nội dung, kiểm duyệt, đánh giá theo hiệu quả tiếp cận, phân tầng chi trả và thưởng theo mốc.": "Building on the insight around third-party influence, I ran a July–August campaign with 30 KOLs across more than 30 channels. The process set content boundaries, reviewed submissions, evaluated reach, and used tiered compensation and milestone bonuses.",
  "Chiến dịch tạo 100 nội dung và 800.000 lượt xem tự nhiên trong hai tháng.": "The campaign produced 100 pieces of content and 800,000 organic views in two months.",
  "Kết quả & bài học": "Results & lessons",
  "Tháng 4/2026, hệ thống truyền thông ghi nhận Facebook reach tăng 82,5% so với tháng trước, TikTok đạt 11,6 triệu lượt xem và đóng góp 47% tổng lead tháng. Đây là kết quả tổng thể có đóng góp của truyền thông, mùa vụ và chính sách tặng quà, không phải doanh thu quy riêng cho UGC.": "In April 2026, the communications ecosystem recorded an 82.5% month-over-month increase in Facebook reach. TikTok reached 11.6 million views and contributed 47% of monthly leads. These overall results reflected communications, seasonality, and gift incentives—not revenue attributable to UGC alone.",
  "Tôi học cách xây dựng niềm tin thương hiệu từ trải nghiệm thực tế, tổ chức nguồn lực sáng tạo và phối hợp với Sales, Ads, CSKH để đưa truyền thông đến gần mục tiêu thương mại.": "I learned to build brand trust through real experiences, organize creative resources, and work with Sales, Ads, and Customer Support to connect communications with commercial goals.",
  "Tối ưu tăng trưởng từ chất lượng lead": "Driving growth through lead quality",
  "Growth Marketing · Quyết định phân bổ ngân sách Ads, đề xuất ngân sách Marketing tổng thể": "Growth Marketing · Made Ads budget allocation decisions and proposed the overall Marketing budget",
  "Tôi kết nối nghiên cứu khách hàng B2B, thông điệp sản phẩm, Performance Marketing và AI để cải thiện hiệu quả thu hút khách hàng, chuyển đổi và vận hành Marketing.": "I connected B2B customer research, product messaging, Performance Marketing, and AI to improve acquisition, conversion, and Marketing operations.",
  "Bài toán & nghiên cứu khách hàng": "Challenge & customer research",
  "CPL cao, tệp khách không phù hợp, thông điệp sản phẩm thiếu nhất quán, Marketing và Sales chưa phối hợp hiệu quả; sản xuất nội dung thủ công tốn nguồn lực. Mục tiêu là cải thiện đồng thời chi phí, chất lượng khách hàng và năng suất.": "CPL was high, audiences were a poor fit, product messaging lacked consistency, Marketing and Sales were not aligned, and manual content production consumed resources. The goal was to improve cost, lead quality, and productivity at the same time.",
  "Tôi phỏng vấn doanh nghiệp đang dùng Sandbox và nhân viên trực tiếp sử dụng, tham gia demo cùng Sales, phân tích ghi âm và nghiên cứu đối thủ. Ba rào cản là kỳ vọng Vibe Coding thay thế phần mềm chuyên nghiệp, thị trường nhiều lựa chọn khó phân biệt, và lo ngại nhân viên không tiếp nhận phần mềm.": "I interviewed Sandbox customers and end users, joined Sales demos, analyzed call recordings, and researched competitors. Three barriers emerged: expectations that Vibe Coding could replace professional software, difficulty differentiating among many options, and concerns about employee adoption.",
  "Thông điệp & tối ưu hiệu suất": "Messaging & performance optimization",
  "Tôi phát triển thông điệp giải pháp quản trị được may đo theo nhu cầu, trao quyền chủ động lựa chọn và mở rộng công nghệ. Nội dung diễn giải những vấn đề vận hành thực tế, sử dụng nhân vật IT Onsite hoạt họa 2D và tuyến giáo dục thị trường.": "I developed messaging around tailored management solutions that give customers the flexibility to choose and scale technology. Content addressed real operational challenges using a 2D animated IT Onsite character and market-education themes.",
  "Từ CPM, CTR và video retention, tôi điều chỉnh hook, chuyển từ AI mô phỏng người thật sang 2D/motion graphics và thiết kế lại Lead Form. Lead phù hợp được đánh giá qua nhu cầu khớp năng lực sản phẩm, chấp nhận demo và phản hồi Sales.": "Using CPM, CTR, and video retention, I refined hooks, shifted from AI-generated people to 2D/motion graphics, and redesigned the Lead Form. Lead fit was assessed by alignment with product capabilities, demo acceptance, and Sales feedback.",
  "Hệ sinh thái & AI": "Ecosystem & AI",
  "Tôi xây dựng quy trình Flow AI cho video Ads, AI Agent tự động nghiên cứu, phân tích, viết kịch bản, dựng và xuất file TikTok; đồng thời hướng dẫn Sales tạo demo HTML theo bài toán khách hàng.": "I built a Flow AI process for video ads and an AI Agent to research, analyze, script, edit, and export TikTok videos; I also trained Sales to create HTML demos tailored to customer use cases.",
  "Mô hình chuyển từ 4 nhân sự Media chuyên trách sang không cần vị trí chuyên trách; 3 video trong một buổi thay vì 3–4 video trong 1–2 ngày. Chi phí sản xuất bằng AI giảm 15% so với đội cũ.": "The model moved from four dedicated Media staff to no dedicated role; three videos could be produced in one session instead of 3–4 videos over 1–2 days. AI production costs fell 15% compared with the previous team.",
  "Kết quả": "Results",
  "So với đội cũ: CPL giảm 45%, customer fit tăng 35%, lead-to-demo tăng 25%, tỷ lệ ra đơn tăng 20%, doanh thu đội Sales tăng 10%. Tôi quản lý 200 triệu đồng quảng cáo.": "Compared with the previous team: CPL fell 45%, customer fit rose 35%, lead-to-demo increased 25%, close rate rose 20%, and Sales revenue increased 10%. I managed VND 200 million in advertising spend.",
  "Xây dựng mô hình Marketing thuê ngoài": "Building an outsourced Marketing model",
  "Co-founder & Business Lead · 3 đồng sáng lập": "Co-founder & Business Lead · 3 co-founders",
  "Tôi đồng sáng lập DDAY để giải quyết khoảng trống giữa nhu cầu Marketing của SME và khả năng đầu tư đội ngũ nội bộ. Tôi điều hành kinh doanh, chiến lược, tài chính, nhân sự và dự án.": "I co-founded DDAY to bridge the gap between SMEs' Marketing needs and their ability to invest in an in-house team. I led business, strategy, finance, people, and projects.",
  "Mô hình kinh doanh": "Business model",
  "Mô hình Project-based & Hybrid cung cấp phòng Marketing thuê ngoài, tận dụng nguồn lực sinh viên Marketing có kinh nghiệm thực tế từ HSB. Tổ chức theo nhu cầu khách hàng, ưu tiên tính linh hoạt và khả năng đáp ứng cam kết.": "The Project-based & Hybrid model provided outsourced Marketing teams, drawing on HSB Marketing students with hands-on experience. Teams were structured around client needs, prioritizing flexibility and reliable delivery.",
  "Tổ chức & vận hành": "Organization & operations",
  "Tôi xây mạng lưới 20 freelancer gồm Content, Media, Account, Ads và 3 Project Leaders. Khi quá tải, trao quyền ký hợp đồng dưới 20 triệu cho trưởng dự án để tăng trách nhiệm đầu ra.": "I built a network of 20 freelancers across Content, Media, Account, and Ads, plus 3 Project Leaders. During peak workloads, project leads were authorized to sign contracts under VND 20 million to strengthen delivery accountability.",
  "Quy trình bắt đầu từ brief, nhu cầu, ngân sách; nghiên cứu thị trường, đối thủ, sản phẩm, khách hàng; phát triển định vị, USP, IMC hoặc kế hoạch phù hợp, KPI và dự phòng rủi ro.": "The process began with the brief, needs, and budget; covered research into the market, competitors, product, and customers; then developed positioning, USP, IMC or a tailored plan, KPIs, and risk contingencies.",
  "Danh mục khách hàng & tác động": "Client portfolio & impact",
  "Phù Hoa: tái định vị thương hiệu trà và phát triển sản phẩm. Xưởng in bao bì: Performance Creative và truyền thông số; khoảng 2 triệu lượt tiếp cận tháng đầu, CPA giảm 15%. Ngọc May – Mẹ Hạnh Phúc: Livestream Marketing và Social Commerce; trung bình 10 triệu doanh thu/phiên, tương tác tăng 40%.": "Phu Hoa: repositioned a tea brand and developed products. Packaging Print Shop: Performance Creative and digital communications; approximately 2 million people reached in the first month, with CPA down 15%. Ngoc May – Happy Mom: Livestream Marketing and Social Commerce; VND 10 million average revenue per session and 40% higher engagement.",
  "DDAY phục vụ 15 khách hàng, cao điểm ba dự án đồng thời, doanh thu bình quân 50–60 triệu đồng/tháng, cao nhất 80 triệu.": "DDAY served 15 clients, with up to three concurrent projects; average monthly revenue was VND 50–60 million, peaking at VND 80 million.",
  "Bài học lãnh đạo": "Leadership lessons",
  "Khởi nghiệp giúp tôi hiểu mối liên hệ giữa chất lượng chiến lược, năng lực cung ứng, tài chính và kỳ vọng khách hàng. Tôi lựa chọn phát triển chuyên môn trong môi trường có định hướng đầu tư dài hạn, ưu tiên tăng trưởng bền vững và công nghệ.": "Entrepreneurship taught me how strategy quality, delivery capacity, finances, and customer expectations are connected. I chose to deepen my expertise in an environment with a long-term investment outlook and a focus on sustainable growth and technology.",
  "Xây tổ chức truyền thông từ con số 0": "Building a communications organization from zero",
  "Chủ nhiệm CLB Truyền thông trẻ & Trưởng dự án truyền thông vệ tinh · Dự án độc lập": "President of the Young Communications Club & Satellite Communications Project Lead · Independent project",
  "Theo yêu cầu của nhà trường, tôi xây dựng một tổ chức truyền thông sinh viên vận hành như Agency, hỗ trợ truyền thông tuyển sinh và tạo môi trường thực hành chuyên môn lâu dài.": "At the university's request, I built a student communications organization operating like an agency to support admissions and provide a long-term environment for practical learning.",
  "Thấu hiểu học sinh": "Understanding students",
  "HSB cần mở rộng tiếp cận trực tiếp học sinh trong bối cảnh nhận diện còn hạn chế, học phí cao và kênh chính tiếp cận chủ yếu phụ huynh. Học sinh quan tâm giá trị khoản đầu tư giáo dục, cơ hội nghề nghiệp, khả năng thích ứng với AI và phát triển bản sắc; họ kiểm chứng thông tin chính thống qua trải nghiệm sinh viên.": "HSB needed to reach students directly amid limited awareness, high tuition, and channels focused mainly on parents. Students cared about the value of their education investment, career opportunities, adapting to AI, and developing their identity; they verified official information through student experiences.",
  "Xây dựng tổ chức": "Building the organization",
  "Từ 0 lên 80 thành viên: Ban Chủ nhiệm; Ban Tổ chức sản xuất (hậu kỳ/thiết kế, quay chụp); Ban Truyền thông (content, research); Ban Nhân sự phụ trách sự kiện. Tuyển qua kênh nhà trường, đào tạo cùng giảng viên/chuyên gia và ban chủ nhiệm.": "Grew from 0 to 80 members across the Executive Board; Production (post-production/design, photo/video); Communications (content, research); and HR teams responsible for events. Recruitment used university channels, with training from lecturers, experts, and club leaders.",
  "Marketing tuyển sinh tích hợp": "Integrated admissions marketing",
  "TikTok phụ trách nhận diện, Facebook chính thức và fanpage CLB/cuộc thi củng cố uy tín, cung cấp thông tin. Hai cộng đồng trung bình 5,4K thành viên/nhóm nuôi dưỡng khán giả. Zalo tập trung tư vấn; luồng TikTok/Facebook → Zalo, cộng đồng → TikTok/Facebook → Zalo.": "TikTok drove awareness, while the official Facebook page and club/competition pages built credibility and shared information. Two communities averaged 5.4K members each. Zalo focused on consultation, with journeys from TikTok/Facebook to Zalo and from communities through TikTok/Facebook to Zalo.",
  "Tôi quyết định kế hoạch nội dung, triển khai, đào tạo và quản lý ngân sách 50 triệu trong ba tháng.": "I set the content plan, led execution and training, and managed a VND 50 million budget over three months.",
  "Kết quả & tác động": "Results & impact",
  "Chiến dịch tuyển sinh đạt 2,81 triệu lượt xem trong 37 ngày và thu hút 350 thành viên nhóm tư vấn trong 30 ngày. Kênh MHY tăng từ 0 lên 1.600 follower tự nhiên trong bốn tháng.": "The admissions campaign reached 2.81 million views in 37 days and attracted 350 consultation group members in 30 days. The MHY channel grew from 0 to 1,600 organic followers in four months.",
  "Dự án để lại mô hình CLB vận hành theo dự án, tạo môi trường học tập ngoài giờ và kết nối việc làm, cuộc thi, doanh nghiệp.": "The project left behind a project-based club model that supports extracurricular learning and connects students with jobs, competitions, and businesses.",
  "Creative concept under pressure": "Creative concept under pressure",
  "Event Executive · Công ty Cổ phần Công nghệ Giải trí và Truyền thông An Thái": "Event Executive · An Thai Entertainment Technology and Media JSC",
  "07–11/2025 (thời lượng cần xác nhận)": "07–11/2025 (duration to be confirmed)",
  "Tôi phát triển ý tưởng và quản trị triển khai sự kiện, cân bằng trải nghiệm thương hiệu, tính khả thi sản xuất, tiến độ và ngân sách.": "I developed concepts and managed event delivery, balancing brand experience, production feasibility, timelines, and budgets.",
  "Phạm vi công việc": "Scope of work",
  "Tiếp nhận brief, nghiên cứu khách hàng, xây dựng proposal, concept và hoạt động tương tác; quản lý các hạng mục ngân sách, nhân sự, nhà cung cấp, thiết bị, thi công, timeline và nghiệm thu.": "Handled briefs and customer research; developed proposals, concepts, and engagement activities; managed budgets, staffing, vendors, equipment, build-out, timelines, and acceptance.",
  "PVcomBank Cultural Festival 2025": "PVcomBank Cultural Festival 2025",
  "Sự kiện hơn 1.000 người. Tôi đề xuất ý tưởng chủ đạo và hoạt động theo concept “Bước tới kỷ nguyên vươn mình”. Phương án ban đầu là lãnh đạo bước trên hệ thống máy chạy bộ ẩn, chuyển thông điệp thành hình ảnh biểu tượng sân khấu.": "At an event for more than 1,000 people, I proposed the core idea and activations under the concept “Stepping into an era of national rise.” The initial plan had leaders walk on a concealed treadmill system, turning the message into a symbolic stage image.",
  "Ứng phó thay đổi": "Responding to change",
  "Tối trước sự kiện, lỗi nhà cung cấp khiến khách hàng hủy phương án ban đầu. Đội ngũ chuyển sang quả cầu LED; tôi trực tiếp tìm nhà cung cấp trong đêm qua mạng lưới quan hệ và điều phối thiết kế lại visual LED.": "The night before the event, a vendor issue led the client to cancel the original plan. The team switched to an LED sphere; I found a supplier overnight through my network and coordinated a redesign of the LED visuals.",
  "Mưa bão gây hỏng hạ tầng và cản trở thi công gian hàng; tôi tham gia chỉ đạo đơn giản hóa thiết kế, tổ chức thi công lại khi bão ngớt. Sự kiện hoàn thành thành công, không ghi nhận thất thoát chi phí theo thông tin dự án.": "Storms damaged infrastructure and disrupted booth construction. I helped simplify the design and organize a rebuild once the weather eased. The event was completed successfully, with no reported cost losses according to project information.",
  "Sự kiện & đóng góp": "Events & contributions",
  "Với sự kiện Đại sứ quán Hà Lan, tôi phát triển concept và tổ chức nội dung, hoạt động tương tác dựa trên ý tưởng đề xuất, phù hợp bối cảnh sự kiện quốc tế với hơn 50 khách mời.": "For an Embassy of the Netherlands event, I developed the concept, content, and interactive activities based on the proposed idea, tailored to an international audience of more than 50 guests.",
  "Tôi tham gia đội ngũ tổ chức chương trình truyền thông cộng đồng phòng chống đột quỵ quy mô khoảng 1.000 người. Các sự kiện tiêu biểu được tổ chức thành công; chi phí giảm khoảng 5% so với mức trung bình trước đó.": "I joined the organizing team for a community stroke-prevention event of around 1,000 people. The featured events were delivered successfully, with costs approximately 5% below the previous average.",
  "Liên hệ và đường dẫn": "Contact and links",
  "Chi tiết dự án": "Project details",
  "Điều hướng dự án": "Project navigation",
  "Quay lại dự án trước": "Go to previous project",
  "Quay lại danh sách dự án tiêu biểu": "Back to featured projects",
  "Trước": "Previous",
  "Quay lại": "Back",
  "Đến dự án tiếp theo": "Go to next project",
  "Tiếp": "Next",
  "Về danh sách dự án": "Back to project list",
  "Đang tải...": "Loading...",
  "Đang tải nội dung dự án...": "Loading project details...",
  "Đang tải": "Loading",
  "Chào mừng": "Welcome",
  "Số điện thoại": "Phone number",
  "Sản phẩm sáng tạo": "Creative work",
  "Trò chuyện với tôi": "Chat with me",
  "Nhập tin nhắn...": "Type a message...",
  "Đang suy nghĩ...": "Thinking...",
  "Bạn": "You",
  "Trắng": "White",
  "Đen": "Black",
  "Lịch sử nước đi": "Move history",
  "Ván mới": "New game",
  "Đảo bàn cờ": "Flip board",
  "Lượt của Trắng": "White to move",
  "Lượt của Đen": "Black to move",
  "Chiếu hết! Đen thắng!": "Checkmate! Black wins!",
  "Chiếu hết! Trắng thắng!": "Checkmate! White wins!",
  "Hòa do hết nước đi": "Draw by stalemate",
  "Hòa do lặp lại thế cờ": "Draw by threefold repetition",
  "Hòa do không đủ quân": "Draw by insufficient material",
  "Hòa": "Draw",
  "Trắng đang bị chiếu!": "White is in check!",
  "Đen đang bị chiếu!": "Black is in check!",
  "Bạn muốn bắt đầu ván mới?": "Would you like to start a new game?",
  "Xin lỗi, kết nối đang gặp sự cố. Bạn hãy thử lại nhé 😅": "Sorry, the connection is having trouble. Please try again 😅",
  "Xin chào! Tôi là Kiều Đăng Khoa. Bạn có thể hỏi tôi về các dự án và kinh nghiệm trong portfolio này.": "Hello! I'm Kieu Dang Khoa. You can ask me about the projects and experience in this portfolio.",
  "Tôi đang tìm kiếm cơ hội phát triển chuyên sâu về Brand Marketing và Integrated Marketing, nơi tôi có thể đóng góp bằng tư duy khách hàng, năng lực thực thi và góc nhìn thương mại.": "I am seeking an opportunity to deepen my expertise in Brand Marketing and Integrated Marketing, where I can contribute customer insight, execution capabilities, and a commercial perspective.",
  "Mở khóa tăng trưởng từ chất lượng lead": "Unlocking growth through lead quality",
  "Công ty Cổ phần Công nghệ Giải trí và Truyền thông An Thái": "An Thai Entertainment Technology and Media JSC",
  "Phù Hoa — dự án thuộc DDAY Agency": "Phù Hoa — a project by DDAY Agency",
  "Tải CV →": "Download CV →",
  "← Dự án tiêu biểu": "← Featured projects",
  "Chủ nhiệm CLB Truyền thông trẻ & Trưởng dự án truyền thông vệ tinh": "President of the Young Communications Club & Satellite Communications Project Lead",
};

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  translate: (text: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider = ({ children }: PropsWithChildren) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      return window.localStorage.getItem("portfolio-language") === "en" ? "en" : "vi";
    } catch {
      return "vi";
    }
  });

  const setLanguage = (nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    try {
      window.localStorage.setItem("portfolio-language", nextLanguage);
    } catch {
      // The selected language still applies for this session when storage is unavailable.
    }
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === "en"
        ? "Kieu Dang Khoa | Marketing Portfolio"
        : "Kiều Đăng Khoa | Hồ sơ năng lực Marketing";
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      translate: (text) => (language === "en" ? translations[text] ?? text : text),
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
