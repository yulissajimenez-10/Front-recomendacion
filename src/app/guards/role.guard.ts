import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { UsuarioService } from '../servicios/usuario.service';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {

  constructor(private auth: UsuarioService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {

    const roles = route.data['roles'];

    const hasAccess = roles.some((r: string) =>
      this.auth.hasRole(r)
    );

    if (!hasAccess) {
      this.router.navigate(['/login']);
      return false;
    }

    return true;
  }
}
