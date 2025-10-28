import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { MOVIES, Movie } from '../../data/movies';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class HomeComponent {
  constructor(private router: Router) {}

  movies: Movie[] = MOVIES;

  goToMovie(id: number) {
    this.router.navigate(['/movie', id]);
  }
}
