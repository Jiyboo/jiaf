
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="footer">
      <div className="footer-container">
        {/* Main Footer */}
        <div className="footer-main">
          <div className="footer-brand-section">
            <a
              className="footer-brand"
              href="#home"
              aria-label="JIAF - Back to home"
            >
              JIAF<span>.</span>
            </a>

            <p className="footer-description">
              Two hearts, one little universe.
              <br />
              A story written with love, kept forever.
            </p>
          </div>

          <div className="footer-love-note">
            <span className="footer-note-label">
              A LITTLE REMINDER
            </span>

            <p>
              No matter where life takes us,
              <br />
              <span>you will always be my favorite place.</span>
            </p>

            <span className="footer-heart" aria-hidden="true">
              ♡
            </span>
          </div>
        </div>

        {/* Decorative Divider */}
        <div className="footer-divider">
          <span></span>
          <span className="footer-divider-heart">♡</span>
          <span></span>
        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <span className="footer-copyright">
            © {currentYear} JIAF. ALL RIGHTS RESERVED.
          </span>

          <span className="footer-made">
            MADE WITH <span>♥</span> AND A LITTLE MAGIC
          </span>

          <a className="footer-back-top" href="#home">
            BACK TO TOP <span>↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
