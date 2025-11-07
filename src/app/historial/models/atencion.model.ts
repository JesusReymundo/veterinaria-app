export interface Atencion {
  id: number;
  registroId: string;       // PET-000xxx
  mascotaNombre: string;
  dueno: string;
  dniDueno: string;
  fecha: string;            // YYYY-MM-DD
  descripcion: string;      // Motivo/diagnóstico/acto
}
