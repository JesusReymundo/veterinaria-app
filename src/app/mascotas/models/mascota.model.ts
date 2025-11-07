// src/app/mascotas/models/mascota.model.ts
export interface Mascota {
  id?: number;
  registroId?: string;        // PET-000001
  nombre: string;
  especie: string;
  raza?: string;
  sexo?: 'M' | 'H';
  color?: string;
  edad: number;
  dueno: string;
  dniDueno?: string;
  telefono?: string;
  email?: string;
  direccion?: string;
  fechaRegistro?: string;     // YYYY-MM-DD
  estado?: 'ACTIVO' | 'INACTIVO';
  notas?: string;
}
