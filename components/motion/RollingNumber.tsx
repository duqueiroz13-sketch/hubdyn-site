const DIGITS = "0123456789";

/**
 * Número que rola dígito a dígito (frente 4). Cada dígito é uma coluna de
 * 0 a 9 que desliza; outros caracteres (":") ficam parados. O valor real
 * fica num texto oculto para leitores de tela.
 */
export const RollingNumber = ({ value, className }: { value: string | number; className?: string }) => {
  const text = String(value);
  return (
    <span className={`rolling tabular ${className ?? ""}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex">
        {[...text].map((ch, i) => {
          const d = DIGITS.indexOf(ch);
          // Chave pela posição a partir da direita: unidades continuam unidades.
          const key = text.length - i;
          if (d < 0) return <span key={`c${key}`}>{ch}</span>;
          return (
            <span key={`d${key}`} className="roll-window">
              <span className="roll-strip" style={{ transform: `translateY(${-d * 10}%)` }}>
                {[...DIGITS].map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
};
