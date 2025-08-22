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
  LogIn,
  UserPlus,
} from 'lucide-react';
import { useSignUp } from '@/hooks/useAuth';
import { toast } from 'react-toastify';
import { registerSchema, type RegisterSchema } from '@/validations/auth.schema';
import { routes } from '@/router/route';

export default function Register() {
  const [error] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);
  const signUpMutation = useSignUp();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token && location.pathname === routes.register) {
      localStorage.removeItem('token');
    }
  }, [location]);

  const onSubmit = (values: RegisterSchema) => {
    const registerData = {
      username: values.username,
      password: values.password,
    };

    const loadingToast = toast.loading(
      'Подождите, выполняется регистрация аккаунта...',
      {
        position: 'top-center',
        autoClose: false,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
      }
    );

    signUpMutation.mutate(registerData, {
      onSuccess: () => {
        toast.update(loadingToast, {
          render:
            '🎉 Поздравляю! Вы успешно создали свой аккаунт! Теперь заново залогинетесь!',
          type: 'success',
          isLoading: false,
          autoClose: 3000,
          closeOnClick: true,
          hideProgressBar: false,
          pauseOnHover: true,
          draggable: true,
        });
        navigate('/login');
      },
      onError: (error: any) => {
        toast.update(loadingToast, {
          render: `❌ ${error.message || 'Произошла ошибка при регистрация аккаунта'}`,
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
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center px-4 py-4 sm:py-6">
      <div className="w-full max-w-md sm:max-w-lg mx-auto">
        <div className="rounded-3xl shadow-2xl border border-gray-100 overflow-hidden bg-white/90 backdrop-blur-sm">
          {/* Шапка */}
          <div className="flex flex-col px-6 sm:px-8 py-6 sm:py-8 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-black/5"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-white/20 rounded-full mb-3 backdrop-blur-sm">
                <UserPlus className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold mb-2">
                Создание аккаунта
              </h1>
              <p className="text-indigo-100 text-sm sm:text-base">
                Зарегистрируйтесь, чтобы начать
              </p>
            </div>
          </div>

          {/* Форма */}
          <div className="flex flex-col px-6 sm:px-8 py-5 sm:py-6">
            {/* Ошибка */}
            {error && (
              <div className="mb-5 p-3 bg-red-50 border border-red-200 rounded-2xl">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <AlertCircle className="h-4 w-4 text-red-500" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700 font-medium">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Логин форма */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Username */}
              <div className="space-y-2">
                <label
                  htmlFor="username"
                  className="block text-sm font-semibold text-gray-700"
                >
                  Логин
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    id="username"
                    type="text"
                    {...register('username')}
                    className={`w-full pl-10 pr-4 py-2.5 sm:py-3 rounded-xl border-2 transition-all duration-300 placeholder-gray-400 focus:outline-none focus:ring-4 text-sm ${
                      errors.username
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-100 bg-red-50'
                        : 'border-gray-200 focus:border-indigo-500 focus:ring-indigo-100 bg-gray-50 hover:bg-white hover:border-gray-300'
                    }`}
                    placeholder="Введите ваш логин"
                  />
                </div>
                {errors.username && (
                  <p className="text-red-500 text-xs font-medium flex items-center mt-1">
                    <AlertCircle className="h-3 w-3 mr-1 flex-shrink-0" />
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
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    {...register('password')}
                    className={`w-full pl-10 pr-10 py-2.5 sm:py-3 rounded-xl border-2 transition-all duration-300 placeholder-gray-400 focus:outline-none focus:ring-4 text-sm ${
                      errors.password
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-100 bg-red-50'
                        : 'border-gray-200 focus:border-indigo-500 focus:ring-indigo-100 bg-gray-50 hover:bg-white hover:border-gray-300'
                    }`}
                    placeholder="Создайте надежный пароль"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors focus:outline-none focus:text-gray-600"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-500 text-xs font-medium flex items-start mt-1">
                    <AlertCircle className="h-3 w-3 mr-1 flex-shrink-0 mt-0.5" />
                    <span>{errors.password.message}</span>
                  </p>
                )}
              </div>

              {/* Confirm Password  */}
              <div className="space-y-2">
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-semibold text-gray-700"
                >
                  Подтверждение пароля
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    {...register('confirmPassword')}
                    className={`w-full pl-10 pr-10 py-2.5 sm:py-3 rounded-xl border-2 transition-all duration-300 placeholder-gray-400 focus:outline-none focus:ring-4 text-sm ${
                      errors.confirmPassword
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-100 bg-red-50'
                        : 'border-gray-200 focus:border-indigo-500 focus:ring-indigo-100 bg-gray-50 hover:bg-white hover:border-gray-300'
                    }`}
                    placeholder="Повторите пароль"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors focus:outline-none focus:text-gray-600"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-red-500 text-xs font-medium flex items-center mt-1">
                    <AlertCircle className="h-3 w-3 mr-1 flex-shrink-0" />
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              {/* Отправка */}
              <div className="pt-3 sm:pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-2.5 sm:py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-indigo-200 shadow-lg disabled:transform-none disabled:cursor-not-allowed text-sm"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center space-x-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Создаем аккаунт...</span>
                    </div>
                  ) : (
                    'Создать аккаунт'
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Футер */}
          <div className="px-6 sm:px-8 py-4 sm:py-5 bg-gradient-to-r from-gray-50 to-gray-100 border-t border-gray-200">
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-3">Уже есть аккаунт?</p>
              <button
                onClick={() => navigate('/login')}
                className="inline-flex items-center px-4 sm:px-5 py-2 border border-indigo-200 rounded-xl text-sm font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 hover:border-indigo-300 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-indigo-200 shadow-sm hover:shadow-md transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <LogIn className="h-4 w-4 mr-2" />
                Войти в аккаунт
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
