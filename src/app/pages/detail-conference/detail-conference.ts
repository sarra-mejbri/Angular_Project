import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-detail-conference',
  imports: [DatePipe, RouterLink],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css',
})
export class DetailConference {
  private route = inject(ActivatedRoute);
  private conferenceService = inject(ConferenceService);

  // 1- récupérer l'id dans l'URL /conference/:id (chaîne → nombre)
  id = Number(this.route.snapshot.params['id']);

  // 2- déterminer la conférence qui correspond à cet id
  conference = computed(() => this.conferenceService.getConferenceById(this.id));

  participate(): void {
    this.conferenceService.participate(this.id);
  }
}