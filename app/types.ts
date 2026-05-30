// types.ts
export interface Generador {
  id: string;
  nombre: string;
  nivel: number;
  litrosActuales: number;
  capacidadTotal: number;
  estado: 'Operativo' | 'Alerta' | 'Mantenimiento';
  ubicacion: string;
  ultimaActualizacion?: string;
  consumoPorHora: number;
}

export interface RegistroCombustible {
  id: string;
  generadorId: string;
  litros: number;
  horasOperacion: number;
  nivel: number;
  fecha: string;
  comentario?: string;
  pendiente: boolean;
  timestampLocal: number;
}

export interface Alerta {
  id: string;
  titulo: string;
  mensaje: string;
  generadorId: string;  // ← importante: antes era "generador"
  fecha: string;
  leida: boolean;
  nivel?: number;
}

export interface Usuario {
  username: string;
  role: 'tecnico' | 'supervisor' | 'admin';
  token?: string;
}