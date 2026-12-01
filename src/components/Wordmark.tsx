/**
 * Temporary typographic wordmark echoing the SOUL sign at reception.
 * Replace with the official Soul Medical Center logo files once supplied by the clinic.
 */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center leading-none ${className}`} dir="ltr" translate="no">
      <span
        className="font-[family-name:var(--font-bodoni)] text-[1.7rem] tracking-[0.34em] [margin-right:-0.34em]"
        style={{ fontWeight: 500 }}
      >
        SOUL
      </span>{" "}
      <span className="mt-1 font-[family-name:var(--font-jost)] text-[0.56rem] font-medium uppercase tracking-[0.42em] [margin-right:-0.42em]">
        Medical Center
      </span>
    </span>
  );
}
