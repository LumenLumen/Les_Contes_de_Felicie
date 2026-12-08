import { Routes } from '@angular/router';
import { provideRouter, withHashLocation, withInMemoryScrolling } from '@angular/router';


export const routes: Routes = [
    { 
        path: 'accueil', 
        loadComponent: () => import('./pages/accueil/main/main.component').then(m => m.MainComponent) 
    },
    { 
        path: 'personnages', 
        loadChildren: () => import('./pages/personnages/personnages.module').then(m => m.PersonnagesModule) 
    },
    { 
        path: 'relations', 
        loadChildren: () => import('./pages/relations/relations.module').then(m => m.RelationsModule)
    },
    { 
        path: 'worldbuilding', 
        loadChildren: () => import('./pages/worldbuilding/worldbuilding.module').then(m => m.WorldbuildingModule)
    },
    { path: '', redirectTo: 'accueil', pathMatch: 'full' },
    { path: '**', redirectTo: 'accueil' }
];


provideRouter(
    routes,
    withHashLocation(),
    withInMemoryScrolling({ anchorScrolling: 'enabled' })
)