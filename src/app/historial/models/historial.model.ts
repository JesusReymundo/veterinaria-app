// Modelo de Historial (usa clase para aplicar POO)
export class Historial {
  constructor(
    public id: number,
    public idMascota: number, 
    public fecha: string,
    public diagnostico: string,
    public tratamiento: string
  ) {}

  // Método que devuelve un resumen legible
  resumen(): string {
    return `${this.fecha} → ${this.diagnostico} (${this.tratamiento})`;
  }
}


