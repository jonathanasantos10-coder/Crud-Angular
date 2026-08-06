import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PessoaService } from '../../services/pessoa-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cadastro',
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css',
})
export class Cadastro {
  nome = ''
  email = ''
  cpf = 0.0
  bday = ''
  uf = ''
  municipio = ''

  constructor(private pessoaService: PessoaService) { }

  save() {

    console.log(this.nome, this.email, this.cpf, this.bday) // definivamente está cadastrando e está mandando pro storage, mas n printa

    this.pessoaService.addPessoa({
      idPessoa: this.pessoaService.gerarId() + 1,
      nome: this.nome,
      email: this.email,
      cpf: this.cpf,
      bday: this.bday,
      uf: this.uf,
      municipio: this.municipio
    })

    this.nome = ''
    this.email = ''
    this.cpf = 0.0
    this.bday = ''
    this.uf = ''
    this.municipio = ''


  }


}