import { useState } from "react";

const screenshots = [
  ["shot-1.png", "WinRAR Start GUI", "WinRAR Start GUI"],
  ["shot-2.png", "Create RAR Archive", "WinRAR Wizard"],
  ["shot-3.png", "WinRAR Archive Repair option", "Extract Archive"],
  ["shot-4.png", "WinRAR Wizard", "Create RAR Archive"],
  ["shot-5.png", "Password Protected RAR archive", "Password Protected RAR archive"],
  ["shot-6.png", "Archive Info in File Properties", "Archive Info about Compression Status"],
  ["shot-7.png", "Extract Archive", "WinRAR Archive Repair option"],
  ["shot-8.png", "Archive Info about Compression Status", "Archive Info in File Properties"]
];

function ScreenshotSlider() {
  const [index, setIndex] = useState(0);
  const total = screenshots.length;
  const prevIndex = (index - 1 + total) % total;
  const nextIndex = (index + 1) % total;

  return (
    <section className="screenshots container">
      <h2>Screenshots</h2>

      <div className="shots">
        <button
          className="shots-arrow shots-arrow--prev"
          type="button"
          aria-label="Previous screenshot"
          onClick={() => setIndex(prevIndex)}
        >
          ‹
        </button>

        <div className="shots-stage">
          {screenshots.map(([file, alt, caption], i) => {
            let className = "shots-img";
            if (i === index) className += " is-active";
            if (i === nextIndex) className += " is-next";
            if (i === prevIndex) className += " is-prev";

            return (
              <img
                key={file}
                className={className}
                src={`/assets/img/${file}`}
                alt={alt}
                data-caption={caption}
              />
            );
          })}
        </div>

        <button
          className="shots-arrow shots-arrow--next"
          type="button"
          aria-label="Next screenshot"
          onClick={() => setIndex(nextIndex)}
        >
          ›
        </button>
      </div>

      <p className="shots-caption">{screenshots[index][2]}</p>

      <div className="shots-dots">
        {screenshots.map(([file], i) => (
          <button
            key={file}
            className={`shots-dot${i === index ? " is-active" : ""}`}
            type="button"
            aria-label={`Show screenshot ${i + 1}`}
            onClick={() => setIndex(i)}
          ></button>
        ))}
      </div>
    </section>
  );
}

function Info() {
  return (
    <>
      <section className="hero-home" aria-label="Intro">
        <div className="hero-home-inner">
          <h1>Compress, Encrypt, Package<br />and Backup</h1>
          <span className="hero-link">More about us</span>
        </div>
      </section>

      <main id="main" className="info-page">
        <section className="info-strap">
          <div className="strap-row strap-red"><span>Compress</span></div>
          <div className="strap-row strap-blue"><span>Encrypt</span></div>
          <div className="strap-row strap-green"><span>Backup</span></div>
          <div className="info-belt" aria-hidden="true">
            <img src="/assets/img/belt.svg" alt="" />
            <span className="belt-label">Package</span>
          </div>
        </section>

        <section className="info-video">
          <div className="container">
            <div className="video-wrapper">
              <iframe
                width="560"
                height="315"
                src="https://www.youtube.com/embed/vhXQOtGMx28?si=Ls_IjCX-ybkbtc5U"
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </section>

        <section className="info-content container info-grid">
          <div className="info-text">
            <h2 className="info-title">WinRAR 7.13</h2>
            <h3>Compress, Encrypt, Package and Backup with only one utility</h3>
            <p>With over 500 million users worldwide, WinRAR is the world's most popular compression tool!</p>
            <p>
              There is no better way to compress files for efficient and secure file transfer.
              Providing fast email transmission and well-organized data storage options,
              WinRAR also offers solutions for users working in all industries and sectors.
            </p>
            <p>
              WinRAR is a powerful archiver extractor tool, and can open all popular file formats.
            </p>
            <p>
              RAR and WinRAR are Windows 11™ and Windows 10™ compatible;
              available in over 40 languages; compatible with several operating systems (OS),
              and it is the only compression software that can work with Unicode.
            </p>
          </div>

          <div className="info-image">
            <img src="/assets/img/rar-zip.png" alt="RAR archive icon" />
          </div>
        </section>

        <section className="info-features container">
          <h3>WinRAR Features</h3>
          <ul>
            <li>
              WinRAR is a powerful compression tool with many integrated additional functions
              to help you organize your compressed archives.
            </li>
            <li>
              WinRAR puts you ahead of the crowd when it comes to compression.
              By consistently creating smaller archives, WinRAR is often faster than the competition.
            </li>
            <li>
              WinRAR supports all popular compression formats (RAR, ZIP, CAB, ARJ, LZH, TAR,
              GZip, UUE, ISO, BZIP2, Z and 7-Zip).
            </li>
            <li>
              WinRAR is ideal for multimedia files. WinRAR automatically recognizes and selects
              the best compression method.
            </li>
            <li>
              WinRAR allows you to split archives into separate volumes easily,
              making it possible to save them on several disks.
            </li>
            <li>
              WinRAR is also ideal if you are sending data through the web.
              Its AES 256-bit encryption and authenticated signature technology help keep data safe.
            </li>
            <li>
              WinRAR is a trial product, meaning you have the chance to thoroughly test it.
              The program can be used absolutely free of charge for 40 days.
            </li>
            <li>
              WinRAR licenses are valid for all available language and platform versions.
              If you have purchased several licenses, you can mix versions to meet your needs.
            </li>
          </ul>
        </section>

        <section className="overview container">
          <h2 className="overview-title">WinRAR Overview</h2>
          <div className="overview-box">
            <div className="overview-icon">
              <img src="/assets/img/rar-stack.png" alt="" aria-hidden="true" />
            </div>
            <div className="overview-text">
              <p>
                The amount of data that businesses and individuals need to process on a daily basis
                is growing every year. The requirements for protecting sensitive information,
                storage capacity and global collaboration create new challenges for both individuals
                and companies.
              </p>
              <p>
                WinRAR products provide individuals, businesses, government agencies and many other
                industries with a practical solution for sharing and storing data in a safe and secure way.
              </p>
            </div>
          </div>
        </section>

        <ScreenshotSlider />

        <section className="info-system container">
          <h2>System Requirements & Specifications</h2>

          <ul className="system-list">
            <li><strong>Operating Systems:</strong> Windows 11, 10, 8.1, 8, 7, and Vista.</li>
            <li><strong>Linux / macOS:</strong> Available via command-line interface only.</li>
            <li><strong>Android:</strong> Version 4.4 and above.</li>
            <li><strong>Memory & Storage:</strong> Extremely low system requirements; installation package is approximately 3-4 MB.</li>
            <li><strong>Architecture:</strong> Both 32-bit and 64-bit versions are supported.</li>
            <li><strong>File System:</strong> NTFS is recommended for handling files larger than 4 GB.</li>
            <li><strong>Capabilities:</strong> Supports compression dictionaries up to 64 GB, limited to 256 MB on 32-bit systems.</li>
          </ul>
        </section>
      </main>
    </>
  );
}

export default Info;
