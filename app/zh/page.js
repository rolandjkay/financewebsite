export default function ZhHomePage() {
  return (
    <>
      <section className="hero">
        <h1 className="hero-title">为中国患者对接英国医生与医疗服务</h1>
        <p className="hero-lead">
          如果您或家人正在考虑向英国医生咨询、获取二次诊疗意见，或计划赴英就医，我可以帮您
          理清流程、准备资料，并协调与英国医疗机构的沟通。
        </p>
        <div className="hero-cta">
          <a href="/zh/contact" className="button-primary">
            预约初次咨询
          </a>
          <a href="/zh/how-it-works" className="button-secondary">
            了解服务流程
          </a>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">我可以为您提供什么帮助？</h2>
        <p className="section-text">
          很多中国患者希望了解英国的医疗选择、医生背景以及可行的治疗方案，但往往面临信息不对称、
          语言沟通和时间差等问题。我的工作是作为中间协调人，帮助您与英国的医生和医疗机构建立联系，
          并在整个过程中提供行政与沟通支持。
        </p>

        <div className="cards">
          <div className="card">
            <h3 className="card-title">在线咨询与二次意见协调</h3>
            <p className="card-text">
              根据您的需求和病情背景，协助您预约合适的英国医生进行在线咨询，获取针对性的二次诊疗
              意见或治疗建议。
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">赴英就医行程与预约安排</h3>
            <p className="card-text">
              如果您计划赴英国就医，我可以帮助您梳理就诊流程，协助与医院或私人诊所沟通，并协调
              相关检查、门诊或住院安排。
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">医疗资料准备与沟通支持</h3>
            <p className="card-text">
              帮助您整理、翻译和归纳重要的既往病历、检查结果和用药信息，以便英国医生更高效地了解
              您的情况，并在沟通过程中减少误解。
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

