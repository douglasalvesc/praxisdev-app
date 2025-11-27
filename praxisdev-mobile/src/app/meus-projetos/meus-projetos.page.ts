import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController, AlertController, ToastController, ViewWillEnter } from '@ionic/angular';
import { RouterModule } from '@angular/router'; // 1. Importe o RouterModule
import { ApiService } from '../services/api.service';
import { addIcons } from 'ionicons';
import { createOutline, trashOutline, folderOpenOutline } from 'ionicons/icons';

@Component({
  selector: 'app-meus-projetos',
  templateUrl: './meus-projetos.page.html',
  styleUrls: ['./meus-projetos.page.scss'],
  standalone: true,
  // 2. Adicione RouterModule aqui para o botão funcionar
  imports: [IonicModule, CommonModule, RouterModule] 
})
export class MeusProjetosPage implements ViewWillEnter {
  projetos: any[] = [];

  constructor(
    private apiService: ApiService,
    private navCtrl: NavController,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {
    addIcons({ createOutline, trashOutline, folderOpenOutline });
  }

  ionViewWillEnter() {
    this.carregarProjetos();
  }

  carregarProjetos() {
    this.apiService.getMeusProjetos().subscribe({
      next: (res) => this.projetos = res,
      error: (err) => console.error(err)
    });
  }

  editarProjeto(projeto: any) {
    this.navCtrl.navigateForward(`/app/editar/${projeto.id}`);
  }

  async confirmarExclusao(projeto: any) {
    const alert = await this.alertCtrl.create({
      header: 'Excluir Projeto',
      message: `Tem certeza que deseja apagar "${projeto.titulo}"?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { 
          text: 'Excluir', 
          role: 'destructive',
          handler: () => this.deletar(projeto.id) 
        }
      ]
    });
    await alert.present();
  }

  deletar(id: number) {
    this.apiService.excluirProjeto(id).subscribe({
      next: () => {
        this.mostrarToast('Projeto excluído com sucesso.');
        this.carregarProjetos();
      },
      error: () => this.mostrarToast('Erro ao excluir projeto.')
    });
  }

  async mostrarToast(msg: string) {
    const t = await this.toastCtrl.create({ message: msg, duration: 2000 });
    t.present();
  }

  getCorDificuldade(dif: string) {
    if (dif === 'Iniciante') return 'success';
    if (dif === 'Intermediário') return 'warning';
    return 'danger';
  }
}