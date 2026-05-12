import {
  createContext,
  useContext,
  useState,
  type ReactNode,
  useReducer,
} from "react";
import type { Participante } from "../models/Participante";
import { participantesReducer } from "../reducers/participanteReducer";
import { useAuth } from "./AuthContext";
interface ContextType {
  participantes: Participante[];
  agregar: (p: Participante) => void;
  eliminar: (id: number) => void;
  resetear: () => void;
  getParticipantes: () => void;
  editar: (p: Participante) => void;
  participanteEditar: Participante | null;
  setParticipanteEditar: (p: Participante | null) => void;
}

const API = "http://localhost:8000/participantes/";
const ParticipantesContext = createContext<ContextType | null>(null);

export function ParticipantesProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(participantesReducer, []);
  const [participanteEditar, setParticipanteEditar] =
    useState<Participante | null>(null);
  const { token } = useAuth();

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  async function getParticipantes() {
    const res = await fetch(API, {
      method: "GET",
      headers,
    });

    const participantes = await res.json();

    dispatch({ type: "SET", payload: participantes });
  }

  async function agregar(data: Participante) {
    const res = await fetch(API, {
      method: "POST",
      headers,
      body: JSON.stringify(data),
    });

    const nuevo: Participante = await res.json();
    dispatch({ type: "AGREGAR", payload: nuevo });
  }

  async function eliminar(id: number) {
    await fetch(`${API}${id}`, { method: "DELETE", headers });
    dispatch({ type: "ELIMINAR", payload: id });
  }

  async function resetear() {
    await fetch(API, { method: "DELETE", headers });
    dispatch({ type: "RESET", payload: [] });
  }

  async function editar(data: Participante) {
    const res = await fetch(`${API}${data.id}`, {
      method: "PUT",
      headers,
      body: JSON.stringify(data),
    });

    const actualizado = await res.json();
    setParticipanteEditar(null);
    dispatch({ type: "EDITAR", payload: actualizado });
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
        getParticipantes,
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
