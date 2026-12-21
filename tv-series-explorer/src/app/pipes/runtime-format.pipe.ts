import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'runtimeFormat' })
export class RuntimeFormatPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (!value) return 'N/A';
    const h = Math.floor(value / 60);
    const m = value % 60;
    const hours = h === 0 ? '' : `${h} ${h === 1 ? 'hr' : 'hrs'}`;
    const mins = m === 0 ? '' : `${m} mins`;
    return [hours, mins].filter(Boolean).join(' ');
  }
}