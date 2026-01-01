import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { MatDialogRef, MatDialogModule, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Videojuego } from '../../models/videojuego';

@Component({
  selector: 'app-add-game-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatButtonModule],
  templateUrl: './add-game-dialog.html',
  styleUrls: ['./add-game-dialog.css']
})
export class AddGameDialogComponent {
  form!: FormGroup;

  constructor(private fb: FormBuilder,
              private dialogRef: MatDialogRef<AddGameDialogComponent>,
              @Inject(MAT_DIALOG_DATA) public data?: Videojuego) {
    // Initialize form with provided data (edit) or defaults (create)
    this.form = this.fb.group<Videojuego>({
      id: (data && data.id) ? data.id : 0 as number,
      nombre: [(data && data.nombre) ? data.nombre : '', Validators.required] as any,
      plataforma: [(data && data.plataforma) ? data.plataforma : ''] as any,
      genero: [(data && data.genero) ? data.genero : ''] as any,
      saga: [(data && data.saga) ? data.saga : ''] as any,
      region: [(data && data.region) ? data.region : ''] as any,
      idioma: [(data && data.idioma) ? data.idioma : ''] as any,
      estado: [(data && data.estado) ? data.estado : ''] as any,
      company: [(data && data.company) ? data.company : ''] as any,
      manual: [(data && data.manual) ? data.manual : ''] as any,
      disco: [(data && data.disco) ? data.disco : ''] as any,
      comentarios: [(data && data.comentarios) ? data.comentarios : ''] as any
    });
  }
  save() {
    if (this.form.valid) {
      const value = this.form.value as Videojuego;
      this.dialogRef.close(value);
    }
  }

  cancel() {
    this.dialogRef.close();
  }
}
