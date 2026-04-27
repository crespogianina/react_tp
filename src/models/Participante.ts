export type Modalidad = 'Presencial' | 'Virtual' | 'Hibrido';
export type Nivel = 'Principiante' | 'Intermedio' | 'Avanzado';
export type Tecnologia = 'React' | 'Angular' | 'Vue' | 'Node' | 'Python' | 'Java';

export interface Participante {
    id?: number;
    nombre: string;
    email: string;
    edad: number;
    pais: string;
    modalidad: Modalidad;
    tecnologias: Tecnologia[];
    nivel: Nivel;
    aceptaTerminos: boolean;
}

export const modalidades: Modalidad[] = [
    "Presencial",
    "Virtual",
    "Hibrido",
];

export const paises: string[] = [
    "Argentina",
    "Chile",
    "Uruguay",
    "Mexico",
    "España",
];

export const tecnologias: Tecnologia[] = [
    "Angular",
    "React",
    "Vue",
    "Node",
    "Python",
    "Java",
];

export const nivelExperiencia: Nivel[] = [
    "Principiante",
    "Intermedio",
    "Avanzado",
];

export interface Filtro {
    nombre: string;
    modalidad: Modalidad | '';
    nivel: Nivel | '';
}