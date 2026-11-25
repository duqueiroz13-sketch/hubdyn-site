import { AXIS_HOURS, dayPosition, type DayEvent } from "@/components/day/data";
import { SECTORS } from "@/components/hero/data";

type Props = { t: number; events: DayEvent[]; has: boolean[]; approved: Record<number, true>; settledUntil: number };

const markClass = (e: DayEvent, t: number, approved: Record<number, true>, settledUntil: number) => {
  const past = e.h <= t + 1e-6;
  if (e.auto) return past ? "auto" : "";
  if (!past) return "fdec";
  return approved[e.i] || e.h <= settledUntil ? "ok" : "wait";
};

const axisAlign = (i: number) => (i === 0 ? "" : i === AXIS_HOURS.length - 1 ? "-translate-x-full" : "-translate-x-1/2");

/**
 * Linha do tempo: uma faixa por setor ligado. É decorativa (aria-hidden);
 * a mesma informação está na lista de acontecimentos. No celular rola na
 * horizontal dentro da própria caixa.
 */
export const DayTimeline = ({ t, events, has, approved, settledUntil }: Props) => {
  const now = `${dayPosition(t).toFixed(2)}%`;

  return (
    <div className="overflow-x-auto px-7 pt-5 pb-3">
      <div aria-hidden="true" className="lane-scroll">
        <div className="lane">
          <span />
          <div className="relative h-6.5 font-mono text-xs text-mut">
            {AXIS_HOURS.map((hour, i) => (
              <span key={hour} className={`absolute ${axisAlign(i)}`} style={{ left: `${dayPosition(hour)}%` }}>
                {String(hour).padStart(2, "0")}h
              </span>
            ))}
          </div>
        </div>
        {SECTORS.map((sector, si) =>
          has[si] ? (
            <div key={sector.name} className="lane border-t border-line2">
              <span className="label self-center py-4 pr-3">{sector.name}</span>
              <div className="relative min-h-13">
                <span className="absolute inset-x-0 top-1/2 h-px bg-line2" />
                <span className="absolute top-1/2 left-0 -mt-px h-0.75 bg-ink" style={{ width: now }} />
                {events
                  .filter((e) => e.sec === si)
                  .map((e) => (
                    <span key={e.i} className={`mk ${markClass(e, t, approved, settledUntil)}`} style={{ left: `${dayPosition(e.h).toFixed(2)}%` }} />
                  ))}
                <span className="now-line" style={{ left: now }} />
              </div>
            </div>
          ) : null,
        )}
      </div>
    </div>
  );
};
