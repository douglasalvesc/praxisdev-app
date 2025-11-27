import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // Ajuste o IP conforme necessário
  private baseUrl = 'http://192.168.100.5:8000'; 

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('auth_token');
    return new HttpHeaders({
      'Authorization': `Token ${token}`
    });
  }

  // --- GET ---
  getProjetos(filtros: any = {}): Observable<any> {
    let params: any = {};
    if (filtros.busca) params.search = filtros.busca;
    if (filtros.dificuldade && filtros.dificuldade !== 'Todos') {
        params.dificuldade = filtros.dificuldade;
    }
    return this.http.get(`${this.baseUrl}/projetos/api/`, { headers: this.getHeaders(), params });
  }

  getMeusProjetos(): Observable<any> {
    return this.http.get(`${this.baseUrl}/projetos/api/meus-projetos/`, { headers: this.getHeaders() });
  }

  getProjetoDetalhe(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/projetos/api/projeto/${id}/`, { headers: this.getHeaders() });
  }

  getCategorias(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/projetos/api/categorias/`, { headers: this.getHeaders() });
  }

  getTecnologias(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/projetos/api/tecnologias/`, { headers: this.getHeaders() });
  }

  // --- POST/PUT/DELETE ---
  criarProjeto(formData: FormData): Observable<any> {
    return this.http.post(`${this.baseUrl}/projetos/api/novo/`, formData, { headers: this.getHeaders() });
  }

  atualizarProjeto(id: number, formData: FormData): Observable<any> {
    // PUT para atualização completa
    return this.http.put(`${this.baseUrl}/projetos/api/projeto/${id}/`, formData, { headers: this.getHeaders() });
  }

  excluirProjeto(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/projetos/api/projeto/${id}/`, { headers: this.getHeaders() });
  }

  enviarSolucao(idProjeto: number, githubUrl: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/projetos/api/projeto/${idProjeto}/solucao/`, { github_url: githubUrl }, { headers: this.getHeaders() });
  }
}