export interface Movie {
  id: number;
  name: string;
  poster: string;
  language: string;
  genre: string;
  description: string;
  releaseDate: string;
  duration: number;
  price: number;
  discount: number;
  rating: number;
  availableSeats: number;
  totalSeats: number;
  status: 'Now Showing' | 'Coming Soon' | 'Housefull';
}

export const MOVIES: Movie[] = [
  { id: 1, name: 'Thunder Strike', poster: 'https://picsum.photos/seed/movie1/300/400', language: 'Telugu', genre: 'action', description: 'A retired army officer returns to his hometown and fights to protect his village from a powerful land mafia.', releaseDate: '2026-12-10', duration: 150, price: 250, discount: 20, rating: 9.1, availableSeats: 40, totalSeats: 100, status: 'Now Showing' },
  { id: 2, name: 'Love in Paris', poster: 'https://picsum.photos/seed/movie2/300/400', language: 'Hindi', genre: 'romance', description: 'Two strangers meet on a train to Paris and slowly discover that their lives were connected long before they met.', releaseDate: '2026-12-05', duration: 135, price: 220, discount: 10, rating: 7.2, availableSeats: 70, totalSeats: 100, status: 'Now Showing' },
  { id: 3, name: 'Galaxy Wars', poster: 'https://picsum.photos/seed/movie3/300/400', language: 'English', genre: 'sci-fi', description: 'A team of explorers travels beyond the solar system to stop an alien fleet that is heading straight for Earth.', releaseDate: '2026-12-12', duration: 165, price: 350, discount: 25, rating: 8.6, availableSeats: 2, totalSeats: 100, status: 'Now Showing' },
  { id: 4, name: 'Mystery Manor', poster: 'https://picsum.photos/seed/movie4/300/400', language: 'Tamil', genre: 'thriller', description: 'A detective is invited to an old mansion for a family reunion, but a mysterious murder changes the whole night.', releaseDate: '2026-12-20', duration: 128, price: 200, discount: 0, rating: 6.4, availableSeats: 100, totalSeats: 100, status: 'Coming Soon' },
  { id: 5, name: 'Laugh Out Loud', poster: 'https://picsum.photos/seed/movie5/300/400', language: 'Hindi', genre: 'comedy', description: 'Three college friends start a funny business in a small town and end up in one trouble after another.', releaseDate: '2026-11-28', duration: 120, price: 180, discount: 15, rating: 4.5, availableSeats: 55, totalSeats: 100, status: 'Now Showing' },
  { id: 6, name: 'The Last Kingdom', poster: 'https://picsum.photos/seed/movie6/300/400', language: 'English', genre: 'drama', description: 'A young prince must unite his divided people and defend the throne after the sudden death of the old king.', releaseDate: '2026-11-20', duration: 170, price: 300, discount: 30, rating: 8.0, availableSeats: 0, totalSeats: 100, status: 'Housefull' },
  { id: 7, name: 'Midnight Chase', poster: 'https://picsum.photos/seed/movie7/300/400', language: 'Telugu', genre: 'thriller', description: 'A taxi driver gets caught in a dangerous chase through the city after picking up a passenger with a secret.', releaseDate: '2026-12-08', duration: 140, price: 230, discount: 5, rating: 8.8, availableSeats: 25, totalSeats: 100, status: 'Now Showing' },
  { id: 8, name: 'Family Festival', poster: 'https://picsum.photos/seed/movie8/300/400', language: 'Tamil', genre: 'family', description: 'A big joint family gathers for a festival, and old misunderstandings turn into emotional and funny moments.', releaseDate: '2026-12-25', duration: 145, price: 210, discount: 0, rating: 7.9, availableSeats: 100, totalSeats: 100, status: 'Coming Soon' }
];