import type {
  TableRowResponse,
  CreateRowRequest,
  UpdateRowRequest,
} from '@/types/tableRow.type';
import api from './client';

export async function getTableRowsApi(
  tableId: string
): Promise<TableRowResponse[]> {
  try {
    const response = await api.get<TableRowResponse[]>(
      `/tables/${tableId}/rows`
    );
    return response.data;
  } catch (error: any) {
    if (error.response?.status === 404) {
      throw new Error('Строки таблицы не найдены');
    }
    throw new Error('Не удалось загрузить строки таблицы');
  }
}

export async function createTableRowApi(
  tableId: string,
  data: CreateRowRequest
): Promise<any> {
  try {
    const response = await api.post<any>(`/tables/${tableId}/rows`, data);
    console.log('Строка таблицы успешно создана:', response.data);
    return response.data;
  } catch (error: any) {
    if (error.response?.status === 404) {
      throw new Error('Таблица не найдена');
    }
    if (error.response?.status === 400) {
      throw new Error('Некорректные данные строки');
    }
    throw new Error('Не удалось создать строку таблицы');
  }
}

export async function updateTableRowApi(
  tableId: string,
  rowId: string,
  data: UpdateRowRequest
): Promise<any> {
  try {
    const response = await api.put<any>(
      `/tables/${tableId}/rows/${rowId}`,
      data
    );
    console.log('Строка таблицы успешно обновлена:', response.data);
    return response.data;
  } catch (error: any) {
    if (error.response?.status === 404) {
      throw new Error('Строка таблицы не найдена');
    }
    if (error.response?.status === 400) {
      throw new Error('Некорректные данные строки');
    }
    throw new Error('Не удалось обновить строку таблицы');
  }
}

export async function deleteTableRowApi(
  tableId: string,
  rowId: string
): Promise<void> {
  try {
    await api.delete(`/tables/${tableId}/rows/${rowId}`);
    console.log('Строка таблицы успешно удалена');
  } catch (error: any) {
    if (error.response?.status === 404) {
      throw new Error('Строка таблицы не найдена');
    }
    throw new Error('Не удалось удалить строку таблицы');
  }
}
