import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app';
import {provideRouter, Router} from '@angular/router';
import {ApplicationRef} from '@angular/core';


// const routers: Routers = [
//   {path: '', redirectTo: '/students', pathMatch: 'full'},
//   {path: 'students', component: StudentListComponent},
//   {path: 'students/:id', component: StudentDetailComponent},
//   {path: 'modify-student', component: ModifyStudent}
// ]
//
// // To adjust the bootstrap to import the router
// bootstrapApplication(AppComponent, {
//   providers:[provideRouter(routers)]
// }).then(r:ApplicationRef=>console.log("Boot Strap Succussful"));
