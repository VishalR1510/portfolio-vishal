export function About() {
  return (
    <section id="about" className="about section-shell">
      <header className="section-header section-header--inline" data-reveal>
        <span className="section-index">/ 06</span>
        <h2>About &<br />Current Focus</h2>
      </header>
      <div className="about-grid">
        <div className="portrait-placeholder" data-reveal>
          <img
            className="portrait-image"
            src="/vishal_passport_size_photo.png"
            alt="Portrait of Vishal R."
            loading="lazy"
            data-parallax
          />
        </div>
        <div className="about-copy" data-reveal>
          <p className="about-lead">I’m drawn to software that makes complex systems understandable.</p>
          <p>
            My engineering interests span full-stack development, applied machine learning and the practical
            design decisions that help software remain maintainable. I approach work through careful observation,
            clear implementation and measured iteration.
          </p>
          <dl className="focus-list">
            <div>
              <dt>01</dt><dd><strong>Intelligent interfaces</strong><span>Making data-rich tools clearer and easier to use.</span></dd>
            </div>
            <div>
              <dt>02</dt><dd><strong>Backend foundations</strong><span>Explicit contracts, reliable workflows and clear boundaries.</span></dd>
            </div>
            <div>
              <dt>03</dt><dd><strong>Learning systems</strong><span>Studying model behavior, retrieval and responsible implementation.</span></dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
