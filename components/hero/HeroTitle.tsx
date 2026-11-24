import { Fragment, type CSSProperties } from "react";

const WORDS = ["Sua", "operação", "não", "espera", "o"];

const delay = (i: number) => ({ "--i": i }) as CSSProperties;

/** Palavras sobem uma a uma; "relatório." ganha a faixa ciano por trás. */
export const HeroTitle = () => (
  <h1 className="m-0 text-hero font-extrabold tracking-hero">
    {WORDS.map((word, i) => (
      <Fragment key={word}>
        <span className="word" style={delay(i)}>
          <span>{word}</span>
        </span>{" "}
      </Fragment>
    ))}
    <span className="word" style={delay(WORDS.length)}>
      <span className="hl">relatório.</span>
    </span>
  </h1>
);
