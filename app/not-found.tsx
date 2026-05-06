import { Flame } from "@/components/Flame";
import { Button, ArrowRight } from "@/components/Button";

export const metadata = {
  title: "Stránka nenalezena · 404",
};

export default function NotFound() {
  return (
    <>
      <main
        id="main"
        className="min-h-screen flex items-center justify-center px-6 lg:px-16 pt-[96px] pb-[120px]"
      >
        <div className="flex flex-col items-center text-center gap-8 max-w-[640px]">
          <Flame size="md" />
          <span
            className="font-mono uppercase tracking-[0.24em] text-copper"
            style={{ fontSize: "var(--text-mono)" }}
          >
            404 · stránka nenalezena
          </span>
          <h1
            className="font-display font-black uppercase text-paper leading-[0.94] tracking-[-0.01em]"
            style={{ fontSize: "clamp(48px, 8vw, 120px)" }}
          >
            Tahle stránka <br />
            <span className="text-paper-soft">tu není.</span>
          </h1>
          <p
            className="max-w-[48ch] text-paper-soft"
            style={{ fontSize: "var(--text-lede)", lineHeight: 1.6 }}
          >
            Možná se přesunula. Možná byla jen chvilkovou poznámkou. Vraťte se
            na úvod nebo nám zavolejte.
          </p>
          <div className="mt-2 flex flex-wrap gap-3 justify-center">
            <Button href="/" rightIcon={<ArrowRight />}>
              Na úvod
            </Button>
            <Button href="tel:+420543256327" variant="ghost">
              Zavolat dispečink
            </Button>
          </div>
        </div>
      </main>
    </>
  );
}
