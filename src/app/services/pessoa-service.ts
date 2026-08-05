import { Injectable } from '@angular/core';
import { Pessoa } from '../models/pessoa';

@Injectable({
  providedIn: 'root'
})
export class PessoaService {

    private pessoas : Pessoa[] = []

  addPessoa(pessoa: Pessoa){
    const pessoa = new Pessoa();
    pessoa.idPessoa = this.listaPessoas.length + 1;
    pessoa.nome = nome;
    pessoa.email = email;
    pessoa.cpf = cpf;
    pessoa.bday = bday;
    pessoa.uf = uf;
    pessoa.municipio = municipio;

    this.pessoas.push(pessoa);
  }

    listar(){
        return this.pessoas
    }
  removePessoa(id: number): void {
    this.listaPessoas = this.listaPessoas.filter(p => p.idPessoa !== id);
  }

  limpar(): void {
    this.listaPessoas.length = 0;
  }

  buscarPorNome(termo: string): Pessoa[] {
    const termoLimpo = termo.trim().toLowerCase();

    if (!termoLimpo) {
      return this.listaPessoas;
    }

    return this.listaPessoas.filter(p =>
      p.nome.toLowerCase().includes(termoLimpo)
    );
  }
}