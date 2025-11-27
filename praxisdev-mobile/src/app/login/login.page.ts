import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonToolbar, IonButtons, 
  IonBackButton, IonIcon, IonInput, IonButton, 
  ToastController, LoadingController 
} from '@ionic/angular/standalone';
import { AuthService } from '../services/auth.service';
import { NavController } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { addIcons } from 'ionicons';
import { personOutline, lockClosedOutline } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  // Importando cada componente explicitamente para evitar conflitos
  imports: [
    CommonModule, 
    FormsModule, 
    RouterModule,
    IonContent, 
    IonHeader, 
    IonToolbar, 
    IonButtons, 
    IonBackButton,
    IonIcon,
    IonInput,
    IonButton
  ]
})
export class LoginPage implements OnInit {

  credentials = {
    username: '',
    password: '',
  };

  constructor(
    private authService: AuthService,
    private navCtrl: NavController,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController
  ) {
    // Registra os ícones usados no HTML
    addIcons({ personOutline, lockClosedOutline });
  }

  ngOnInit() {}

  async login() {
    const loading = await this.loadingCtrl.create({ message: 'Entrando...' });
    await loading.present();

    this.authService.login(this.credentials).subscribe({
      next: () => {
        loading.dismiss();
        // Redireciona para explorar após login sucesso
        this.navCtrl.navigateRoot('/app/explorar');
      },
      error: async (err: any) => {
        loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Erro ao fazer login. Verifique suas credenciais.',
          duration: 3000,
          color: 'danger',
        });
        toast.present();
        console.error(err);
      },
    });
  }
}