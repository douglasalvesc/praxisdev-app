import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// Adicione ActionSheetController
import { IonicModule, NavController, LoadingController, ActionSheetController } from '@ionic/angular'; 
import { ApiService } from '../services/api.service';
import { AuthService } from '../services/auth.service'; // Importe o AuthService
import { addIcons } from 'ionicons';
import { searchOutline, chevronForwardOutline, personCircleOutline, logOutOutline } from 'ionicons/icons'; // Ícones novos
import { Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-explorar',
  templateUrl: './explorar.page.html',
  styleUrls: ['./explorar.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ExplorarPage implements OnInit, OnDestroy {
  
  projetos: any[] = [];
  termoBusca: string = '';
  filtroDificuldade: string = 'Todos';

  private searchSubject = new Subject<string>();
  private searchSubscription: Subscription | undefined;

  constructor(
    private apiService: ApiService,
    private authService: AuthService, // Injete o AuthService
    private navCtrl: NavController,
    private loadingCtrl: LoadingController,
    private actionSheetCtrl: ActionSheetController // Injete o ActionSheet
  ) {
    // Registre os novos ícones
    addIcons({ searchOutline, chevronForwardOutline, personCircleOutline, logOutOutline });
  }

  ngOnInit() {
    this.searchSubscription = this.searchSubject.pipe(
      debounceTime(500),
      distinctUntilChanged()
    ).subscribe(() => {
      this.carregarProjetos(); 
    });

    this.carregarProjetos();
  }

  ngOnDestroy() {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
  }

  // --- NOVA FUNÇÃO PARA O BOTÃO DE PERFIL ---
  async abrirOpcoesPerfil() {
    const actionSheet = await this.actionSheetCtrl.create({
      header: 'Minha Conta',
      buttons: [
        {
          text: 'Sair (Logout)',
          role: 'destructive',
          icon: 'log-out-outline',
          handler: () => {
            this.authService.logout();
          }
        },
        {
          text: 'Cancelar',
          role: 'cancel',
          data: {
            action: 'cancel',
          },
        },
      ],
    });

    await actionSheet.present();
  }
  // ------------------------------------------

  async carregarProjetos() {
    // ... seu código existente ...
    const loading = await this.loadingCtrl.create({ message: 'Carregando...', duration: 1000 });
    await loading.present();

    const filtros = {
      busca: this.termoBusca,
      dificuldade: this.filtroDificuldade
    };

    this.apiService.getProjetos(filtros).subscribe({
      next: (dados: any) => {
        if (dados && dados.results) {
          this.projetos = dados.results;
        } else if (Array.isArray(dados)) {
          this.projetos = dados;
        } else {
          this.projetos = [];
        }
        loading.dismiss();
      },
      error: (erro) => {
        console.error(erro);
        loading.dismiss();
      }
    });
  }

  filtrarProjetos() {
    this.searchSubject.next(this.termoBusca);
  }

  setFiltro(valor: string) {
    this.filtroDificuldade = valor;
    this.carregarProjetos();
  }

  abrirProjeto(projeto: any) {
    this.navCtrl.navigateForward(`/app/projeto/${projeto.id}`);
  }
}