import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useParticipantes } from "../context/ParticipantesContext";
import { ParticipanteCard } from "../components/ParticipanteCard";
import { Filtros } from "../components/Filtros";
import type { Filtro } from "../models/Participante";
import { useAuth } from "../context/AuthContext";

const initialFiltros: Filtro = {
  nombre: "",
  modalidad: "",
  nivel: "",
};

export default function ListaPage() {
  const { participantes, resetear, getParticipantes } = useParticipantes();
  const [filtros, setFiltros] = useState(initialFiltros);
  const { user } = useAuth();

  useEffect(() => {
    getParticipantes();
    console.log(participantes);
  }, []);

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
    <div className="p-6 flex flex-col w-full">
      <div className="flex items-center justify-between gap-10 mb-6 flex-wrap">
        <h1 className="text-2xl font-bold text-gray-800">Participantes</h1>

        {user?.rol === "admin" && (
          <div className="">
            <Link
              to="/nuevo"
              className="bg-blue-500 text-white px-4 py-2 rounded mr-3.5"
            >
              Nuevo participante
            </Link>

            <button
              onClick={resetear}
              className="bg-red-500 text-white px-4 py-2 rounded mt-4 w-fit"
            >
              Resetear
            </button>
          </div>
        )}
      </div>

      <Filtros onFiltrar={setFiltros} />

      <div className="grid grid-cols-3 gap-4 mt-4">
        {participantesFiltrados.map((p) => (
          <ParticipanteCard key={p.id} participante={p} />
        ))}
      </div>

      <div className="flex items-center justify-center mb-4">
        <span className="text-xs text-slate-500 bg-slate-200 px-3 py-1 rounded-full justify-center self-center">
          Mostrando {participantesFiltrados.length} de {participantes.length}
        </span>
      </div>
    </div>
  );
}
