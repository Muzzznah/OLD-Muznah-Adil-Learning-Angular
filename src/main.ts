import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';
import {provideRouter, Router, Routes} from '@angular/router';
import {CatListItemsComponent} from './app/cat-detail/cat-detail.component';
import {CatDetailsComponent} from './app/cat-list/cat-list.component';
import {ModifyCatComponent} from './app/modify-cat/modify-cat.component';
import {PageNotFoundComponent} from './app/page-not-found/page-not-found.component';


const routes: Routes = [
  {path: '', redirectTo: '/students', pathMatch: 'full'},
  {path: 'students', component: CatDetailsComponent},
  {path: 'students/:id', component: CatListItemsComponent},
  {path: 'modify-student', component: ModifyCatComponent},
  {path: '**', component:PageNotFoundComponent}//Wildcard route for a 404 page
]
bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes)]
}).then(r => console.log('Bootstrap successful'));


