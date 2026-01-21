import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CheckinService } from '../../services/checkin';

@Component({
  selector: 'app-startcheckin',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './startcheckin.html',
  styleUrl: './startcheckin.css'
})
export class Startcheckin {

  reservationId: number= 0;

  constructor(private service: CheckinService, private router: Router) {}

  onClick(){

    this.service.getReservationById(this.reservationId).subscribe(
      reservation => {
        this.service.setReservation(reservation);
        this.router.navigate(['/checkin']);
    });
  }
}