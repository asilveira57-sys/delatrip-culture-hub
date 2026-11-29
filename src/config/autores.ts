/**
 * Autores dos posts fixos do blog (src/data/posts.json).
 *
 * Os posts guardam só a chave ("boladinho"); nome e assinatura vêm daqui.
 * Para renomear o mascote em todos os posts, basta alterar este arquivo.
 */
export type Autor = {
  nome: string;
  /** Complemento exibido após o nome na linha de assinatura. */
  assinatura?: string;
  /** Personagem da marca: no schema, a autoria fica com a própria DeLaTrip. */
  mascote?: boolean;
};

export const AUTORES: Record<string, Autor> = {
  boladinho: {
    nome: "Boladinho",
    assinatura: "o gnomo que entende do riscado",
    mascote: true,
  },
};

/** Nome de exibição a partir da chave salva no post (ou o próprio texto, se não for chave). */
export function nomeDoAutor(chaveOuNome: string | null | undefined): string | null {
  if (!chaveOuNome) return null;
  return AUTORES[chaveOuNome]?.nome ?? chaveOuNome;
}

/** Autor cadastrado pelo nome de exibição (para assinatura e schema). */
export function autorPorNome(nome: string | null | undefined): Autor | undefined {
  if (!nome) return undefined;
  return Object.values(AUTORES).find((a) => a.nome === nome);
}
