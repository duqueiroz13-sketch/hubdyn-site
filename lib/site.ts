/**
 * Endereço público do site. [CONFIRMAR domínio] Defina NEXT_PUBLIC_SITE_URL
 * na hospedagem antes de publicar; sem ele, canonical, sitemap e dados
 * estruturados apontam para o endereço local.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const SITE_NAME = "Hubdyn";

export const SITE_TITLE = "Hubdyn — plataforma de gestão que vai além do ERP";

export const SITE_DESCRIPTION =
  "A Hubdyn trabalha junto com o ERP da sua empresa: venda, pedidos, estoque, equipe de campo e pós-venda em um lugar só, com a Dyn IA propondo o próximo passo.";
