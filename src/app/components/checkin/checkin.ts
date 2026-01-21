import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CheckinService } from '../../services/checkin';
import { Reservation, ReservationUpdateRequest } from '../../models/reservation';

@Component({
  selector: 'app-checkin',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './checkin.html',
  styleUrls: ['./checkin.css'],
})
export class Checkin {

  data?: Reservation;
  numberOfBags = 0;
 
  constructor(private service: CheckinService,
    private router: Router) {}
  
    ngOnInit(): void {
      this.data = this.service.getReservation();

      if (!this.data) {
        console.warn('No reservation found in state, returning to start');
        this.router.navigate(['/startcheckin']);
      }
    }

    checkIn(): void {
      if (!this.data) {
        return;
      }

      const request: ReservationUpdateRequest = {
        id: this.data.id,
        checkedIn: true,
        numberOfBags: Number(this.numberOfBags) || 0
      };

      this.service.updateReservation(request).subscribe({
        next: () => {
          this.service.clearReservation();
          this.router.navigate(['/confirm']);
        },
        error: (err) => console.error('Failed to update reservation', err)
      });
    }

}
