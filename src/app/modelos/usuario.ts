export class Login {
  correo: String = '';
  contrasena: string = '';
}


export class Rol {
  id: number = 0;
  nombre: string='';
}

export class Usuario {
  id: number = 0;
  nombre: string = '';
  correo: string = '';
  roles: Rol[] = [];
}

export interface RespuestaDTO<T> {
  mensaje: string;
  data: T;
}

export interface LoginResponseDTO {
  token: string;
  correo: string;
  roles: string[];
}