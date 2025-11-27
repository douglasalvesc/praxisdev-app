import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';
import { NavController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // ATENÇÃO: Confirme se este é o IP correto da sua máquina no momento
  private apiUrl = 'http://192.168.100.5:8000/auth'; 
  
  private _token = new BehaviorSubject<string | null>(null);
  
  constructor(private http: HttpClient, private navCtrl: NavController) {
    // Tenta recuperar token salvo ao abrir o app
    const savedToken = localStorage.getItem('auth_token');
    if (savedToken) {
      this._token.next(savedToken);
    }
  }

  get token() {
    return this._token.value;
  }

  isAuthenticated(): boolean {
    return !!this._token.value;
  }

  login(credentials: any) {
    // A URL continua a mesma, mas a resposta mudou
    return this.http.post(`${this.apiUrl}/token/`, credentials).pipe(
      tap((response: any) => {
        // ATENÇÃO: Mudou de 'access' para 'token'
        if (response.token) {
          this.salvarToken(response.token);
          
          // Opcional: Você pode salvar o ID do usuário também se precisar
          // localStorage.setItem('user_id', response.user_id);
        }
      })
    );
  }

  cadastro(dadosUsuario: any) {
    // Rota ajustada para /cadastro/ (sem /api antes, conforme sua estrutura provável)
    return this.http.post(`${this.apiUrl}/cadastro/`, dadosUsuario);
  }

  logout() {
    localStorage.removeItem('auth_token');
    this._token.next(null);
    this.navCtrl.navigateRoot('/home');
  }

  private salvarToken(token: string) {
    localStorage.setItem('auth_token', token);
    this._token.next(token);
  }
}