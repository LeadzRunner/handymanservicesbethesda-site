import { SITE } from "@/data/site";

type Props = { className?: string; label?: string };

export function CallButton({ className = "", label = "Call for a quote" }: Props) {
  return (
    <a
      href={SITE.phone.href}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-accent-600 px-5 py-2.5 font-semibold text-black hover:bg-accent-700 ${className}`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" />
      </svg>
      <span>
        {label} <span className="whitespace-nowrap">{SITE.phone.display}</span>
      </span>
    </a>
  );
}
