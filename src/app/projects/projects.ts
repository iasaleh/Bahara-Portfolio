import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-projects',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {

}
