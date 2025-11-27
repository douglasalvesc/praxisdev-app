import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http'; // Importe HttpHeaders
import { BehaviorSubject, tap } from 'rxjs';
import { NavController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://192.168.100.5:8000/auth'; // Verifique seu IP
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

  // Helper para cabeçalho
  private getHeaders() {
    return new HttpHeaders({
      'Authorization': `Token ${this.token}`
    });
  }

  isAuthenticated(): boolean {
    return !!this._token.value;
  }

  login(credentials: any) {
    return this.http.post(`${this.apiUrl}/api/login/`, credentials).pipe(
      tap((response: any) => {
        if (response.token) {
          this.salvarToken(response.token);
        }
      })
    );
  }

  cadastro(dadosUsuario: any) {
    return this.http.post(`${this.apiUrl}/api/cadastro/`, dadosUsuario);
  }

  // ATUALIZADO: Logout com chamada ao Backend
  logout() {
    // Tenta avisar o backend para destruir o token
    if (this.token) {
      this.http.post(`${this.apiUrl}/api/logout/`, {}, { headers: this.getHeaders() })
        .subscribe({
          next: () => console.log('Logout no servidor OK'),
          error: (err) => console.warn('Erro logout servidor', err),
          complete: () => this.limparSessao()
        });
    } else {
      this.limparSessao();
    }
  }

  private limparSessao() {
    localStorage.removeItem('auth_token');
    this._token.next(null);
    this.navCtrl.navigateRoot('/login');
  }

  private salvarToken(token: string) {
    localStorage.setItem('auth_token', token);
    this._token.next(token);
  }
}