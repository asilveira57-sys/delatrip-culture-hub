import { imageForKey, posts as postsJson } from "@/lib/editorial";
import { sanitizarHtml } from "@/lib/sanitize";
import { SITE_URL } from "@/lib/seo";
import { autorPorNome, nomeDoAutor } from "@/config/autores";

export const CATEGORIAS_POST = [
  "Cultura",
  "Guias & Como Escolher",
  "Marcas",
  "Tabaco",
  "Legislação",
  "Novidades",
] as const;

export type PostPublico = {
  slug: string;
  titulo: string;
  resumo: string;
  conteudoHtml: string;
  capaUrl: string | null;
  capaAlt: string | null;
  categoria: string;
  autor: string | null;
  data: string;
  /** Última edição (updated_at do banco), usada em dateModified e no sitemap. */
  atualizado?: string | null;
  seoTitulo: string | null;
  seoDescricao: string | null;
  seoKeywords: string | null;
  ogTitulo: string | null;
  ogDescricao: string | null;
  ogImagemUrl: string | null;
  ogImagemAlt: string | null;
  twitterCard: string;
};

function escaparHtml(texto: string) {
  return texto.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Negrito (**texto**) e links ([texto](/url)) dentro de uma linha. */
function markdownEmLinha(texto: string) {
  return escaparHtml(texto)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, rotulo: string, href: string) => {
      const externo = /^https?:\/\//.test(href);
      return externo
        ? `<a href="${href}" target="_blank" rel="noopener noreferrer">${rotulo}</a>`
        : `<a href="${href}">${rotulo}</a>`;
    });
}

/**
 * Converte o markdown simples dos posts fixos (src/data/posts.json) em HTML.
 * Blocos separados por linha em branco: "## " vira H2, "### " vira H3,
 * linhas começando com "- " viram lista, "1. " vira lista numerada e o resto vira parágrafo.
 * Aceita **negrito** e [links](/caminho) dentro do texto.
 */
export function markdownSimplesParaHtml(texto: string) {
  return texto
    .split("\n\n")
    .map((bloco) => bloco.trim())
    .filter(Boolean)
    .map((bloco) => {
      if (bloco.startsWith("### ")) return `<h3>${markdownEmLinha(bloco.slice(4))}</h3>`;
      if (bloco.startsWith("## ")) return `<h2>${markdownEmLinha(bloco.slice(3))}</h2>`;
      const linhas = bloco.split("\n").map((l) => l.trim());
      if (linhas.every((l) => l.startsWith("- "))) {
        return `<ul>${linhas.map((l) => `<li>${markdownEmLinha(l.slice(2))}</li>`).join("")}</ul>`;
      }
      if (linhas.every((l) => /^\d+\.\s/.test(l))) {
        return `<ol>${linhas.map((l) => `<li>${markdownEmLinha(l.replace(/^\d+\.\s/, ""))}</li>`).join("")}</ol>`;
      }
      return `<p>${markdownEmLinha(linhas.join(" "))}</p>`;
    })
    .join("");
}

type LinhaPost = {
  slug: string;
  titulo: string;
  resumo: string | null;
  conteudo_html: string | null;
  capa_url: string | null;
  capa_alt: string | null;
  categoria: string | null;
  autor: string | null;
  publicado_em: string | null;
  created_at?: string;
  updated_at?: string | null;
  seo_titulo?: string | null;
  seo_descricao?: string | null;
  seo_keywords?: string | null;
  og_titulo?: string | null;
  og_descricao?: string | null;
  og_imagem_url?: string | null;
  og_imagem_alt?: string | null;
  twitter_card?: string | null;
};

export function mapearPost(linha: LinhaPost): PostPublico {
  return {
    slug: linha.slug,
    titulo: linha.titulo,
    resumo: linha.resumo ?? "",
    conteudoHtml: sanitizarHtml(linha.conteudo_html),
    capaUrl: linha.capa_url,
    capaAlt: linha.capa_alt,
    categoria: linha.categoria ?? "Cultura",
    autor: linha.autor,
    data: (linha.publicado_em ?? linha.created_at ?? "").slice(0, 10),
    atualizado: linha.updated_at ?? null,
    seoTitulo: linha.seo_titulo ?? null,
    seoDescricao: linha.seo_descricao ?? null,
    seoKeywords: linha.seo_keywords ?? null,
    ogTitulo: linha.og_titulo ?? null,
    ogDescricao: linha.og_descricao ?? null,
    ogImagemUrl: linha.og_imagem_url ?? null,
    ogImagemAlt: linha.og_imagem_alt ?? null,
    twitterCard: linha.twitter_card ?? "summary_large_image",
  };
}

/** Fallback: o blog continua no ar lendo o JSON caso o banco falhe. */
export function postsFallback(): PostPublico[] {
  return postsJson.map((p) => ({
    slug: p.slug,
    titulo: p.titulo,
    resumo: p.resumo,
    conteudoHtml: markdownSimplesParaHtml(p.conteudo),
    // "/blog/arquivo.webp" = capa própria em public/; senão, chave de imagem local.
    capaUrl: p.imagem.startsWith("/") ? p.imagem : `asset:${p.imagem}`,
    capaAlt: p.capaAlt ?? p.titulo,
    categoria: p.categoria,
    autor: nomeDoAutor(p.autor) ?? "DeLaTrip",
    data: p.data,
    atualizado: p.atualizado ?? null,
    seoTitulo: null,
    seoDescricao: p.seoDescricao ?? null,
    seoKeywords: null,
    ogTitulo: null,
    ogDescricao: p.seoDescricao ?? null,
    ogImagemUrl: null,
    ogImagemAlt: null,
    twitterCard: "summary_large_image",
  }));
}

export const CAMPOS_POST =
  "slug, titulo, resumo, conteudo_html, capa_url, capa_alt, categoria, autor, publicado_em, created_at, updated_at, seo_titulo, seo_descricao, seo_keywords, og_titulo, og_descricao, og_imagem_url, og_imagem_alt, twitter_card";

/** Resolve a capa: "asset:chave" usa as imagens locais; o resto é URL direta. */
export function resolverCapa(capaUrl: string | null | undefined, chaveFallback = "sedas") {
  if (!capaUrl) return imageForKey(chaveFallback);
  return capaUrl.startsWith("asset:") ? imageForKey(capaUrl.slice(6)) : capaUrl;
}

/** Categorias tratadas como notícia (geram NewsArticle em vez de Article). */
const CATEGORIAS_NOTICIA = ["novidades", "noticias", "notícias", "marcas", "legislação", "legislacao"];

export function tipoSchemaDoPost(categoria: string | null | undefined) {
  return CATEGORIAS_NOTICIA.includes((categoria ?? "").trim().toLowerCase())
    ? "NewsArticle"
    : "Article";
}

/** Dados estruturados Article/NewsArticle gerados a partir do post. */
export function artigoLd(
  post: PostPublico,
  opcoes: { url: string; imagem?: string | null },
) {
  const keywords = (post.seoKeywords ?? "")
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": tipoSchemaDoPost(post.categoria),
    headline: (post.seoTitulo ?? post.titulo).slice(0, 110),
    description: post.seoDescricao ?? post.resumo,
    ...(opcoes.imagem ? { image: [opcoes.imagem] } : {}),
    ...(post.data
      ? {
          datePublished: post.data,
          // Só usa a edição como dateModified se for posterior à publicação.
          dateModified:
            post.atualizado && post.atualizado.slice(0, 10) > post.data
              ? post.atualizado
              : post.data,
        }
      : {}),
    ...(keywords.length ? { keywords } : {}),
    articleSection: post.categoria,
    inLanguage: "pt-BR",
    // Mascote assina o texto, mas a autoria no schema é da própria DeLaTrip.
    author:
      !post.autor || autorPorNome(post.autor)?.mascote
        ? { "@type": "Organization", "@id": `${SITE_URL}/#organizacao`, name: "DeLaTrip", url: SITE_URL }
        : { "@type": "Organization", name: post.autor },
    publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organizacao`, name: "DeLaTrip", url: SITE_URL },
    mainEntityOfPage: { "@type": "WebPage", "@id": opcoes.url },
    isAccessibleForFree: true,
  };
}
