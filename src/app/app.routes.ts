import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Biblioteca } from './components/biblioteca/biblioteca';
import { Login } from './components/login/login';
import { LibroDetalle } from './components/libro-detalle/libro-detalle';


export const routes: Routes = [
    
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    {path: 'home', component: Home}, 
    {path: 'biblioteca', component: Biblioteca},
    {path: 'biblioteca/:id', component: LibroDetalle},
    {path: 'login', component: Login},
    {path: '**', redirectTo: 'home'}
];
