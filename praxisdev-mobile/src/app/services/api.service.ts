import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // Ajuste para o IP do seu computador (igual ao auth.service.ts)
  private baseUrl = 'http://192.168.100.5:8000'; 

  constructor(private http: HttpClient, private authService: AuthService) {}

  // Helper para criar cabeçalho com Token
  private getHeaders(): HttpHeaders {
    const token = this.authService.token || localStorage.getItem('auth_token');
    return new HttpHeaders({
      'Authorization': `Token ${token}`, // Padrão do Django REST Framework
      'Content-Type': 'application/json'
    });
  }

  // Buscar Projetos (com filtros opcionais)
  getProjetos(filtros: any = {}): Observable<any[]> {
    let params: any = {};
    
    // Mapeando filtros do Ionic para os filtros do Django (views.py)
    if (filtros.busca) params.search = filtros.busca;
    if (filtros.dificuldade && filtros.dificuldade !== 'Todos') {
        params.dificuldade = filtros.dificuldade;
    }
    // Adicione filtro de categoria se necessário

    return this.http.get<any[]>(`${this.baseUrl}/projetos/api/`, {
      headers: this.getHeaders(),
      params: params
    });
  }
}