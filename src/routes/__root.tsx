import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { CartProvider } from "@/context/CartContext";
import { OrderProvider } from "@/context/OrderContext";
import { AdminProvider } from "@/context/AdminContext";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4" style={{ background: "var(--color-cream)" }}>
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl" style={{ color: "var(--color-primary-dark)" }}>404</h1>
        <h2 className="mt-4 font-display text-xl">Page introuvable</h2>
        <p className="mt-2 text-sm" style={{ color: "var(--color-text-muted)" }}>
          Cette page n'existe pas ou a été déplacée.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold text-white"
            style={{ background: "var(--color-primary)" }}
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center px-4" style={{ background: "var(--color-cream)" }}>
      <div className="max-w-md text-center">
        <h1 className="font-display text-2xl" style={{ color: "var(--color-primary-dark)" }}>Cette page n'a pas pu se charger</h1>
        <p className="mt-2 text-sm" style={{ color: "var(--color-text-muted)" }}>
          Une erreur est survenue. Vous pouvez réessayer ou revenir à l'accueil.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-white"
            style={{ background: "var(--color-primary)" }}
          >
            Réessayer
          </button>
          <a
            href="/"
            className="rounded-full border px-5 py-2.5 text-sm font-semibold"
            style={{ borderColor: "var(--color-border)", color: "var(--color-primary-dark)" }}
          >
            Accueil
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "L'Escale Africaine — Restaurant & Épicerie Fine à Lomé" },
      { name: "description", content: "Cuisine africaine saine et qualitative, épicerie fine et service traiteur à Lomé, Togo." },
      { name: "author", content: "L'Escale Africaine" },
      { property: "og:title", content: "L'Escale Africaine" },
      { property: "og:description", content: "Manger africain, sain et qualitatif sans sacrifier le goût." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap" },
      { rel: "stylesheet", href: appCss }
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <AdminProvider>
        <OrderProvider>
          <CartProvider>
            <Outlet />
          </CartProvider>
        </OrderProvider>
      </AdminProvider>
    </QueryClientProvider>
  );
}
