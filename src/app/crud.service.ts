// crud.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Item } from './item';

@Injectable({
  providedIn: 'root'
})
export class CrudService {

  private baseUrl = 'https://jsonplaceholder.typicode.com/photos';

  constructor(private http: HttpClient) {}

  // READ all
  getAll(): Observable<Item[]> {
    return this.http.get<Item[]>(this.baseUrl);
  }

  // CREATE
  crear(item: Item): Observable<Item> {
    const body = {
      albumId: item.albumId ?? 1,
      title: item.title,
      // La API original también tiene url y thumbnailUrl;
      // usamos thumbnailUrl para ambas si el usuario la completa
      url: item.thumbnailUrl ?? 'https://via.placeholder.com/600',
      thumbnailUrl: item.thumbnailUrl ?? 'https://via.placeholder.com/150'
    };

    return this.http.post<Item>(this.baseUrl, body);
  }

  // UPDATE
  actualizar(id: number, item: Item): Observable<Item> {
    const body = {
      albumId: item.albumId ?? 1,
      title: item.title,
      url: item.thumbnailUrl ?? 'https://via.placeholder.com/600',
      thumbnailUrl: item.thumbnailUrl ?? 'https://via.placeholder.com/150'
    };

    return this.http.put<Item>(`${this.baseUrl}/${id}`, body);
  }

  // DELETE
  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
