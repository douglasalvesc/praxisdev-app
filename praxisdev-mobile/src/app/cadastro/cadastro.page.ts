import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonicModule, 
  NavController, 
  ToastController, 
  LoadingController 
} from '@ionic/angular';
import { AuthService } from '../services/auth.service';
import { RouterModule } from '@angular/router';

// 1. Importar addIcons e os ícones específicos
import { addIcons } from 'ionicons';
import { personOutline, mailOutline, lockClosedOutline } from 'ionicons/icons';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule]
})
export class CadastroPage {
  form = { username: '', email: '', password: '' };

  constructor(
    private authService: AuthService,
    private navCtrl: NavController,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController
  ) {
    // 2. Registrar os ícones aqui
    addIcons({ personOutline, mailOutline, lockClosedOutline });
  }

  async register() {
    const loading = await this.loadingCtrl.create({
      message: 'Cadastrando...',
    });
    await loading.present();

    this.authService.cadastro(this.form).subscribe({
      next: async () => {
        await loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Cadastro realizado com sucesso!',
          duration: 2000,
          color: 'success',
        });
        await toast.present();
        this.navCtrl.navigateRoot('/login');
      },
      error: async (error: any) => {
        await loading.dismiss();
        console.error(error);
        const toast = await this.toastCtrl.create({
          message: 'Erro ao realizar cadastro. Tente novamente.',
          duration: 2000,
          color: 'danger',
        });
        await toast.present();
      }
    });
  }
}