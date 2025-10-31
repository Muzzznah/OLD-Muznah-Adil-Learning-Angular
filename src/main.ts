import { bootstrapApplication } from '@angular/platform-browser';
import { App} from './app/app';
import {provideRouter, Routes} from '@angular/router';
import {CatDetailComponent} from './app/cat-detail/cat-detail.component';
import {CatListComponent} from './app/cat-list/cat-list.component';
import {ModifyCatComponent} from './app/modify-cat/modify-cat.component';
import {PageNotFoundComponent} from './app/page-not-found/page-not-found.component';


const routes: Routes = [
  {path: '', redirectTo: '/cats', pathMatch: 'full'},
  {path: 'cats', component: CatListComponent},
  {path: 'cats/:id', component: CatDetailComponent},
  {path: 'modify-cat', component: ModifyCatComponent},
  {path: '**', component:PageNotFoundComponent}//Wildcard route for a 404 page
]
bootstrapApplication(App, {
  providers: [provideRouter(routes)]
}).then(r => console.log('Bootstrap successful'));


