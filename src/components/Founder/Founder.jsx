import "./Founder.css";

// To show the real photo: put the file in /public/images/founder/ and set the path here,
// for example: const PORTRAIT = '/images/founder/salma.jpg'. Leave empty to keep the placeholder.
const PORTRAIT = "/images/founder/PORTRAIT.jpg";

export default function Founder() {
  return (
    <>
      <span className="eyebrow founder-title">Meet the founder</span>
      <h2 id="founder-title" className="founder__title founder-title">
        Meet the person behind Sitecraft.
      </h2>
      <section className="section" aria-labelledby="founder-title">
        <div className="container founder__inner">
          <div className="founder__portrait">
            {PORTRAIT ? (
              <img
                src={PORTRAIT}
                alt="Salma Ibrahim, founder of Sitecraft"
                width="800"
                height="1000"
                loading="lazy"
              />
            ) : (
              <div
                className="founder__placeholder"
                role="img"
                aria-label="Portrait placeholder"
              >
                <svg viewBox="0 0 120 150" aria-hidden="true" focusable="false">
                  <circle cx="60" cy="52" r="24" />
                  <path d="M14 150 C 14 105, 34 88, 60 88 C 86 88, 106 105, 106 150 Z" />
                </svg>
              </div>
            )}
          </div>

          <div className="founder__content">
            <p className="founder__name">Salma Ibrahim</p>
            <p className="founder__role">
              Founder, Web Designer &amp; Developer
            </p>
            <span className="founder__rule" aria-hidden="true" />
            <div className="founder__text">
              <p>Hi, I’m Salma.</p>
              <p>
                I’m passionate about creating websites that combine great design
                with smooth functionality. I enjoy turning ideas into real
                digital experiences and helping businesses build a strong online
                presence.
              </p>
              <p>
                At Sitecraft, I handle every project with care, from the first
                design idea to the final website.
              </p>
            </div>
            <a
              href="https://salma-ibrahim-portfolio.vercel.app/"
              className="founder__portfolio-link"
            >
              View my portfolio
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
