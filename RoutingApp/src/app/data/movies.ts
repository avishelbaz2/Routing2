export interface Movie {
  id: number;
  title: string;
  year: number;
  image: string;
}

export const MOVIES: Movie[] = [
  { id: 1, title: 'Inception', year: 2010, image: 'https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SL1500_.jpg' },
  { id: 2, title: 'Interstellar', year: 2014, image: 'https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SL1500_.jpg' },
  { id: 3, title: 'The Dark Knight', year: 2008, image: 'https://m.media-amazon.com/images/I/81OaXwn1x4L._AC_SL1500_.jpg' }
];
