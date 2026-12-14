import { FaPlus } from "react-icons/fa6";
import { useLanguage } from "../i18n";
import "./styles/CertificatesAndResearch.css";

const galleryItems = [
  {
    image: "/images/certificate-hsb.jpg",
    alt: "Chứng nhận đóng góp tích cực cho hoạt động truyền thông của Hanoi School of Business and Management",
    placeholder: "",
  },
  { image: "", alt: "", placeholder: "Ảnh chứng chỉ / đề tài nghiên cứu 2" },
  { image: "", alt: "", placeholder: "Ảnh chứng chỉ / đề tài nghiên cứu 3" },
  { image: "", alt: "", placeholder: "Ảnh chứng chỉ / đề tài nghiên cứu 4" },
];

const CertificatesAndResearch = () => {
  const { translate } = useLanguage();

  return (
    <section className="certificates-section section-container" id="certificates">
      <h2>{translate("Chứng chỉ và đề tài nghiên cứu")}</h2>
      <div className="certificates-grid">
        {galleryItems.map((item, index) => (
          <figure className="certificate-card" key={item.image || item.placeholder}>
            {item.image ? (
              <img src={item.image} alt={item.alt} />
            ) : (
              <div className="certificate-placeholder">
                <FaPlus aria-hidden="true" />
                <span>{translate(item.placeholder)}</span>
              </div>
            )}
            {index === 0 && (
              <figcaption>{translate("Chứng nhận đóng góp truyền thông · HSB")}</figcaption>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
};

export default CertificatesAndResearch;
