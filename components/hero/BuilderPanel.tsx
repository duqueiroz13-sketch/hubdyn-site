import { SECTORS, SEGMENTS, SIZE_NAMES } from "@/components/hero/data";

type Props = {
  seg: number;
  size: number;
  has: boolean[];
  onClose: () => void;
  onPickSeg: (i: number) => void;
  onPickSize: (i: number) => void;
  onToggleSec: (i: number) => void;
  onEnterCore: () => void;
  onEnterSec: (i: number) => void;
};

const CHIP = "chip min-h-11 cursor-pointer border-2 border-mut bg-transparent px-4 text-base font-semibold text-ink";

const Step = ({ label, groupLabel, children }: { label: string; groupLabel: string; children: React.ReactNode }) => (
  <div className="flex flex-col gap-2.5">
    <span className="label text-mut">{label}</span>
    <div role="group" aria-label={groupLabel} className="flex flex-wrap gap-2">
      {children}
    </div>
  </div>
);

/** Estado "montador": segmento, tamanho e setores ligados (mínimo dois). */
export const BuilderPanel = (p: Props) => (
  <div className="pop flex flex-col gap-5.5">
    <div className="flex items-center justify-between gap-3">
      <span className="label text-sm text-acc2">Monte a sua empresa</span>
      <button type="button" onClick={p.onClose} className="hard min-h-11 cursor-pointer border-2 border-ink bg-transparent px-3.5 text-btn font-bold text-ink shadow-hard-3">
        Fechar
      </button>
    </div>
    <h2 className="m-0 text-panel font-extrabold tracking-title text-balance">Monte a sua empresa. Veja ela funcionando.</h2>
    <p className="m-0 max-w-copy text-body text-mut">
      Escolha o segmento, o tamanho e os setores. O cérebro se reorganiza com a sua realidade, e a demonstração já chega preparada.
    </p>

    <Step label="1 · Segmento" groupLabel="Segmento">
      {SEGMENTS.map((g, i) => (
        <button key={g.n} type="button" aria-pressed={i === p.seg} onClick={() => p.onPickSeg(i)} className={CHIP}>
          {g.n}
        </button>
      ))}
    </Step>

    <Step label="2 · Tamanho" groupLabel="Tamanho da empresa">
      {SIZE_NAMES.map((n, i) => (
        <button key={n} type="button" aria-pressed={i === p.size} onClick={() => p.onPickSize(i)} className={CHIP}>
          {n}
        </button>
      ))}
    </Step>

    <Step label="3 · Setores que você usa" groupLabel="Setores que você usa">
      {SECTORS.map((s, i) => (
        <button key={s.name} type="button" aria-pressed={p.has[i]} onClick={() => p.onToggleSec(i)} className={`${CHIP} inline-flex items-center gap-2.5 px-3.5`}>
          <span className="box inline-block size-3 border-2 border-mut" aria-hidden="true" />
          <span>{s.name}</span>
        </button>
      ))}
    </Step>

    <div className="flex flex-wrap items-center gap-3.5 pt-1">
      <button
        type="button"
        onClick={p.onEnterCore}
        className="hard min-h-12.5 cursor-pointer border-2 border-hd-cyan bg-hd-cyan px-5 text-base font-extrabold text-hd-ink shadow-hard-4"
      >
        Entrar no núcleo
      </button>
      <a className="hard inline-flex min-h-12.5 items-center gap-2 border-2 border-ink px-5 text-base font-bold text-ink shadow-hard-4" href="#dia">
        Ver um dia na sua empresa <span className="arr" aria-hidden="true">↓</span>
      </a>
    </div>

    <div className="flex flex-wrap items-center gap-x-4.5 text-meta text-mut">
      <span>Ou entre direto em:</span>
      {SECTORS.map((s, i) =>
        p.has[i] ? (
          <button key={s.name} type="button" onClick={() => p.onEnterSec(i)} className="ulink-w min-h-11 cursor-pointer border-0 bg-transparent p-0 text-meta font-semibold text-ink">
            {s.name}
          </button>
        ) : null,
      )}
    </div>
  </div>
);
