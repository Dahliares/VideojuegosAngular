import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { Videojuego } from '../../models/videojuego';
import { VideojuegosService } from '../../services/videojuegos';
import { AddGameDialogComponent } from '../add-game-dialog/add-game-dialog';

@Component({
  selector: 'app-videojuegos-table',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule,
    MatIconModule
],
  templateUrl: './videojuegos-table.html',
  styleUrls: ['./videojuegos-table.css']
})
export class VideojuegosTableComponent implements AfterViewInit {

  // add actions column at end
  // displayedColumns order matters for the table
  displayedColumns: string[] = ['id', 'nombre','saga', 'genero', 'plataforma', 'company', 'estado', 'idioma', 'actions'];
  dataSource = new MatTableDataSource<Videojuego>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private videojuegosService: VideojuegosService, private dialog: MatDialog) {}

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

  openAddGame() {
    const ref = this.dialog.open(AddGameDialogComponent, { width: '760px' });
    ref.afterClosed().subscribe((result: Videojuego | undefined) => {
      if (result) {
        this.videojuegosService.create(result).subscribe(created => {
          this.dataSource.data = [...this.dataSource.data, created];
        });
      }
    });
  }

  openEditGame(row: Videojuego) {
    const ref = this.dialog.open(AddGameDialogComponent, { width: '760px', data: row });
    ref.afterClosed().subscribe((result: Videojuego | undefined) => {
      if (result) {
        // call update endpoint
        this.videojuegosService.update(result.id, result).subscribe(() => {
          // update local datasource
          this.dataSource.data = this.dataSource.data.map(d => d.id === result.id ? result : d);
        });
      }
    });
  }

  deleteGame(row: Videojuego) {
    const ok = confirm(`¿Seguro que quieres eliminar "${row.nombre}"?`);
    if (!ok) return;
    this.videojuegosService.delete(row.id).subscribe(() => {
      this.dataSource.data = this.dataSource.data.filter(d => d.id !== row.id);
    });
  }
}
