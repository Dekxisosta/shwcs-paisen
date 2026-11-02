import Eyebrow from "../Eyebrow";
import Heading2 from "../Heading2";
import PhImg from "../PhImg";
import { Sparkles } from "../Decor";
import { BRANCHES, TONES } from "@/lib/data";

export default function Branches({ n }: { n: number }) {
  return (
    <section id="branches">
      <Sparkles n={n} />
      <div className="wrap">
        <Eyebrow>Branches</Eyebrow>
        <Heading2>Find a Paisen Mutt near you</Heading2>
        <div className="grid" style={{ marginTop: "1.5rem" }} id="brn">
          {BRANCHES.map((b, i) => (
            <div className="card" key={b.name}>
              <PhImg
                className={TONES[i % 3]}
                style={{ "--ar": "16/9" } as React.CSSProperties}
                src={b.image}
                alt={`${b.name} interior`}
                caption="Photo · Branch interior"
              />
              <div className="body">
                <h3>{b.name}</h3>
                <p>
                  {b.address}
                  <br />
                  Open daily, 9 AM to 7 PM
                </p>
                <a className="btn ghost" href="#book">
                  Book here
                </a>
              </div>
            </div>
          ))}
        </div>
        <p className="note">Sample addresses, hours and contact details for this showcase.</p>
      </div>
    </section>
  );
}
