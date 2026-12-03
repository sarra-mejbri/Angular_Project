import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ConferenceList } from './pages/conference-list/conference-list';
import { DetailConference } from './pages/detail-conference/detail-conference';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'list', component: ConferenceList },
  { path: 'conference/:id', component: DetailConference }, // :id = paramètre dynamique
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' },
];