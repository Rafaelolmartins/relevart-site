import { FOTOS } from "./fotos";
import type { Opcao } from "./data";

type ThumbSize = "table" | "card" | "lightbox";

export function ProductThumb({
  opcao,
  size,
  onOpen,
}: {
  opcao: Opcao;
  size: ThumbSize;
  onOpen?: () => void;
}) {
  const foto = FOTOS[opcao.id];
  const wide = Boolean(foto?.wide);
  const box =
    size === "lightbox"
      ? wide
        ? "aspect-[480/163] w-full"
        : "max-h-[min(72vh,520px)] w-full"
      : size === "card"
        ? "aspect-[4/3] w-full"
        : wide
          ? "h-[72px] w-[132px] shrink-0"
          : "h-[88px] w-[88px] shrink-0";

  if (!foto?.hasImage || !foto.src) {
    return (
      <div
        className={`${box} flex flex-col items-center justify-center gap-1 rounded-xl border border-line bg-page px-2 text-center`}
      >
        <svg
          viewBox="0 0 24 24"
          className={size === "table" ? "h-5 w-5 text-muted" : "h-7 w-7 text-muted"}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
          <path d="M4 16.5 8.2 12l3.1 3.1 2.4-2.4L20 16.5" />
          <circle cx="9" cy="9.2" r="1.1" fill="currentColor" stroke="none" />
        </svg>
        <p className={`leading-tight text-muted ${size === "table" ? "text-[9px]" : "text-[11px]"}`}>
          Foto restrita no catálogo
        </p>
        {size !== "table" ? (
          <a
            href={opcao.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-medium text-ink underline underline-offset-2"
            onClick={(e) => e.stopPropagation()}
          >
            Abrir página
          </a>
        ) : null}
      </div>
    );
  }

  const img = (
    <img
      src={foto.src}
      alt={opcao.tituloPt}
      className={`${size === "lightbox" && !wide ? "max-h-[min(72vh,520px)] w-full object-contain" : "h-full w-full"} ${wide ? "object-contain p-1.5" : size === "lightbox" ? "object-contain" : "object-cover"}`}
      loading={size === "lightbox" ? "eager" : "lazy"}
    />
  );

  const frame = (
    <div
      className={`${box} overflow-hidden rounded-xl border border-line ${wide ? "bg-page" : "bg-card"}`}
    >
      {img}
    </div>
  );

  if (!onOpen) return frame;

  return (
    <button
      type="button"
      onClick={onOpen}
      className={size === "table" ? "inline-block text-left" : "block w-full text-left"}
      aria-label={`Ampliar foto de ${opcao.tituloPt}`}
    >
      {frame}
    </button>
  );
}
