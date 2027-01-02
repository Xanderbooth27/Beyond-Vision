// The Beyond Vision mark, drawn from logo_main.jpg.
export function Mark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox="263 356 553 344" role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <path fill="var(--mark-a, #FFF675)" d="M263 410 301 455V662H410L442 624 467 653 428 700H263ZM270 359H319L491 564 565 476 752 700H490V662H671L565 535 491 623Z" />
      <path fill="var(--mark-b, #fff)" d="M369 359H566L667 479 751 394H664V356H816V508H778V421L664 535 548 397H400Z" />
    </svg>
  );
}
