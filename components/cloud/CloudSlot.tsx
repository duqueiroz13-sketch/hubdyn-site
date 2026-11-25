import type { ShapeName } from "@/components/cloud/shapes";

/** Espaço reservado onde a nuvem toma a forma do capítulo. Não tem conteúdo. */
export const CloudSlot = ({ shape, className }: { shape: ShapeName; className?: string }) => (
  <div data-cloud-slot={shape} aria-hidden="true" className={className} />
);
