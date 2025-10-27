import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';


import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-biblioteca',
  imports: [RouterLinkActive, RouterLink, CommonModule],
  templateUrl: './biblioteca.html',
  styleUrl: './biblioteca.css',
})
export class Biblioteca {

  libros = [
    { id: 1, titulo: 'Cien Años de Soledad', autor: 'Gabriel García Márquez' },
    { id: 2, titulo: 'Don Quijote de la Mancha', autor: 'Miguel de Cervantes' },
    { id: 3, titulo: 'La Sombra del Viento', autor: 'Carlos Ruiz Zafón' },
    { id: 4, titulo: 'El Amor en los Tiempos del Cólera', autor: 'Gabriel García Márquez' },
    { id: 5, titulo: 'Ficciones', autor: 'Jorge Luis Borges' },
  ];

}
