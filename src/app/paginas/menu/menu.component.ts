import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from "@angular/router";



@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
})
export class MenuComponent implements OnInit{


  constructor(
     private router: Router,
  ){

  }
  
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }
  
  logout() {
  localStorage.removeItem('logueado');
  localStorage.removeItem('usuario');     
  localStorage.removeItem('token');     
  this.router.navigate(['/']);
}
}