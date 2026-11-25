import { eventTime, type DayEvent } from "@/components/day/data";
import { SECTORS } from "@/components/hero/data";

type Props = { feed: DayEvent[]; approved: Record<number, true>; settledUntil: number; empty: boolean; onApprove: (index: number) => void };

const Status = ({ event, done, settled, onApprove }: { event: DayEvent; done: boolean; settled: boolean; onApprove: (index: number) => void }) => {
  if (event.auto) return <span className="label text-xs text-mut">Automático</span>;
  if (settled) return <span className="label text-xs text-mut">Já decidido</span>;
  if (done) return <span className="label text-xs text-ok">Aprovado por você</span>;
  return (
    <button
      type="button"
      onClick={() => onApprove(event.i)}
      className="hard min-h-11 cursor-pointer border-2 border-ink bg-hd-purple px-4.5 text-btn font-extrabold text-hd-white shadow-hard-3"
    >
      Aprovar
    </button>
  );
};

/** Últimos acontecimentos do dia, com "Aprovar" nas decisões. */
export const DayFeed = ({ feed, approved, settledUntil, empty, onApprove }: Props) => (
  <div className="flex flex-col gap-2.5 border-t-2 border-ink px-7 pt-5 pb-7">
    <div className="flex flex-wrap justify-between gap-2">
      <span className="label">Últimos acontecimentos</span>
      <span className="label text-xs text-mut">Simulação com dados fictícios</span>
    </div>
    <div aria-live="polite" className="flex min-h-68 flex-col gap-2">
      {empty && <p className="m-0 py-5.5 text-lg text-mut">Aperte o play para começar o dia.</p>}
      {feed.map((event) => {
        const done = !!approved[event.i];
        const settled = event.h <= settledUntil;
        const need = !event.auto && !done && !settled;
        return (
          <div key={event.i} className={`day-feed flex flex-wrap items-center gap-x-4.5 gap-y-2 border-2 border-line2 px-4 py-3 ${need ? "need" : ""}`}>
            <span className="day-time tabular font-mono text-meta font-medium">{eventTime(event.h)}</span>
            <span className="day-who label text-xs text-acc2">{SECTORS[event.sec].name}</span>
            <span className="day-text min-w-0 text-base leading-snug">{event.txt}</span>
            <Status event={event} done={done} settled={settled} onApprove={onApprove} />
          </div>
        );
      })}
    </div>
  </div>
);
