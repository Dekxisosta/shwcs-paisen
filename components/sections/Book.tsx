import BookingForm from "../BookingForm";
import Eyebrow from "../Eyebrow";
import Heading2 from "../Heading2";
import Paw from "../Paw";
import { Sparkles } from "../Decor";

const PERKS = [
  { title: "No payment online", text: "Pay at the salon after the groom." },
  { title: "Confirmed by our team", text: "We assign a groomer who suits your pet." },
  { title: "Easy to reschedule", text: "Plans change, so just message us." },
];

export default function Book({ n }: { n: number }) {
  return (
    <section className="alt" id="book">
      <Sparkles n={n} />
      <div className="wrap split">
        <div>
          <Eyebrow>Book Appointment</Eyebrow>
          <Heading2>Request your slot in under 3 minutes</Heading2>
          <p className="lead">Your request starts as Pending. Once staff confirm and assign a groomer, it moves to Confirmed.</p>
          <ul className="bperks">
            {PERKS.map((p) => (
              <li key={p.title}>
                <i>
                  <Paw />
                </i>
                <span>
                  <b>{p.title}</b>
                  {p.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}
