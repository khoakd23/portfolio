import { useLanguage } from "../i18n";
import "./styles/CertificatesAndResearch.css";

const galleryItems = [
  {
    image: "/images/certificate-hsb.jpg",
    alt: "Chứng nhận đóng góp tích cực cho hoạt động truyền thông của Hanoi School of Business and Management",
    caption: "Chứng nhận đóng góp truyền thông · HSB",
  },
  {
    image: "/images/certificates/research-article-confirmation.jpg",
    alt: "Giấy xác nhận bài báo nghiên cứu về ảnh hưởng của video ngắn trên TikTok đến sự chú ý của sinh viên",
    caption: "Giấy xác nhận bài báo nghiên cứu · Học viện Công nghệ Bưu chính Viễn thông",
  },
  {
    image: "/images/certificates/microsoft-word-specialist.jpg",
    alt: "Chứng chỉ Microsoft Office Specialist Word 2019 Associate",
    caption: "Microsoft Office Specialist · Word 2019 Associate",
  },
  {
    image: "/images/certificates/microsoft-powerpoint-specialist.jpg",
    alt: "Chứng chỉ Microsoft Office Specialist PowerPoint 2019 Associate",
    caption: "Microsoft Office Specialist · PowerPoint 2019 Associate",
  },
];

const CertificatesAndResearch = () => {
  const { translate } = useLanguage();

  return (
    <section className="certificates-section section-container" id="certificates">
      <h2>{translate("Chứng chỉ và Đề tài nghiên cứu")}</h2>
      <div className="certificates-grid">
        {galleryItems.map((item) => (
          <figure className="certificate-card" key={item.image}>
            <img src={item.image} alt={translate(item.alt)} />
            <figcaption>{translate(item.caption)}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default CertificatesAndResearch;
