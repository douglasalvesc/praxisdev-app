import { Component, OnInit, OnDestroy } from '@angular/core'; // Adicione OnDestroy
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController, LoadingController } from '@ionic/angular';
import { ApiService } from '../services/api.service';
import { addIcons } from 'ionicons';
import { searchOutline, chevronForwardOutline } from 'ionicons/icons';

// 1. Importações do RxJS necessárias
import { Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-explorar',
  templateUrl: './explorar.page.html',
  styleUrls: ['./explorar.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ExplorarPage implements OnInit, OnDestroy { // Implemente OnDestroy
  
  projetos: any[] = [];
  termoBusca: string = '';
  filtroDificuldade: string = 'Todos';

  // 2. Criar o Subject (o "canal" de eventos) e a Subscription
  private searchSubject = new Subject<string>();
  private searchSubscription: Subscription | undefined;

  constructor(
    private apiService: ApiService,
    private navCtrl: NavController,
    private loadingCtrl: LoadingController
  ) {
    addIcons({ searchOutline, chevronForwardOutline });
  }

  ngOnInit() {
    // 3. Configurar o Debounce (atraso)
    this.searchSubscription = this.searchSubject.pipe(
      debounceTime(500), // Espera 500ms após o último caractere
      distinctUntilChanged() // Só busca se o texto for diferente do anterior
    ).subscribe(() => {
      // Quando passar o tempo, chama o carregamento real
      this.carregarProjetos(); 
    });

    this.carregarProjetos(); // Carregamento inicial
  }

  // Boa prática: Limpar a memória quando sair da página
  ngOnDestroy() {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
  }

  async carregarProjetos() {
    // Se quiser remover o loading "Carregando..." a cada letra digitada para ficar mais fluido,
    // você pode comentar as linhas do loadingCtrl abaixo, ou usar um loading mais discreto (como uma barra de progresso).
    
    // const loading = await this.loadingCtrl.create({ message: 'Buscando...', duration: 2000 });
    // await loading.present();

    const filtros = {
      busca: this.termoBusca,
      dificuldade: this.filtroDificuldade
    };

    this.apiService.getProjetos(filtros).subscribe({
      next: (dados) => {
        this.projetos = dados;
        // if (loading) loading.dismiss();
      },
      error: (erro) => {
        console.error('Erro ao buscar projetos:', erro);
        // if (loading) loading.dismiss();
      }
    });
  }

  // 4. Alterar o método chamado pelo HTML
  filtrarProjetos() {
    // Ao invés de chamar a API direto, enviamos o texto para o "canal" do RxJS
    this.searchSubject.next(this.termoBusca);
  }

  setFiltro(valor: string) {
    this.filtroDificuldade = valor;
    this.carregarProjetos(); // Filtros de botão podem ser imediatos
  }

  abrirProjeto(projeto: any) {
    console.log('Projeto selecionado:', projeto.id);
  }
}