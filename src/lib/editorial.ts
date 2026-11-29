import postsData from "@/data/posts.json";

import imgSedas from "@/assets/prod-sedas.jpg";
import imgDichavador from "@/assets/prod-dichavador.jpg";
import imgBong from "@/assets/prod-bong.jpg";
import imgBandeja from "@/assets/prod-bandeja.jpg";

/**
 * Módulo leve de conteúdo editorial: posts legados e imagens simbólicas.
 * Fica separado de `catalog.ts` para que blog, admin e páginas institucionais
 * não precisem carregar o índice de produtos (centenas de KB).
 */
export type Post = {
  slug: string;
  titulo: string;
  resumo: string;
  conteudo: string;
  data: string;
  categoria: string;
  imagem: string;
  autor?: string;
  /** Data da última revisão (YYYY-MM-DD), vira dateModified e lastmod. */
  atualizado?: string;
  /** Meta description própria (até ~155 caracteres). */
  seoDescricao?: string;
  /** FAQ do post; usado quando não há FAQ cadastrado no admin. */
  faq?: { pergunta: string; resposta: string }[];
  /** Texto alternativo da capa (descreve a imagem, não repete o título). */
  capaAlt?: string;
  /** Slugs de produtos do catálogo citados no post (bloco "Produtos relacionados"). */
  produtos?: string[];
  /** Slugs de outros posts para "Conteúdos relacionados". */
  relacionados?: string[];
  /** Slugs de marcas citadas (bloco "Marcas neste post"). */
  marcas?: string[];
  /** Caminhos de categoria, ex.: "sedas" ou "sedas/king-size". */
  categorias?: string[];
};

export const posts = [...(postsData as unknown as Post[])].sort((a, b) =>
  b.data.localeCompare(a.data),
);

const imagensEditoriais: Record<string, string> = {
  sedas: imgSedas,
  dichavador: imgDichavador,
  bong: imgBong,
  bandeja: imgBandeja,
};

/** Imagem de posts do blog e blocos editoriais (chave simbólica no JSON). */
export function imageForKey(key: string) {
  return imagensEditoriais[key] ?? imgSedas;
}

/** Data legível em pt-BR a partir de uma data ISO (YYYY-MM-DD). */
export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
