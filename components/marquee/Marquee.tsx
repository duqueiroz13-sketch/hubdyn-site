const PHRASES = ["Avisa antes, não depois", "Acelera, não substitui", "Conecta, não espalha", "Você decide, sempre"];

const Run = () => (
  <span className="pr-10">
    {PHRASES.map((phrase) => (
      <span key={phrase}>
        {phrase} <span className="text-acc">/</span>{" "}
      </span>
    ))}
  </span>
);

/** Faixa de frases em movimento. O texto real fica no aria-label da seção. */
export const Marquee = () => (
  <section aria-label={`${PHRASES.join(". ")}.`} className="marquee overflow-hidden border-b-2 border-ink bg-bg py-6.5 text-ink">
    <div aria-hidden="true" className="marquee-track text-marquee font-extrabold tracking-marquee whitespace-nowrap">
      <Run />
      <Run />
    </div>
  </section>
);
