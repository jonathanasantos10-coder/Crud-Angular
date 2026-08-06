import { Component } from '@angular/core';
import { PessoaService } from '../../services/pessoa-service';
import { Pessoa } from '../../models/pessoa';

@Component({
  selector: 'app-consulta',
  imports: [],
  templateUrl: './consulta.html',
  styleUrl: './consulta.css',
})
export class Consulta {

  constructor(private pessoaService: PessoaService){}

  listar(){
    return this.pessoaService.listar()
  }
}

