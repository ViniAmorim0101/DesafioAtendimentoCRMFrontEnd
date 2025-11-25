import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pagina-principal',
  imports: [ FormsModule, CommonModule ],
  templateUrl: './pagina-principal.html',
  styleUrl: './pagina-principal.scss',
})
export class PaginaPrincipal {
  email: string = '';
  password: string = '';

  fazerLogin(){
    
  }
}
