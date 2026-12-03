import { Component, inject, signal } from '@angular/core';
import { Organizer } from '../../models/organizer';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-organizer-list',
  imports: [],
  templateUrl: './organizer-list.html',
  styleUrl: './organizer-list.css',
})
export class OrganizerList {
  private conferenceService = inject(ConferenceService);
  organizers = signal<Organizer[]>(this.conferenceService.getOrganizers());
}