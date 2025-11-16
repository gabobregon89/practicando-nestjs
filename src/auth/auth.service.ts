import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  private users = [
    { email: 'gabo@example.com', password: '123456', token: 'abc123' }
  ];

  login(email: string, password: string) {
    const user = this.users.find(u => u.email === email && u.password === password);

    if (!user) {
      return { success: false, message: 'Credenciales inválidas' };
    }

    return { success: true, token: user.token };
  }
}
