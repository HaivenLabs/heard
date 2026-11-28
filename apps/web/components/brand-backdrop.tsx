export function BrandBackdrop({ quiet = false }: { quiet?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className={`brand-grid fixed inset-0 ${quiet ? "brand-grid--quiet" : ""}`} />
    </div>
  );
}
