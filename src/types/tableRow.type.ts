export interface TableRowResponse {
  id: number;
  table_id: number;
  data: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface CreateRowRequest {
  [key: string]: any;
}

export interface UpdateRowRequest {
  [key: string]: any;
}
