import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';



@Component({
  selector: 'app-libro-detalle',
  imports: [],
  templateUrl: './libro-detalle.html',
  styleUrls: ['./libro-detalle.css'],
})
export class LibroDetalle implements OnInit {
  librosID: string = '';
  libro: any = null;

   libros = [
    { id: 1, titulo: 'Cien Años de Soledad', autor: 'Gabriel García Márquez', anio: 1967, genero: 'Realismo Mágico', disponibilidad: true, },
    { id: 2, titulo: 'Don Quijote de la Mancha', autor: 'Miguel de Cervantes', anio: 1605, genero: 'Novela', disponibilidad: true, },
    { id: 3, titulo: 'La Sombra del Viento', autor: 'Carlos Ruiz Zafón', anio: 2001, genero: 'Misterio', disponibilidad: false, },
    { id: 4, titulo: 'El Amor en los Tiempos del Cólera', autor: 'Gabriel García Márquez', anio: 1985, genero: 'Romance', disponibilidad: true, },
    { id: 5, titulo: 'Ficciones', autor: 'Jorge Luis Borges', anio: 1944, genero: 'Cuentos Cortos', disponibilidad: false, },
  ];
    

  constructor(private route: ActivatedRoute, private router: Router)
  {
  }

  ngOnInit(): void {
    this.librosID = this.route.snapshot.paramMap.get('id') || '';
    this.buscarLibro();

  }

  buscarLibro() {
    const id = parseInt(this.librosID);
    this.libro = this.libros.find(l=>l.id == id);
  
  }
  volver() {
    this.router.navigate(['/biblioteca']);

}
}
