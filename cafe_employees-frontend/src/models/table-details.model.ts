export type TableDetailsParams = {
  rowData: unknown[]; // Table data
  colDefs: any[]; // ColDef type { field: string }, in camel case
  loading: boolean
}

export type ColumnDefs = {
  field: string;
}