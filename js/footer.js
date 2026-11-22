/**
 * Footer component
 * Injects site footer into #site-footer.
 */
(function () {
  function currentYear() {
    return new Date().getFullYear();
  }

  function html() {
    return `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="/" class="brand" aria-label="Mobile Device Testing Tools home">
              <span class="brand-mark">&lt;/&gt;</span>
              <span>Mobile Device<span style="color:var(--blue)"> Test</span></span>
            </a>
            <p>A free, browser-based diagnostic suite for testing your own phone &mdash; camera, mic, touch screen, sensors, battery, and more.</p>
            <a href="https://www.producthunt.com/products/mobile-device-testing-tools/reviews/new?utm_source=badge-product_review&utm_medium=badge&utm_source=badge-mobile&#0045;device&#0045;testing&#0045;tools" target="_blank" rel="noopener noreferrer"><img src="https://api.producthunt.com/widgets/embed-image/v1/product_review.svg?product_id=1387432&theme=light" alt="Mobile&#0032;Device&#0032;Testing&#0032;Tools - Check&#0032;Your&#0032;Phone&#0039;s&#0032;Hardware&#0032;&#0038;&#0032;Features&#0032;Online | Product Hunt" style="width: 250px; height: 54px;" width="250" height="54" /></a>
          </div>

          <div class="footer-col">
            <h4>Tools</h4>
            <ul>
              <li><a href="/camera-test">Camera Test</a></li>
              <li><a href="/microphone-test">Microphone Test</a></li>
              <li><a href="/touch-screen-test">Touch Screen Test</a></li>
              <li><a href="/#tools">All tools</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Site</h4>
            <ul>
              <li><a href="/#how-it-works">How it works</a></li>
              <li><a href="/#why">Why this platform</a></li>
              <li><a href="/#use-cases">Use cases</a></li>
              <li><a href="/#faq">FAQ</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Resources</h4>
            <ul>
              <li><a href="/blog">Blog</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/terms">Terms of Use</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>&copy; ${currentYear()} mobiledevice.github.io &mdash; mobile device testing, made for everyone.</span>
          <span><a href="/sitemap.xml">Sitemap</a> &middot; <a href="/privacy">Privacy</a></span>
        </div>
      </div>
    `;
  }

  function init() {
    const mount = document.getElementById('site-footer');
    if (!mount) return;
    mount.innerHTML = html();
    mount.classList.add('site-footer');
  }

  document.addEventListener('DOMContentLoaded', init);
})();
