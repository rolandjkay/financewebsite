export default function ZhAboutPage() {
  return (
    <>
      <section className="hero">
        <h1 className="hero-title">关于我</h1>
        <p className="hero-lead">
          这里是示例文案，您可以根据自己的背景、经历和资质随时修改。
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">个人背景</h2>
        <p className="section-text">
          （请根据实际情况修改）我长期生活在英国，对当地医疗体系、公立与私立机构的运作方式都有
          一定了解。同时，我会说中文和英文，可以在中英沟通中起到桥梁作用，帮助您更清楚地理解
          医生的建议和可选方案。
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">我能为您做什么？</h2>
        <ul className="list">
          <li>解释英国医疗体系的基本结构和就医流程；</li>
          <li>协助筛选合适的专家或机构（在您自己做最终选择的前提下）；</li>
          <li>帮助整理和翻译关键信息，让医生更快理解您的情况；</li>
          <li>在预约与沟通的过程中，为您把握节奏、避免信息遗漏。</li>
        </ul>
      </section>
    </>
  );
}

