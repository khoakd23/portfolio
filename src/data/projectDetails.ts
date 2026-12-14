/*
 * Nội dung chi tiết dự án, lấy từ hồ sơ "Kieu_Dang_Khoa_Marketing_Portfolio.docx".
 * Mỗi dự án là một danh sách block; chuỗi văn bản hỗ trợ **in đậm**.
 * Ảnh nằm trong public/projects/<slug>/.
 */

export interface ProjectImage {
  src: string;
  alt: string;
  /** Tỷ lệ khung hình CSS, ví dụ "3/2", "9/16". */
  ratio?: string;
  /** object-position khi ảnh bị cắt theo khung, ví dụ "top". */
  position?: string;
  caption?: string;
}

export type CellTone = "good" | "bad" | "neutral";
export type TableCell = string | { text: string; tone: CellTone };

/** Chỉ số màu dữ liệu: 0 = chuỗi chính, 1 = chuỗi phụ, 2 = chuỗi thứ ba, "muted" = nền so sánh. */
export type SeriesColor = 0 | 1 | 2 | "muted";

export type ProjectChart =
  | {
      kind: "segmented";
      title: string;
      hero: string;
      parts: { label: string; value: number; display: string; color: SeriesColor }[];
      note?: string;
    }
  | {
      kind: "meter";
      title: string;
      value: number;
      display: string;
      body?: string;
      note?: string;
    }
  | {
      kind: "bars";
      title: string;
      subtitle?: string;
      rows: { label: string; value: number; display: string; color?: SeriesColor; detail?: string }[];
      max?: number;
      note?: string;
      caption?: string;
    }
  | {
      kind: "grouped";
      title: string;
      subtitle?: string;
      series: { name: string; color: SeriesColor }[];
      rows: { label: string; values: number[] }[];
      unit: string;
      max: number;
      note?: string;
    }
  | {
      kind: "stacked";
      title: string;
      series: { name: string; color: SeriesColor }[];
      columns: { label: string; values: number[]; total: number; caption?: string }[];
      note?: string;
    }
  | {
      kind: "range";
      title: string;
      before: string;
      after: string;
      rows: {
        label: string;
        before: [number, number];
        after: [number, number];
        reference?: { value: number; label: string };
      }[];
      max: number;
      note?: string;
    }
  | {
      kind: "delta";
      title: string;
      items: { label: string; from: string; to: string; change: string; tone: CellTone }[];
      bars?: { title: string; rows: { label: string; value: number; display: string; color?: SeriesColor }[]; max: number; caption?: string };
      note?: string;
    }
  | {
      kind: "calendar";
      title: string;
      days: number;
      ticks: { day: number; label: string }[];
      highlights: { from: number; to: number; label: string }[];
      steps?: { title: string; text: string }[];
      note?: string;
    }
  | {
      kind: "funnel";
      title: string;
      stages: { stage: string; value: string; text: string; emphasis?: boolean }[];
      note?: string;
    };

export type ProjectBlock =
  | { type: "chapter"; number: string; title: string; tags: string }
  | { type: "scqa"; items: { label: string; text: string }[] }
  | {
      type: "text";
      kicker?: string;
      heading?: string;
      paragraphs?: string[];
      bullets?: string[];
      /** Đoạn nhấn có nhãn đứng đầu, ví dụ "Định giá sản phẩm". */
      callouts?: { label: string; text: string }[];
      note?: string;
      caption?: string;
    }
  | { type: "quote"; text: string; small?: boolean; caption?: string }
  | { type: "table"; heading?: string; columns: string[]; rows: TableCell[][]; note?: string; caption?: string }
  | { type: "split"; align?: "start" | "center"; left: ProjectBlock[]; right: ProjectBlock[] }
  | {
      type: "images";
      layout: "single" | "pair" | "feature" | "trio";
      images: ProjectImage[];
      caption?: string;
      /** Tỷ lệ khung cố định cho bố cục "feature" (ảnh lớn bên trái, hai ảnh nhỏ bên phải). */
      frame?: string;
    }
  | { type: "videos"; items: { src: string; fullSrc: string; alt: string; poster?: string }[] }
  | { type: "gallery"; kicker?: string; heading?: string; items: ProjectImage[]; caption?: string }
  | { type: "tiles"; items: { value: string; label: string }[]; note?: string }
  | { type: "flow"; heading?: string; steps: { title: string; text: string }[]; columns?: number; note?: string }
  | { type: "ladder"; items: { title: string; text: string }[] }
  | {
      type: "org";
      heading?: string;
      levels: { title: string; text: string; key?: boolean }[][];
      paragraphs?: string[];
      note?: string;
    }
  | {
      type: "cards";
      heading?: string;
      intro?: string;
      columns?: number;
      items: {
        images?: ProjectImage[];
        kicker?: string;
        title?: string;
        lines: string[];
        note?: string;
      }[];
      outro?: string;
    }
  | { type: "lesson"; title: string; text: string }
  | { type: "chart"; chart: ProjectChart };

export interface ProjectDetail {
  slug: string;
  title: string;
  kicker: string;
  headline: string;
  role: { title: string; text: string };
  period: string;
  blocks: ProjectBlock[];
}

const img = (slug: string, file: string, alt: string, ratio?: string, caption?: string): ProjectImage => ({
  src: `/projects/${slug}/${file}`,
  alt,
  ratio,
  caption,
});

/* ------------------------------------------------------------------ */
/* 01 · SHAN TUYẾT PHÙ HOA                                             */
/* ------------------------------------------------------------------ */
const phuHoa: ProjectDetail = {
  slug: "phu-hoa",
  title: "Phù Hoa",
  kicker: "Brand Strategy & Channel Development",
  headline: "Từ mô hình hợp tác xã bán hàng qua truyền miệng đến thương hiệu trà phân phối đa kênh.",
  period: "01/2025 – 03/2026",
  role: {
    title: "Marketing Leader",
    text: "Hợp tác xã giao quyền điều hành marketing, quyết định tên thương hiệu, sản phẩm, bao bì, giá bán và phân phối. Ngân sách marketing 200 triệu đồng.",
  },
  blocks: [
    {
      type: "chapter",
      number: "01",
      title: "Từ mô hình hợp tác xã bán hàng qua truyền miệng đến thương hiệu trà phân phối đa kênh",
      tags: "Brand Commercialization · Go-to-Market Strategy · Channel Expansion",
    },
    {
      type: "text",
      heading: "Bài toán thương hiệu và kinh doanh",
      paragraphs: [
        "Doanh thu của hợp tác xã thiếu ổn định do phụ thuộc vào các mối quan hệ cá nhân. Vshantea thiếu chiến lược marketing, hệ thống phân phối và câu chuyện thương hiệu. Định vị sản phẩm chưa rõ khiến người mua khó lý giải mức giá của trà Shan Tuyết ở phân khúc trung và cao cấp.",
      ],
    },
    {
      type: "tiles",
      items: [
        { value: "500 kg", label: "trà thô tồn kho" },
        { value: "250 hộp", label: "trà thành phẩm tồn kho" },
        { value: "200 tr đ", label: "ngân sách marketing" },
      ],
    },
    {
      type: "text",
      heading: "Ưu tiên đầu ra cho 500 kg trà thô và 250 hộp trà tồn kho",
      paragraphs: [
        "Lục trà có nguy cơ giảm chất lượng nếu lưu kho lâu. Trong khi đó, thanh lý toàn bộ trà thô sẽ thu hẹp biên lợi nhuận. Quyết định đầu tiên là **mở kênh tiêu thụ trà nguyên liệu qua đối tác F&B**, đồng thời dành một phần trà để phát triển sản phẩm quà tặng có giá trị cao hơn.",
      ],
    },
    {
      type: "split",
      align: "center",
      left: [
        {
          type: "table",
          columns: ["Kênh bán", "Cách tiếp cận và vai trò thương mại"],
          rows: [
            ["**Bông Cha**", "Phù Hoa trở thành nhà cung cấp trà thô cho Bông Cha, đưa trà vào kênh nguyên liệu pha chế."],
            ["**Thanh Xuân Trà Quán**", "Góp vốn, tham gia vận hành và phân phối trà tại quán. Khách có thể thử trà trước khi mua."],
            ["**Thiền trà theo nhóm riêng**", "Tổ chức từng buổi cho 20–50 khách, kết nối cộng đồng doanh nhân để phát triển đơn quà tặng và hợp tác B2B dài hạn."],
          ],
        },
      ],
      right: [
        {
          type: "images",
          layout: "single",
          images: [img("phu-hoa", "tet-11.jpg", "Hai hũ trà Shan Tuyết Phù Hoa trong hộp quà hoạ tiết", "3/2")],
        },
      ],
    },
    {
      type: "text",
      heading: "Vì sao chọn người mua quà làm khách hàng trọng tâm?",
      paragraphs: [
        "Phân tích báo cáo thương mại điện tử, phỏng vấn khách cũ và quan sát thị hiếu cho thấy người uống trà thường xuyên đã có khẩu vị và nguồn mua quen thuộc. Người chọn quà lại muốn thể hiện sự trân trọng và gu thẩm mỹ, dù ít am hiểu về trà.",
      ],
    },
    {
      type: "lesson",
      title: "Người mua quà muốn kể được điều gì khiến món quà đáng quý.",
      text: "Vì vậy, định vị mới của **Shan Tuyết Phù Hoa** đặt trọng tâm vào xuất xứ trà Việt, người làm trà và trải nghiệm mà người tặng có thể chia sẻ cùng người nhận.",
    },

    {
      type: "chapter",
      number: "02",
      title: "Khai thác yếu tố mùa vụ để gia tăng giá trị thương mại và giải quyết bài toán tồn kho",
      tags: "Product Innovation · Seasonal Marketing · Commercial Strategy",
    },
    { type: "text", heading: "Định vị quà tặng từ trà Shan Tuyết Việt" },
    {
      type: "split",
      left: [
        { type: "quote", text: "“Tinh hoa trà Việt, tôn tầm thưởng thức”" },
        {
          type: "text",
          paragraphs: [
            "Câu chuyện thương hiệu bắt đầu từ vùng trồng, cây trà và sinh kế của những gia đình gìn giữ nghề làm trà ở vùng cao. Hai thông điệp **“Trăm năm nguồn cội, tinh túy một vị trà”** và **“Thanh tao trà phẩm, dưỡng thân tâm”** kết nối xuất xứ với trải nghiệm thưởng trà.",
            "Trực tiếp phát triển website bằng Vibe Coding và thống nhất hình ảnh trên website, bao bì và Facebook. Tại các buổi thiền trà, khách trải nghiệm hương vị trước khi đặt quà số lượng lớn.",
          ],
        },
      ],
      right: [
        {
          type: "images",
          layout: "single",
          images: [img("phu-hoa", "website.jpg", "Giao diện website Phù Hoa do Khoa tự phát triển bằng Vibe Coding", "16/9")],
          caption: "Website thương hiệu tự phát triển bằng Vibe Coding.",
        },
      ],
    },
    {
      type: "split",
      left: [
        {
          type: "text",
          heading: "Thử sức mua với trà sen búp trước mùa Vu Lan",
          paragraphs: [
            "Bán nhanh trà thô giúp thu hồi vốn nhưng lợi nhuận thấp. Phù Hoa chọn ướp trà trong búp sen và đóng thành bộ quà, để người mua có thể gửi gắm lời chúc bình an dịp Vu Lan, tận dụng lợi thế gian hàng tại các sự kiện Phật giáo.",
            "Ra mắt lúc này cho phép thử sức mua thực tế và còn hai mùa quà tặng kế tiếp để phòng ngừa rủi ro và giảm áp lực tiêu thụ lượng hàng còn lại.",
          ],
        },
      ],
      right: [
        {
          type: "images",
          layout: "feature",
          frame: "3/2",
          images: [
            img("phu-hoa", "gift-lotus-mooncake.jpg", "Hộp quà sen quai xách cùng bánh trung thu tạo hình hoa", "2/3"),
            img("phu-hoa", "gift-lien-hoa-shan.jpg", "Bộ quà Liên Hoa Shan: hộp quai xách và hộp mở với trà sen", "3/2"),
            img("phu-hoa", "gift-bach-hoa-vong-nguyet.jpg", "Bộ quà Bách hoa Vọng Nguyệt với hộp hoa và hũ trà", "3/2"),
          ],
        },
      ],
    },
    {
      type: "flow",
      heading: "Kế hoạch thử nghiệm và phân phối theo ba mùa quà tặng",
      columns: 3,
      steps: [
        { title: "Vu Lan", text: "Ra mắt trà sen búp qua gian hàng tại chùa và sự kiện văn hóa ở Phú Thọ, Bắc Ninh, Hà Nội trong tháng 7–8/2025. Kết nối người có ảnh hưởng và tiếp nhận đơn quà tặng số lượng lớn." },
        { title: "Trung Thu", text: "Dự kiến tiếp tục bán bộ quà qua cộng tác viên và khách doanh nghiệp, tận dụng nhu cầu biếu tặng dịp đoàn viên." },
        { title: "Tết", text: "Dành thêm một đợt bán cho khách mua quà gia đình và đối tác, giảm áp lực thanh lý ngay sau mùa Vu Lan." },
      ],
    },
    {
      type: "text",
      callouts: [
        {
          label: "Định giá sản phẩm",
          text: "Trà hộp 250–500 g trước đây có giá 300.000–600.000 đồng. Với bộ quà mới, trực tiếp chọn nhà cung cấp sen, quy cách đóng gói và tính giá theo chi phí trà, sen, bao bì và quy mô đơn hàng.",
        },
      ],
    },
    { type: "text", heading: "Hiệu quả thương mại" },
    {
      type: "split",
      left: [
        {
          type: "chart",
          chart: {
            kind: "segmented",
            title: "Doanh thu thực tế từ hàng tồn",
            hero: "524 triệu đ",
            parts: [
              { label: "Trà sen búp", value: 280, display: "280 tr · 53,4%", color: 1 },
              { label: "Các dòng còn lại", value: 244, display: "244 tr · 46,6%", color: 0 },
            ],
            note: "Doanh thu trà sen đạt 280 triệu đồng, chiếm 53,4% doanh thu từ hàng tồn.",
          },
        },
      ],
      right: [
        {
          type: "chart",
          chart: {
            kind: "meter",
            title: "Khối lượng tồn kho đã xử lý trong 8 tháng",
            value: 75,
            display: "75%",
          },
        },
      ],
    },
    {
      type: "gallery",
      kicker: "Bộ sưu tập quà Tết · mùa quà tặng tiếp theo",
      items: [
        img("phu-hoa", "tet-0.jpg", "Hộp gỗ bốn ngăn, nền đỏ Tết"),
        img("phu-hoa", "tet-1.jpg", "Bộ quà mở nắp, phối trà và đặc sản"),
        img("phu-hoa", "tet-2.jpg", "Hộp cánh tủ với rượu vang"),
        img("phu-hoa", "tet-10.jpg", "Hộp kraft hoạ tiết vùng trà"),
        img("phu-hoa", "tet-12.jpg", "Phiên bản xanh ngọc"),
        img("phu-hoa", "tet-9.jpg", "Nắp hộp xanh thêu hoạ tiết"),
        img("phu-hoa", "tet-14.jpg", "Vali quà 35 hũ trà mini"),
        img("phu-hoa", "tet-15.jpg", "Vali quà bản nền đỏ"),
        img("phu-hoa", "tet-3.jpg", "Hộp xanh coban phối đặc sản"),
        img("phu-hoa", "tet-4.jpg", "Hộp trắng phối mật ong"),
        img("phu-hoa", "tet-5.jpg", "Rương gỗ với hai hũ sứ"),
        img("phu-hoa", "tet-6.jpg", "Hộp xanh lam tối giản"),
        img("phu-hoa", "tet-7.jpg", "Hai hũ thiếc kèm muỗng"),
        img("phu-hoa", "tet-8.jpg", "Ba hộp thiếc trà"),
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 02 · HSA EDUCATION                                                  */
/* ------------------------------------------------------------------ */
const hsa: ProjectDetail = {
  slug: "hsa-education",
  title: "HSA Education",
  kicker: "Real-time Marketing · Content Experimentation · Influencer Marketing",
  headline: "Chiến lược Real-time Marketing dựa trên hành vi tiếp nhận thông tin của học sinh",
  period: "03–05/2026 và 07–08/2026",
  role: {
    title: "Brand Marketing",
    text: "Phụ trách chiến lược nội dung và truyền thông, quản lý 3 nhân sự và điều phối 30 nhà sáng tạo. Ngân sách cho hoạt động tại điểm thi và UGC là 150 triệu đồng.",
  },
  blocks: [
    {
      type: "chapter",
      number: "01",
      title: "Chiến lược Real-time Marketing dựa trên hành vi tiếp nhận thông tin của học sinh",
      tags: "Real-time Marketing & Brand Activation · Tháng 3–5/2026",
    },
    {
      type: "text",
      heading: "Bài toán thương hiệu",
      paragraphs: [
        "HSA Education xác định truyền thông trực tiếp tại điểm thi là hoạt động trọng tâm trong mùa tuyển sinh. Tuy nhiên, do thiếu định hướng nội dung, đội ngũ huy động nhiều nhân sự và ngân sách nhưng chưa tạo được sức hút tương xứng trên mạng xã hội. Thách thức là trẻ hóa nội dung, thu hút học sinh trên các kênh vốn chủ yếu tiếp cận phụ huynh.",
      ],
    },
    {
      type: "text",
      heading: "Vì sao chọn thời điểm ngay sau mỗi ca thi?",
      paragraphs: [
        "Thí sinh sinh năm 2008 muốn đối chiếu đáp án và ước tính điểm. Cùng lúc đó, học sinh sinh năm 2009 tìm hiểu cấu trúc và độ khó của đề. Phóng sự nhanh giúp HSA tiếp cận cả hai nhóm đúng lúc nhu cầu tìm tin tăng cao.",
        "Đây cũng là thời điểm khai thác yếu tố cảm xúc mùa thi của phụ huynh và thí sinh trước, trong và sau kỳ thi.",
      ],
    },
    {
      type: "lesson",
      title: "Insight.",
      text: "**Đưa tin sớm giúp HSA tiếp cận cả hai nhóm và củng cố vị thế tiên phong trong luyện thi Đánh giá năng lực.**",
    },
    {
      type: "split",
      left: [
        {
          type: "text",
          heading: "Tổ chức tác nghiệp theo lịch thi",
          paragraphs: [
            "Qua 3 đợt thi HSA, đội ngũ mở rộng phạm vi tác nghiệp từ 1 lên 8 điểm thi, mỗi điểm ước tính có khoảng 200 thí sinh. Kế hoạch từng ca xác định trước nội dung cần ghi nhận và thời điểm đăng để rút ngắn thời gian đưa tin.",
          ],
        },
        {
          type: "tiles",
          items: [
            { value: "3", label: "đợt thi HSA" },
            { value: "1 → 8", label: "điểm thi tác nghiệp" },
            { value: "~200", label: "thí sinh mỗi điểm thi" },
          ],
        },
      ],
      right: [
        {
          type: "flow",
          columns: 1,
          steps: [
            { title: "Trước giờ thi", text: "Livestream ôn tập và hướng dẫn phân bổ thời gian làm bài, cập nhật tình hình điểm thi, phỏng vấn phụ huynh và cảm xúc mùa thi." },
            { title: "Ngay sau mỗi ca", text: "Phỏng vấn thí sinh, đăng nhanh nhận xét về đề và giải đề." },
            { title: "Khi có kết quả", text: "Vinh danh học viên đạt điểm cao và tư vấn xét tuyển." },
          ],
        },
      ],
    },
    {
      type: "text",
      heading: "Quầy kem HSA · Điểm nhấn nhận diện thương hiệu",
      paragraphs: [
        "**Bối cảnh.** Các điểm thi tại Hà Nội có sự cạnh tranh cao trong đưa tin từ các đối thủ, và khán giả khó tiếp cận để phỏng vấn. Các điểm thi nằm tại các trường đại học, THPT trong thành phố, có lưu lượng di chuyển đông và tiềm năng tăng điểm chạm với phụ huynh và thí sinh 2009.",
        "**Giải pháp.** Tận dụng thời tiết nắng nóng, đội ngũ xây dựng mô hình quầy kem HSA, mời thí sinh và phụ huynh ăn kem sau giờ thi và trò chuyện về trải nghiệm làm bài. Que kem được thiết kế hình logo giúp học sinh nhận ra thương hiệu, truyền tải hình ảnh đơn vị dẫn đầu luyện thi HSA và tinh thần đồng hành cùng phụ huynh, học sinh.",
        "Hoạt động tạo cơ hội thúc đẩy truyền miệng (WOM/eWOM), tăng thiện cảm và hình ảnh tích cực cho thương hiệu tuyển sinh.",
      ],
    },
    {
      type: "split",
      left: [
        {
          type: "chart",
          chart: {
            kind: "calendar",
            title: "Lượt xem tăng mạnh đúng hai đợt thi tháng 4/2026",
            days: 30,
            ticks: [
              { day: 1, label: "1/4" },
              { day: 15, label: "15/4" },
              { day: 30, label: "30/4" },
            ],
            highlights: [
              { from: 4, to: 6, label: "Đợt 603 · 4–6/4" },
              { from: 18, to: 20, label: "Đợt 604 · 18–20/4" },
            ],
            note: "Các ô được tô là ngày thi, trùng với hai đỉnh lượt xem trong tháng.",
          },
        },
      ],
      right: [
        {
          type: "chart",
          chart: {
            kind: "delta",
            title: "Kết quả mạng xã hội tháng 4/2026 so với tháng 3",
            items: [
              { label: "Lượt xem fanpage chính", from: "", to: "8,06 triệu", change: "+22,3%", tone: "good" },
              { label: "Lượt xem TikTok", from: "", to: "11,6 triệu", change: "+16,1%", tone: "good" },
            ],
          },
        },
      ],
    },

    {
      type: "chapter",
      number: "02",
      title: "Tái cấu trúc chiến lược nội dung theo nhiệm vụ kênh, xác định Winning Content cho Organic & Paid Social",
      tags: "Content Experimentation & Marketing Performance · Tháng 4/2026",
    },
    {
      type: "text",
      heading: "Thử nghiệm 226 bài đăng trên fanpage chính",
      paragraphs: [
        "Trực tiếp thiết kế thử nghiệm, phân tích lượt xem bình quân mỗi bài và so sánh tỷ trọng bài đăng với tỷ trọng lượt xem. Cách đánh giá này giúp chọn định dạng ưu tiên khi số bài giữa các nhóm chênh lệch lớn.",
      ],
    },
    {
      type: "split",
      left: [
        {
          type: "chart",
          chart: {
            kind: "bars",
            title: "Lượt xem trung bình mỗi bài",
            subtitle: "Theo định dạng, fanpage chính tháng 4/2026",
            rows: [
              { label: "Reels · 46 bài", value: 71814, display: "71.814", color: 1 },
              { label: "Nhiều ảnh · ~70 bài", value: 36465, display: "36.465", color: "muted" },
              { label: "Một ảnh · ~107 bài", value: 17588, display: "17.588", color: "muted" },
            ],
            caption: "Trung bình một Reels đạt lượt xem **gấp 4,1 lần** bài một ảnh.",
          },
        },
      ],
      right: [
        {
          type: "chart",
          chart: {
            kind: "grouped",
            title: "Reels chiếm 20,4% số bài và tạo 41% lượt xem",
            series: [
              { name: "% số bài", color: 0 },
              { name: "% lượt xem", color: 1 },
            ],
            rows: [
              { label: "Reels", values: [20.4, 41] },
              { label: "Nhiều ảnh", values: [31, 32] },
              { label: "Một ảnh", values: [47.3, 23] },
              { label: "Tin & khác", values: [1.3, 4] },
            ],
            unit: "%",
            max: 50,
          },
        },
      ],
    },
    {
      type: "text",
      paragraphs: [
        "Kết luận: đội ngũ **ưu tiên video ngắn** cho giải đề, tư vấn chọn ngành và câu chuyện học viên.",
      ],
    },
    {
      type: "split",
      left: [
        {
          type: "text",
          heading: "Vai trò của từng kênh trong hành trình đăng ký",
          callouts: [
            {
              label: "Facebook",
              text: "Fanpage chính tiếp cận 2,45 triệu người (+82,5%) và ghi nhận 25.200 lượt nhấp liên kết (−8,7%). Kênh chính tập trung vào ôn tập, tin thi và vinh danh. Fanpage tư vấn tiếp nhận nhu cầu tìm hiểu khóa học.",
            },
            {
              label: "TikTok",
              text: "Ghi nhận 27.477 lượt chia sẻ (+47,2%) và 1.572 lượt nhấp website (+130,5%). Kênh đóng góp **1.339 lead**, tương đương **47% tổng số lead** tháng 4, tăng từ 42% tháng 3.",
            },
          ],
        },
        {
          type: "chart",
          chart: {
            kind: "bars",
            title: "Tỷ trọng lead đến từ TikTok",
            rows: [
              { label: "Tháng 3/2026", value: 42, display: "42%", color: "muted" },
              { label: "Tháng 4/2026", value: 47, display: "47% · 1.339 lead", color: 1 },
            ],
            max: 60,
          },
        },
      ],
      right: [
        {
          type: "images",
          layout: "pair",
          images: [
            img("hsa-education", "fanpage.jpg", "Giao diện fanpage HSA trên điện thoại", "9/16"),
            img("hsa-education", "tiktok.jpg", "Giao diện TikTok HSA trên điện thoại", "9/16"),
          ],
        },
      ],
    },
    {
      type: "chart",
      chart: {
        kind: "delta",
        title: "Kết quả kinh doanh toàn khối HSA Education · tháng 4 so với tháng 3/2026",
        items: [
          { label: "Chi phí marketing", from: "285 tr", to: "324 tr đ", change: "+13,7%", tone: "neutral" },
          { label: "Khách hàng tiềm năng", from: "2.642", to: "2.847", change: "+7,8%", tone: "good" },
          { label: "Chi phí mỗi lead (CPL)", from: "108.000", to: "114.000 đ", change: "+5,6%", tone: "bad" },
          { label: "Học viên", from: "961", to: "1.258", change: "+30,9%", tone: "good" },
          { label: "Chi phí mỗi học viên", from: "296.000", to: "258.000 đ", change: "−12,8%", tone: "good" },
          { label: "Doanh thu", from: "3,232", to: "4,425 tỷ đ", change: "+36,9%", tone: "good" },
        ],
        bars: {
          title: "Tốc độ tăng: đầu ra tăng nhanh hơn chi phí",
          rows: [
            { label: "Chi phí marketing", value: 13.7, display: "+13,7%", color: "muted" },
            { label: "Lead", value: 7.8, display: "+7,8%", color: 0 },
            { label: "Học viên", value: 30.9, display: "+30,9%", color: 0 },
            { label: "Doanh thu", value: 36.9, display: "+36,9%", color: 0 },
          ],
          max: 40,
          caption: "Doanh thu / chi phí marketing tăng từ **11,35 lần** lên **13,66 lần** (+2,31 lần).",
        },
      },
    },

    {
      type: "chapter",
      number: "03",
      title: "Tăng trưởng Brand Awareness trên TikTok thông qua mạng lưới Micro-KOL với chi phí tối ưu",
      tags: "Social Search, UGC & Influencer Marketing · Tháng 7–8/2026",
    },
    {
      type: "text",
      heading: "Bài toán thương hiệu",
      paragraphs: [
        "Khi lứa 2009 bắt đầu tìm trung tâm luyện thi, nội dung do HSA phát hành chỉ trả lời một phần câu hỏi của học sinh. Các em còn muốn biết người học trước đã ôn như thế nào, gặp khó khăn gì và tiến bộ ra sao. Thương hiệu cần hiện diện ngay khi học sinh tìm kiếm những đánh giá này.",
      ],
    },
    {
      type: "split",
      align: "center",
      left: [
        {
          type: "text",
          heading: "Căn cứ lựa chọn nội dung từ cộng đồng",
          paragraphs: [
            "Khảo sát qua biểu mẫu do đội Quảng cáo và Chăm sóc khách hàng thu thập cho thấy học sinh có xu hướng kiểm chứng thông tin của trung tâm qua trải nghiệm của người đi trước. Chiến dịch vì thế kết hợp nội dung do người dùng tạo (UGC) với mạng lưới nhà sáng tạo có cộng đồng học sinh theo dõi.",
          ],
        },
      ],
      right: [
        {
          type: "tiles",
          items: [
            { value: "30–42%", label: "học sinh từng xem đánh giá hoặc tham khảo bên thứ ba trước khi chọn khóa học" },
            { value: "75%", label: "tỷ lệ chốt trong nhóm khách do học viên cũ giới thiệu" },
          ],
        },
      ],
    },
    {
      type: "text",
      heading: "Vì sao chọn Mini-KOL thay vì KOL lớn?",
      bullets: [
        "Chi phí booking KOL lớn cao, trong khi hiệu quả rủi ro vì học sinh có tâm lý bài xích nội dung mang dấu hiệu quảng cáo.",
        "KOC / Mini-KOL có chi phí booking thấp nên dễ tạo độ phủ lớn, nội dung chân thực, gần gũi và dễ tiếp cận.",
      ],
    },
    {
      type: "table",
      heading: "Triển khai chiến dịch trên hơn 30 kênh",
      columns: ["Mục tiêu", "Phương pháp triển khai"],
      rows: [
        ["**Tìm kiếm trên TikTok**", "Định hướng nội dung đánh giá và chia sẻ kinh nghiệm ôn thi theo các từ khóa học sinh quan tâm, nhằm tăng khả năng xuất hiện của HSA trong nhóm kết quả tìm kiếm đầu tiên."],
        ["**Truyền miệng trực tuyến (eWOM)**", "Phối hợp với các micro-KOL khai thác góc nhìn của người học. Đa dạng hóa nguồn chia sẻ để học sinh có thể trao đổi và tham khảo trước khi chọn khóa học."],
        ["**Điều phối nhà sáng tạo**", "Quy định phạm vi nội dung, tiêu chí kiểm duyệt và KPI tiếp cận. Phân bậc thù lao, thưởng theo kết quả và phối hợp với đội quảng cáo, tư vấn để tiếp nhận nhu cầu."],
      ],
    },
    { type: "text", heading: "Kết quả chiến dịch trong hai tháng" },
    {
      type: "split",
      align: "center",
      left: [
        {
          type: "tiles",
          items: [
            { value: "30", label: "nhà sáng tạo" },
            { value: "100", label: "nội dung đã sản xuất" },
            { value: "800.000", label: "lượt xem tự nhiên" },
          ],
        },
      ],
      right: [
        {
          type: "chart",
          chart: {
            kind: "bars",
            title: "Doanh thu bình quân toàn doanh nghiệp",
            subtitle: "Tỷ đồng / tháng",
            rows: [
              { label: "Tháng 4–5/2026", value: 6, display: "~6 tỷ", color: "muted" },
              { label: "Tháng 7–8/2026", value: 16, display: "16 tỷ", color: 1 },
            ],
            max: 18,
          },
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 03 · SANDBOXVN / AI ERP                                             */
/* ------------------------------------------------------------------ */
const sandbox: ProjectDetail = {
  slug: "sandbox-ai-erp",
  title: "Sandbox AI ERP",
  kicker: "B2B Product Marketing · Performance Creative · AI Content Operations",
  headline: "Định vị USP của sản phẩm Sandbox AI ERP và tái thiết lập chân dung khách hàng tiềm năng",
  period: "08/2026 – 11/2026",
  role: {
    title: "Growth Marketing Leader",
    text: "Quyết định chiến lược marketing, quản lý 4 nhân sự và định hướng tư vấn cho Sales. Báo cáo Giám đốc Marketing, trình duyệt các khoản trên 100 triệu đồng.",
  },
  blocks: [
    {
      type: "chapter",
      number: "01",
      title: "Định vị USP của sản phẩm Sandbox AI ERP và tái thiết lập chân dung khách hàng tiềm năng",
      tags: "B2B Product Marketing & Customer Research",
    },
    {
      type: "text",
      heading: "Bài toán ra mắt sản phẩm",
      paragraphs: [
        "SandboxVN ra mắt Sandbox AI ERP trong một thị trường cạnh tranh cao. Doanh thu chững lại, chi phí marketing tăng và chất lượng khách hàng tiềm năng giảm. Chi phí mỗi lead lên tới **300.000–400.000 đồng**. Việc đưa AI vào sản xuất nội dung vẫn tốn thời gian, trong khi video quảng cáo chưa thuyết phục được khán giả.",
      ],
    },
    {
      type: "text",
      heading: "Nghiên cứu lại quyết định mua ERP",
      paragraphs: [
        "Phỏng vấn chủ doanh nghiệp và nhân viên trực tiếp sử dụng ERP, phân tích đối thủ trực tiếp và các giải pháp thay thế. Nghe lại cuộc gọi tư vấn, tham gia demo các cơ hội bán hàng có giá trị dự kiến từ **30 triệu đồng**, quan sát các cuộc thảo luận trên các cộng đồng để xác định nỗi đau và rào cản khiến khách hàng trì hoãn ra quyết định.",
      ],
    },
    {
      type: "cards",
      columns: 3,
      items: [
        {
          kicker: "SME và startup",
          lines: [
            "**Rào cản:** Ngại trả tiền cho tính năng ít dùng. Kỳ vọng có thể tự xây phần mềm với AI qua Vibe Coding.",
            "**Hàm ý truyền thông:** Minh họa cách chọn phân hệ theo nhu cầu hiện tại, chi phí cơ hội, rủi ro khi tự vibe code, tiềm năng và chi phí tối ưu khi chọn SandboxVN.",
          ],
        },
        {
          kicker: "Doanh nghiệp quy mô lớn",
          lines: [
            "**Rào cản:** Thương hiệu SandboxVN còn mới với người ra quyết định. Họ cần căn cứ để tin tưởng nhà cung cấp.",
            "**Hàm ý truyền thông:** Dùng case study triển khai tại doanh nghiệp lớn, bản demo theo quy trình và kết nối qua đối tác trong ngành.",
          ],
        },
        {
          kicker: "Nhân viên sử dụng",
          lines: [
            "**Rào cản:** Lo ngại hệ thống mới làm xáo trộn công việc hằng ngày.",
            "**Hàm ý truyền thông:** Trình diễn thao tác quen thuộc trên phần mềm và vai trò của trợ lý AI ở từng phòng ban.",
          ],
        },
      ],
    },
    {
      type: "text",
      heading: "Định vị sản phẩm theo quyền chủ động của người mua",
      paragraphs: [
        "**Doanh nghiệp nhỏ sợ mua thừa, doanh nghiệp lớn sợ chọn sai nhà cung cấp.** Với nhóm đầu, Sandbox nhấn mạnh quyền chọn phân hệ theo nhu cầu và mở rộng dần. Với nhóm sau, trọng tâm là khả năng tùy chỉnh ERP và trợ lý AI theo quy trình từng bộ phận.",
        "USP của sản phẩm không đơn giản là khả năng “may đo”, mà là:",
      ],
      bullets: [
        "Mô hình sản phẩm **“chợ tính năng”** trao quyền chủ động công nghệ cho doanh nghiệp.",
        "**Đội ngũ đào tạo giàu kinh nghiệm thực chiến**, thấu hiểu bài toán của khách hàng và nỗi đau của nhân viên khi chuyển sang phần mềm, quy trình mới. Hỗ trợ nhanh, chính xác, đưa vào vận hành nhanh chóng và giảm thời gian thích nghi.",
      ],
    },

    {
      type: "chapter",
      number: "02",
      title: "Tối ưu hiệu suất quảng cáo và phễu chuyển đổi từ dữ liệu và quy trình phối hợp phòng ban",
      tags: "Performance Creative & Lead Qualification",
    },
    {
      type: "table",
      heading: "Chẩn đoán hiệu quả video và phản hồi sau đăng ký",
      columns: ["Tín hiệu quan sát", "Phân tích và quyết định"],
      rows: [
        ["**CPM 400.000–500.000 đồng**", "Video dùng người dẫn AI có tương tác thấp và được phân phối hạn chế trên Facebook. Hình ảnh thiếu chân thực dễ làm tăng hoài nghi khi khách hàng chưa biết nhiều về SandboxVN."],
        ["**Người xem rời video trong 5 giây đầu**", "Đối chiếu tỷ lệ giữ chân với từng cảnh cho thấy phần mở đầu quá dài. Đưa vấn đề vận hành vào 5 giây đầu."],
        ["**CTR cao, ít phản hồi khi Sales liên hệ, chân dung khách hàng bị sai**", "Thử nghiệm các hook, rà soát thông điệp quảng cáo và điều chỉnh câu hỏi sàng lọc trên Lead Form theo phản hồi của Sales."],
      ],
    },
    {
      type: "split",
      align: "center",
      left: [
        {
          type: "text",
          heading: "Kịch bản lấy tình huống sử dụng làm trọng tâm",
          paragraphs: [
            "Thay người dẫn ảo bằng **2D Motion Graphics**, chữ động (Kinetic Typography) và mô phỏng giao diện ERP. Kịch bản mở bằng vấn đề khách hàng gặp trong công việc.",
          ],
        },
        {
          type: "flow",
          columns: 2,
          steps: [
            { title: "Vấn đề", text: "Khách đã đăng ký nhưng bị bỏ sót." },
            { title: "Kỳ vọng", text: "Mỗi khách đều có người phụ trách." },
            { title: "Giải pháp", text: "CRM tự động phân bổ lead cho Sales." },
            { title: "Kết quả", text: "Quản lý thấy ngay khách nào chưa được liên hệ." },
          ],
        },
      ],
      right: [
        {
          type: "videos",
          items: [
            {
              src: "/projects/sandbox-ai-erp/scenario-erp.mp4",
              fullSrc: "/projects/sandbox-ai-erp/scenario-erp-full.mp4",
              alt: "Video quảng cáo ERP",
              poster: "/projects/sandbox-ai-erp/scenario-erp-poster.jpg",
            },
            {
              src: "/projects/sandbox-ai-erp/scenario-cosmetics.mp4",
              fullSrc: "/projects/sandbox-ai-erp/scenario-cosmetics-full.mp4",
              alt: "Video quảng cáo mỹ phẩm",
              poster: "/projects/sandbox-ai-erp/scenario-cosmetics-poster.jpg",
            },
          ],
        },
      ],
    },
    {
      type: "split",
      left: [
        {
          type: "chart",
          chart: {
            kind: "range",
            title: "Chi phí quảng cáo trước và sau tối ưu",
            before: "Trước tối ưu",
            after: "Sau tối ưu",
            rows: [
              { label: "CPM (đ / 1.000 lượt hiển thị)", before: [400000, 500000], after: [150000, 250000] },
              {
                label: "Chi phí mỗi lead – CPL (đ)",
                before: [300000, 400000],
                after: [150000, 185000],
                reference: { value: 243309, label: "CPL bình quân 4 tháng: 243.309 đ" },
              },
            ],
            max: 550000,
            note: "**200 triệu đồng** chi quảng cáo trong 4 tháng tạo **822 lead**.",
          },
        },
      ],
      right: [
        {
          type: "chart",
          chart: {
            kind: "bars",
            title: "Hiệu quả chuyển đổi so với quý I–II/2026",
            subtitle: "Thay đổi tương đối",
            rows: [
              { label: "CPL", value: 45, display: "−45%", color: 1 },
              { label: "Tỷ lệ lead phù hợp", value: 35, display: "+35%", color: 0 },
              { label: "Tỷ lệ demo / lead", value: 25, display: "+25%", color: 0 },
              { label: "Tỷ lệ chốt đơn", value: 20, display: "+20%", color: 0 },
              { label: "Doanh thu Sales", value: 10, display: "+10%", color: 0 },
            ],
            max: 50,
            caption: "Marketing và Sales đánh giá độ phù hợp dựa trên nhu cầu, mức độ phản hồi tư vấn, khả năng tham gia demo và tiếp tục trao đổi. Xây dựng quy trình và hướng dẫn đội Sales tạo bản demo HTML theo bài toán vận hành của từng khách hàng.",
          },
        },
      ],
    },
    {
      type: "images",
      layout: "single",
      images: [
        img(
          "sandbox-ai-erp",
          "ads-manager-sandbox-1-2.png",
          "Meta Ads Manager — dữ liệu nhóm quảng cáo Sandbox 1–2",
          "1229/768",
        ),
      ],
      caption: "Kết quả nhóm quảng cáo Sandbox 1–2 trên Meta Ads Manager (03/06/2026).",
    },
    {
      type: "images",
      layout: "single",
      images: [
        img(
          "sandbox-ai-erp",
          "ads-manager-2v-media.png",
          "Meta Ads Manager — dữ liệu chiến dịch 2V Media",
          "1229/768",
        ),
      ],
      caption: "Kết quả các nhóm quảng cáo thuộc chiến dịch 2V Media trên Meta Ads Manager (03/06/2026).",
    },

    {
      type: "chapter",
      number: "03",
      title: "Tối ưu quy trình sản xuất nội dung bằng AI và mở rộng tăng trưởng thông qua đối tác chiến lược",
      tags: "AI Content Operations & Business Partnerships",
    },
    {
      type: "text",
      heading: "Chuẩn hóa quy trình sản xuất video quảng cáo",
      paragraphs: [
        "Trước đây, 4 nhân sự media cần 1–2 ngày để sản xuất 3–4 video. Quy trình dùng AI ban đầu vẫn tốn thời gian ghép cảnh và chi phí công cụ. Đội ngũ phân tách các công đoạn để chọn công cụ phù hợp cho từng việc.",
      ],
    },
    {
      type: "flow",
      columns: 3,
      steps: [
        { title: "Viết kịch bản", text: "Dùng ChatGPT triển khai tình huống vận hành thành kịch bản, xác định cảnh cần minh họa và tính năng cần trình diễn." },
        { title: "Sản xuất hình ảnh", text: "Dùng Flow AI dựng hoạt họa 2D. Dùng Claude mô phỏng giao diện và thao tác trên Sandbox AI ERP." },
        { title: "Dựng hoàn chỉnh", text: "Dùng Claude thao tác trên CapCut để ghép cảnh từ Flow AI với bản mô phỏng phần mềm và hoàn thiện video." },
      ],
    },
    {
      type: "tiles",
      items: [
        { value: "3 video / buổi", label: "trước đây 3–4 video mất 1–2 ngày với 4 nhân sự media" },
        { value: "0", label: "nhân sự media chuyên trách cần cho quy trình mới" },
        { value: "−15%", label: "chi phí sản xuất bằng AI so với quy trình AI trước đó" },
      ],
    },
    {
      type: "split",
      left: [
        {
          type: "text",
          heading: "Phát triển TikTok và cộng đồng khách hàng",
          paragraphs: [
            "Xây dựng AI Agent phân tích, viết kịch bản, dựng và xuất video cho TikTok. Nhân vật **IT Onsite** khai thác các khó khăn trong công việc hằng ngày.",
          ],
          callouts: [
            {
              label: "Chăm sóc khách hàng tiềm năng",
              text: "Triển khai khoảng 50 bài trong các cộng đồng bên ngoài. Hai nhóm riêng tăng từ khoảng 100 lên **500–1.000 thành viên/nhóm**. Zalo thu hút **140 thành viên trong một tháng** để tiếp tục tư vấn.",
            },
          ],
        },
      ],
      right: [
        {
          type: "tiles",
          items: [
            { value: "10.000", label: "lượt xem trung bình / video sau 2 tuần" },
            { value: "+80%", label: "lượt xem tự nhiên bình quân trên các kênh" },
            { value: "100 → 1.000", label: "thành viên mỗi nhóm cộng đồng (tối đa)" },
            { value: "140", label: "thành viên Zalo trong 1 tháng" },
          ],
        },
      ],
    },
    {
      type: "split",
      align: "center",
      left: [
        {
          type: "text",
          heading: "Chiến dịch phát triển đối tác kinh doanh SandboxVN",
          paragraphs: [
            "Đội Sales gặp khó khăn khi tiếp cận doanh nghiệp lớn. Chiến dịch tận dụng uy tín và mạng lưới của đối tác để tăng truyền miệng (WOM) trong ngành và kết nối với người ra quyết định.",
            "Trong **1 tuần**, SandboxVN ký hợp đồng với **5 trưởng phòng và giám đốc** làm đối tác kinh doanh trong lĩnh vực giáo dục, hệ sinh thái kinh doanh và FMCG.",
          ],
          callouts: [
            {
              label: "Sự kiện đổi mới sáng tạo tháng 10/2026",
              text: "Điều phối 5 nhân sự giới thiệu sản phẩm và tìm đối tác tại gian hàng. Sự kiện ghi nhận **đơn hàng 20 triệu đồng**. Qua kết nối của JETRO, SandboxVN và đối tác Nhật Bản **đã thống nhất hợp tác**.",
            },
          ],
        },
      ],
      right: [
        {
          type: "tiles",
          items: [
            { value: "5", label: "đối tác kinh doanh ký trong 1 tuần" },
            { value: "20 tr đ", label: "đơn hàng tại sự kiện đổi mới sáng tạo" },
            { value: "JETRO", label: "thống nhất hợp tác với đối tác Nhật Bản" },
          ],
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 04 · DDAY AGENCY                                                    */
/* ------------------------------------------------------------------ */
const dday: ProjectDetail = {
  slug: "dday-agency",
  title: "DDAY Agency",
  kicker: "Agency Management, Integrated Marketing & P&L",
  headline: "Mô hình marketing thuê ngoài cho doanh nghiệp nhỏ",
  period: "12/2024 – 02/2026",
  role: {
    title: "Co-founder & CEO",
    text: "Một trong ba nhà đồng sáng lập. Chịu trách nhiệm cuối cùng về chiến lược, danh mục khách hàng, nhân sự, doanh thu, chi phí, lợi nhuận và dòng tiền.",
  },
  blocks: [
    {
      type: "text",
      heading: "Bài toán thương hiệu và mô hình dịch vụ",
      paragraphs: [
        "Doanh nghiệp F&B và dịch vụ cần hình ảnh nhất quán từ mạng xã hội đến điểm bán nhưng khó duy trì đội ngũ marketing riêng. DDAY cần cung cấp đủ năng lực sáng tạo, sản xuất và quảng cáo với chi phí linh hoạt theo từng hợp đồng.",
      ],
    },
    {
      type: "text",
      heading: "Thiết kế dịch vụ theo mục tiêu kinh doanh",
      paragraphs: [
        "Xác định lợi điểm khác biệt của sản phẩm qua phân tích đối thủ và hành vi người mua. Chọn kênh và KPI theo mục tiêu đặt bàn, thu hút khách tiềm năng hoặc bán hàng trực tiếp.",
      ],
    },
    {
      type: "split",
      align: "center",
      left: [
        {
          type: "text",
          heading: "Phân quyền và kiểm soát chi phí",
          paragraphs: [
            "Ba nhà sáng lập phân công phụ trách khách hàng, nguồn lực và kinh doanh. DDAY huy động **20 cộng tác viên** theo dự án. Để rút ngắn quy trình duyệt, **3 trưởng dự án** được ký hợp đồng dưới 20 triệu đồng và chịu trách nhiệm bàn giao.",
          ],
        },
      ],
      right: [
        {
          type: "org",
          levels: [
            [{ title: "Co-founder & CEO", text: "Chiến lược · P&L · quyết định cuối", key: true }],
            [
              { title: "Đồng sáng lập", text: "Khách hàng" },
              { title: "Đồng sáng lập", text: "Nguồn lực" },
              { title: "Đồng sáng lập", text: "Kinh doanh" },
            ],
            [{ title: "3 trưởng dự án", text: "Ký hợp đồng < 20 triệu đồng · chịu trách nhiệm bàn giao" }],
            [{ title: "20 cộng tác viên", text: "Huy động theo dự án" }],
          ],
        },
      ],
    },
    {
      type: "cards",
      heading: "Kết quả theo khách hàng",
      columns: 3,
      items: [
        {
          images: [img("dday-agency", "hoa-an-vien.jpg", "Hình ảnh tiệc và dịch vụ tại nhà hàng Hoa An Viên", "1/1")],
          title: "Nhà hàng Hoa An Viên",
          lines: ["Fanpage về đặt tiệc và phòng họp đạt **5.700 lượt tiếp cận**, gần **5.000 tương tác** sau 3 tháng. Nhà hàng có khoảng 20 đơn/tháng, 2/3 số đơn từ 5 triệu đồng."],
        },
        {
          images: [
            img("dday-agency", "print-tiktok-1.jpg", "Video TikTok dịch vụ in ấn bao bì", "9/16"),
            img("dday-agency", "print-tiktok-2.jpg", "Video TikTok túi giấy in thương hiệu", "9/16"),
          ],
          title: "Dịch vụ in ấn bao bì",
          lines: ["Định hướng nội dung bán hàng, trực tiếp quay dựng TikTok và Reels. Đạt hơn **2 triệu lượt tiếp cận** trong tháng đầu, CPL 120.000 đồng và chi phí mỗi hành động (CPA) **giảm 15%**."],
        },
        {
          images: [img("dday-agency", "ngoc-may-livestream.jpg", "Phòng livestream Ngọc May – Mẹ Hạnh Phúc", "1/1")],
          title: "Ngọc May – Mẹ Hạnh Phúc",
          lines: ["Thiết lập phòng livestream và viết kịch bản bán hàng. Video đạt **10.000 lượt xem** sau một tháng, tương tác **tăng 40%**, doanh thu bình quân **10 triệu đồng/phiên**."],
        },
      ],
    },
    {
      type: "gallery",
      kicker: "Sản xuất nội dung F&B · Hoa An Viên",
      items: [
        img("dday-agency", "hoa-an-vien-content.jpg", "Thiết kế nội dung F&B"),
        img("dday-agency", "hoa-an-vien-key-visual.jpg", "Key visual món ăn"),
      ],
    },
    { type: "text", heading: "Hiệu quả kinh doanh của DDAY" },
    {
      type: "split",
      align: "center",
      left: [
        {
          type: "tiles",
          items: [
            { value: "15", label: "khách hàng, gồm Phù Hoa" },
            { value: "3", label: "dự án vận hành cùng lúc (tối đa)" },
            { value: "~40 tr đ", label: "lợi nhuận sau chi phí bình quân / tháng" },
          ],
        },
      ],
      right: [
        {
          type: "chart",
          chart: {
            kind: "bars",
            title: "Doanh thu theo tháng",
            subtitle: "Triệu đồng",
            rows: [
              { label: "Bình quân", value: 55, display: "50–60 tr", color: 0, detail: "/ tháng" },
              { label: "Tháng cao nhất", value: 80, display: "80 tr", color: 1 },
            ],
            max: 90,
            note: "Thanh “bình quân” vẽ tại điểm giữa khoảng 50–60 triệu đồng.",
          },
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 05 · HSB – ĐHQGHN                                                   */
/* ------------------------------------------------------------------ */
const hsb: ProjectDetail = {
  slug: "hsb-vnu",
  title: "HSB – VNU",
  kicker: "Student Agency · Admissions Marketing",
  headline: "Xây dựng CLB Truyền thông trẻ HSB theo mô hình agency sinh viên và dẫn dắt truyền thông tuyển sinh",
  period: "08/2025 – 07/2026",
  role: {
    title: "Chủ nhiệm CLB & Trưởng dự án truyền thông vệ tinh",
    text: "Thiết kế cơ cấu CLB, tuyển thành viên, phối hợp đào tạo và làm đầu mối tiếp nhận dự án từ nhà trường. Quyết định chiến lược, phê duyệt nội dung và phân bổ ngân sách 50 triệu đồng cho 3 tháng tuyển sinh.",
  },
  blocks: [
    {
      type: "chapter",
      number: "01",
      title: "Xây dựng CLB Truyền thông trẻ HSB theo mô hình agency sinh viên",
      tags: "Nhiệm vụ 01 · Tổ chức đội ngũ và đào tạo qua dự án · Chủ nhiệm CLB Truyền thông trẻ HSB",
    },
    {
      type: "text",
      heading: "Đề bài của nhà trường",
      paragraphs: [
        "Trường Quản trị và Kinh doanh, Đại học Quốc gia Hà Nội cần một đội ngũ sinh viên có thể đảm nhận các dự án truyền thông lâu dài. Sinh viên Marketing cũng thiếu một cộng đồng thực hành, nơi có thể theo sát một yêu cầu của khách hàng từ lúc nhận đề bài đến khi bàn giao sản phẩm. Nhà trường giao nhiệm vụ xây dựng đội ngũ và mô hình hoạt động cho CLB.",
      ],
    },
    {
      type: "text",
      heading: "Vì sao tổ chức CLB theo mô hình agency?",
      paragraphs: [
        "Phân tích các đầu việc của một dự án truyền thông cho thấy kỹ năng viết, quay hay dựng chỉ giải quyết từng phần. Sinh viên còn cần học cách tìm hiểu khán giả, chuyển yêu cầu thành kế hoạch và phối hợp với người phụ trách công đoạn tiếp theo.",
        "Ban Chủ nhiệm tiếp nhận đề bài từ trường, phân công theo chuyên môn và theo dõi tiến độ đến khi bàn giao.",
      ],
    },
    {
      type: "org",
      heading: "Tổ chức ba ban chuyên môn",
      levels: [
        [{ title: "Ban Chủ nhiệm", text: "Tiếp nhận đề bài từ trường, phân công, theo dõi tiến độ đến khi bàn giao", key: true }],
        [
          { title: "Ban Truyền thông", text: "Nghiên cứu đối tượng, xác định chủ đề, lập kế hoạch nội dung và phát triển kịch bản." },
          { title: "Ban Tổ chức sản xuất", text: "Chuyển kịch bản thành sản phẩm qua quay chụp, thiết kế, dựng phim và hậu kỳ." },
          { title: "Ban Nhân sự – Sự kiện", text: "Tuyển thành viên, phối hợp tổ chức đào tạo và bố trí nhân sự cho các chương trình của CLB." },
        ],
      ],
    },
    {
      type: "split",
      left: [
        {
          type: "text",
          heading: "Đào tạo và phát triển đội ngũ",
          paragraphs: [
            "Tuyển thành viên qua các kênh của trường, phối hợp với giảng viên và chuyên gia như thầy Đinh Ngọc Sơn, thầy Trần Đăng Tuấn để đào tạo. Kết nối thêm cơ hội từ doanh nghiệp và các cuộc thi chuyên môn.",
            "CLB phát triển **từ 0 lên 80 thành viên**, đảm nhận các dự án theo hợp đồng với nhà trường và vận hành hệ thống kênh truyền thông sinh viên phục vụ tuyển sinh.",
          ],
        },
      ],
      right: [
        {
          type: "tiles",
          items: [
            { value: "0 → 80", label: "thành viên CLB" },
            { value: "3", label: "ban chuyên môn: Truyền thông, Tổ chức sản xuất, Nhân sự – Sự kiện" },
          ],
        },
      ],
    },

    {
      type: "chapter",
      number: "02",
      title: "Phát triển mô hình Student Agency và dẫn dắt chiến dịch truyền thông tuyển sinh HSB",
      tags: "Nhiệm vụ 02 · Truyền thông tuyển sinh đa kênh · Trưởng dự án truyền thông vệ tinh",
    },
    {
      type: "text",
      heading: "Đề bài tuyển sinh",
      paragraphs: [
        "HSB cần tăng nhận biết trong nhóm thí sinh và chuyển sự quan tâm thành hồ sơ ứng tuyển. Facebook chính thức chủ yếu thu hút phụ huynh. TikTok chưa xác định rõ đối tượng khán giả, nội dung có mức tiếp cận thấp. Nhận diện về HSB còn thấp, trong khi mức học phí cao khiến học sinh cân nhắc kỹ giá trị của chương trình và triển vọng nghề nghiệp.",
      ],
    },
    { type: "text", heading: "Điều thí sinh muốn kiểm chứng" },
    {
      type: "split",
      left: [
        {
          type: "text",
          paragraphs: [
            "Rà soát vai trò của từng kênh và những băn khoăn của học sinh về ngành học bão hòa, tác động của AI và cơ hội việc làm.",
          ],
        },
        {
          type: "quote",
          small: true,
          text: "“Với mức học phí này, sinh viên HSB được thực hành những gì và có lợi thế nào khi đi làm?”",
        },
        {
          type: "text",
          paragraphs: [
            "Kênh chính thức cung cấp thông tin về uy tín của ĐHQGHN, giảng viên và chương trình liên ngành. Kênh sinh viên khai thác dự án thực tế, hoạt động đổi mới sáng tạo và đời sống học đường để thí sinh đối chiếu thông tin từ trường với trải nghiệm người học.",
          ],
        },
      ],
      right: [
        {
          type: "images",
          layout: "single",
          images: [img("hsb-vnu", "campus-highlight.jpg", "Video highlight trường HSB", "16/9")],
          caption: "Video highlight trường do kênh sinh viên sản xuất.",
        },
      ],
    },
    {
      type: "chart",
      chart: {
        kind: "funnel",
        title: "Phân vai các kênh theo quá trình chọn trường",
        stages: [
          { stage: "Nhận biết", value: "2,81 triệu", text: "lượt xem trên kênh TikTok official trong 37 ngày, kết hợp livestream tuyển sinh" },
          { stage: "Tìm hiểu", value: "5.400", text: "thành viên trung bình mỗi nhóm trong hai nhóm cộng đồng, kết nối fanpage trường, MHY và các trang cuộc thi" },
          { stage: "Tư vấn", value: "350", text: "thành viên nhóm Zalo trong 30 ngày, điều hướng từ TikTok và Facebook" },
          { stage: "Ứng tuyển", value: "~75%", text: "thành viên nhóm Zalo đã nộp hồ sơ vào HSB", emphasis: true },
        ],
      },
    },
    { type: "text", heading: "Hiệu quả tuyển sinh và tăng trưởng kênh" },
    {
      type: "tiles",
      items: [
        { value: "~75%", label: "trong số 350 thành viên nhóm Zalo đã nộp hồ sơ vào HSB" },
        { value: "0 → 1.600", label: "người theo dõi tự nhiên fanpage MHY trong 4 tháng" },
        { value: "50.000+", label: "lượt xem trung bình mỗi bài" },
        { value: "~700.000", label: "lượt xem video nổi bật nhất" },
      ],
    },
    {
      type: "images",
      layout: "trio",
      images: [
        { ...img("hsb-vnu", "tiktok-channel.jpg", "Kênh TikTok tuyển sinh HSB", "1/1"), position: "top" },
        img("hsb-vnu", "mhy-video-frame.jpg", "Khung hình video MHY", "1/1"),
        img("hsb-vnu", "student-activity.jpg", "Hoạt động sinh viên HSB", "1/1"),
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 06 · AN THÁI                                                        */
/* ------------------------------------------------------------------ */
const anThai: ProjectDetail = {
  slug: "an-thai",
  title: "An Thái",
  kicker: "Experiential Marketing & Event Production",
  headline: "Thiết kế trải nghiệm thương hiệu tại Lễ hội Văn hóa PVcomBank",
  period: "07/2025 – 11/2025",
  role: {
    title: "Event Executive",
    text: "Phụ trách lập kế hoạch và sản xuất sự kiện trong vai trò Event Planner tại Công ty CP Công nghệ Giải trí và Truyền thông An Thái.",
  },
  blocks: [
    {
      type: "split",
      align: "center",
      left: [
        {
          type: "text",
          heading: "Bài toán thương hiệu",
          paragraphs: [
            "Tại Lễ hội Văn hóa 2025, PVcomBank cần chuyển thông điệp **“Bước tới kỷ nguyên vươn mình”** thành một nghi thức ngắn, dễ nhận biết, để hơn 1.000 người tham dự cùng chứng kiến thời khắc ngân hàng bước sang giai đoạn mới.",
          ],
        },
        {
          type: "text",
          heading: "Ý tưởng sân khấu và phương án dự phòng",
          paragraphs: [
            "Chọn bước chân của ban lãnh đạo làm biểu tượng cho hành trình mới. Đề xuất đặt máy chạy bộ khuất trên sân khấu và đồng bộ hình ảnh trình chiếu với từng bước đi.",
            "**Tối trước sự kiện**, sự cố thiết bị khiến khách hàng hủy phương án này. Mưa bão cũng làm hỏng hạ tầng và gián đoạn thi công gian hàng.",
          ],
        },
      ],
      right: [
        {
          type: "images",
          layout: "single",
          images: [img("an-thai", "pvcombank-stage.jpg", "Sân khấu Lễ hội Văn hoá PVcomBank 2025", "3/4")],
        },
      ],
    },
    {
      type: "flow",
      heading: "Ba hạng mục phải chuyển phương án trong một đêm",
      columns: 3,
      steps: [
        { title: "Nghi thức mở màn", text: "Cùng đội ngũ chuyển sang nghi thức kích hoạt quả cầu LED. Trực tiếp tìm và chốt nhà cung cấp thay thế trong đêm." },
        { title: "Hình ảnh sân khấu", text: "Điều phối thiết kế lại nội dung trình chiếu để đồng bộ hiệu ứng màn hình với thời điểm ban lãnh đạo kích hoạt quả cầu." },
        { title: "Không gian sự kiện", text: "Giản lược các chi tiết thi công phức tạp, bố trí lại lịch lắp đặt khi thời tiết cho phép và kiểm tra tiến độ bàn giao." },
      ],
    },
    {
      type: "tiles",
      items: [
        { value: "Đúng tiến độ", label: "lễ hội diễn ra theo kế hoạch" },
        { value: "1.000+", label: "người tham dự" },
      ],
    },
    {
      type: "split",
      align: "center",
      left: [
        {
          type: "text",
          heading: "Quản trị ngân sách và nhà cung cấp tại An Thái",
          paragraphs: [
            "Trong ngân sách **100–800 triệu đồng/sự kiện** do Giám đốc duyệt, trực tiếp phân bổ kinh phí được giao, chọn nhà cung cấp và nhân sự, giám sát thi công, nghiệm thu và báo cáo.",
          ],
        },
      ],
      right: [
        {
          type: "tiles",
          items: [
            { value: "100–800 tr đ", label: "ngân sách mỗi sự kiện" },
            { value: "~5%", label: "chi phí giảm so với sự kiện trước có quy mô và doanh thu tương đương" },
          ],
        },
      ],
    },
    {
      type: "cards",
      heading: "Sự kiện ngoại giao và cộng đồng",
      columns: 2,
      items: [
        {
          images: [
            img("an-thai", "netherlands-embassy.jpg", "Sự kiện Đại sứ quán Hà Lan", "3/4"),
            img("an-thai", "embassy-space.jpg", "Không gian sự kiện Đại sứ quán Hà Lan", "3/4"),
          ],
          title: "Đại sứ quán Hà Lan",
          kicker: "50+ khách mời",
          lines: ["Đề xuất ý tưởng không gian, thiết kế nội dung và phối hợp thi công cho sự kiện ngoại giao với khách mời là đại diện các đại sứ quán tại Hà Nội và khách quốc tế."],
        },
        {
          images: [img("an-thai", "stroke-prevention.jpg", "Chương trình Phòng ngừa Đột quỵ Quốc gia", "3/2")],
          title: "Phòng ngừa Đột quỵ Quốc gia",
          kicker: "~1.000 người",
          lines: ["Hỗ trợ tổ chức chương trình cộng đồng cho khoảng 1.000 người."],
        },
      ],
    },
  ],
};

export const projectDetails: ProjectDetail[] = [phuHoa, hsa, sandbox, dday, hsb, anThai];
