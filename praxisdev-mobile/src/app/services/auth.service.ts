import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';
import { NavController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Mantém a base apontando para o app de autenticação
  private apiUrl = 'http://192.168.100.5:8000/auth'; 
  
  private _token = new BehaviorSubject<string | null>(null);
  
  constructor(private http: HttpClient, private navCtrl: NavController) {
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
    // ALTERADO: Agora chama /api/login/ ao invés de /token/
    return this.http.post(`${this.apiUrl}/api/login/`, credentials).pipe(
      tap((response: any) => {
        if (response.token) {
          this.salvarToken(response.token);
        }
      })
    );
  }

  cadastro(dadosUsuario: any) {
    // ALTERADO: Adicionado /api/ antes de cadastro
    return this.http.post(`${this.apiUrl}/api/cadastro/`, dadosUsuario);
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