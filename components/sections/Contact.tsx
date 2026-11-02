import ContactForm from "../ContactForm";
import Eyebrow from "../Eyebrow";
import Heading2 from "../Heading2";
import { Sparkles } from "../Decor";

export default function Contact({ n }: { n: number }) {
  return (
    <section id="contact">
      <Sparkles n={n} />
      <div className="wrap split">
        <div>
          <Eyebrow>Contact</Eyebrow>
          <Heading2>Questions? Say hello.</Heading2>
          <p className="lead">
            Phone: +63 2 8555 0142
            <br />
            Email: hello@paisenmutt.example
          </p>
          <div className="mapbox">
            <iframe
              title="Map of our totally real location"
              src="https://maps.google.com/maps?q=Longyearbyen,Svalbard&z=9&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>
          </div>
          <p className="note" style={{ margin: ".6rem 0 0" }}>
            Fake pin for the showcase: Longyearbyen, Svalbard. Bring a coat.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
