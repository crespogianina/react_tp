import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import type { Participante } from "../models/Participante";
interface ContextType {
  participantes: Participante[];
  agregar: (p: Participante) => void;
  eliminar: (id: number) => void;
  resetear: () => void;
}

const ParticipantesContext = createContext<ContextType | null>(null);

export function ParticipantesProvider({ children }: { children: ReactNode }) {
  const [participantes, setParticipantes] = useState<Participante[]>([]);

  const API = "http://localhost:8000/participantes/";

  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then(setParticipantes);
  }, []);

  async function agregar(data: Participante) {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const nuevo: Participante = await res.json();
    setParticipantes((prev) => [...prev, nuevo]);
  }

  async function eliminar(id: number) {
    await fetch(`${API}${id}`, { method: "DELETE" });
    setParticipantes((prev) => prev.filter((p) => p.id !== id));
  }

  async function resetear() {
    await fetch(API, { method: "DELETE" });
    setParticipantes([]);
  }

  return (
    <ParticipantesContext.Provider
      value={{
        participantes,
        agregar,
        eliminar,
        resetear,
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
