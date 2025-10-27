import { MultaRetrasoPipe } from '../pipes/multa-retraso-pipe';
export interface ILibros {
    id: number;
    titulo: string;
    autor: string;
    anioPublicacion: number;
    genero: string;
    disponible: boolean;
    cantidadDisponible: number;
    fechaPrestamo: Date;
    fechaDevolucion: Date;
    MultaRetraso: number;

}
