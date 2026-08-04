import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-crud',
  imports: [FormsModule],
  templateUrl: './crud.html',
  styleUrl: './crud.css',
})
export class Crud {
nome: string = '';
email: string = '';
cpf: number = 0.0;
bday: string = '';
uf: string = '';
municipio: string = '';

listaPessoas: Pessoa[] = []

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

class Pessoa{
  idPessoa: number = 0;
  nome: string = '';       
  email: string = '';
  cpf: number = 0;
  bday: string = '';
  uf: string = '';
  municipio: string = '';
}
