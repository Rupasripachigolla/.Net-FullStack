
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  portalName = 'Online Job Application Portal';

  description = 'Build your career with exciting job opportunities. Submit your application and take the next step towards your dream job.';

  features = [
    'Simple online application process',
    'Multiple job role opportunities',
    'Easy application tracking',
    'Dynamic skills and project details'
  ];

}
