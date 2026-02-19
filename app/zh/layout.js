import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "英国医疗咨询协调 | 面向中国患者",
  description:
    "为计划咨询英国医生或赴英就医的中国患者提供咨询与行政协助服务。"
};

export default function ZhLayout({ children }) {
  return (
    <div className="page-container">
      <Header />
      <main className="page-main">{children}</main>
      <Footer />
    </div>
  );
}

