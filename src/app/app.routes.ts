import { Routes } from '@angular/router';
import { Cadastro } from './componentes/cadastro/cadastro';
import { Consulta } from './componentes/consulta/consulta';
import { Home } from './componentes/home/home';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: Home
    },
    {
        path: 'consulta',
        component: Consulta
    },
    {
        path: 'cadastro',
        component: Cadastro
    },
];
