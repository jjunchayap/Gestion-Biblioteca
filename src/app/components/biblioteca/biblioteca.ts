import { Component } from '@angular/core';
import { NgForOf } from "../../../../node_modules/@angular/common/common_module.d";
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-biblioteca',
  imports: [NgForOf, CommonModule,RouterLinkActive,RouterLink],
  templateUrl: './biblioteca.html',
  styleUrl: './biblioteca.css',
})
export class Biblioteca {
libro: any;

}
