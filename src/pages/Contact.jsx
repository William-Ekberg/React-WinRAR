import RarStrap from "../components/RarStrap.jsx";

function Contact() {
  return (
    <>
      <section className="hero-support" aria-label="Contact hero">
        <div className="hero-support-inner">
          <div className="support-badge" aria-hidden="true">
            <span className="support-badge-icon">
              <img src="/assets/icons/support.svg" alt="" />
            </span>
          </div>
        </div>
      </section>

      <RarStrap />

      <main id="main" className="contact-page">
        <section className="contact container" id="contact-form">
          <h1>Contact Us</h1>

          <div className="contact-layout">
            <form className="contact-form" action="mailto:william.ekberg@outlook.com" method="post" encType="text/plain">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" name="name" required />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email" required />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" name="subject" />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="6" required></textarea>
              </div>

              <button type="submit" className="contact-btn">Send Message</button>
            </form>

            <div className="contact-info-box">
              <h2>Support Information</h2>
              <p>
                Our team is happy to assist you with technical questions,
                licensing inquiries and general information.
              </p>

              <ul className="contact-info-list">
                <li><strong>Response time:</strong> 1-2 business days</li>
                <li><strong>Languages:</strong> English & German</li>
                <li><strong>Support hours:</strong> Mon-Fri, 9:00-17:00 CET</li>
              </ul>

              <p className="contact-note">
                For license recovery or urgent matters, please include your
                order number in your message.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Contact;
