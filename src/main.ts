import { bootstrapApplication } from '@angular/platform-browser';
import { App} from './app/app';
import {provideRouter, Routes} from '@angular/router';
import {CatDetailComponent} from './app/cat-detail/cat-detail.component';
import {CatListComponent} from './app/cat-list/cat-list.component';
import {provideHttpClient} from '@angular/common/http';

const routes: Routes = [
  {path: '', redirectTo: '/cats', pathMatch: 'full'},
  {path: 'cats', component: CatListComponent},
  {path: 'cats/:id',
    loadComponent: () =>
      import('./app/cat-detail/cat-detail.component').then(m => CatDetailComponent) }, //Lazy Loaded
  { path: 'modify-cat',
    loadComponent: () =>
      import('./app/modify-cat/modify-cat.component').then(m => m.ModifyCatComponent) },
  { path: '**',
    loadComponent: () =>
      import('./app/page-not-found/page-not-found.component').then(m => m.PageNotFoundComponent) },
];
bootstrapApplication(App, {
  providers: [
    provideHttpClient(), // Ensure that HTTP interceptors are properly configured
    provideRouter(routes),
  ],
}).catch((err) => console.error(err));
