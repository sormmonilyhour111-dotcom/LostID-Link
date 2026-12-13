import { Link } from "@tanstack/react-router";
import { Home, Phone, Search } from "lucide-react";

const tabClass =
  "flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[11px] leading-5 text-muted-foreground transition-colors hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring data-[status=active]:font-bold data-[status=active]:text-primary";

export function BottomNav() {
  return (
    <nav
      aria-label="ម៉ឺនុយមេ"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background pb-[env(safe-area-inset-bottom)]"
    >
      <div className="mx-auto flex w-full max-w-2xl">
        <Link to="/" activeOptions={{ exact: true }} className={tabClass}>
          <Home className="size-5" aria-hidden />
          ទំព័រដើម
        </Link>
        <Link to="/tracking" className={tabClass}>
          <Search className="size-5" aria-hidden />
          តាមដាន
        </Link>
        <Link to="/contact" className={tabClass}>
          <Phone className="size-5" aria-hidden />
          ទំនាក់ទំនង
        </Link>
      </div>
    </nav>
  );
}
