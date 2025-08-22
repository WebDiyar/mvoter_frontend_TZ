export interface TableResponse {
  id: number;
  UserID: number;
  name: string;
  created_at: string;
}

export type TableRequest = TableResponse[];
