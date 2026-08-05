import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PessoaService } from '../../services/pessoa-service';

@Component({
  selector: 'app-cadastro',
  imports: [FormsModule, Pessoa],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css',
})
export class Cadastro {
nome = ''
email = ''
cpf= 0.0
bday= ''
uf = ''
municipio  = ''

constructor(private pessoaService: PessoaService){}

save(){
  this.pessoaService.addPessoa({
    id: 1
    nome: this.nome,
    email: this.email,
    cpf: this.cpf
    bday: this.bday
    uf: this.bday
    municipio: this.municipio
  })
}


/* listaPessoas: Pessoa[] = []

addPessoa(){
  let pessoa = new Pessoa()
  pessoa.idPessoa = this.listaPessoas.length + 1
  pessoa.nome = this.nome
  pessoa.email = this.email
  pessoa.cpf = this.cpf
  pessoa.bday = this.bday
  pessoa.uf = this.uf
  pessoa.municipio = this.municipio

  this.listaPessoas.push(pessoa)
  this.limpaForm()

}
removePessoa(id: number) {
  this.listaPessoas = this.listaPessoas.filter(p => p.idPessoa !== id);
  this.limpaForm()
}

limpar(){
  this.listaPessoas.length = 0
  this.limpaForm()
}

editarPessoa(pessoa: Pessoa) {
  this.nome = pessoa.nome;
  this.email = pessoa.email;
  this.cpf = pessoa.cpf;
  this.bday = pessoa.bday;
  this.uf = pessoa.uf;
  this.municipio = pessoa.municipio;
}

limpaForm(){
  this.nome = '';
  this.email = '';
  this.cpf = 0;
  this.bday =  '';
  this.uf = '';
  this.municipio = '';
}


}
*/