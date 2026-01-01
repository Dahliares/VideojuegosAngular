import { Component } from '@angular/core';
import { Videojuego } from '../../models/videojuego';
import { VideojuegosService } from '../../services/videojuegos';
import { VideojuegosTableComponent } from "../videojuegos-table/videojuegos-table";

@Component({
  selector: 'app-videojuegos',
  imports: [VideojuegosTableComponent],
  templateUrl: './videojuegos.html',
  styleUrl: './videojuegos.css',
})
export class Videojuegos {

  videojuegos: Videojuego[] = [];

  constructor(private videojuegosService: VideojuegosService) {}

  ngOnInit(): void {
    this.videojuegosService.getAll().subscribe({
      next: data => this.videojuegos = data,
      error: err => console.error(err)
    });
  }

}
