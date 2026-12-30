
import {
  AbstractControl,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';

export function usernameValidator(): ValidatorFn {

  return (control: AbstractControl): ValidationErrors | null => {

    const username = control.value;

    if (!username) {
      return null;
    }

    const pattern = /^[A-Za-z][A-Za-z0-9_]*$/;

    return pattern.test(username)
      ? null
      : { invalidUsername: true };
  };
}
