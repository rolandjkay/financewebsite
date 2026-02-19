export default function EnServicesPage() {
  return (
    <>
      <section className="hero">
        <h1 className="hero-title">Services</h1>
        <p className="hero-lead">
          All services are delivered through one‑to‑one communication and can be
          adapted to your specific situation.
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">Core services</h2>
        <div className="cards">
          <div className="card">
            <h3 className="card-title">
              Online consultations and second opinions
            </h3>
            <p className="card-text">
              Support in identifying suitable UK specialists, preparing and
              submitting relevant medical background, and coordinating online
              consultations (video or phone) so you can receive a second
              opinion.
            </p>
          </div>

          <div className="card">
            <h3 className="card-title">
              Planning and coordinating treatment visits to the UK
            </h3>
            <p className="card-text">
              For clients who decide to travel to the UK for care, I can help
              coordinate outpatient appointments, tests and key parts of your
              treatment schedule, and explain the process in practical terms.
            </p>
          </div>

          <div className="card">
            <h3 className="card-title">
              Medical document organisation and summaries
            </h3>
            <p className="card-text">
              Assist with organising, summarising and where appropriate
              translating key medical information so that UK doctors can quickly
              grasp the essentials of your history.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

