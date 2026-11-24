import { HERO_DEFAULT_TEXT, ROLES } from "@/components/hero/data";

type Props = {
  role: number;
  onPickRole: (i: number) => void;
  onOpenBuild: () => void;
};

/** Estado "apresentação": Ver como, parágrafo e os dois botões. */
export const IntroPanel = ({ role, onPickRole, onOpenBuild }: Props) => (
  <div className="pop flex flex-col gap-6">
    <div role="group" aria-label="Ver a página como" className="flex flex-wrap items-center gap-2">
      <span className="label mr-1.5">Ver como</span>
      {ROLES.map((r, i) => (
        <button
          key={r.n}
          type="button"
          aria-pressed={i === role}
          onClick={() => onPickRole(i)}
          className="pchip min-h-11 cursor-pointer border-2 border-ink bg-bg px-4 text-base font-bold text-ink"
        >
          {r.n}
        </button>
      ))}
    </div>

    <p key={role} aria-live="polite" className={`m-0 lede-box text-lede font-medium text-pretty ${role >= 0 ? "pop" : ""}`}>
      {role < 0 ? HERO_DEFAULT_TEXT : ROLES[role].text}
    </p>

    <div className="flex flex-wrap items-center gap-4.5">
      <a className="hard bg-hd-purple px-6.5 py-4.5 text-cta font-bold text-hd-white shadow-hard-6" href="#demo">
        Agendar demonstração <span className="arr" aria-hidden="true">→</span>
      </a>
      <button
        type="button"
        onClick={onOpenBuild}
        className="hard min-h-15 cursor-pointer border-2 border-ink bg-bg px-6 text-cta font-bold text-ink shadow-hard-6"
      >
        Monte a sua empresa
      </button>
    </div>

    <span className="label text-mut">Clique no cérebro ou em um setor para ver o trabalho acontecendo</span>
  </div>
);
