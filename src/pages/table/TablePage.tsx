import { useEffect, useState } from 'react';
import { useGetAllTables, useCreateTable } from '@/hooks/useTable';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';
import { setTables } from '@/store/tablesSlice';

export default function TablePage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { data: tables, isLoading, isError, error } = useGetAllTables();

  useEffect(() => {
    console.log('Fetched tables:', tables);
  }, [tables]);

  useEffect(() => {
    if (tables) {
      dispatch(setTables(tables));
    }
  }, [tables, dispatch]);

  const { mutate: createTable, isPending: isCreating } = useCreateTable();

  const [createTableName, setCreateTableName] = useState<string>('');
  const [showCreateForm, setShowCreateForm] = useState<boolean>(false);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!createTableName.trim()) return;

    createTable(
      { name: createTableName.trim() },
      {
        onSuccess: () => {
          toast.success('🎉 Таблица успешно создана!', {
            type: 'success',
            isLoading: false,
            autoClose: 3000,
            closeOnClick: true,
            hideProgressBar: false,
            pauseOnHover: true,
            draggable: true,
          });
          setCreateTableName('');
          setShowCreateForm(false);
        },
      }
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-sm w-full border">
          <div className="animate-spin rounded-full h-12 w-12 border-2 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <div className="text-lg font-medium text-gray-700">
            Загрузка таблиц...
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
            Ошибка загрузки
          </div>
          <div className="text-red-600 text-sm mb-4">
            {(error as Error).message}
          </div>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
          >
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl mx-auto">
        {/* Заголовок */}
        <div className="bg-white rounded-lg shadow-md p-6 border mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Управление таблицами
              </h1>
              <p className="text-gray-600 text-sm mt-1">
                Создавайте и управляйте вашими таблицами данных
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
              {showCreateForm ? 'Отмена' : 'Создать таблицу'}
            </button>
          </div>
        </div>

        {/* Форма создания */}
        {showCreateForm && (
          <div className="bg-white rounded-lg shadow-md p-6 border mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm">
                ✨
              </div>
              <h2 className="text-lg font-medium text-gray-800">
                Создать новую таблицу
              </h2>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Название таблицы
                </label>
                <input
                  type="text"
                  value={createTableName}
                  onChange={(e) => setCreateTableName(e.target.value)}
                  placeholder="Введите название таблицы"
                  className="w-full max-w-md px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-gray-50 focus:bg-white"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isCreating || !createTableName.trim()}
                className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isCreating ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    Создание...
                  </>
                ) : (
                  'Создать'
                )}
              </button>
            </form>
          </div>
        )}

        {/* Статистика */}
        {tables && tables.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-6 border mb-6">
            <h3 className="text-lg font-medium text-gray-700 mb-4">
              📊 Статистика
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <div className="text-xl font-bold text-blue-600">
                  {tables.length}
                </div>
                <div className="text-sm text-blue-700">Всего таблиц</div>
              </div>
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <div className="text-xl font-bold text-green-600">
                  {
                    tables.filter(
                      (t) =>
                        new Date(t.created_at) >
                        new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
                    ).length
                  }
                </div>
                <div className="text-sm text-green-700">Создано за неделю</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <div className="text-xl font-bold text-purple-600">
                  {new Set(tables.map((t) => t.UserID)).size}
                </div>
                <div className="text-sm text-purple-700">
                  Активных пользователей
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Список таблиц */}
        <div className="bg-white rounded-lg shadow-md p-6 border">
          <h3 className="text-lg font-medium text-gray-800 mb-4">
            📋 Ваши таблицы
          </h3>

          {!tables || tables.length === 0 ? (
            <div className="text-center py-12 border border-gray-200 rounded-lg bg-gray-50">
              <div className="text-4xl mb-3">📊</div>
              <div className="text-lg font-medium text-gray-600 mb-2">
                Таблицы не найдены
              </div>
              <div className="text-gray-500 text-sm mb-6">
                Создайте свою первую таблицу, чтобы начать работу с данными
              </div>
              <button
                onClick={() => setShowCreateForm(true)}
                className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
              >
                Создать первую таблицу
              </button>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {tables.map((table) => (
                <div
                  key={table.id}
                  onClick={() => navigate(`/tables/${table.id}/rows`)}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200 cursor-pointer hover:border-blue-300 hover:bg-blue-50 transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white font-medium">
                      📋
                    </div>
                    <span className="text-blue-500 text-xs font-medium opacity-0 group-hover:opacity-100">
                      Открыть →
                    </span>
                  </div>

                  {table.name ? (
                    <h4 className="font-medium text-gray-800 mb-3">
                      {table.name}
                    </h4>
                  ) : (
                    <h4 className="font-medium text-gray-400 mb-3 italic">
                      Без названия
                    </h4>
                  )}

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span>
                      <span className="text-gray-600">Создана:</span>
                      <span className="text-gray-800">
                        {new Date(table.created_at).toLocaleString('ru-RU', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
