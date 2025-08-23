export default function TableRowLoading() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-sm w-full border">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-blue-500 border-t-transparent mx-auto mb-4"></div>
        <div className="text-lg font-medium text-gray-700">
          Загрузка данных таблицы...
        </div>
        <div className="text-sm text-gray-500 mt-2">Пожалуйста, подождите</div>
      </div>
    </div>
  );
}
