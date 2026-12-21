import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'genreFormat' })
export class GenreFormatPipe implements PipeTransform {
  transform(genres: string[] | null | undefined): string {
    return genres && genres.length ? genres.join(' | ') : 'N/A';
  }
}