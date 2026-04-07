import { useState } from "react";
import {
  modalidades,
  nivelExperiencia,
  type Filtro,
} from "../models/Participante";

interface FiltrosProps {
  onFiltrar: (filtros: Filtro) => void;
}

const initialFiltros: Filtro = {
  nombre: "",
  modalidad: "",
  nivel: "",
};

export function Filtros({ onFiltrar }: FiltrosProps) {
  const [filtros, setFiltros] = useState<Filtro>(initialFiltros);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    const nuevosFiltros = {
      ...filtros,
      [name]: value,
    };

    setFiltros(nuevosFiltros);
    onFiltrar(nuevosFiltros);
  };

  const handleLimpiar = () => {
    setFiltros(initialFiltros);
    onFiltrar(initialFiltros);
  };

  return (
    <div className="flex flex-col ">
      <h2 className="text-lg font-bold text-slate-800">Filtros de Busqueda</h2>

      <div className="flex flex-row gap-2">
        <input
          type="text"
          name="nombre"
          id="nombre"
          className="rounded-lg border px-3 py-2.5 text-sm bg-white text-slate-800 placeholder-slate-400 "
          value={filtros.nombre}
          onChange={handleChange}
        />
        <select
          name="modalidad"
          id="modalidad"
          className="rounded-lg border px-3 py-2.5 text-sm bg-white text-slate-800 placeholder-slate-400 "
          value={filtros.modalidad}
          onChange={handleChange}
        >
          <option value="" disabled={true}>
            Selecciona una modalidad
          </option>
          {modalidades.map((modalidad) => (
            <option key={modalidad} value={modalidad}>
              {modalidad}
            </option>
          ))}
        </select>

        <select
          name="nivel"
          id="nivel"
          className="rounded-lg border px-3 py-2.5 text-sm bg-white text-slate-800 placeholder-slate-400 "
          value={filtros.nivel}
          onChange={handleChange}
        >
          <option value="" disabled={true}>
            Selecciona un nivel
          </option>
          {nivelExperiencia.map((nivel) => (
            <option key={nivel} value={nivel}>
              {nivel}
            </option>
          ))}
        </select>

        <button
          onClick={handleLimpiar}
          className="w-fit px-4 bg-red-500 text-white py-2 rounded hover:bg-blue-700 self-center"
        >
          Limpiar Filtros
        </button>
      </div>
    </div>
  );
}
