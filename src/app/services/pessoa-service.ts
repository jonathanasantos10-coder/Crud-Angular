import { Injectable } from '@angular/core';
import { Pessoa } from '../models/pessoa';

@Injectable({
  providedIn: 'root'
})
export class PessoaService {

    private pessoas : Pessoa[] = []

  addPessoa(pessoa: Pessoa){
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