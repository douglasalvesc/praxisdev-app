import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'explorar',
        loadComponent: () => import('../explorar/explorar.page').then(m => m.ExplorarPage),
      },
      {
        path: 'criar',
        loadComponent: () => import('../criar-projeto/criar-projeto.page').then(m => m.CriarProjetoPage),
      },
      // NOVA ROTA DE EDIÇÃO (Aponta para CriarProjetoPage)
      {
        path: 'editar/:id',
        loadComponent: () => import('../criar-projeto/criar-projeto.page').then(m => m.CriarProjetoPage),
      },
      // SUBSTITUÍDO: Perfil -> Meus Projetos
      {
        path: 'meus-projetos',
        loadComponent: () => import('../meus-projetos/meus-projetos.page').then(m => m.MeusProjetosPage),
      },
      {
        path: 'projeto/:id',
        loadComponent: () => import('../detalhes-projeto/detalhes-projeto.page').then(m => m.DetalhesProjetoPage)
      },
      {
        path: '',
        redirectTo: '/app/explorar',
        pathMatch: 'full',
      },
    ],
  },
];