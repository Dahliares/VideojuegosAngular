import { Component, signal } from '@angular/core';
import { Videojuegos } from "./components/videojuegos/videojuegos";
import { VideojuegosTableComponent } from "./components/videojuegos-table/videojuegos-table";

@Component({
  selector: 'app-root',
  imports: [Videojuegos, VideojuegosTableComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-videogames');
}
