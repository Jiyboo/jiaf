
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <a className="footer-brand" href="#home">
        JIAF<span>.</span>
      </a>

      <p>Two hearts. One little universe.</p>

      <div className="footer-bottom">
        <span>© {currentYear} JIAF. MADE WITH LOVE.</span>
        <span>FOREVER & ALWAYS ♡</span>
      </div>
    </footer>
  );
}

export default Footer;
