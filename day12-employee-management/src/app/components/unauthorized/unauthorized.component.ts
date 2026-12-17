import { Component } from '@angular/core';

@Component({
  selector: 'app-unauthorized',
  template: `<div class="alert alert-danger text-center">
    <h3>Unauthorized</h3><p>You do not have access to this page.</p></div>`
})
export class UnauthorizedComponent {}