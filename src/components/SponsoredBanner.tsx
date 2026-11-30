import { Megaphone, ExternalLink } from 'lucide-react';

export function SponsoredBanner() {
  return (
    <aside
      aria-label="Espaço publicitário"
      className="relative overflow-hidden rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 via-white to-indigo-50 p-4 shadow-sm sm:p-5"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
            <Megaphone className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <span className="inline-block rounded-full bg-amber-200/80 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-amber-900">
              Espaço Patrocinado • Parceiro
            </span>
            <h2 className="mt-1 text-sm font-semibold text-slate-900 sm:text-base">
              Cashback de até 10% em assinaturas digitais com o Cartão Parceiro
            </h2>
            <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
              Área prevista para monetização por anúncios e parcerias afiliadas — simulação visual
              sem cobrança real.
            </p>
          </div>
        </div>

        <a
          href="#catalogo"
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 sm:text-sm"
        >
          Ver ofertas
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
