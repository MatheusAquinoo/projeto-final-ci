import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SponsoredBanner } from './components/SponsoredBanner';

export function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <section className="rounded-2xl bg-indigo-950 px-6 py-8 text-white shadow-sm sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
            Controle inteligente de assinaturas
          </p>
          <h2 className="mt-2 max-w-2xl text-2xl font-bold tracking-tight sm:text-3xl">
            Compare serviços digitais, descubra quanto gasta no ano e encontre o combo ideal.
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-indigo-100/90 sm:text-base">
            Filtre por categoria, compare até 3 planos lado a lado e simule a economia do plano
            anual ou do rateio em grupo.
          </p>
        </section>

        <SponsoredBanner />

        <section
          id="catalogo"
          className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500"
        >
          Catálogo de planos e simulador de gastos em construção nas próximas entregas.
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
