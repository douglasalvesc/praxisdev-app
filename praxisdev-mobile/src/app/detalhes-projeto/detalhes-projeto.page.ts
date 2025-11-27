import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../services/api.service';
import { addIcons } from 'ionicons';
import { list, logoGithub, openOutline } from 'ionicons/icons';

@Component({
  selector: 'app-detalhes-projeto',
  templateUrl: './detalhes-projeto.page.html',
  styleUrls: ['./detalhes-projeto.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class DetalhesProjetoPage implements OnInit {
  projeto: any = null;
  segmento = 'sobre';
  modalAberto = false;
  linkGithub = '';

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService,
    private toastCtrl: ToastController
  ) {
    addIcons({ list, logoGithub, openOutline });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) this.carregarProjeto(Number(id));
  }

  carregarProjeto(id: number) {
    this.apiService.getProjetoDetalhe(id).subscribe({
      next: (res) => this.projeto = res,
      error: () => this.mostrarToast('Erro ao carregar detalhes.')
    });
  }

  getCorDificuldade(dif: string) {
    if (dif === 'Iniciante') return 'success';
    if (dif === 'Intermediário') return 'warning';
    return 'danger';
  }

  enviarSolucao() {
    if (!this.linkGithub) return;
    this.apiService.enviarSolucao(this.projeto.id, this.linkGithub).subscribe({
      next: () => {
        this.modalAberto = false;
        this.linkGithub = '';
        this.mostrarToast('Solução enviada!');
        this.carregarProjeto(this.projeto.id);
      },
      error: () => this.mostrarToast('Erro ao enviar. Verifique seu login.')
    });
  }

  async mostrarToast(msg: string) {
    const t = await this.toastCtrl.create({ message: msg, duration: 2000 });
    t.present();
  }
}