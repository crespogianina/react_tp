import { useNavigate } from "react-router-dom";
import { useParticipantes } from "../context/ParticipantesContext";
import type { Participante } from "../models/Participante";
import { useAuth } from "../context/AuthContext";

interface CardProps {
  participante: Participante;
}

export function ParticipanteCard({ participante }: CardProps) {
  const { eliminar } = useParticipantes();
  const { user } = useAuth();

  const navigate = useNavigate();

  const obtenerClasePorNivel = () => {
    switch (participante.nivel) {
      case "Avanzado":
        return "bg-red-100 border-2 border-solid border-red-500";

      case "Intermedio":
        return "bg-yellow-100 border-2 border-solid border-yellow-500";

      case "Principiante":
        return "bg-green-100 border-2 border-solid border-green-500";

      default:
        return "bg-green-100 border-2 border-solid border-green-500";
    }
  };

  const cardClass = obtenerClasePorNivel();

  const handleDelete = () => {
    if (participante.id) {
      eliminar(participante.id);
    }
  };

  const handleEdit = () => {
    navigate(`/editar/${participante.id}`);
  };

  return (
    <div
      className={`shadow rounded p-4 hover:shadow-lg transition ${cardClass}`}
    >
      <div className="flex justify-between">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          {participante.nombre} - {participante.edad} años
        </h2>
      </div>

      <div className="space-y-1 text-sm text-gray-600 mb-3">
        <p>
          <span className="font-medium text-gray-700">País: </span>
          {participante.pais}
        </p>
        <p>
          <span className="font-medium text-gray-700">Modalidad: </span>
          {participante.modalidad}
        </p>
        <p>
          <span className="font-medium text-gray-700">Nivel: </span>
          {participante.nivel}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mt-2">
        {participante.tecnologias.length > 0 ? (
          participante.tecnologias.map((tech) => (
            <span
              key={tech}
              className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full"
            >
              {tech}
            </span>
          ))
        ) : (
          <span className="text-xs text-gray-400">Sin tecnologías</span>
        )}
      </div>

      {user?.rol === "admin" && (
        <div className="flex flex-row justify-around pt-4">
          <button
            onClick={handleEdit}
            className="bg-blue-500 text-white px-2 py-1 rounded  hover:bg-blue-300 self-center cursor-pointer"
          >
            Editar
          </button>

          <button
            onClick={handleDelete}
            className=" bg-red-500 text-white rounded px-2 py-1 hover:bg-red-300 self-center cursor-pointer"
          >
            Eliminar
          </button>
        </div>
      )}
    </div>
  );
}
