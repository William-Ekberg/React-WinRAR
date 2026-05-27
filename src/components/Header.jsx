import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <NavLink className="brand" to="/" aria-label="Till startsidan">
          <img src="/assets/img/logo.svg" alt="RARLAB WinRAR" width="240" height="60" />
        </NavLink>

        <div className="topbar-right">
          <a className="lang" href="#" aria-label="Change language to English">
            <img src="/assets/img/flag-uk.png" alt="" width="28" height="28" />
            <span>Language</span>
          </a>
        </div>
      </div>

      <nav className="navstrip" aria-label="Huvudmeny">
        <div className="navstrip-inner">
          <NavLink className="home-pill" to="/" aria-label="Home">
            <span aria-hidden="true"><img src="/assets/icons/home.svg" alt="" /></span>
          </NavLink>

          <ul className="navpills">
            <li><NavLink className="pill" to="/info">INFO</NavLink></li>
            <li><NavLink className="pill" to="/downloads">DOWNLOADS</NavLink></li>
            <li><a className="pill" href="#">PARTNER</a></li>
            <li><NavLink className="pill" to="/support">SUPPORT</NavLink></li>
            <li><a className="pill" href="#">NEWS</a></li>
          </ul>

          <a className="search-pill" href="#" aria-label="Search">
            <span aria-hidden="true"><img src="/assets/icons/search.svg" alt="" /></span>
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Header;
