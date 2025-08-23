export default function TableError({ error }: { error: unknown }) {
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
