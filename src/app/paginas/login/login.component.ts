
import { MessageService } from 'primeng/api';
import { UsuarioService } from './../../servicios/usuario.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Login } from 'src/app/modelos/usuario';



@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

   form!: FormGroup;
   loginModel: Login = new Login();

  ngOnInit(): void {
     this.form = this.fb.group({
      correo: ['', [Validators.required, Validators.email]],
      contrasena: ['', [Validators.required, Validators.minLength(4)]]
    });
  }   
  

  constructor(
    private fb: FormBuilder,
     private router: Router,
    private usuarioService: UsuarioService,
    private messageService: MessageService
  ) {}

 


  login() {
    if (this.form.invalid) {
      // this.form.markAllAsTouched();
      // console.log("holaaa");
      return ;
    }

    this.loginModel = { ...this.form.value };
  

    this.usuarioService.login(this.loginModel.correo, this.loginModel.contrasena).subscribe({
      next: (res) => {
        this.messageService.add({
          severity: 'success',
          summary: 'OK',
          detail: 'Login correcto'
        });
        localStorage.setItem('logueado', 'true');       
        localStorage.setItem('usuario', JSON.stringify(res.data));
        this.router.navigate(['/menu']);
        
      },
      error: (err) => {        
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Credenciales incorrectas : '+ err
        });
      }
    });
    this.router.navigate(['/menu']);
  }


 


}
