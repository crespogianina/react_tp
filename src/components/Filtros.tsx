import { useEffect, useRef, useState } from "react";
import {
  modalidades,
  nivelExperiencia,
  type Filtro,
} from "../models/Participante";
import { useFocusShortcut } from "../hooks/useFocusShortCut";
import { useDebounce } from "../hooks/useDebounce";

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
  const filtrosDebounced = useDebounce(filtros, 400);

  const filtroRef = useRef<HTMLInputElement>(null);

  useFocusShortcut(filtroRef, "b");

  useEffect(() => {
    onFiltrar(filtrosDebounced);
  }, [filtrosDebounced, onFiltrar]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    const nuevosFiltros = {
      ...filtros,
      [name]: value,
    };

    setFiltros(nuevosFiltros);
    // onFiltrar(nuevosFiltros);
  };

  const handleLimpiar = () => {
    setFiltros(initialFiltros);
    // onFiltrar(initialFiltros);
  };

  return (
    <div className="flex flex-col ">
      <h2 className="text-lg font-bold text-slate-800">Filtros de Busqueda</h2>

      <div className="flex flex-row gap-2">
        <input
          type="text"
          name="nombre"
          id="nombre"
          ref={filtroRef}
          className="rounded-lg border px-1 py-2.5 text-sm bg-white text-slate-800 placeholder-slate-400 "
          value={filtros.nombre}
          onChange={handleChange}
        />
        <select
          name="modalidad"
          id="modalidad"
          className="rounded-lg border px-2 py-2.5 text-sm bg-white text-slate-800 placeholder-slate-400 "
          value={filtros.modalidad}
          onChange={handleChange}
        >
          <option value="">Todas</option>
          {modalidades.map((modalidad) => (
            <option key={modalidad} value={modalidad}>
              {modalidad}
            </option>
          ))}
        </select>

        <select
          name="nivel"
          id="nivel"
          className="rounded-lg border px-2 py-2.5 text-sm bg-white text-slate-800 placeholder-slate-400 "
          value={filtros.nivel}
          onChange={handleChange}
        >
          <option value="">Todos</option>
          {nivelExperiencia.map((nivel) => (
            <option key={nivel} value={nivel}>
              {nivel}
            </option>
          ))}
        </select>

        <button
          onClick={handleLimpiar}
          className="w-fit px-2 bg-red-500 text-white py-2 rounded hover:bg-blue-700 self-center"
        >
          Limpiar Filtros
        </button>
      </div>
    </div>
  );
}
