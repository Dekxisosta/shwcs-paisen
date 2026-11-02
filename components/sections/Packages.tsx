import Eyebrow from "../Eyebrow";
import Heading2 from "../Heading2";
import PhImg from "../PhImg";
import { Sparkles } from "../Decor";
import { PACKAGES } from "@/lib/data";

export default function Packages({ n }: { n: number }) {
  return (
    <section id="packages">
      <Sparkles n={n} />
      <div className="wrap">
        <Eyebrow>Packages</Eyebrow>
        <Heading2>Bundles for happy pups</Heading2>
        <div className="grid" style={{ marginTop: "1.5rem" }}>
          {PACKAGES.map((p) => (
            <div className="card" key={p.name}>
              <PhImg className={p.tone} style={{ "--ar": "16/9" } as React.CSSProperties} src={p.image} alt={p.name} caption={`Package photo · ${p.name}`} />
              <div className="body">
                <span className="tag">{p.tag}</span>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="meta">
                  <span>{p.price}</span>
                  <span>{p.duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
