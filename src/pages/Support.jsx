import { Link } from "react-router-dom";
import RarStrap from "../components/RarStrap.jsx";

const supportCards = [
  ["faq.svg", "FAQ", "This list of frequently asked questions will most likely contain the answer to your question."],
  ["lost-keys.svg", "Lost Keys", "Have you lost your key? Fill out our lost key form to retrieve your key."],
  ["windows-support.svg", "Windows 11 Support Statement", "View Windows 11 Support Statement here."],
  ["sales.svg", "Individual Sales Support", "Questions about sales and licensing can be sent to sales@win-rar.com."]
];

function Support() {
  return (
    <>
      <section className="hero-support" aria-label="Support hero">
        <div className="hero-support-inner">
          <div className="support-badge" aria-hidden="true">
            <span className="support-badge-icon"><img src="/assets/icons/support.svg" alt="" /></span>
          </div>
        </div>
      </section>

      <RarStrap />

      <main id="main" className="support-page">
        <section className="support container" aria-label="Support">
          <h1 className="support-title">Support</h1>
          <div className="support-grid">
            <div className="support-cards" aria-label="Support links">
              {supportCards.map(([icon, title, text]) => (
                <a className="support-card" href="#" key={title}>
                  <div className="support-card-icon" aria-hidden="true">
                    <img src={`/assets/icons/${icon}`} alt="" />
                    <span className="icon-label">{title}</span>
                  </div>
                  <div className="support-card-text">
                    <h2>{title}</h2>
                    <p>{text}</p>
                  </div>
                </a>
              ))}

              <Link className="support-card" to="/contact">
                <div className="support-card-icon">
                  <img src="/assets/icons/contact.svg" alt="" />
                  <span className="icon-label">Contact Us</span>
                </div>
                <div className="support-card-text">
                  <h2>Contact Us</h2>
                  <p>Send us a message directly through our contact form.</p>
                </div>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Support;
