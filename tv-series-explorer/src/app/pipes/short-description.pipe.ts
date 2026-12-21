import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'shortDescription' })
export class ShortDescriptionPipe implements PipeTransform {
  transform(value: string | null | undefined, max = 100): string {
    if (!value) return 'No description available.';
    const text = value.replace(/<[^>]*>/g, '');
    return text.length > max ? text.slice(0, max) + '...' : text;
  }
}