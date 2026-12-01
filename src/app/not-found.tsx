import Link from "next/link";
import { CallButton } from "@/components/CallButton";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="text-4xl font-bold text-brand-900">Page not found</h1>
      <p className="mt-4 text-muted">This page may have moved when we updated our website.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/services/" className="inline-flex min-h-11 items-center rounded-md border border-slate-300 px-5 font-semibold">
          See our services
        </Link>
        <CallButton />
      </div>
    </div>
  );
}
