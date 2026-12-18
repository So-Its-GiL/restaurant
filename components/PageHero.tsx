import ParallaxBg from "./ParallaxBg";

type Props = { title: string; image: string; children?: React.ReactNode; short?: boolean };

export default function PageHero({ title, image, children, short }: Props) {
  return (
    <section className={`page-hero ${short ? "page-hero--short" : ""}`}>
      <ParallaxBg
        src={image}
        speed={0.35}
        overlay="linear-gradient(180deg, rgba(5,20,15,.72), rgba(5,20,15,.55) 50%, rgba(13,50,40,.88))"
      />
      <div className="page-hero__content">
        <h1 className="page-hero__title">{title}</h1>
        <span className="tilde" aria-hidden="true">~</span>
        {children}
      </div>
    </section>
  );
}
