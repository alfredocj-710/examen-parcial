export interface IDueno {
  id: number;
  nombre: string;
  telefono: string;
}

export interface ICita {
  fecha: string;
  hora: string;
  motivo: string;
  mascotaId: number;
}

export interface IHistorialMedico {
  fecha: string;
  diagnostico: string;
  tratamiento: string;
}


export abstract class Animal {
  private historial: IHistorialMedico[] = [];

  constructor(
    private _id: number,
    public nombre: string,
    public especie: string,
    public dueno: IDueno
  ) { }

  get id(): number {
    return this._id;
  }

  agregarHistorial(registro: IHistorialMedico): void {
    this.historial.push(registro);
  }

  obtenerHistorial(): IHistorialMedico[] {
    return this.historial;
  }

  abstract hacerSonido(): string;
}

export class Perro extends Animal {
  constructor(
    id: number,
    nombre: string,
    dueno: IDueno,
    public raza: string
  ) {
    super(id, nombre, 'Perro', dueno);
  }

  hacerSonido(): string {
    return `¡Guau guau!`;
  }
}

export class Gato extends Animal {
  constructor(
    id: number,
    nombre: string,
    dueno: IDueno,
    public esIndoor: boolean
  ) {
    super(id, nombre, 'Gato', dueno);
  }

  hacerSonido(): string {
    return `¡Miau!`;
  }
}
