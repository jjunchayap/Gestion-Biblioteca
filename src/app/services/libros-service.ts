import { Injectable } from '@angular/core';
import { ILibros } from '../Interfaces/ilibros';

export interface Libro {
  id: number;
  titulo: string;
  autor: string;
  anioPublicacion: number;
  genero: string;
  disponible: boolean;
  cantidadDisponible: number;
  fechaPrestamo: Date;
  fechaDevolucion: Date;
}

@Injectable({
  providedIn: 'root'
})
export class LibrosService {

  private libros: ILibros[] = [
    {
      id: 1,
      titulo: 'Cien Años de Soledad',
      autor: 'Gabriel García Márquez',
      anioPublicacion: 1967,
      genero: 'Realismo mágico',
      disponible: true,
      cantidadDisponible: 5,
      fechaPrestamo: new Date('2023-01-01'),
      fechaDevolucion: new Date('2023-01-15'),
      MultaRetraso: 0
    },

    {
      id: 2,
      titulo: '1984',
      autor: 'George Orwell',
      anioPublicacion: 1949,
      genero: 'Distopía',
      disponible: false,
      cantidadDisponible: 0,
      fechaPrestamo: new Date('2023-02-10'),
      fechaDevolucion: new Date('2023-02-24'),
      MultaRetraso: 0
    },
    {
      id: 3,
      titulo: 'El Principito',
      autor: 'Antoine de Saint-Exupéry',
      anioPublicacion: 1943,
      genero: 'Fábula',
      disponible: true,
      cantidadDisponible: 3,
      fechaPrestamo: new Date('2023-03-05'),
      fechaDevolucion: new Date('2023-03-19'),
      MultaRetraso: 0
    },
    {
      id: 4,
      titulo: 'Don Quijote de la Mancha',
      autor: 'Miguel de Cervantes', 
      anioPublicacion: 1605,
      genero: 'Novela',
      disponible: true,
      cantidadDisponible: 2,
      fechaPrestamo: new Date('2023-04-01'),
      fechaDevolucion: new Date('2023-04-15'),
      MultaRetraso: 0
    },
    {
      id: 5,
      titulo: 'La Sombra del Viento',
      autor: 'Carlos Ruiz Zafón',
      anioPublicacion: 2001,
      genero: 'Novela',
      disponible: true,
      cantidadDisponible: 4,
      fechaPrestamo: new Date('2023-05-01'),
      fechaDevolucion: new Date('2023-05-15'),
      MultaRetraso: 0
    },
     ];
    
    getLibros(): ILibros[] {
      return this.libros;
    }

    getLibrosByCategoria(genero: string): ILibros[] {
      if (genero === 'all') {
        return this.libros;
      }
        return this.libros.filter(libro => libro.genero === genero);
    }


    addLibro(nuevoLibro: Omit<ILibros, 'id'>): void {
      const newLibro: ILibros = {
        ...nuevoLibro,
        id: this.generateId(),
      };
      this.libros.push(newLibro);
    }

  deleteLibro(id: number): void {
    this.libros = this.libros.filter(libro => libro.id !== id);
  }

  getProductoById(id: number): ILibros | undefined {
    return this.libros.find(libro => libro.id === id);
  }

  getgenero(): string[] {
    const generos = this.libros.map(libro => libro.genero);
    return Array.from(new Set(generos));
  }


    updateLibro(id: number, libroActualizado: ILibros): void {
      const index = this.libros.findIndex(libro => libro.id === id);
      if (index !== -1) {
        this.libros[index] = libroActualizado;
      } 
    }

  private generateId(): number {
    const ids = this.libros.map(libro => libro.id);
    return ids.length ? Math.max(...ids) + 1 : 1;
  }

  getLibrosCount(): number {
    return this.libros.length;
  }

  getCantidadDispnible(): number {
    return this.libros.reduce((total, libro) => total + libro.cantidadDisponible, 0);
  }

  getInStockCount(): number {
    return this.libros.filter(libro => libro.cantidadDisponible > 0).length;
  }

  getTotalInventarioValue(): number {
    return this.libros.reduce((total, libro) => total + libro.cantidadDisponible, 0)  ;
  
}

}



  


