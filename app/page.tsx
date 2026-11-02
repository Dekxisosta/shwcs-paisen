import { Fragment } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Parallax from "@/components/Parallax";
import { Divider } from "@/components/Decor";
import Hero from "@/components/sections/Hero";
import How from "@/components/sections/How";
import Services from "@/components/sections/Services";
import Packages from "@/components/sections/Packages";
import Gallery from "@/components/sections/Gallery";
import Groomers from "@/components/sections/Groomers";
import Branches from "@/components/sections/Branches";
import Book from "@/components/sections/Book";
import Contact from "@/components/sections/Contact";

/**
 * Page blocks in order. `alt` marks the tinted sections (the footer counts as tinted);
 * a wavy divider is drawn whenever the tint changes between two neighbours.
 */
const BLOCKS = [
  { Comp: Hero, alt: false },
  { Comp: How, alt: true },
  { Comp: Services, alt: false },
  { Comp: Packages, alt: false },
  { Comp: Gallery, alt: false },
  { Comp: Groomers, alt: true },
  { Comp: Branches, alt: false },
  { Comp: Book, alt: true },
  { Comp: Contact, alt: false },
] as const;

const FOOTER_INDEX = BLOCKS.length;

/** Divider in front of block `n` (the footer is block FOOTER_INDEX), or null if the tint doesn't change. */
function dividerFor(n: number, alt: boolean) {
  return alt !== BLOCKS[n - 1].alt ? <Divider n={n} up={alt} /> : null;
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        {BLOCKS.map(({ Comp, alt }, n) => (
          <Fragment key={n}>
            {n > 0 && dividerFor(n, alt)}
            <Comp n={n} />
          </Fragment>
        ))}
      </main>
      {dividerFor(FOOTER_INDEX, true)}
      <Footer />
      <Parallax />
    </>
  );
}
