import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-conference-list',
  imports: [DatePipe, RouterLink],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  private conferenceService = inject(ConferenceService);
  conferences = this.conferenceService.getConferences();
}