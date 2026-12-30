
import { Injectable } from '@angular/core';

import {
  JobApplication,
  JobApplicationForm
} from '../models/application.model';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {

  private applications: JobApplication[] = [];

  private nextId = 1;

  // Add new application
  addApplication(application: JobApplicationForm): number {

    const {
      accountInformation,
      ...applicationData
    } = application;

    const newApplication: JobApplication = {
      id: this.nextId++,
      ...applicationData
    };

    this.applications.push(newApplication);

    return newApplication.id;
  }

  // Get all applications
  getAllApplications(): JobApplication[] {

    return [...this.applications];
  }

  // Get application using ID
  getApplicationById(id: number): JobApplication | undefined {

    return this.applications.find(app => app.id === id);
  }

  // Delete application
  deleteApplication(id: number): void {

    this.applications = this.applications.filter(
      app => app.id !== id
    );
  }

}
