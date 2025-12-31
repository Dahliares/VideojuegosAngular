import { Component } from '@angular/core';
import { Videojuego } from '../../models/videojuego';
import { VideojuegosService } from '../../services/videojuegos';

@Component({
  selector: 'app-videojuegos',
  imports: [],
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
