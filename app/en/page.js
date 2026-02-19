export default function EnHomePage() {
  return (
    <>
      <section className="hero">
        <h1 className="hero-title">
          UK medical consulting and coordination for Chinese clients
        </h1>
        <p className="hero-lead">
          If you are considering speaking to a UK doctor, seeking a second
          opinion, or planning medical treatment in the UK, I can help you
          understand the process, prepare documents and coordinate
          communication with UK providers.
        </p>
        <div className="hero-cta">
          <a href="/en/contact" className="button-primary">
            Book an initial consultation
          </a>
          <a href="/en/how-it-works" className="button-secondary">
            See how it works
          </a>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">How I can help</h2>
        <p className="section-text">
          Many patients and families in China are interested in UK medical
          options but face challenges such as language barriers, unfamiliar
          systems and time zone differences. My role is to act as a facilitator
          between you and UK medical providers, offering administrative and
          communication support throughout the process.
        </p>

        <div className="cards">
          <div className="card">
            <h3 className="card-title">
              Online consultations and second opinions
            </h3>
            <p className="card-text">
              Help you identify appropriate UK specialists, prepare relevant
              medical information and coordinate online consultations so you can
              receive a tailored second opinion.
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">
              Planning treatment visits to the UK
            </h3>
            <p className="card-text">
              For clients travelling to the UK, I support the planning of
              appointments, investigations and an overall schedule, helping you
              understand what to expect at each step.
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">
              Document preparation and communication support
            </h3>
            <p className="card-text">
              Assist with organising and summarising key medical information so
              that UK doctors can quickly understand your situation, and help
              bridge communication between Chinese and English.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

