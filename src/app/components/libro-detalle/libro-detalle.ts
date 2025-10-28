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
    { id: 1, titulo: 'Cien Años de Soledad', autor: 'Gabriel García Márquez', descripcion: 'Una novela que narra la historia de la familia Buendía a lo largo de varias generaciones en el pueblo ficticio de Macondo.' },
    { id: 2, titulo: 'Don Quijote de la Mancha', autor: 'Miguel de Cervantes', descripcion: 'La historia de un hidalgo que se vuelve caballero andante y vive aventuras junto a su fiel escudero Sancho Panza.' },
    { id: 3, titulo: 'La Sombra del Viento', autor: 'Carlos Ruiz Zafón', descripcion: 'Un joven encuentra un libro en un misterioso cementerio de libros olvidados y se ve envuelto en una trama de intriga literaria.' },
    { id: 4, titulo: 'El Amor en los Tiempos del Cólera', autor: 'Gabriel García Márquez', descripcion: 'Una historia de amor que abarca varias décadas, explorando la vida de dos amantes que esperan reunirse.' },
    { id: 5, titulo: 'Ficciones', autor: 'Jorge Luis Borges', descripcion: 'Una colección de cuentos que juegan con la realidad y la ficción, desafiando las convenciones narrativas.' },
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
