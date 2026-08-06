import { Injectable } from '@angular/core';
import { Pessoa } from '../models/pessoa';

@Injectable({
  providedIn: 'root'
})
export class PessoaService {

  private pessoas: Pessoa[] = []

  addPessoa(pessoa: Pessoa) {
    this.pessoas.push(pessoa);
  }

  gerarId(){
    return this.pessoas.length
  }


  listar() {
    return this.pessoas
  }

}
