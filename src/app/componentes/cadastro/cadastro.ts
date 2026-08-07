import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PessoaService } from '../../services/pessoa-service';
import { Pessoa } from '../../models/pessoa';

@Component({
  selector: 'app-cadastro',
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css',
})
export class Cadastro implements OnInit {
  private pessoaService = inject(PessoaService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  pessoa: Pessoa = {};

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.pessoa = { ...this.pessoaService.getPorId(id) };
    }
  }

  save() {
    this.pessoaService.salvar(this.pessoa);
    this.limpar();
  }

  limpar() {
    this.pessoa = {};
  }
}