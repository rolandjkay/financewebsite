export default function EnContactPage() {
  return (
    <>
      <section className="hero">
        <h1 className="hero-title">Contact and initial consultation</h1>
        <p className="hero-lead">
          Please use the form below to briefly describe your situation and I
          will get back to you. You can later change this text and contact
          details to match how you prefer to work.
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">Contact form (example)</h2>
        <p className="section-text">
          At the moment this form is only a visual example. To actually collect
          messages you can connect it to Netlify Forms or another form service
          after deployment.
        </p>

        <form className="contact-form">
          <div className="field-group">
            <label className="field-label" htmlFor="name">
              Name
            </label>
            <input
              id="name"
              name="name"
              className="field-input"
              placeholder="Your name"
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="contact">
              Preferred contact (WeChat, phone or email)
            </label>
            <input
              id="contact"
              name="contact"
              className="field-input"
              placeholder="WeChat ID / phone / email"
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="need">
              Main reason for contacting
            </label>
            <select id="need" name="need" className="field-select">
              <option value="">Please choose</option>
              <option value="second-opinion">
                Online second opinion from a UK doctor
              </option>
              <option value="online-consult">
                General questions / online consultation
              </option>
              <option value="treatment-uk">
                Planning treatment or investigations in the UK
              </option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="message">
              Brief description (no need to include very sensitive details)
            </label>
            <textarea
              id="message"
              name="message"
              className="field-textarea"
              placeholder="A short description of your current situation and main questions."
            />
          </div>

          <button type="button" className="button-primary">
            Not submitting yet (example)
          </button>
        </form>
      </section>
    </>
  );
}

