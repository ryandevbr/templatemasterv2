import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Painel — Ryan Boutique" },
      { name: "description", content: "Painel administrativo da Ryan Boutique." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Painel — Ryan Boutique" },
      { property: "og:description", content: "Painel administrativo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <div className="grid min-h-screen place-items-center bg-surface px-4">
      <div className="max-w-md rounded-xl bg-background p-8 text-center">
        <h1 className="font-display text-3xl">Painel administrativo</h1>
        <p className="mt-3 text-sm text-muted-foreground">Área reservada para a integração com o seu sistema de gestão de produtos.</p>
        <Link to="/" className="mt-6 inline-block rounded-md bg-primary px-5 py-2.5 text-sm text-primary-foreground">Voltar à loja</Link>
      </div>
    </div>
  ),
});
