import RarStrap from "../components/RarStrap.jsx";

const downloads = [
  ["WinRAR 7.13 Arabic 64 bit", "Installer", "3736 KB", "Windows"],
  ["WinRAR 7.13 Armenian 64 bit", "Installer", "3739 KB", "Windows"],
  ["WinRAR 7.13 Azerbaijani 64 bit", "Installer", "3737 KB", "Windows"],
  ["WinRAR 7.13 Bulgarian 64 bit", "Installer", "4112 KB", "Windows"],
  ["WinRAR 7.13 Catalan 64 bit", "Installer", "3664 KB", "Windows"],
  ["WinRAR 7.12 Chinese Simplified 64 bit", "Installer", "3840 KB", "Windows"],
  ["WinRAR 7.12 Chinese Traditional 64 bit", "Installer", "3728 KB", "Windows"],
  ["WinRAR 7.13 Croatian 64 bit", "Installer", "3739 KB", "Windows"],
  ["WinRAR 7.13 Czech 64 bit", "Installer", "3651 KB", "Windows"],
  ["WinRAR 7.13 Danish 64 bit", "Installer", "3735 KB", "Windows"],
  ["WinRAR 7.13 Dutch 64 bit", "Installer", "3736 KB", "Windows"],
  ["WinRAR 7.13 English 64 bit", "Installer", "3739 KB", "Windows"],
  ["WinRAR 7.13 Finnish 64 bit", "Installer", "3737 KB", "Windows"],
  ["WinRAR 7.12 French 64 bit", "Installer", "4112 KB", "Windows"],
  ["WinRAR 7.12 Galician 64 bit", "Installer", "3664 KB", "Windows"],
  ["WinRAR 7.13 German 64 bit", "Installer", "3840 KB", "Windows"],
  ["WinRAR 7.13 Greek 64 bit", "Installer", "3728 KB", "Windows"],
  ["WinRAR 7.13 Hungarian 64 bit", "Installer", "3739 KB", "Windows"],
  ["WinRAR 7.13 Indonesian 64 bit", "Installer", "3651 KB", "Windows"],
  ["WinRAR 7.13 Italian 64 bit", "Installer", "3735 KB", "Windows"],
  ["WinRAR 7.13 Japanese 64 bit", "Installer", "3736 KB", "Windows"],
  ["WinRAR 7.12 Korean 64 bit", "Installer", "3739 KB", "Windows"],
  ["WinRAR 7.12 Lithuanian 64 bit", "Installer", "3737 KB", "Windows"],
  ["WinRAR 7.13 Mongolian 64 bit", "Installer", "4112 KB", "Windows"],
  ["WinRAR 7.13 Polish 64 bit", "Installer", "3664 KB", "Windows"],
  ["WinRAR 7.13 Portuguese 64 bit", "Installer", "3840 KB", "Windows"],
  ["WinRAR 7.13 Portuguese Brazilian 64 bit", "Installer", "3738 KB", "Windows"],
  ["WinRAR 7.13 Romanian 64 bit", "Installer", "3739 KB", "Windows"],
  ["WinRAR 7.13 Russian 64 bit", "Installer", "3651 KB", "Windows"],
  ["WinRAR 7.12 Serbian Cyrillic 64 bit", "Installer", "3735 KB", "Windows"],
  ["WinRAR 7.12 Slovak 64 bit", "Installer", "3737 KB", "Windows"],
  ["WinRAR 7.13 Slovenian 64 bit", "Installer", "4112 KB", "Windows"],
  ["WinRAR 7.13 Spanish 64 bit", "Installer", "3664 KB", "Windows"],
  ["WinRAR 7.13 Swedish 64 bit", "Installer", "3840 KB", "Windows"],
  ["WinRAR 7.13 Thai 64 bit", "Installer", "3728 KB", "Windows"],
  ["WinRAR 7.13 Turkish 64 bit", "Installer", "3739 KB", "Windows"],
  ["WinRAR 7.13 Ukrainian 64 bit", "Installer", "3651 KB", "Windows"],
  ["WinRAR 7.12 Vietnamese 64 bit", "Installer", "3735 KB", "Windows"],
  ["RAR 7.10 for macOS ARM English", "Command line", "649 KB", "macOS"],
  ["RAR 7.10 for macOS x64 English", "Command line", "722 KB", "macOS"],
  ["RAR 7.10 for Linux English 64 bit", "Command line", "723 KB", "Linux"],
  ["RAR 7.10 for FreeBSD English 64 bit", "Command line", "740 KB", "FreeBSD"],
  ["RAR 7.20 for Android English (32 bit)", "APK", "6860 KB", "Android"],
  ["WinRAR 7.13 x64", "Installer", "3.7 MB", "Windows"],
  ["WinRAR 7.13 x86", "Installer", "3.5 MB", "Windows"],
  ["WinRAR 7.12 x64", "Installer", "3.7 MB", "Windows"],
  ["WinRAR 7.11 x64", "Installer", "3.6 MB", "Windows"],
  ["WinRAR 7.10 x64", "Installer", "3.6 MB", "Windows"],
  ["WinRAR 7.09 x64", "Installer", "3.6 MB", "Windows"]
];

function Downloads() {
  return (
    <>
      <main id="main" className="downloads-page">
        <section className="downloads-hero" aria-label="Downloads hero">
          <div className="downloads-hero-overlay" aria-hidden="true"></div>
          <div className="container downloads-hero-inner">
            <h1>Download WinRAR 7.13</h1>
            <p>If you don't know what you are looking for you are probably looking for this version:</p>
            <div className="downloads-hero-actions">
              <a className="download-btn-primary" href="#">Download 64-bit</a>
              <a className="download-btn-secondary" href="#">Download 32-bit</a>
            </div>
            <ul className="downloads-hero-meta">
              <li><strong>File size:</strong> ~3-4 MB</li>
              <li><strong>License:</strong> 40-day trial</li>
              <li><strong>OS:</strong> Windows 11 / 10 / 8.1 / 8 / 7 / Vista</li>
            </ul>
          </div>
        </section>

        <RarStrap />

        <section className="container downloads-table-section" aria-label="Download archive table">
          <div className="downloads-table-head">
            <h2 className="downloads-title">Download archive</h2>
          </div>

          <div className="downloads-table-wrap">
            <table className="downloads-table">
              <thead>
                <tr>
                  <th scope="col">Version</th>
                  <th scope="col">Type</th>
                  <th scope="col">Size</th>
                  <th scope="col">Platform</th>
                  <th scope="col" className="col-action">Download</th>
                </tr>
              </thead>
              <tbody>
                {downloads.map(([version, type, size, platform]) => (
                  <tr key={version}>
                    <td>{version}</td>
                    <td>{type}</td>
                    <td>{size}</td>
                    <td>{platform}</td>
                    <td className="col-action"><a className="table-download" href="#">Download</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="container downloads-note">
          <h2>Notes</h2>
          <p>
            NTFS is recommended to handle files larger than 4 GB.
            Linux/macOS versions are available via command-line interface only.
          </p>
        </section>
      </main>
    </>
  );
}

export default Downloads;
