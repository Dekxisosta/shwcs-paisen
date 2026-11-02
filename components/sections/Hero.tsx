import Medal from "../Medal";
import Paw from "../Paw";
import Promo from "../Promo";
import { Sparkles } from "../Decor";
import { MEDALS } from "@/lib/data";

const TILES = [
  { href: "#services", title: "Services", sub: "Baths, brush-outs, trims and styling", text: "From a quick bath to a full cut, every groom is tailored to your dog's coat, size and mood.", cta: "See all services" },
  { href: "#packages", title: "Packages", sub: "Bundles for happy pups", text: "Pick Fresh & Tidy for a quick refresh or Full Pampering for the works, with clear inclusions.", cta: "Compare packages" },
  { href: "#groomers", title: "Groomers", sub: "Gentle hands, patient hearts", text: "Meet the team who'll match with your pet, take it slow, and keep every visit calm and stress-free.", cta: "Meet the team" },
];

export default function Hero({ n }: { n: number }) {
  return (
    <section>
      <Sparkles n={n} />
      <div className="hero-paws" aria-hidden="true">
        {["a", "b", "c", "d"].map((c) => (
          <Paw key={c} className={c} />
        ))}
      </div>
      <Promo />
      <div className="wrap hero-top">
        <span className="chip">
          <i className="dot"></i>Now booking: slots open this week
        </span>
        <span className="chip">
          <Paw />
          Gentle, fear-free handling
        </span>
        <span className="chip">
          <Paw />
          Dogs of every size
        </span>
      </div>
      <div className="wrap hero">
        <div>
          <span className="eyebrow">
            <Paw />
            Pet grooming &amp; care
          </span>
          <h1>
            A little more{" "}
            <span className="hl">
              love
              <svg viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M2 6q12-8 24 0t24 0t24 0t24 0" />
              </svg>
            </span>{" "}
            in every visit.
          </h1>
          <p className="lead">
            Gentle grooming for dogs and their people. Send a request online, and our team will confirm your slot and match your pet with a groomer.
          </p>
          <div className="cta">
            <span className="bw">
              <a className="btn bite" href="#book">
                <Paw className="pawi" />
                Book Appointment
              </a>
            </span>
            <a className="btn ghost" href="#services">
              See services
            </a>
          </div>
          <div className="awh">
            {MEDALS.map((m, i) => (
              <Medal key={m.title} index={i} title={m.title} level={m.level} big={"big" in m} />
            ))}
          </div>
        </div>
        <div className="hero-art">
          <div className="blob"></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/hero.webp"
            alt="A bulldog, two cats, a spaniel and a beagle sitting together"
            width={1000}
            height={582}
            fetchPriority="high"
          />
        </div>
      </div>
      <div className="wrap">
        <div className="hero-tiles">
          {TILES.map((t) => (
            <a key={t.href} href={t.href}>
              <i>
                <Paw />
              </i>
              <span>
                <b>{t.title}</b>
                <small>{t.sub}</small>
                <em>{t.text}</em>
                <u>{t.cta} &rarr;</u>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
