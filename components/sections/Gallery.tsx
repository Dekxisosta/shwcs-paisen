import Eyebrow from "../Eyebrow";
import Heading2 from "../Heading2";
import GalleryVideo from "../GalleryVideo";
import PhImg from "../PhImg";
import { Sparkles } from "../Decor";
import { GALLERY_VIDEOS } from "@/lib/data";

const wide = { "--ar": "2.2/1" } as React.CSSProperties;

export default function Gallery({ n }: { n: number }) {
  return (
    <section>
      <Sparkles n={n} />
      <div className="wrap">
        <Eyebrow>Inside the salon</Eyebrow>
        <Heading2>A peek at grooming day</Heading2>
        <div className="gallery" style={{ marginTop: "1.5rem" }}>
          {GALLERY_VIDEOS.map((v) => (
            <GalleryVideo key={v.label} label={v.label} tone={v.tone} src={v.src} poster={v.poster} />
          ))}
          <PhImg
            className="b wide"
            style={wide}
            src="https://neakasa.com/cdn/shop/articles/how-do-i-train-my-dog-to-use-a-dog-blow-dryer-591093.jpg?v=1681930013&width=2048"
            alt="Dog being blow-dried"
            caption="Photo · Blow-dry"
          />
          <PhImg
            className="c wide"
            style={wide}
            src="https://media.istockphoto.com/id/836716796/photo/playful-dog-face-black-white-and-brown-with-nose-close-to-the-camera-lens-focus-on-face.jpg?s=612x612&w=0&k=20&c=RMrjy4z1hN9A63zoYUmJERQtcmIBHai-lgb5zhl8C98="
            alt="Close-up of a playful dog"
            caption="Photo · Close-up"
          />
        </div>
      </div>
    </section>
  );
}
