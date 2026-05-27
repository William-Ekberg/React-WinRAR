import { Component } from "react";
import { Link } from "react-router-dom";
import RarStrap from "../components/RarStrap.jsx";
import LikeButton from "../components/LikeButton.jsx";

class Home extends Component {
  render() {
    return (
      <>
        <Link className="hero-home-link" to="/info">
          <section className="hero-home" aria-label="Intro">
            <div className="hero-home-inner">
              <h1 className="hero-title">
                <span className="hero-main">Compress, Encrypt, Package</span><br />
                <span className="hero-sub">and Backup</span>
              </h1>
              <span className="hero-link">More about us</span>
            </div>
          </section>
        </Link>

        <RarStrap />

        <main id="main">
          <section className="split-cta" aria-label="Buy or Download">
            <a className="split-card split-buy" href="#">
              <span className="split-btn split-btn-buy">
                Buy WinRAR
                <span className="icon" aria-hidden="true">
                  <img src="/assets/icons/cart.svg" alt="" />
                </span>
              </span>
            </a>

            <Link className="split-card split-download" to="/downloads">
              <span className="split-btn split-btn-download">
                Download WinRAR
                <span className="icon" aria-hidden="true">
                  <img src="/assets/icons/download.svg" alt="" />
                </span>
              </span>
              <span className="split-sub">More download options</span>
            </Link>
          </section>

          <section className="home-summary container">
            <h2>Why WinRAR?</h2>
            <p>
              WinRAR is one of the world's most trusted compression tools,
              used by over 500 million users. It allows you to compress,
              encrypt and manage files efficiently while saving storage space
              and securing your data with powerful AES 256-bit encryption.
            </p>
            <LikeButton />
          </section>

          <section className="decorations container">
            <h2>Decorations:</h2>
            <div className="badges">
              {Array.from({ length: 18 }, (_, index) => (
                <img
                  key={index + 1}
                  src={`/assets/img/badge-${index + 1}.png`}
                  alt={`Award badge ${index + 1}`}
                  width="180"
                  height="110"
                />
              ))}
            </div>
          </section>
        </main>
      </>
    );
  }
}

export default Home;
