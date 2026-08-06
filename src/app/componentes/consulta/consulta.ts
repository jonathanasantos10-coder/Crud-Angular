import { Component } from '@angular/core';
import { PessoaService } from '../../services/pessoa-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-consulta',
  imports: [RouterLink],
  templateUrl: './consulta.html',
  styleUrl: './consulta.css',
})
export class Consulta {

  constructor(private pessoaService: PessoaService){}

  listar(){
    return this.pessoaService.listar()
  }
}

