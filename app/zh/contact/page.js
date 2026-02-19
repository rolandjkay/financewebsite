export default function ZhContactPage() {
  return (
    <>
      <section className="hero">
        <h1 className="hero-title">联系方式与初次咨询</h1>
        <p className="hero-lead">
          请先通过下方表格简单介绍您的情况和需求，我会尽量在合理时间内回复您。
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">在线联系表</h2>
        <p className="section-text">
          目前本表单仅作为示例，您可以将其中的联系方式改为自己的邮箱、微信号等。
          如需真正收集表单信息，可在部署时结合 Netlify Forms 或其他表单服务。
        </p>

        <form className="contact-form">
          <div className="field-group">
            <label className="field-label" htmlFor="name">
              姓名
            </label>
            <input
              id="name"
              name="name"
              className="field-input"
              placeholder="您的姓名"
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="wechat">
              微信号（或首选联系方式）
            </label>
            <input
              id="wechat"
              name="wechat"
              className="field-input"
              placeholder="例如：微信号 / 手机号 / 邮箱"
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="need">
              主要需求
            </label>
            <select id="need" name="need" className="field-select">
              <option value="">请选择</option>
              <option value="second-opinion">在线二次诊疗意见</option>
              <option value="online-consult">在线咨询与沟通</option>
              <option value="treatment-uk">计划赴英就医</option>
              <option value="other">其他</option>
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="message">
              简要情况介绍（可不含隐私细节）
            </label>
            <textarea
              id="message"
              name="message"
              className="field-textarea"
              placeholder="简单说明目前的诊断、主要困惑或您想了解的问题。"
            />
          </div>

          <button type="button" className="button-primary">
            暂不提交（示例按钮）
          </button>
        </form>
      </section>
    </>
  );
}

