import Link from "next/link";

export default function Home() {
  return (
    <div className="page-container">
      <main className="page-main">
        <section className="hero">
          <h1 className="hero-title">选择您的语言 · Select your language</h1>
          <p className="hero-lead">
            为计划咨询英国医生或赴英就医的中国患者提供咨询与行政协助服务。
            <br />
            Advisory and administrative support for Chinese clients accessing UK
            doctors and medical services.
          </p>
          <div className="hero-cta">
            <Link href="/zh" className="button-primary">
              进入中文网站
            </Link>
            <Link href="/en" className="button-secondary">
              Go to English site
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

