import Eyebrow from "../Eyebrow";
import Heading2 from "../Heading2";
import PhImg from "../PhImg";
import { Sparkles } from "../Decor";
import { SERVICES, TONES } from "@/lib/data";

export default function Services({ n }: { n: number }) {
  return (
    <section id="services">
      <Sparkles n={n} />
      <div className="wrap">
        <Eyebrow>Services</Eyebrow>
        <Heading2>Everything a good groom needs</Heading2>
        <p className="lead">Sample prices and durations for this showcase. Final rates are confirmed at booking.</p>
        <div className="grid" style={{ marginTop: "1.5rem" }} id="svc">
          {SERVICES.map((s, i) => (
            <div className="card" key={s.name}>
              <PhImg className={TONES[i % 3]} src={s.image} alt={s.name} caption={`Photo · ${s.name}`} />
              <div className="body">
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
                <div className="meta">
                  <span>{s.price}</span>
                  <span>{s.duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
