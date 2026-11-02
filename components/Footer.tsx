import Eyebrow from "./Eyebrow";
import HideOnError from "./HideOnError";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="ft-cta">
          <div className="ft-ct">
            <Eyebrow>Ready when you are</Eyebrow>
            <h3>Fresh, fluffy and feeling great.</h3>
            <p>Send a booking request in under 3 minutes. We confirm your slot and match your pet with a groomer.</p>
            <div className="ft-btns">
              <a className="btn ft-b" href="#book">
                Book Appointment
              </a>
              <a className="ft-l" href="#services">
                See services &rarr;
              </a>
            </div>
          </div>
          <HideOnError
            src="https://companionanimalvet.com.au/wp-content/uploads/2025/07/hero-img.webp"
            alt="A dog and a cat sitting together"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="ft-grid">
          <div className="ft-brand">
            <a className="logo" href="#top" style={{ textDecoration: "none", color: "var(--text)" }}>
              <svg className="lg" viewBox="0 0 413 406">
                <use href="#logo" />
              </svg>
              <span>
                Paisen <b>Mutt</b>
              </span>
            </a>
            <p>Gentle grooming for dogs and their people. A little more love in every visit.</p>
            <div className="ft-soc">
              <a href="#" aria-label="Instagram">Instagram</a>
              <a href="#" aria-label="Facebook">Facebook</a>
              <a href="#" aria-label="TikTok">TikTok</a>
            </div>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><a href="#services">Services</a></li>
              <li><a href="#packages">Packages</a></li>
              <li><a href="#groomers">Groomers</a></li>
              <li><a href="#branches">Branches</a></li>
              <li><a href="#book">Book Appointment</a></li>
            </ul>
          </div>
          <div>
            <h4>Opening hours</h4>
            <ul>
              <li>Mon to Fri: 9 AM to 7 PM</li>
              <li>Sat and Sun: 9 AM to 6 PM</li>
              <li>Timezone: Asia/Manila</li>
            </ul>
          </div>
          <div>
            <h4>Say hello</h4>
            <ul>
              <li><a href="#contact">+63 2 8555 0142</a></li>
              <li><a href="#contact">hello@paisenmutt.example</a></li>
              <li>12 Sample Ave., Quezon City</li>
            </ul>
          </div>
        </div>
        <div className="ft-bar">
          <span>&copy; 2026 Paisen Mutt. All rights reserved.</span>
          <span>
            <a href="#">Privacy</a> &middot; <a href="#">Terms</a>
          </span>
        </div>
        <p className="note">
          Paisen Mutt is a showcase concept, not a real business. We offer grooming only, with no veterinary care.
        </p>
      </div>
    </footer>
  );
}
