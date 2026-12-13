import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema } from "@/lib/contact-schema";
import { sendContactMessage } from "@/lib/contact.functions";
import { MSG_REQUIRED } from "@/lib/lostid-logic";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("ទំនាក់ទំនង"),
  component: ContactPage,
});

const EMPTY = { name: "", phone: "", message: "", trap: "" };
const fieldClass = "rounded-lg bg-background text-base md:text-base";
const linkClass =
  "rounded-sm hover:underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

function ContactPage() {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const send = useServerFn(sendContactMessage);
  const mutation = useMutation({ mutationFn: send });

  const set = (key: keyof typeof EMPTY) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setError(null);
    setSent(false);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (mutation.isPending) return;
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      setError(MSG_REQUIRED);
      return;
    }
    mutation.mutate(
      { data: form },
      {
        onSuccess: (result) => {
          if (!result.ok) {
            setError("មិនអាចផ្ញើសារបានទេ។ សូមព្យាយាមម្តងទៀត។");
            return;
          }
          setForm(EMPTY);
          setSent(true);
        },
        onError: () => setError("មិនអាចផ្ញើសារបានទេ។ សូមព្យាយាមម្តងទៀត។"),
      },
    );
  };

  return (
    <div className="mx-auto w-full max-w-md px-5 pt-6">
      <h1 className="text-xl font-bold">ទំនាក់ទំនង</h1>

      <ul className="mt-4 space-y-2.5 text-sm">
        <li className="flex items-center gap-3">
          <Phone className="size-4 shrink-0" aria-hidden />
          <a href="tel:023123456" className={linkClass}>
            023 123 456
          </a>
        </li>
        <li className="flex items-center gap-3">
          <Mail className="size-4 shrink-0" aria-hidden />
          <a href="mailto:support@lostid.link" className={linkClass}>
            support@lostid.link
          </a>
        </li>
        <li className="flex items-center gap-3">
          <MapPin className="size-4 shrink-0" aria-hidden />
          ភ្នំពេញ កម្ពុជា
        </li>
      </ul>

      <form onSubmit={onSubmit} noValidate className="mt-7 space-y-3">
        <Input
          aria-label="ឈ្មោះ"
          placeholder="ឈ្មោះ"
          className={`${fieldClass} h-11`}
          autoComplete="name"
          maxLength={100}
          required
          value={form.name}
          onChange={(e) => set("name")(e.target.value)}
        />
        <Input
          aria-label="លេខទូរស័ព្ទ"
          placeholder="លេខទូរស័ព្ទ"
          type="tel"
          className={`${fieldClass} h-11`}
          autoComplete="tel"
          maxLength={20}
          required
          value={form.phone}
          onChange={(e) => set("phone")(e.target.value)}
        />
        <Textarea
          aria-label="សាររបស់អ្នក"
          placeholder="សាររបស់អ្នក"
          className={`${fieldClass} min-h-32`}
          maxLength={1000}
          required
          value={form.message}
          onChange={(e) => set("message")(e.target.value)}
        />
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="hidden"
          value={form.trap}
          onChange={(e) => set("trap")(e.target.value)}
        />
        {error && (
          <p role="alert" className="text-sm font-medium text-destructive">
            {error}
          </p>
        )}
        <Button
          type="submit"
          disabled={mutation.isPending}
          className="h-12 w-full rounded-xl text-base font-semibold"
        >
          ផ្ញើសារ
        </Button>
        <p role="status" className="text-sm font-medium text-teal-foreground">
          {sent ? "បានផ្ញើសាររបស់អ្នកហើយ។ សូមអរគុណ!" : ""}
        </p>
      </form>
    </div>
  );
}
