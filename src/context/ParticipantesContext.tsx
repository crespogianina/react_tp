import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
  useReducer,
} from "react";
import type { Participante } from "../models/Participante";
import { participantesReducer } from "../reducers/participanteReducer";
interface ContextType {
  participantes: Participante[];
  agregar: (p: Participante) => void;
  eliminar: (id: number) => void;
  resetear: () => void;
  editar: (p: Participante) => void;
  participanteEditar: Participante | null;
  setParticipanteEditar: (p: Participante | null) => void;
}

const ParticipantesContext = createContext<ContextType | null>(null);

export function ParticipantesProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(participantesReducer, []);
  const [participanteEditar, setParticipanteEditar] =
    useState<Participante | null>(null);

  const API = "http://localhost:8000/participantes/";

  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => dispatch({ type: "SET", payload: data }));
  }, []);

  async function agregar(data: Participante) {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const nuevo: Participante = await res.json();
    dispatch({ type: "AGREGAR", payload: nuevo });
  }

  async function eliminar(id: number) {
    await fetch(`${API}${id}`, { method: "DELETE" });
    dispatch({ type: "ELIMINAR", payload: id });
  }

  async function resetear() {
    await fetch(API, { method: "DELETE" });
    dispatch({ type: "RESET", payload: [] });
  }

  async function editar(data: Participante) {
    const res = await fetch(`${API}${data.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const actualizado = await res.json();

    dispatch({ type: "EDITAR", payload: actualizado });
    setParticipanteEditar(null);
  }

  return (
    <ParticipantesContext.Provider
      value={{
        participantes: state,
        agregar,
        eliminar,
        resetear,
        editar,
        participanteEditar,
        setParticipanteEditar,
      }}
    >
      {children}
    </ParticipantesContext.Provider>
  );
}

export function useParticipantes() {
  const context = useContext(ParticipantesContext);
  if (!context)
    throw new Error(
      "useParticipantes debe usarse dentro de ParticipantesProvider",
    );
  return context;
}
