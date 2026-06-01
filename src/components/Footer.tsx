import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, MessageCircle, Leaf } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer style={{ background: "var(--color-primary-dark)", color: "var(--color-beige)" }}>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <Leaf className="h-6 w-6" />
              <span className="font-display text-xl font-semibold">L'Escale Africaine</span>
            </div>
            <p className="mt-4 max-w-xs font-display text-lg italic leading-snug opacity-90">
              Manger africain, sain et qualitatif sans sacrifier le goût.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm uppercase tracking-widest opacity-80">Navigation</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/menu" className="hover:underline">Menu</Link></li>
              <li><Link to="/boutique" className="hover:underline">Boutique</Link></li>
              <li><Link to="/about" className="hover:underline">Notre Histoire</Link></li>
              <li><Link to="/gallery" className="hover:underline">Galerie</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm uppercase tracking-widest opacity-80">Services</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/traiteur" className="hover:underline">Traiteur & Événements</Link></li>
              <li><Link to="/reserve" className="hover:underline">Réserver une table</Link></li>
              <li><Link to="/contact" className="hover:underline">Nous contacter</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm uppercase tracking-widest opacity-80">Contact</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>Lomé, Togo</li>
              <li>Lun–Sam 10h–22h</li>
              <li>Dim 11h–20h</li>
            </ul>
            <div className="mt-5 flex items-center gap-3">
              {[
                { href: "https://instagram.com", Icon: Instagram, label: "Instagram" },
                { href: "https://facebook.com", Icon: Facebook, label: "Facebook" },
                { href: buildWhatsAppUrl("Bonjour L'Escale Africaine !"), Icon: MessageCircle, label: "WhatsApp" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-transform hover:scale-110"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs opacity-70">
          © 2025 L'Escale Africaine. Lomé, Togo.
        </div>
      </div>
    </footer>
  );
}
