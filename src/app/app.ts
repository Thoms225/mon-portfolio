import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  nom = 'Thomas Adouko';
  titre = 'Bienvenue sur mon portfolio';
  bio = `Juriste de formation reconverti dans la tech, je me spécialise en FinTech, 
blockchain et conformité réglementaire (MiCA, PSAN/CASP). 
Actuellement en Mastère Spécialisé Blockchain Strategy à PST&B, 
je construis à l'intersection du droit et du code.`;
}

