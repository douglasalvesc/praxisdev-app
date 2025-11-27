import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController, LoadingController, ToastController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router'; // Importar ActivatedRoute
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-criar-projeto',
  templateUrl: './criar-projeto.page.html',
  styleUrls: ['./criar-projeto.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class CriarProjetoPage implements OnInit {
  
  form = { 
    titulo: '', 
    descricao: '', 
    requisitos: '', 
    dificuldade: 'Iniciante', 
    categoria: '', 
    tecnologias: [] as any[]
  };
  
  categorias: any[] = [];
  tecnologias: any[] = [];
  arquivoImagem: File | null = null;
  
  // Variáveis de Controle de Edição
  modoEdicao = false;
  idProjetoEdicao: number | null = null;

  constructor(
    private apiService: ApiService,
    private navCtrl: NavController,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController,
    private route: ActivatedRoute // Injetar Route
  ) {}

  ngOnInit() {
    this.carregarDadosAuxiliares();
    
    // Verificar se tem ID na rota (Modo Edição)
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.modoEdicao = true;
      this.idProjetoEdicao = Number(id);
      this.carregarDadosProjeto(this.idProjetoEdicao);
    }
  }

  carregarDadosAuxiliares() {
    this.apiService.getCategorias().subscribe(res => this.categorias = res);
    this.apiService.getTecnologias().subscribe(res => this.tecnologias = res);
  }

  // Preenche o formulário se for edição
  async carregarDadosProjeto(id: number) {
    const loading = await this.loadingCtrl.create({ message: 'Carregando dados...' });
    await loading.present();

    this.apiService.getProjetoDetalhe(id).subscribe({
      next: (proj) => {
        this.form.titulo = proj.titulo;
        this.form.descricao = proj.descricao;
        this.form.requisitos = proj.requisitos;
        this.form.dificuldade = proj.dificuldade;
        // Backend pode retornar objeto completo, pegamos só o ID
        this.form.categoria = proj.categoria ? proj.categoria.id : ''; 
        // Backend retorna lista de objetos, transformamos em lista de IDs para o select
        this.form.tecnologias = proj.tecnologias ? proj.tecnologias.map((t:any) => t.id) : [];
        
        loading.dismiss();
      },
      error: () => {
        loading.dismiss();
        this.mostrarToast('Erro ao carregar projeto.', 'danger');
        this.navCtrl.back();
      }
    });
  }

  onFileSelected(event: any) {
    if (event.target.files && event.target.files[0]) {
      this.arquivoImagem = event.target.files[0];
    }
  }

  async salvarProjeto() {
    if (!this.form.titulo || !this.form.categoria) {
      this.mostrarToast('Título e Categoria são obrigatórios.', 'warning');
      return;
    }

    const loading = await this.loadingCtrl.create({ message: this.modoEdicao ? 'Atualizando...' : 'Publicando...' });
    await loading.present();

    const formData = new FormData();
    formData.append('titulo', this.form.titulo);
    formData.append('descricao', this.form.descricao);
    formData.append('requisitos', this.form.requisitos || ''); // Garante string vazia se null
    formData.append('dificuldade', this.form.dificuldade);
    formData.append('categoria', this.form.categoria);
    
    if (this.form.tecnologias && this.form.tecnologias.length > 0) {
      this.form.tecnologias.forEach(idTech => {
        formData.append('tecnologias', idTech);
      });
    }

    if (this.arquivoImagem) {
      formData.append('imagem_capa', this.arquivoImagem);
    }

    // Decide se cria ou atualiza
    let observableRequest;
    if (this.modoEdicao && this.idProjetoEdicao) {
      observableRequest = this.apiService.atualizarProjeto(this.idProjetoEdicao, formData);
    } else {
      observableRequest = this.apiService.criarProjeto(formData);
    }

    observableRequest.subscribe({
      next: () => {
        loading.dismiss();
        const msg = this.modoEdicao ? 'Projeto atualizado!' : 'Projeto criado com sucesso!';
        this.mostrarToast(msg, 'success');
        this.navCtrl.navigateBack(this.modoEdicao ? '/app/meus-projetos' : '/app/explorar');
      },
      error: (err) => {
        loading.dismiss();
        console.error(err);
        this.mostrarToast('Erro ao salvar projeto.', 'danger');
      }
    });
  }

  async mostrarToast(msg: string, color: string) {
    const t = await this.toastCtrl.create({ message: msg, duration: 2000, color: color });
    t.present();
  }
}