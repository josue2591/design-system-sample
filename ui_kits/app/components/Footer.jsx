// Footer — navy footer band + red chat FAB. Mirrors every captured
// naswa.org page footer.
function Footer() {
  return (
    <>
      <footer className="naswa-footer">
        <p className="naswa-footer__address">
          National Association of State Workforce Agencies · 444 North Capitol Street, NW · Suite 300 · Washington, DC 20001
        </p>
        <p className="naswa-footer__contact">
          <a href="mailto:naswa@naswa.org">naswa@naswa.org</a>
          <span aria-hidden="true"> | </span>
          <a href="#">Contact Us</a>
        </p>
        <div className="naswa-footer__socials" aria-label="Social">
          <span className="naswa-footer__social">in</span>
          <span className="naswa-footer__social">f</span>
          <span className="naswa-footer__social">ig</span>
          <span className="naswa-footer__social">𝕏</span>
        </div>
      </footer>
      <button className="chat-fab" aria-label="Open chat">💬</button>
    </>
  );
}

window.Footer = Footer;
globalThis.Footer = Footer;
