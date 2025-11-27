import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController } from '@ionic/angular'; // Adicione NavController aqui

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule] // Não precisa mais do RouterModule aqui se usarmos NavController
})
export class HomePage implements OnInit {

  // Injete o NavController no construtor
  constructor(private navCtrl: NavController) { }

  ngOnInit() {
  }

  // Função para ir ao Login
  irParaLogin() {
    console.log('Navegando para Login...'); // Isso vai aparecer no console do navegador (F12), não no Django
    this.navCtrl.navigateForward('/login');
  }

  // Função para ir ao Cadastro
  irParaCadastro() {
    console.log('Navegando para Cadastro...');
    this.navCtrl.navigateForward('/cadastro');
  }
}