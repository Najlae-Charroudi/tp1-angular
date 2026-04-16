import { Component } from '@angular/core';
import { Salutation } from './salutation/salutation';
import { Profil } from './profil/profil';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Salutation , Profil],

  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  titre = 'Mon Application Angular 20';
  description = 'Ma première application Angular !';
  annee = 2025;
  version = 'Angular v20';
}