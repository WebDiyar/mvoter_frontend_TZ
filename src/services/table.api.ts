import { type TableResponse } from '@/types/table.type';
import api from './client';

export async function getAllTablesApi(): Promise<TableResponse[]> {
  try {
    const response = await api.get<TableResponse[]>('/tables');
    return response.data;
  } catch (error: any) {
    if (error.response?.status === 404) {
      throw new Error('Таблицы не найдены');
    }
    throw new Error('Не удалось загрузить таблицы');
  }
}

export async function createTableApi(data: { name: string }): Promise<any> {
  try {
    const response = await api.post<any>('/tables', data);
    console.log('Таблица успешно создана:', response.data);
    return response.data;
  } catch (error: any) {
    if (error.response?.status === 404) {
      throw new Error('Таблицы не найдены');
    }
    throw new Error('Не удалось создать таблицу');
  }
}
