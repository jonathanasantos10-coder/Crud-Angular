import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { PessoaService } from '../../services/pessoa-service';
import { Pessoa } from '../../models/pessoa';

@Component({
  selector: 'app-consulta',
  imports: [RouterLink],
  templateUrl: './consulta.html',
  styleUrl: './consulta.css',
})
export class Consulta {
  private pessoaService = inject(PessoaService);
  private router = inject(Router);

  listar() {
    return this.pessoaService.listar();
  }

  editar(pessoa: Pessoa) {
    this.router.navigate(['/cadastro', pessoa.idPessoa]);
  }

  excluir(pessoa: Pessoa) {
    this.pessoaService.excluir(pessoa.idPessoa!);
  }


}