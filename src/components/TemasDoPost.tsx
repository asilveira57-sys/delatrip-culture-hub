import { Link } from "@tanstack/react-router";

import { categoryPath, getBrand, getCategoryByPath } from "@/lib/catalog";

/**
 * Atalhos para as categorias e marcas citadas no post. Reforça os links
 * internos (blog → catálogo) e ajuda quem quer ir direto aos produtos.
 */
export function TemasDoPost({
  categorias = [],
  marcas = [],
  className,
}: {
  categorias?: string[];
  marcas?: string[];
  className?: string;
}) {
  const cats = categorias
    .map((c) => getCategoryByPath(c))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const brs = marcas
    .map((m) => getBrand(m))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));
  if (cats.length === 0 && brs.length === 0) return null;

  const chip =
    "inline-flex min-h-9 items-center rounded-full border border-border px-4 text-sm font-semibold hover:border-primary hover:text-primary";

  return (
    <section aria-label="Categorias e marcas deste post" className={className}>
      {cats.length > 0 ? (
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Categorias
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {cats.map((c) => (
              <li key={c.id}>
                <Link to="/catalogo/$" params={{ _splat: categoryPath(c) }} className={chip}>
                  {c.nome}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {brs.length > 0 ? (
        <div className={cats.length > 0 ? "mt-6" : undefined}>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Marcas citadas
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {brs.map((b) => (
              <li key={b.slug}>
                <Link to="/$brandSlug" params={{ brandSlug: b.slug }} className={chip}>
                  {b.nome}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
