import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { Projects } from './projects/projects';
import { TheGiver } from './the-giver/the-giver';
import { Magazine } from './magazine/magazine';
import { Amazon } from './amazon/amazon';
import { AfghanTea } from './afghan-tea/afghan-tea';

export const routes: Routes = [
		{ path: '', component: HomeComponent },
		{ path: 'projects', component: Projects },
		{ path: 'projects/the-giver', component: TheGiver },
		{ path: 'projects/magazine', component: Magazine },
		{ path: 'projects/amazon', component: Amazon },
		{ path: 'projects/afghan-tea', component: AfghanTea },
	{ path: '**', redirectTo: '', pathMatch: 'full' }
];
