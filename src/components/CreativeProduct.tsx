import "./styles/CreativeProduct.css";
import image1 from "../../pics/image copy 4.png";
import image2 from "../../pics/image copy 5.png";
import image3 from "../../pics/image copy 6.png";
import image4 from "../../pics/image.png";
import image5 from "../../pics/image copy.png";
import image6 from "../../pics/image copy 2.png";
import image7 from "../../pics/IMG_8459.jpg";
import image8 from "../../pics/image copy 3.png";
import image9 from "../../pics/image copy 7.png";
import { useLanguage } from "../i18n";

const creativeProducts = [
  { image: image1, link: "https://www.facebook.com/reel/1530157785417249" },
  { image: image2, link: "https://www.facebook.com/reel/876789221501458" },
  { image: image3, link: "https://www.facebook.com/share/v/1JWBpNHYNV/" },
  {
    image: image4,
    link: "https://drive.google.com/file/d/1ASRfDlxaa8cSMejd9LSi9xlugTuU50mH/view?usp=sharing",
  },
  {
    image: image5,
    link: "https://drive.google.com/file/d/1VLQduCaOos5Ok0Abch9b38kQrAb1sTtM/view?usp=sharing",
  },
  {
    image: image6,
    link: "https://drive.google.com/file/d/1IZCxf1VdAry33zRIrizRiANq3wuf7pPV/view?usp=sharing",
  },
  { image: image7, link: "https://www.facebook.com/reel/1298516805736226" },
  {
    image: image8,
    link: "https://drive.google.com/file/d/12qcACSLonb6H43es6Hn18ODA-hDUPqI-/view?usp=sharing",
  },
  {
    image: image9,
    link: "https://drive.google.com/file/d/1HYI455UWWIwtdS9eLufDZXi_yx8ZN7yQ/view?usp=sharing",
  },
];

const CreativeProduct = () => {
  const { translate } = useLanguage();
  return (
    <section className="creative-product" aria-labelledby="creative-product-title">
      <div className="creative-product-container">
        <h2 id="creative-product-title">{translate("Sản phẩm sáng tạo")}</h2>
        <div className="creative-product-grid">
          {creativeProducts.map((product, index) => (
            <a
              className="creative-product-item"
              href={product.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${translate("Sản phẩm sáng tạo")} ${index + 1}`}
              key={product.image}
            >
              <img src={product.image} alt={`${translate("Sản phẩm sáng tạo")} ${index + 1}`} loading="lazy" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CreativeProduct;
