import type { AuthLogin, AuthResponse } from '@/types/auth.type';
import api from './client';

export async function SignInApi(data: AuthLogin): Promise<AuthResponse> {
  try {
    const response = await api.post<AuthResponse>('/login', data);
    return response.data;
  } catch (error: any) {
    if (error.response?.status === 401) {
      throw new Error('Неверный пароль.');
    } else if (error.response?.status === 404) {
      throw new Error('Пользователь не найден.');
    } else {
      throw new Error('Ошибка при входе в систему.');
    }
  }
}

export async function SignUpApi(data: AuthLogin): Promise<any> {
  try {
    const response = await api.post<any>('/register', data);
    return response.data;
  } catch (error: any) {
    if (error.response?.status === 404) {
      throw new Error('Ресурс регистрации не найден.');
    } else {
      throw new Error('Ошибка при регистрации пользователя.');
    }
  }
}
