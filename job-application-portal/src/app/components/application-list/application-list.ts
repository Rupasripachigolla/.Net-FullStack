
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { ApplicationService } from '../../services/application';
import { JobApplication } from '../../models/application.model';

@Component({
  selector: 'app-application-list',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './application-list.html',
  styleUrl: './application-list.css'
})
export class ApplicationList {

  applications: JobApplication[] = [];

  searchControl = new FormControl('', { nonNullable: true });

  roleControl = new FormControl('', { nonNullable: true });

  constructor(
    private applicationService: ApplicationService
  ) {
    this.loadApplications();
  }

  // Load all applications
  loadApplications(): void {
    this.applications = this.applicationService.getAllApplications();
  }

  // Filter applications by name and job role
  get filteredApplications(): JobApplication[] {

    const searchText = this.searchControl.value
      .trim()
      .toLowerCase();

    const selectedRole = this.roleControl.value;

    return this.applications.filter(application => {

      const name = application.personalInformation.fullName
        .toLowerCase();

      const matchesName = name.includes(searchText);

      const matchesRole =
        !selectedRole ||
        application.professionalInformation.jobRole === selectedRole;

      return matchesName && matchesRole;
    });
  }

  // Delete application
  deleteApplication(id: number): void {

    const confirmed = confirm(
      'Are you sure you want to delete this application?'
    );

    if (confirmed) {
      this.applicationService.deleteApplication(id);
      this.loadApplications();
    }
  }

}
