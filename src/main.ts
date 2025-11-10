import { bootstrapApplication } from '@angular/platform-browser';
import { App} from './app/app';
import {provideRouter, Routes} from '@angular/router';
import {CatDetailComponent} from './app/cat-detail/cat-detail.component';
import {CatListComponent} from './app/cat-list/cat-list.component';
import {ModifyCatComponent} from './app/modify-cat/modify-cat.component';
import {PageNotFoundComponent} from './app/page-not-found/page-not-found.component';
import {HttpClient, provideHttpClient, withInterceptorsFromDi} from '@angular/common/http';
import {importProvidersFrom} from '@angular/core';
import {HttpClientInMemoryWebApiModule} from 'angular-in-memory-web-api';
import {InMemoryDataService} from './app/Service/in-memory-data.service';
import {delay} from 'rxjs';


const routes: Routes = [
  {path: '', redirectTo: '/cats', pathMatch: 'full'},
  {path: 'cats', component: CatListComponent},
  {path: 'cats/:id', component: CatDetailComponent},
  {path: 'modify-cat', component: ModifyCatComponent},
  {path: '**', component:PageNotFoundComponent}//Wildcard route for a 404 page
]
bootstrapApplication(App, {
  providers: [
    provideHttpClient(withInterceptorsFromDi()),
    provideRouter(routes),
    importProvidersFrom(HttpClientInMemoryWebApiModule.forRoot(InMemoryDataService, {delay: 1000}))
  ]
}).catch((err)=> console.error(err));


