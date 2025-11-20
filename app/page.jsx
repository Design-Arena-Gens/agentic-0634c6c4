export default function HomePage() {
  return (
    <main className="page">
      <section className="hero">
        <div className="hero__content">
          <h1 className="hero__title">Heelo 👋</h1>
          <p className="hero__subtitle">
            Welcome to a tiny Next.js experience delivered by an autonomous coding agent.
          </p>
          <a className="hero__cta" href="#about">
            Learn more
          </a>
        </div>
        <div className="hero__graphic" aria-hidden="true">
          <div className="pulse" />
        </div>
      </section>

      <section className="card" id="about">
        <h2>About this demo</h2>
        <p>
          Built with the Next.js App Router and designed for Vercel deployment, this page shows how a
          simple prompt can become a polished interface. Customize the message, tweak the styling, or
          expand with new routes to make it your own.
        </p>
        <p>
          Need a starting point? Clone the repository, run <code>npm install</code>, then{' '}
          <code>npm run dev</code> to iterate locally.
        </p>
      </section>
    </main>
  );
}
