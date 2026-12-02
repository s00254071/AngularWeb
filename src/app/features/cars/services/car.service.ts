import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Car, CreateCarDto, UpdateCarDto } from '../models/car.model';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CarService {
  private http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUri}/cars`;

  getCars(): Observable<Car[]> {
    return this.http.get<Car[]>(this.apiUrl, { headers: { 'x-api-key': 'abc123' } });
  }

  getCarById(id: string): Observable<Car> {
    return this.http.get<Car>(`${this.apiUrl}/${id}`, { headers: { 'x-api-key': 'abc123' } });
  }

  addCar(car: CreateCarDto): Observable<Car> {
    return this.http.post<Car>(this.apiUrl, car, { headers: { 'x-api-key': 'abc123' } });
  }

  updateCar(id: string, changes: UpdateCarDto): Observable<Car> {
    return this.http.put<Car>(`${this.apiUrl}/${id}`, changes, { headers: { 'x-api-key': 'abc123' } });
  }

  deleteCar(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: { 'x-api-key': 'abc123' } });
  }
}