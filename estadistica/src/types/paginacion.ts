export interface IPaginacion {
  pagina: number;
  porPagina: number;
  opciones: number[];
}

export class Paginacion implements IPaginacion {
  pagina: number;
  porPagina: number;
  opciones: number[];

  constructor(data?: Partial<IPaginacion>) {
    this.pagina = data?.pagina ?? 1;
    this.porPagina = data?.porPagina ?? 10;
    this.opciones = data?.opciones ?? [5, 10, 25, 50];
  }

  static crear(): Paginacion {
    return new Paginacion();
  }

  cambiarPorPagina(nuevoPorPagina: number): void {
    this.porPagina = nuevoPorPagina;
    this.pagina = 1; // Reset a primera página
  }

  siguiente(): void {
    this.pagina++;
  }

  anterior(): void {
    if (this.pagina > 1) {
      this.pagina--;
    }
  }

  irAPagina(pagina: number): void {
    this.pagina = pagina;
  }

  obtenerIndices(totalItems: number): { inicio: number; fin: number } {
    const inicio = (this.pagina - 1) * this.porPagina;
    const fin = Math.min(inicio + this.porPagina, totalItems);
    return { inicio, fin };
  }

  obtenerTotalPaginas(totalItems: number): number {
    return Math.ceil(totalItems / this.porPagina);
  }
}