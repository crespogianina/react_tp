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

export const participantes: Participante[] = [
    {
        "id": 1,
        "nombre": "Juan Pérez",
        "email": "juan.perez@gmail.com",
        "edad": 25,
        "pais": "Argentina",
        "modalidad": "Virtual",
        "tecnologias": ["Java", "Python", "Angular"],
        "nivel": "Principiante",
        "aceptaTerminos": true
    },
    {
        "id": 2,
        "nombre": "María González",
        "email": "maria.gonzalez@gmail.com",
        "edad": 30,
        "pais": "Chile",
        "modalidad": "Presencial",
        "tecnologias": ["React", "Vue"],
        "nivel": "Avanzado",
        "aceptaTerminos": true
    },
    {
        "id": 3,
        "nombre": "Carlos Rodríguez",
        "email": "carlos.rodriguez@gmail.com",
        "edad": 28,
        "pais": "México",
        "modalidad": "Hibrido",
        "tecnologias": ["Python"],
        "nivel": "Intermedio",
        "aceptaTerminos": true
    },
    {
        "id": 4,
        "nombre": "Lucía Fernández",
        "email": "lucia.fernandez@gmail.com",
        "edad": 22,
        "pais": "Uruguay",
        "modalidad": "Hibrido",
        "tecnologias": ["React", "Angular", "Node"],
        "nivel": "Principiante",
        "aceptaTerminos": true
    }
]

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