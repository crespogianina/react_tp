import { useEffect, useState } from "react";
import {
  modalidades,
  paises,
  tecnologias,
  nivelExperiencia,
  type Modalidad,
  type Participante,
  type Nivel,
  type Tecnologia,
} from "../models/Participante";
import { useParticipantes } from "../context/ParticipantesContext";

interface FormularioState {
  nombre: string;
  email: string;
  edad: number;
  pais: string;
  modalidad: Modalidad;
  tecnologias: Tecnologia[];
  nivel: Nivel;
  aceptaTerminos: boolean;
}

const initialState: FormularioState = {
  nombre: "",
  email: "",
  edad: 0,
  pais: paises[0],
  modalidad: "Presencial",
  tecnologias: [],
  nivel: "Principiante",
  aceptaTerminos: false,
};

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

interface Props {
  onSuccess: () => void;
}

export function Formulario({ onSuccess }: Props) {
  const [formulario, setFormulario] = useState<FormularioState>(initialState);
  const [errores, setErrores] = useState<Record<string, string>>({});

  const { agregar, editar, participanteEditar } = useParticipantes();

  useEffect(() => {
    if (participanteEditar) {
      setFormulario({
        nombre: participanteEditar.nombre,
        email: participanteEditar.email,
        edad: participanteEditar.edad,
        pais: participanteEditar.pais,
        modalidad: participanteEditar.modalidad,
        tecnologias: participanteEditar.tecnologias,
        nivel: participanteEditar.nivel,
        aceptaTerminos: participanteEditar.aceptaTerminos,
      });
    }
  }, [participanteEditar]);

  const handleChange = (
    evento: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = evento.target as HTMLInputElement;

    setFormulario((prev) => ({ ...prev, [name]: value }));
    setErrores((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleCheckboxTecnologias = (
    evento: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const { value, checked } = evento.target as HTMLInputElement;
    setFormulario((prev) => ({
      ...prev,
      tecnologias: checked
        ? [...prev.tecnologias, value as Tecnologia]
        : prev.tecnologias.filter((i) => i !== value),
    }));
  };

  const handleCheckboxTerminos = (
    evento: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const { checked } = evento.target as HTMLInputElement;

    setFormulario((prev) => ({
      ...prev,
      aceptaTerminos: checked,
    }));
  };

  const onSubmitForm = async (
    event: React.FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    event.preventDefault();

    if (!validarErrores()) return;

    const participante = obtenerParticipante();

    if (participanteEditar) {
      await editar({ ...participante, id: participanteEditar.id });
    } else {
      await agregar(participante);
    }

    limpiarFormulario();
    onSuccess();
  };

  const validarErrores = () => {
    const nuevosErrores: Record<string, string> = {};

    if (!formulario.nombre.trim()) {
      nuevosErrores.nombre = "El nombre es obligatorio";
    }

    if (!formulario.email.trim()) {
      nuevosErrores.email = "El email es obligatorio";
    } else if (!emailRegex.test(formulario.email)) {
      nuevosErrores.email = "El email no es válido";
    }

    if (!formulario.edad) {
      nuevosErrores.edad = "La edad es obligatoria";
    } else if (formulario.edad <= 0) {
      nuevosErrores.edad = "La edad debe ser mayor a 0";
    }

    if (!formulario.pais) {
      nuevosErrores.pais = "Debes seleccionar un país";
    }

    if (formulario.tecnologias.length === 0) {
      nuevosErrores.tecnologias = "Selecciona al menos una tecnología";
    }

    if (!formulario.aceptaTerminos) {
      nuevosErrores.aceptaTerminos = "Debes aceptar los términos y condiciones";
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const obtenerParticipante = (): Participante => {
    const {
      aceptaTerminos,
      edad,
      email,
      modalidad,
      nivel,
      nombre,
      pais,
      tecnologias,
    } = formulario;

    return {
      nombre,
      edad,
      email,
      modalidad,
      nivel,
      pais,
      tecnologias,
      aceptaTerminos,
    };
  };

  const limpiarFormulario = () => {
    setFormulario({ ...initialState });
    setErrores({});
  };

  return (
    <section className="flex flex-col w-full">
      <h2 className="text-lg font-bold text-slate-800">Formulario Registro</h2>

      <form onSubmit={(e) => onSubmitForm(e)} className="flex gap-6 flex-col">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label htmlFor="nombre">Nombre:</label>
            <input
              id="nombre"
              name="nombre"
              value={formulario.nombre}
              type="text"
              onChange={handleChange}
              className="w-full rounded-lg border px-3 py-2.5 text-sm bg-white text-slate-800 placeholder-slate-400 "
            />
            {errores.nombre && <p style={{ color: "red" }}>{errores.nombre}</p>}
          </div>

          <div className="flex flex-col">
            <label htmlFor="email">Email:</label>
            <input
              id="email"
              name="email"
              value={formulario.email}
              type="text"
              onChange={handleChange}
              className="w-full rounded-lg border px-3 py-2.5 text-sm bg-white text-slate-800 placeholder-slate-400 "
            />
            {errores.email && <p style={{ color: "red" }}>{errores.email}</p>}
          </div>

          <div className="flex flex-col">
            <label htmlFor="edad">Edad:</label>
            <input
              id="edad"
              name="edad"
              value={formulario.edad}
              type="number"
              onChange={handleChange}
              className="w-full rounded-lg border px-3 py-2.5 text-sm bg-white text-slate-800 placeholder-slate-400 "
            />
            {errores.edad && <p style={{ color: "red" }}>{errores.edad}</p>}
          </div>

          <div className="flex flex-col">
            <label htmlFor="pais">Pais:</label>
            <select
              id="pais"
              name="pais"
              value={formulario.pais}
              onChange={handleChange}
              className="w-full rounded-lg border px-3 py-2.5 text-sm bg-white text-slate-800 placeholder-slate-400 "
            >
              <option value="''" disabled={true}>
                Seleccione un pais
              </option>
              {paises.map((pais) => (
                <option key={pais} value={pais}>
                  {pais}
                </option>
              ))}
            </select>
            {errores.pais && <p style={{ color: "red" }}>{errores.pais}</p>}
          </div>
        </div>

        <div className="flex-col">
          <label htmlFor="modalidad">Modalidad:</label>

          <div className="flex flex-row justify-around">
            {modalidades.map((modalidad, i) => (
              <div className="flex flex-row gap-2 content-center" key={i}>
                <label htmlFor={modalidad}>{modalidad}</label>
                <input
                  key={i}
                  type="radio"
                  name="modalidad"
                  value={modalidad}
                  checked={formulario.modalidad === modalidad}
                  onChange={handleChange}
                  className="w-full rounded-lg border px-3 py-2.5 text-sm bg-white text-slate-800 placeholder-slate-400 "
                />
              </div>
            ))}
          </div>
          {errores.modalidad && (
            <p style={{ color: "red" }}>{errores.modalidad}</p>
          )}
        </div>

        <div className="flex flex-col">
          <label htmlFor="tecnologias">Tecnologias:</label>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-2  justify-items-center">
            {tecnologias.map((tecnologia) => (
              <div key={tecnologia} className="flex items-center gap-2">
                <label htmlFor={tecnologia}>{tecnologia}</label>
                <input
                  id={tecnologia}
                  key={tecnologia}
                  type="checkbox"
                  name="tecnologias"
                  value={tecnologia}
                  checked={formulario.tecnologias.includes(tecnologia)}
                  onChange={handleCheckboxTecnologias}
                  className="rounded-lg border"
                />
              </div>
            ))}
          </div>
          {errores.tecnologias && (
            <p style={{ color: "red" }}>{errores.tecnologias}</p>
          )}
        </div>

        <div className="flex flex-col">
          <label htmlFor="nivelExperiencia">Nivel Experiencia:</label>
          <select
            id="nivelExperiencia"
            name="nivel"
            value={formulario.nivel}
            onChange={handleChange}
            className="w-100 rounded-lg border px-3 py-2.5 text-sm bg-white text-slate-800 placeholder-slate-400 "
          >
            {nivelExperiencia.map((nivel) => (
              <option key={nivel} value={nivel}>
                {nivel}
              </option>
            ))}
          </select>
          {errores.nivelExperiencia && (
            <p style={{ color: "red" }}>{errores.nivelExperiencia}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <input
            id="aceptaTerminos"
            type="checkbox"
            name="aceptaTerminos"
            checked={formulario.aceptaTerminos}
            onChange={handleCheckboxTerminos}
            className="h-4 w-4 rounded border-gray-300"
          />
          <label htmlFor="aceptaTerminos" className="text-sm text-slate-800">
            Acepto términos y condiciones
          </label>
          {errores.aceptaTerminos && (
            <p style={{ color: "red" }}>{errores.aceptaTerminos}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-fit px-4 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 self-center"
        >
          {participanteEditar ? "Actualizar" : "Crear"}
        </button>
      </form>
    </section>
  );
}
