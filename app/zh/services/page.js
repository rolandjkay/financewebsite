export default function ZhServicesPage() {
  return (
    <>
      <section className="hero">
        <h1 className="hero-title">服务项目</h1>
        <p className="hero-lead">
          所有服务均以一对一沟通的方式进行，我会根据您的具体情况给出个性化的建议与方案。
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">核心服务</h2>
        <div className="cards">
          <div className="card">
            <h3 className="card-title">在线咨询与二次诊疗意见协调</h3>
            <p className="card-text">
              协助您选择合适的英国专科医生，整理和提交相关病历资料，并协调在线咨询时间
              （视频或电话），帮助您获得更全面的专业意见。
            </p>
          </div>

          <div className="card">
            <h3 className="card-title">赴英就医行程规划与预约协调</h3>
            <p className="card-text">
              如果您打算来英国进行检查或治疗，我可以为您协调门诊预约、检查安排以及部分住院
              相关事宜，并为您解释相关流程和时间安排。
            </p>
          </div>

          <div className="card">
            <h3 className="card-title">医疗资料整理与翻译支持</h3>
            <p className="card-text">
              根据英国医生的需求，帮助您梳理既往检查、用药和诊断信息，必要时提供英文摘要，
              以便医生迅速了解病情重点。
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">适合哪些人？</h2>
        <ul className="list">
          <li>已经在国内就诊，但希望听取英国医生的第二诊疗意见</li>
          <li>考虑未来一段时间内来英国进行进一步检查或治疗</li>
          <li>不熟悉英国医疗系统和流程，希望有人协助沟通与安排</li>
          <li>英语沟通存在困难，需要在中英之间进行信息转换和解释</li>
        </ul>
      </section>
    </>
  );
}

