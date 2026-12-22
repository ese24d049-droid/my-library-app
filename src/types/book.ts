export interface Book {
  id: number;
  title: string;
  category: string;
  available: boolean;
}

export type DataSource = 'SERVER' | 'CACHE' | 'NONE';
export type SortMode = 'TITLE_ASC' | 'TITLE_DESC' | 'AVAILABLE_FIRST';