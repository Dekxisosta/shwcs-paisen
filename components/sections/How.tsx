import Eyebrow from "../Eyebrow";
import Heading2 from "../Heading2";
import HowVideos from "../HowVideos";
import { Sparkles } from "../Decor";

export default function How({ n }: { n: number }) {
  return (
    <section className="alt how inv">
      <Sparkles n={n} />
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <clipPath id="howc" clipPathUnits="objectBoundingBox">
          <path d="M0 0H.94C1 .08 .88 .16 .94 .25S1 .42 .94 .5S.88 .66 .94 .75S1 .92 .94 1H0Z" />
        </clipPath>
      </svg>
      <div className="how-echo"></div>
      <HowVideos />
      <div className="wrap">
        <div className="how-text">
          <Eyebrow>How it works</Eyebrow>
          <Heading2>Booking is a request, not a gamble</Heading2>
          <p className="lead">
            Pick a branch, service, and pet, then choose an open slot. Staff confirm your request and assign a groomer. No online payment needed.
          </p>
          <ol className="steps hs">
            <li>
              <b>Choose</b>
              <br />
              Branch, service and pet
            </li>
            <li>
              <b>Request</b>
              <br />
              Pick an open time slot
            </li>
            <li>
              <b>Relax</b>
              <br />
              We confirm and assign a groomer
            </li>
          </ol>
          <a className="btn" href="#book">
            Start a request
          </a>
        </div>
      </div>
    </section>
  );
}
