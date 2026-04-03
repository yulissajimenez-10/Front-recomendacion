import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { LoginComponent } from './paginas/login/login.component';
import { UsuariosComponent } from './paginas/usuarios/usuarios.component';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { MenuComponent } from './paginas/menu/menu.component';
import { RouterModule } from '@angular/router';
import { DashboardComponent } from './paginas/dashboard/dashboard.component';
//import { StepperModule } from 'primeng/stepper';



@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    UsuariosComponent,
    MenuComponent,
    DashboardComponent
  ],
  imports: [
    BrowserModule,  
    BrowserAnimationsModule,
    ToastModule,
    ReactiveFormsModule,
    AppRoutingModule,
    HttpClientModule,
    InputTextModule,
    ButtonModule,
    RouterModule,
    //StepperModule,
   

  ],
  providers: [MessageService],
  bootstrap: [AppComponent]
})
export class AppModule { }
