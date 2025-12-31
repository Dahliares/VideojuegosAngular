import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { Videojuego } from '../../models/videojuego';
import { VideojuegosService } from '../../services/videojuegos';

@Component({
  selector: 'app-videojuegos-table',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './videojuegos-table.html'
})
export class VideojuegosTableComponent implements AfterViewInit {

  displayedColumns: string[] = ['id', 'nombre', 'genero', 'consola', 'company', 'estado', 'idioma'];
  dataSource = new MatTableDataSource<Videojuego>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private videojuegosService: VideojuegosService) {}

  ngAfterViewInit(): void {
    this.videojuegosService.getAll().subscribe(data => {
      this.dataSource.data = data;
      this.dataSource.paginator = this.paginator;
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
}
