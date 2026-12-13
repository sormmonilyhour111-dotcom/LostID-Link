import { createFileRoute, Link } from "@tanstack/react-router";
import { CreditCard, FilePlus, FileWarning, Search, ShieldCheck } from "lucide-react";

import { Logo } from "@/components/Logo";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => pageHead("ទំព័រដើម"),
  component: Index,
});

const actions = [
  { to: "/report", icon: FileWarning, title: "រាយការណ៍", text: "រាយការណ៍ប័ណ្ណបាត់ ៤ ជំហាន" },
  { to: "/tracking", icon: Search, title: "តាមដាន", text: "មើលស្ថានភាពសំណើ" },
  { to: "/request", icon: FilePlus, title: "ស្នើសុំប័ណ្ណថ្មី", text: "ប្រើព័ត៌មានដែលមានស្រាប់" },
  {
    to: "/emergency-pass",
    icon: CreditCard,
    title: "ប័ណ្ណបណ្តោះអាសន្ន",
    text: "មើលគំរូប័ណ្ណសម្រាប់តម្រូវការបន្ទាន់",
  },
] as const;

function Index() {
  return (
    <>
      <header className="bg-hero text-primary-foreground">
        <div className="mx-auto w-full max-w-2xl px-4 pt-5 pb-10">
          <div className="flex items-center gap-2.5">
            <Logo />
            <span className="text-base font-bold">LostID Link</span>
          </div>
          <h1 className="mt-7 text-2xl leading-[1.7] font-bold">
            រាយការណ៍អត្តសញ្ញាណប័ណ្ណជាតិបាត់ ដោយសុវត្ថិភាព និងងាយស្រួល
          </h1>
          <p className="mt-2 text-sm text-primary-foreground/85">
            បញ្ចប់ការរាយការណ៍ក្នុង ៤ ជំហាន ដោយមិនចាំបាច់ធ្វើដំណើរ។
          </p>
          <div className="mt-9 flex items-center justify-center gap-7" aria-hidden>
            <span className="h-px w-16 bg-primary-foreground/25" />
            <ShieldCheck className="size-12 text-teal" strokeWidth={1.75} />
            <span className="h-px w-16 bg-primary-foreground/25" />
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-2xl px-4 pt-5">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {actions.map((action, index) => (
            <li key={action.to}>
              <Link
                to={action.to}
                className="flex h-full flex-col rounded-2xl border border-border bg-card p-4 shadow-card transition-colors hover:border-teal focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary">
                  <action.icon className="size-5" aria-hidden />
                </span>
                <span className="mt-4 text-xs leading-4 text-muted-foreground">{index + 1}</span>
                <span className="text-base font-bold">{action.title}</span>
                <span className="text-xs leading-5 text-muted-foreground">{action.text}</span>
              </Link>
            </li>
          ))}
        </ul>

        <footer className="mt-5 rounded-2xl bg-primary px-5 py-4 text-primary-foreground">
          <p className="text-sm font-bold">LostID Link</p>
          <p className="text-xs text-primary-foreground/85">© 2026 រក្សាសិទ្ធិគ្រប់យ៉ាង</p>
        </footer>
      </div>
    </>
  );
}
