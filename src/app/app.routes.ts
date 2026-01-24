import { Routes } from '@angular/router';
import { Startcheckin } from './components/startcheckin/startcheckin';
import { Checkin } from './components/checkin/checkin';
import { Confirmcheckin } from './components/confirmcheckin/confirmcheckin';

export const routes: Routes = [
    {path: '', redirectTo: 'startcheckin', pathMatch: 'full'},
    {path: 'startcheckin', component: Startcheckin},
    {path: 'checkin', component: Checkin},
    {path: 'confirm', component: Confirmcheckin}
];