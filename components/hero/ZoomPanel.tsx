import type { FeedItem } from "@/components/hero/useHero";
import { RollingNumber } from "@/components/motion/RollingNumber";

type Props = {
  name: string;
  text: string;
  people: string;
  autoN: number;
  pending: number;
  feed: FeedItem[];
  onBack: () => void;
  onApprove: (id: number) => void;
};

const FeedStatus = ({ item, onApprove }: { item: FeedItem; onApprove: (id: number) => void }) => {
  if (item.auto) return <span className="label text-xs text-mut">Automático</span>;
  if (item.done) return <span className="label text-xs text-ok">Aprovado por você</span>;
  return (
    <button
      type="button"
      onClick={() => onApprove(item.id)}
      className="hard min-h-11 cursor-pointer border-2 border-ink bg-ink px-4 text-btn font-extrabold text-bg shadow-purple-3"
    >
      Aprovar
    </button>
  );
};

/** Estado "dentro de um setor ou do núcleo": eventos e contadores simulados. */
export const ZoomPanel = ({ name, text, people, autoN, pending, feed, onBack, onApprove }: Props) => (
  <div className="pop flex flex-col gap-5">
    <button
      type="button"
      onClick={onBack}
      className="hard min-h-11.5 cursor-pointer self-start border-2 border-ink bg-transparent px-4 text-btn font-bold text-ink shadow-hard-4"
    >
      ← Visão geral
    </button>

    <div className="flex flex-col gap-2.5">
      <span className="label text-sm text-acc2">Você está em</span>
      <h3 className="m-0 text-zoom font-extrabold tracking-title">{name}</h3>
      <p className="m-0 text-body leading-snug text-mut">{text}</p>
      <span className="label text-mut">{people}</span>
    </div>

    <div className="grid grid-cols-2 gap-0.5 border-2 border-ink bg-ink">
      <div className="flex flex-col gap-0.5 bg-bg px-4 py-3.5">
        <RollingNumber value={autoN} className="font-mono text-count font-medium text-acc2" />
        <span className="text-sm text-mut">feitos pelo sistema</span>
      </div>
      <div className="flex flex-col gap-0.5 bg-bg px-4 py-3.5">
        <RollingNumber value={pending} className="font-mono text-count font-medium text-ink" />
        <span className="text-sm text-mut">esperando você</span>
      </div>
    </div>

    <div aria-live="polite" className="flex min-h-72.5 flex-col gap-2">
      {feed.map((item, i) => (
        <div
          key={item.id}
          className={`flex flex-wrap items-center justify-between gap-x-3.5 gap-y-2.5 border border-line2 bg-bg px-4 py-3.5 ${i === 0 ? "pop" : ""}`}
        >
          <div className="flex min-w-0 feed-copy flex-col gap-1">
            <span className="label text-xs text-acc2">{item.who}</span>
            <span className="text-base leading-snug">{item.txt}</span>
          </div>
          <FeedStatus item={item} onApprove={onApprove} />
        </div>
      ))}
    </div>

    <span className="label text-xs text-mut">Simulação com dados fictícios</span>
  </div>
);
