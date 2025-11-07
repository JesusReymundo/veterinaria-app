export type EstadoCita = 'PENDIENTE' | 'ATENDIDA' | 'CANCELADA';

export interface Cita {
  /** ID autogenerado por el servicio (opcional al crear) */
  id?: number;

  /** Correlativo de la mascota (p.e. PET-000123) */
  registroId: string;

  /** DNI del dueño y su nombre */
  dniDueno: string;
  dueno: string;

  /** Nombre de la mascota (usa SIEMPRE esta clave) */
  mascotaNombre: string;

  /** Fecha ISO (yyyy-mm-dd) y hora (HH:mm) */
  fecha: string;
  hora: string;

  /** Detalle opcional del motivo */
  motivo?: string;

  /** Estado de la cita */
  estado: EstadoCita;

  /** Notas opcionales */
  notas?: string;
}
