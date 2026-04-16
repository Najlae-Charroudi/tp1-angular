import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  standalone: true,
  imports: [],
  templateUrl: './profil.html',
  styleUrl: './profil.css'
})
export class Profil {

  nom: string = 'CHarroudi';
  prenom: string = 'najlae';
  email: string = 'charroudi@gmail.com';
  niveau: string = 'Débutant';

}