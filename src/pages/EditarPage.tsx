import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useParticipantes } from "../context/ParticipantesContext";
import { Formulario } from "../components/Formulario";

export default function EditarPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { participantes, setParticipanteEditar } = useParticipantes();

  useEffect(() => {
    const participante = participantes.find((p) => p.id === Number(id));

    if (participante) {
      setParticipanteEditar(participante);
    }
  }, [id]);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Editar Participante</h1>

      <Formulario onSuccess={() => navigate("/lista")} />
    </div>
  );
}
