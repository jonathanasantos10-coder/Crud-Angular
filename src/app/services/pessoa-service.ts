import { Injectable } from '@angular/core';
import { Pessoa } from '../models/pessoa';

@Injectable({ providedIn: 'root' })
export class PessoaService {
  private pessoas: Pessoa[] = [];
  private ultimoId = 0;

  listar(): Pessoa[] {
    return this.pessoas;
  }

  getPorId(id: number): Pessoa | undefined {
    return this.pessoas.find(p => p.idPessoa === id);
  }

  salvar(pessoa: Pessoa) {
    if (!pessoa.idPessoa) {
      pessoa.idPessoa = ++this.ultimoId;
      this.pessoas.push(pessoa);
    } else {
      const index = this.pessoas.findIndex(p => p.idPessoa === pessoa.idPessoa);
      this.pessoas[index] = pessoa;
    }
  }

  excluir(id: number) {
    this.pessoas = this.pessoas.filter(p => p.idPessoa !== id);
  }
  
}