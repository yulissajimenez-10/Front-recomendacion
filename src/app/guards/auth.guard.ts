import { UsuarioService } from 'src/app/servicios/usuario.service';
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  
  constructor(private auth: UsuarioService, private router: Router) {}

  canActivate(): boolean {

    // rutas públicas
    const rutasPublicas = ['/login', '/registro'];

    if (rutasPublicas.includes(this.router.url)) {
      return true;
    }

    if (!this.auth.isLogged()) {
      this.router.navigate(['/login']);
      return false;
    }

    return true;
  }

}