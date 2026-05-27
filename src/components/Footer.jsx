import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer-proto">
      <div className="footer-inner-proto container">
        <section>
          <h3>Contact information:</h3>
          <p className="small">
            Mail address:<br />
            win.rar GmbH<br />
            Marienstrasse 12<br />
            10117 Berlin<br />
            Germany
          </p>
          <ul className="footer-links">
            <li><Link to="/contact">Contact us</Link></li>
          </ul>
        </section>

        <section>
          <h3>Socials:</h3>
          <ul className="footer-links">
            <li><a href="https://www.facebook.com/winrar/" target="_blank" rel="noopener noreferrer">Facebook</a></li>
            <li><a href="https://x.com/winrar_rarlab/" target="_blank" rel="noopener noreferrer">X / Twitter</a></li>
            <li><a href="https://www.youtube.com/WinRAR-RARLAB" target="_blank" rel="noopener noreferrer">YouTube</a></li>
          </ul>
        </section>

        <section>
          <h3>Industry sectors:</h3>
          <ul className="footer-links">
            <li><a href="#">Legal</a></li>
            <li><a href="#">Government</a></li>
            <li><a href="#">Finance</a></li>
            <li><a href="#">Education</a></li>
          </ul>
        </section>

        <section>
          <h3>Newsletter:</h3>
          <p className="small">Sign up for the new WinRAR/RAR newsletter...</p>
        </section>

        <p className="copyright">© 2026 win.rar GmbH All rights reserved</p>
      </div>
    </footer>
  );
}

export default Footer;
