import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";

export function PINLogin({ expected, title, onSuccess }: { expected: string; title: string; onSuccess: () => void }) {
  const [digits, setDigits] = useState<string[]>(["", "", "", ""]);
  const [error, setError] = useState(false);
  const refs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];

  useEffect(() => {
    refs[0].current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function set(i: number, v: string) {
    const ch = v.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[i] = ch;
    setDigits(next);
    setError(false);
    if (ch && i < 3) refs[i + 1].current?.focus();
    if (next.every((d) => d) && next.join("").length === 4) {
      if (next.join("") === expected) onSuccess();
      else {
        setError(true);
        setDigits(["", "", "", ""]);
        setTimeout(() => refs[0].current?.focus(), 50);
      }
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-6" style={{ background: "var(--color-cream)" }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-xl ring-1 ring-black/5"
      >
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full" style={{ background: "var(--color-beige)" }}>
            <Lock className="h-6 w-6" style={{ color: "var(--color-primary-dark)" }} />
          </div>
          <h1 className="mt-4 font-display text-2xl" style={{ color: "var(--color-primary-dark)" }}>{title}</h1>
          <p className="mt-1 text-sm" style={{ color: "var(--color-text-muted)" }}>Entrez votre PIN à 4 chiffres</p>
        </div>
        <div className="flex justify-center gap-3">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={refs[i]}
              value={d}
              onChange={(e) => set(i, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Backspace" && !digits[i] && i > 0) refs[i - 1].current?.focus();
              }}
              type="password"
              inputMode="numeric"
              maxLength={1}
              className={`h-14 w-12 rounded-xl border-2 bg-[color:var(--color-cream)] text-center text-2xl font-semibold outline-none transition-all ${
                error ? "border-red-500" : "border-[color:var(--color-border)] focus:border-[color:var(--color-primary)]"
              }`}
            />
          ))}
        </div>
        {error && <p className="mt-4 text-center text-sm font-semibold" style={{ color: "#dc2626" }}>PIN incorrect</p>}
      </motion.div>
    </div>
  );
}
