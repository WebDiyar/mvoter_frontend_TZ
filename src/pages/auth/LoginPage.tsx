import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
  AlertCircle,
  User,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  UserPlus,
} from 'lucide-react';
import { loginSchema, type LoginSchema } from '@/validations/auth.schema';
import { useSignIn } from '@/hooks/useAuth';
import { toast } from 'react-toastify';
import { routes } from '@/router/route';

export default function Login() {
  const [error] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const signInMutation = useSignIn();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token && location.pathname === routes.login) {
      localStorage.removeItem('token');
    }
  }, [location]);

  const onSubmit = (values: LoginSchema) => {
    const loadingToast = toast.loading(
      'Подождите, выполняется вход в аккаунт...',
      {
        position: 'top-center',
        autoClose: false,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
      }
    );

    signInMutation.mutate(values, {
      onSuccess: (data: { token: string }) => {
        toast.update(loadingToast, {
          render: '🎉 Добро пожаловать! Вход выполнен успешно',
          type: 'success',
          isLoading: false,
          autoClose: 3000,
          closeOnClick: true,
          hideProgressBar: false,
          pauseOnHover: true,
          draggable: true,
        });
        localStorage.setItem('token', data.token);
        navigate('/tables');
      },
      onError: (error: any) => {
        toast.update(loadingToast, {
          render: `❌ ${error.message || 'Произошла ошибка при входе в систему'}`,
          type: 'error',
          isLoading: false,
          autoClose: 5000,
          closeOnClick: true,
          hideProgressBar: false,
          pauseOnHover: true,
          draggable: true,
        });
      },
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center px-4 py-6 sm:py-8">
      <div className="w-full max-w-md sm:max-w-lg mx-auto">
        <div className="rounded-3xl shadow-2xl border border-gray-100 overflow-hidden min-h-[450px] bg-white/90 backdrop-blur-sm">
          {/* Шапка */}
          <div className="flex flex-col px-6 sm:px-8 py-8 sm:py-12 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-black/5"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
                <User className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold mb-2">
                Добро пожаловать
              </h1>
              <p className="text-indigo-100 text-base sm:text-lg">
                Войдите в свой аккаунт
              </p>
            </div>
          </div>

          {/* Форма */}
          <div className="flex flex-col px-6 sm:px-8 py-6 sm:py-8">
            {/* Ошибка */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <AlertCircle className="h-5 w-5 text-red-500" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700 font-medium">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Логин форма */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Username */}
              <div className="space-y-2">
                <label
                  htmlFor="username"
                  className="block text-sm font-semibold text-gray-700"
                >
                  Логин
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="username"
                    type="text"
                    {...register('username')}
                    className={`w-full pl-12 pr-4 py-3 sm:py-4 rounded-2xl border-2 transition-all duration-300 placeholder-gray-400 focus:outline-none focus:ring-4 text-sm sm:text-base ${
                      errors.username
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-100 bg-red-50'
                        : 'border-gray-200 focus:border-indigo-500 focus:ring-indigo-100 bg-gray-50 hover:bg-white hover:border-gray-300'
                    }`}
                    placeholder="Введите ваш логин"
                  />
                </div>
                {errors.username && (
                  <p className="text-red-500 text-sm font-medium flex items-center mt-2">
                    <AlertCircle className="h-4 w-4 mr-2 flex-shrink-0" />
                    {errors.username.message}
                  </p>
                )}
              </div>

              {/* Password  */}
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-gray-700"
                >
                  Пароль
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    {...register('password')}
                    className={`w-full pl-12 pr-12 py-3 sm:py-4 rounded-2xl border-2 transition-all duration-300 placeholder-gray-400 focus:outline-none focus:ring-4 text-sm sm:text-base ${
                      errors.password
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-100 bg-red-50'
                        : 'border-gray-200 focus:border-indigo-500 focus:ring-indigo-100 bg-gray-50 hover:bg-white hover:border-gray-300'
                    }`}
                    placeholder="Введите ваш пароль"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors focus:outline-none focus:text-gray-600"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-500 text-sm font-medium flex items-center mt-2">
                    <AlertCircle className="h-4 w-4 mr-2 flex-shrink-0" />
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Отправка */}
              <div className="pt-4 sm:pt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-3 sm:py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-indigo-200 shadow-lg disabled:transform-none disabled:cursor-not-allowed text-sm sm:text-base"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center space-x-2 sm:space-x-3">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Входим...</span>
                    </div>
                  ) : (
                    'Войти в аккаунт'
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Футер */}
          <div className="px-6 sm:px-8 py-5 sm:py-6 bg-gradient-to-r from-gray-50 to-gray-100 border-t border-gray-200">
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-3 sm:mb-4">
                Еще нет аккаунта?
              </p>
              <button
                onClick={() => navigate('/register')}
                className="inline-flex items-center px-5 sm:px-6 py-2 sm:py-3 border border-indigo-200 rounded-2xl text-sm font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 hover:border-indigo-300 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-indigo-200 shadow-sm hover:shadow-md transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <UserPlus className="h-4 w-4 mr-2" />
                Создать новый аккаунт
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
