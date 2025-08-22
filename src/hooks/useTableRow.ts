import {
  getTableRowsApi,
  createTableRowApi,
  updateTableRowApi,
  deleteTableRowApi,
} from '@/services/tableRow.api';
import type {
  TableRowResponse,
  CreateRowRequest,
  UpdateRowRequest,
} from '@/types/tableRow.type';
import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryOptions,
  type UseMutationOptions,
} from '@tanstack/react-query';

const getTableRowsQueryKey = (tableId: string) =>
  ['tableRows', tableId] as const;

export function useGetTableRows(
  tableId: string,
  options?: UseQueryOptions<TableRowResponse[], Error>
) {
  return useQuery({
    queryKey: getTableRowsQueryKey(tableId),
    queryFn: () => getTableRowsApi(tableId),
    enabled: !!tableId,
    ...options,
  });
}

export function useCreateTableRow(
  tableId: string,
  options?: UseMutationOptions<TableRowResponse, Error, CreateRowRequest>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateRowRequest) => createTableRowApi(tableId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: getTableRowsQueryKey(tableId),
      });
    },
    ...options,
  });
}

export function useUpdateTableRow(
  tableId: string,
  options?: UseMutationOptions<
    TableRowResponse,
    Error,
    { rowId: string; data: UpdateRowRequest }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ rowId, data }: { rowId: string; data: UpdateRowRequest }) =>
      updateTableRowApi(tableId, rowId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: getTableRowsQueryKey(tableId),
      });
    },
    ...options,
  });
}

export function useDeleteTableRow(
  tableId: string,
  options?: UseMutationOptions<void, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (rowId: string) => deleteTableRowApi(tableId, rowId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: getTableRowsQueryKey(tableId),
      });
    },
    ...options,
  });
}
