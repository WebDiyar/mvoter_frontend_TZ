import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  useGetTableRows,
  useCreateTableRow,
  useUpdateTableRow,
  useDeleteTableRow,
} from '@/hooks/useTableRow';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';

const OperationSpinner = ({ operation }: { operation: string }) => (
  <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
    <div className="animate-spin rounded-full h-3 w-3 border-2 border-blue-500 border-t-transparent"></div>
    {operation}...
  </div>
);

export default function TablePageByIdRow() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const tableId = id!;

  const table = useSelector((state: RootState) =>
    state.tables.items.find((t) => String(t.id) === tableId)
  );

  const [showCreateForm, setShowCreateForm] = useState<boolean>(false);
  const [createRowData, setCreateRowData] = useState<Record<string, any>>({});
  const [editingRowId, setEditingRowId] = useState<string | null>(null);
  const [editingRowData, setEditingRowData] = useState<Record<string, any>>({});
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(
    null
  );

  const {
    data: rows,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetTableRows(tableId);

  useEffect(() => {
    console.log('Fetched rows:', rows);
  }, [rows]);

  const { mutate: createRow, isPending: isCreating } = useCreateTableRow(
    tableId,
    {
      onSuccess: () => {
        setCreateRowData({});
        setShowCreateForm(false);
        refetch();
      },
      onError: (error) => {
        console.error('Create error:', error);
      },
    }
  );

  const { mutate: updateRow, isPending: isUpdating } = useUpdateTableRow(
    tableId,
    {
      onSuccess: () => {
        setEditingRowId(null);
        setEditingRowData({});
        refetch();
      },
      onError: (error) => {
        console.error('Update error:', error);
      },
    }
  );

  const { mutate: deleteItemMutation, isPending: isDeleting } =
    useDeleteTableRow(tableId, {
      onSuccess: () => {
        setShowDeleteConfirm(null);
        refetch();
      },
      onError: (error) => {
        console.error('Delete error:', error);
      },
    });

  // Обработчики
  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.keys(createRowData).length === 0) return;
    createRow(createRowData, {
      onSuccess: () => {
        toast.success('✅ Элемент успешно создан', {
          type: 'success',
          isLoading: false,
          autoClose: 3000,
        });
      },
      onError: (error: any) => {
        toast.error(`❌ Ошибка: ${error.message}`, {
          type: 'error',
          isLoading: false,
          autoClose: 3000,
        });
      },
    });
  };

  const handleUpdateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRowId || Object.keys(editingRowData).length === 0) return;
    updateRow(
      { rowId: editingRowId, data: editingRowData },
      {
        onSuccess: () => {
          toast.success('✅ Элемент успешно обновлен', {
            type: 'success',
            isLoading: false,
            autoClose: 3000,
          });
        },
        onError: (error: any) => {
          toast.error(`❌ Ошибка: ${error.message}`, {
            type: 'error',
            isLoading: false,
            autoClose: 3000,
          });
        },
      }
    );
  };

  const handleDeleteConfirm = (rowId: string) => {
    const loadingToast = toast.loading('Удаление элемента...');

    deleteItemMutation(rowId, {
      onSuccess: () => {
        toast.update(loadingToast, {
          render: '✅ Элемент успешно удален',
          type: 'success',
          isLoading: false,
          autoClose: 3000,
        });
      },
      onError: (error: any) => {
        toast.update(loadingToast, {
          render: `❌ Ошибка: ${error.message}`,
          type: 'error',
          isLoading: false,
          autoClose: 5000,
        });
      },
    });
  };

  const startEdit = (row: any) => {
    setEditingRowId(row.id.toString());
    setEditingRowData({ ...row.data });
  };

  const cancelEdit = () => {
    setEditingRowId(null);
    setEditingRowData({});
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-sm w-full border">
          <div className="animate-spin rounded-full h-12 w-12 border-2 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <div className="text-lg font-medium text-gray-700">
            Загрузка данных таблицы...
          </div>
          <div className="text-sm text-gray-500 mt-2">
            Пожалуйста, подождите
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-sm w-full border border-red-200">
          <div className="text-3xl text-red-500 mb-4">⚠️</div>
          <div className="text-lg font-medium text-gray-800 mb-2">
            Ошибка загрузки данных
          </div>
          <div className="text-red-600 text-sm mb-4">
            {(error as Error).message}
          </div>
          <div className="flex gap-2 justify-center">
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
            >
              Попробовать снова
            </button>
            <button
              onClick={() => navigate('/tables')}
              className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm"
            >
              Назад к таблицам
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="w-full max-w-7xl mx-auto">
        {(isCreating || isUpdating || isDeleting) && (
          <div className="fixed top-4 right-4 z-50 space-y-2">
            {isCreating && <OperationSpinner operation="Создание" />}
            {isUpdating && <OperationSpinner operation="Обновление" />}
            {isDeleting && <OperationSpinner operation="Удаление" />}
          </div>
        )}
        {/* Заголовок */}
        <div className="bg-white rounded-lg shadow-md p-6 border mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <button
                  onClick={() => navigate('/tables')}
                  className="text-blue-500 hover:text-blue-700 transition-colors"
                >
                  ← Назад к таблицам
                </button>
              </div>
              <h1 className="text-2xl font-bold text-gray-800">
                Название таблицы: {table ? table.name : 'Таблица не найдена'}
              </h1>
              <h3 className="text-2xl font-bold text-gray-800">
                ID таблицы: #{tableId}
              </h3>

              <p className="text-gray-600 text-sm mt-1">
                Управление строками и данными таблицы
              </p>
            </div>
            <button
              onClick={() => setShowCreateForm(!showCreateForm)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                showCreateForm
                  ? 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-green-500 hover:bg-green-600 text-white'
              }`}
            >
              {showCreateForm ? 'Отмена' : 'Добавить строку'}
            </button>
          </div>
        </div>

        {/* Форма создания строки */}
        {showCreateForm && (
          <div className="bg-white rounded-lg shadow-md p-6 border mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm">
                ➕
              </div>
              <h2 className="text-lg font-medium text-gray-800">
                Добавить новую строку
              </h2>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ключ
                  </label>
                  <input
                    type="text"
                    placeholder="Введите ключ"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500 bg-gray-50 focus:bg-white"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        const key = (e.target as HTMLInputElement).value.trim();
                        if (key && !createRowData[key]) {
                          setCreateRowData((prev) => ({ ...prev, [key]: '' }));
                          (e.target as HTMLInputElement).value = '';
                        }
                      }
                    }}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Нажмите Enter для добавления
                  </p>
                </div>
              </div>

              {/* Динамические поля */}
              {Object.keys(createRowData).length > 0 && (
                <div className="border-t pt-4">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">
                    Данные строки:
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.keys(createRowData).map((key) => (
                      <div key={key} className="flex gap-2">
                        <div className="flex-1">
                          <label className="block text-sm text-gray-600 mb-1">
                            {key}
                          </label>
                          <input
                            type="text"
                            value={createRowData[key]}
                            onChange={(e) =>
                              setCreateRowData((prev) => ({
                                ...prev,
                                [key]: e.target.value,
                              }))
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
                            placeholder={`Значение для ${key}`}
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const newData = { ...createRowData };
                            delete newData[key];
                            setCreateRowData(newData);
                          }}
                          className="mt-6 px-2 py-1 text-red-500 hover:text-red-700 transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isCreating || Object.keys(createRowData).length === 0}
                className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isCreating ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    Создание...
                  </>
                ) : (
                  'Добавить строку'
                )}
              </button>
            </form>
          </div>
        )}

        {/* Статистика */}
        {rows && rows.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-6 border mb-6">
            <h3 className="text-lg font-medium text-gray-700 mb-4">
              📊 Статистика таблицы
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <div className="text-xl font-bold text-blue-600">
                  {rows.length}
                </div>
                <div className="text-sm text-blue-700">Всего строк</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <div className="text-xl font-bold text-purple-600">
                  {rows && rows.length > 0
                    ? Array.from(
                        new Set(
                          rows.flatMap((row) =>
                            row.data && typeof row.data === 'object'
                              ? Object.keys(row.data)
                              : []
                          )
                        )
                      ).length
                    : 0}
                </div>
                <div className="text-sm text-purple-700">
                  Количество колонок
                </div>
              </div>
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <div className="text-xl font-bold text-green-600">
                  {
                    rows.filter(
                      (r) =>
                        new Date(r.created_at) >
                        new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
                    ).length
                  }
                </div>
                <div className="text-sm text-green-700">
                  Добавлено за неделю
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Таблица данных */}
        <div className="bg-white rounded-lg shadow-md border overflow-hidden">
          <div className="p-6 border-b">
            <h3 className="text-lg font-medium text-gray-800">
              📋 Данные таблицы
            </h3>
          </div>

          {!rows || rows.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-4xl mb-3">📊</div>
              <div className="text-lg font-medium text-gray-600 mb-2">
                Данные не найдены
              </div>
              <div className="text-gray-500 text-sm mb-6">
                Добавьте первую строку, чтобы начать работу с данными
              </div>
              <button
                onClick={() => setShowCreateForm(true)}
                className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
              >
                Добавить первую строку
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ID
                    </th>
                    {rows &&
                      rows.length > 0 &&
                      Array.from(
                        new Set(
                          rows.flatMap((row) =>
                            row.data && typeof row.data === 'object'
                              ? Object.keys(row.data)
                              : []
                          )
                        )
                      ).map((column) => (
                        <th
                          key={column}
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          {column}
                        </th>
                      ))}
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Создано
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Обновленоо
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Действия
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {rows.map((row) => (
                    <tr key={row.id} className="hover:bg-gray-50">
                      <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        #{row.id}
                      </td>
                      {rows &&
                        rows.length > 0 &&
                        Array.from(
                          new Set(
                            rows.flatMap((r) =>
                              r.data && typeof r.data === 'object'
                                ? Object.keys(r.data)
                                : []
                            )
                          )
                        ).map((column) => (
                          <td
                            key={column}
                            className="px-4 py-4 whitespace-nowrap text-sm text-gray-900"
                          >
                            {editingRowId === row.id.toString() ? (
                              <input
                                type="text"
                                value={editingRowData[column] || ''}
                                onChange={(e) =>
                                  setEditingRowData((prev) => ({
                                    ...prev,
                                    [column]: e.target.value,
                                  }))
                                }
                                className="w-full px-2 py-1 border border-gray-300 rounded focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                placeholder={`Значение для ${column}`}
                              />
                            ) : (
                              <span className="break-words">
                                {row.data &&
                                typeof row.data[column] === 'object'
                                  ? JSON.stringify(row.data[column])
                                  : row.data?.[column]?.toString() || '-'}
                              </span>
                            )}
                          </td>
                        ))}
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(row.created_at).toLocaleString('ru-RU', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(row.updated_at).toLocaleString('ru-RU', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center gap-2">
                          {editingRowId === row.id.toString() ? (
                            <>
                              <button
                                onClick={handleUpdateSubmit}
                                disabled={isUpdating}
                                className="text-green-600 hover:text-green-900 transition-colors disabled:opacity-50"
                                title="Сохранить"
                              >
                                {isUpdating ? '⏳' : '✅'}
                              </button>
                              <button
                                onClick={cancelEdit}
                                className="text-gray-600 hover:text-gray-900 transition-colors"
                                title="Отменить"
                              >
                                ✕
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={() => startEdit(row)}
                                className="text-blue-600 hover:text-blue-900 transition-colors"
                                title="Редактировать"
                              >
                                ✏️
                              </button>
                              <button
                                onClick={() =>
                                  setShowDeleteConfirm(row.id.toString())
                                }
                                className="text-red-600 hover:text-red-900 transition-colors"
                                title="Удалить"
                              >
                                🗑️
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Модальное окно подтверждения удаления */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-red-600 text-lg">⚠️</span>
              </div>
              <h3 className="text-lg font-medium text-gray-900">
                Подтверждение удаления
              </h3>
            </div>
            <p className="text-gray-600 mb-6">
              Вы уверены, что хотите удалить строку #{showDeleteConfirm}?
              <br />
              <span className="font-medium text-red-600">
                Это действие нельзя отменить.
              </span>
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                Отмена
              </button>
              <button
                onClick={() => handleDeleteConfirm(showDeleteConfirm)}
                disabled={isDeleting}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {isDeleting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    Удаление...
                  </>
                ) : (
                  'Удалить'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
