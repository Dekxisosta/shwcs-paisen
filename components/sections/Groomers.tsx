import Eyebrow from "../Eyebrow";
import Heading2 from "../Heading2";
import PhImg from "../PhImg";
import { Sparkles } from "../Decor";
import { GROOMERS, TONES } from "@/lib/data";

export default function Groomers({ n }: { n: number }) {
  return (
    <section className="alt inv" id="groomers">
      <Sparkles n={n} />
      <div className="wrap">
        <Eyebrow>Our groomers</Eyebrow>
        <Heading2>Gentle hands, patient hearts</Heading2>
        <p className="lead">Sample team profiles. Every groomer is trained in fear-free handling.</p>
        <div className="grid" style={{ marginTop: "1.5rem" }} id="grm">
          {GROOMERS.map((g, i) => (
            <div className="card" key={g.name}>
              <div className="body" style={{ textAlign: "center" }}>
                <PhImg
                  className={`round ${TONES[i % 3]}`}
                  style={{ maxWidth: 140, margin: "0 auto 1rem" }}
                  src={g.image}
                  alt={g.name}
                  caption="Portrait"
                />
                <h3>{g.name}</h3>
                <p>{g.blurb}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
