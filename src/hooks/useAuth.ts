import { SignInApi, SignUpApi } from '@/services/auth.api';
import type { AuthResponse, AuthLogin } from '@/types/auth.type';
import { useMutation, type UseMutationOptions } from '@tanstack/react-query';

export function useSignIn(
  options?: Omit<
    UseMutationOptions<AuthResponse, Error, AuthLogin>,
    'mutationFn'
  >
) {
  return useMutation<AuthResponse, Error, AuthLogin>({
    mutationFn: (data) => SignInApi(data),
    ...options,
  });
}

export function useSignUp(
  options?: Omit<UseMutationOptions<any, Error, AuthLogin>, 'mutationFn'>
) {
  return useMutation({
    mutationFn: (data) => SignUpApi(data),
    ...options,
  });
}
