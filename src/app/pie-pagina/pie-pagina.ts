import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-pie-pagina',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './pie-pagina.html',
  styleUrl: './pie-pagina.css',
})
export class PiePagina {
  fechaActual = new Date();
  info = 'Proyecto Primer Parcial';
  asignatura = 'Desarrollo de Aplicaciones Web Avanzado';
}