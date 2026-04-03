import { LoginResponseDTO, RespuestaDTO, Usuario } from './../modelos/usuario';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private api = 'http://localhost:8080/api/auth'; 
  
  constructor(private http: HttpClient) {}

  registrar(data: Usuario) {
    return this.http.post(`${this.api}/registro`, data);
  } 


  login(correo: String, contrasena: String) {
  return this.http.post<RespuestaDTO<LoginResponseDTO>>(
    `${this.api}/login/${correo}/${contrasena}`, 
    {} // body vacío
  ).pipe(
    tap(res => {
      if (res?.data?.token) {
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('usuario', JSON.stringify(res.data));
      }
    })
  );
}

  getToken() {
    return localStorage.getItem('token');
  }

  isLogged() {
    return !!this.getToken();
  }

  hasRole(role: string): boolean {
    const user = JSON.parse(localStorage.getItem('usuario')!);
    return user?.roles?.some((r: any) => r.nombre === role);
  }

  logout() {
    localStorage.clear();
  }
}
