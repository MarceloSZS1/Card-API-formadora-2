import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true, 
  imports: [IonicModule, CommonModule, FormsModule], 
})
export class Tab2Page {
  cep: string = '';
  endereco: any = null;
  loading: boolean = false;
  erro: string | null = null;

  constructor(private http: HttpClient) {}

  buscarCep() {
    this.loading = true;
    this.endereco = null;
    this.erro = null;

    const url = `https://viacep.com.br/ws/${this.cep}/json/`;

    this.http.get<any>(url).subscribe({
      next: (dados) => {
        if (dados.erro) {
          this.erro = 'CEP não encontrado. Verifique o número digitado.';
          this.endereco = null;
        } else {
          this.endereco = dados;
        }
        this.loading = false;
      },
      error: (err) => {
        this.erro = 'Não foi possível buscar o CEP. Tente novamente mais tarde.';
        this.loading = false;
        console.error(err);
      },
    });
  }
}