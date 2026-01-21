import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Reservation, ReservationUpdateRequest } from '../models/reservation';

@Injectable({
  providedIn: 'root'
})
export class CheckinService {

  private reservationData?: Reservation;

  private apiUrl = 'http://localhost:8080/flightreservation/reservations';

  constructor(private http: HttpClient) {}

  getReservationById(id: number): Observable<Reservation> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<Reservation>(url);
  }

  updateReservation(reservation: ReservationUpdateRequest): Observable<Reservation> {
    return this.http.post<Reservation>(this.apiUrl, reservation);
  }

  setReservation(reservation: Reservation): void {
    this.reservationData = reservation;
  }

  getReservation(): Reservation | undefined {
    return this.reservationData;
  }

  clearReservation(): void {
    this.reservationData = undefined;
  }
}