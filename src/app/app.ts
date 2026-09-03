import { Component } from '@angular/core';
import { SkillCard } from './skill-card/skill-card';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SkillCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  nom = 'Thomas Adouko';
  titre = 'Bienvenue sur mon portfolio';
  bio = `Juriste de formation reconverti dans la tech, je me spécialise en FinTech, 
Blockchain et conformité réglementaire. 
Actuellement en Mastère Spécialisé Blockchain Strategy à PST&B, 
je construis à l'intersection du droit et du code.`;

  skills = [
    { nom: 'Blockchain & Solidity', niveau: 'Avancé' },
    { nom: 'Conformité FinTech', niveau: 'Avancé' },
    { nom: 'Angular & TypeScript', niveau: 'Intermédiaire' },
    { nom: 'Smart Contracts & DeFi', niveau: 'Avancé' },
  ];
}