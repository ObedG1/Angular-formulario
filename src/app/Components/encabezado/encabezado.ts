import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
//import { NgForOf } from "../../../node_modules/@angular/common/index";

@Component({
  selector: 'app-encabezado',
  standalone: true,
  imports: [RouterLink, RouterLinkActive,NgFor],
  templateUrl: './encabezado.html',
  styleUrl: './encabezado.css'
})
export class Encabezado {
menu = [
    { label: 'Portada', path: '/portada'},
    { label: 'Formulario', path: '/home'}
     
  ];
}