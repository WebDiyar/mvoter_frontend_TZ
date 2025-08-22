import { getAllTablesApi, createTableApi } from '@/services/table.api';
import type { TableResponse } from '@/types/table.type';
import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryOptions,
  type UseMutationOptions,
} from '@tanstack/react-query';

const TABLES_QUERY_KEY = ['tables'] as const;

export function useGetAllTables(
  options?: UseQueryOptions<TableResponse[], Error>
) {
  return useQuery({
    queryKey: TABLES_QUERY_KEY,
    queryFn: getAllTablesApi,
    ...options,
  });
}

export function useCreateTable(
  options?: UseMutationOptions<TableResponse, Error, { name: string }>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTableApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TABLES_QUERY_KEY });
    },
    ...options,
  });
}
