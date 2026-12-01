import { SITE } from "@/data/site";

// Mobile-only call bar fixed to the bottom of the screen. The footer has extra
// bottom padding on mobile so this bar never covers content.
export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white p-3 lg:hidden">
      <a
        href={SITE.phone.href}
        className="flex min-h-12 w-full items-center justify-center rounded-md bg-accent-600 font-semibold text-black hover:bg-accent-700"
      >
        Call for a quote: {SITE.phone.display}
      </a>
    </div>
  );
}
