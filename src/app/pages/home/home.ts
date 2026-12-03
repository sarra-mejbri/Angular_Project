import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';
import { OrganizerList } from '../../components/organizer-list/organizer-list';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-home',
  imports: [DatePipe, FormsModule, OrganizerList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private conferenceService = inject(ConferenceService);

  conferences = this.conferenceService.getConferences();

  searchTitle = signal('');

  filteredConferences = computed(() => {
    const search = this.searchTitle().trim().toLowerCase();
    return this.conferences().filter((c) => c.title.toLowerCase().includes(search));
  });

  participate(conference: Conference): void {
    this.conferenceService.participate(conference.id);
  }
}