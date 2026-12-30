
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function emailDomainValidator(
  allowedDomains: string[]
): ValidatorFn {

  return (control: AbstractControl): ValidationErrors | null => {

    const email = control.value;

    if (!email) {
      return null;
    }

    const domain = email.split('@')[1]?.toLowerCase();

    return allowedDomains.includes(domain)
      ? null
      : { invalidEmailDomain: true };
  };
}
