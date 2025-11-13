// app.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CrudService } from './crud.service';
import { Item } from './item';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  title = 'Parcial Angular';

  items: Item[] = [];

  
  form: Item = {
    albumId: null,
    title: '',
    thumbnailUrl: ''
  };

  
  isEditModalOpen = false;
  editingId: number | null = null;  
  editForm: Item = {
    albumId: null,
    title: '',
    thumbnailUrl: ''
  };

  loading = false;
  errorMessage = '';

  constructor(private crudService: CrudService) {}

  ngOnInit(): void {
    this.loadItems();
  }

  
  get visibleItems(): Item[] {
    return this.items.slice(0, 10);
  }

  loadItems(): void {
    this.loading = true;
    this.errorMessage = '';

    this.crudService.getAll().subscribe({
      next: data => {
        this.items = data.map(p => ({
          ...p,
          id: Number(p.id),
          albumId: p.albumId ?? null
        }));
        this.loading = false;
      },
      error: err => {
        console.error(err);
        this.errorMessage = 'Error al cargar';
        this.loading = false;
      }
    });
  }

 
  submitForm(): void {
    if (!this.form.title) {
      this.errorMessage = 'El titulo es obligatorio';
      return;
    }

    this.errorMessage = '';

    this.crudService.crear(this.form).subscribe({
      next: created => {
        const normalized: Item = {
          id: Number(created.id),
          albumId: created.albumId ?? null,
          title: created.title,
          thumbnailUrl: created.thumbnailUrl
        };

        this.items.unshift(normalized);
        this.resetCreateForm();
      },
      error: err => {
        console.error(err);
        this.errorMessage = 'Error al crear album';
      }
    });
  }

  resetCreateForm(): void {
    this.form = {
      albumId: null,
      title: '',
      thumbnailUrl: ''
    };
  }

  
  openEditModal(item: Item): void {
    this.editingId = item.id ?? null;
    this.editForm = {
      id: item.id,
      albumId: item.albumId ?? null,
      title: item.title,
      thumbnailUrl: item.thumbnailUrl
    };
    this.isEditModalOpen = true;
  }


  closeEditModal(): void {
    this.isEditModalOpen = false;
    this.editingId = null;
    this.editForm = {
      albumId: null,
      title: '',
      thumbnailUrl: ''
    };
  }


  submitEdit(): void {
    if (this.editingId == null) return;
    if (!this.editForm.title) {
      this.errorMessage = 'El titulo es obligatorio';
      return;
    }

    this.errorMessage = '';

   
    const idx = this.items.findIndex(i => i.id === this.editingId);
    if (idx !== -1) {
      this.items[idx] = {
        ...this.editForm,
        id: this.editingId
      };
    }


    if (this.editingId <= 5000) {
      this.crudService.actualizar(this.editingId, this.editForm).subscribe({
        next: _updated => {
          this.closeEditModal();
        },
        error: err => {
          console.warn('.', err);
          this.closeEditModal();
        }
      });
    } else {
      this.closeEditModal();
    }
  }

 
  delete(id?: number): void {
    if (id == null) return;
    if (!confirm('Deseas eliminar este Album?')) return;

    this.crudService.eliminar(id).subscribe({
      next: () => {
        this.items = this.items.filter(i => i.id !== id);
      },
      error: err => {
        console.error(err);
        this.errorMessage = 'Error al eliminar';
      }
    });
  }
}
