import { useMemo, useState } from "react";
import { Filtros } from "./components/Filtros";
import { Formulario } from "./components/Formulario";
import { ParticipanteCard } from "./components/ParticipanteCard";
import { useParticipantes } from "./context/ParticipantesContext";
import type { Filtro } from "./models/Participante";
const initialFiltros: Filtro = {
  nombre: "",
  modalidad: "",
  nivel: "",
};

export function App() {
  const { participantes, resetear } = useParticipantes();

  const [filtros, setFiltros] = useState<Filtro>(initialFiltros);

  // const participantesFiltrados = useMemo(() => {
  //   return participantes.filter((p) => {
  //     const coincideNombre = p.nombre
  //       .toLowerCase()
  //       .includes(filtros.nombre.toLowerCase());

  //     const coincideModalidad =
  //       !filtros.modalidad || p.modalidad === filtros.modalidad;

  //     const coincideNivel = !filtros.nivel || p.nivel === filtros.nivel;

  //     return coincideNombre && coincideModalidad && coincideNivel;
  //   });
  // }, [participantes, filtros]);

  const participantesFiltrados = participantes.filter((p) => {
    const coincideNombre = p.nombre
      .toLowerCase()
      .includes(filtros.nombre.toLowerCase());

    const coincideModalidad =
      !filtros.modalidad || p.modalidad === filtros.modalidad;

    const coincideNivel = !filtros.nivel || p.nivel === filtros.nivel;

    return coincideNombre && coincideModalidad && coincideNivel;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">
              Gestion de participantes
            </h1>
          </div>

          <div className="flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 px-4 py-2 rounded-full">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-sm font-semibold">
              {participantes.length} registrados
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        <Formulario />

        <div className="flex flex-row border-t border-slate-200 mt-5 p-4">
          <Filtros onFiltrar={setFiltros} />
        </div>

        <section>
          <div className="flex items-center justify-center mb-4">
            <span className="text-xs text-slate-500 bg-slate-200 px-3 py-1 rounded-full justify-center self-center">
              Mostrando {participantesFiltrados.length} de{" "}
              {participantes.length}
            </span>
          </div>

          <div className="flex w-full justify-center">
            {participantesFiltrados?.length ? (
              <button
                onClick={resetear}
                className="w-fit px-4 bg-red-500 text-white py-2 rounded hover:bg-blue-700 self-center"
              >
                Resetear datos
              </button>
            ) : (
              <></>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {participantesFiltrados?.length ? (
              participantesFiltrados.map((participante) => (
                <ParticipanteCard
                  key={participante.id}
                  participante={participante}
                ></ParticipanteCard>
              ))
            ) : (
              <span className="col-span-full text-center text-sm font-medium text-slate-600">
                No hay participantes
              </span>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
