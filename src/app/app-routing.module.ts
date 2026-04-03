import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './paginas/login/login.component';
import { UsuariosComponent } from './paginas/usuarios/usuarios.component';
import { MenuComponent } from './paginas/menu/menu.component';
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';
import { DashboardComponent } from './paginas/dashboard/dashboard.component';

const routes: Routes = [

  // 🔓 públicas
  { path: 'login', component: LoginComponent, data: { public: true } },
  { path: 'registro', component: UsuariosComponent, data: { public: true } },


  // 🔐 privadas
  {
    path: 'menu',
    component: MenuComponent, // 👈 TU LAYOUT
    canActivate: [AuthGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent },
      //{ path: 'usuarios',component: UsuariosComponent,canActivate: [RoleGuard],data: { roles: ['ROLE_ADMIN'] }},
      //{ path: 'usuarios',component: UsuariosComponent,canActivate: [RoleGuard],data: { roles: ['ROLE_USER'] }},
      ]    
  },
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
