/**
 * Table-specific utility functions
 */

export interface SortConfig<T> {
  field: keyof T;
  direction: 'asc' | 'desc';
}

export interface PaginationConfig {
  page: number;
  pageSize: number;
}

export interface FilterConfig {
  search?: string;
  filters?: Record<string, any>;
}

/**
 * Apply all table operations (search, filter, sort, paginate) to data
 */
export function processTableData<T>(
  data: T[],
  config: {
    search?: { query: string; fields: (keyof T)[] };
    filters?: Record<string, any>;
    sort?: SortConfig<T>;
    pagination?: PaginationConfig;
  }
) {
  let processedData = [...data];
  
  // Apply search
  if (config.search?.query) {
    const { filterBySearch } = require('./admin-utils');
    processedData = filterBySearch(processedData, config.search.query, config.search.fields);
  }
  
  // Apply filters
  if (config.filters) {
    const { filterData } = require('./admin-utils');
    processedData = filterData(processedData, config.filters);
  }
  
  // Apply sorting
  if (config.sort) {
    const { sortData } = require('./admin-utils');
    processedData = sortData(processedData, config.sort.field, config.sort.direction);
  }
  
  // Get total count before pagination
  const totalItems = processedData.length;
  
  // Apply pagination
  let paginationResult;
  if (config.pagination) {
    const { paginateData } = require('./admin-utils');
    paginationResult = paginateData(
      processedData,
      config.pagination.page,
      config.pagination.pageSize
    );
    processedData = paginationResult.data;
  }
  
  return {
    data: processedData,
    totalItems,
    pagination: paginationResult,
  };
}

/**
 * Create table column configuration
 */
export interface TableColumn<T> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  searchable?: boolean;
  render?: (value: any, item: T) => React.ReactNode;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

/**
 * Generate table columns helper
 */
export function createTableColumns<T>(
  columns: TableColumn<T>[]
): TableColumn<T>[] {
  return columns.map(column => ({
    sortable: true,
    searchable: true,
    align: 'left',
    ...column,
  }));
}

/**
 * Extract searchable fields from table columns
 */
export function getSearchableFields<T>(
  columns: TableColumn<T>[]
): (keyof T)[] {
  return columns
    .filter(column => column.searchable !== false)
    .map(column => column.key);
}

/**
 * Extract sortable fields from table columns
 */
export function getSortableFields<T>(
  columns: TableColumn<T>[]
): (keyof T)[] {
  return columns
    .filter(column => column.sortable !== false)
    .map(column => column.key);
}

/**
 * Table state management helper
 */
export interface TableState<T> {
  data: T[];
  loading: boolean;
  error?: string;
  search: string;
  filters: Record<string, any>;
  sort: SortConfig<T> | null;
  pagination: PaginationConfig;
  selectedItems: T[];
}

/**
 * Create initial table state
 */
export function createInitialTableState<T>(
  initialData: T[] = [],
  pageSize: number = 10
): TableState<T> {
  return {
    data: initialData,
    loading: false,
    error: undefined,
    search: '',
    filters: {},
    sort: null,
    pagination: { page: 1, pageSize },
    selectedItems: [],
  };
}

/**
 * Table action types for reducer
 */
export type TableAction<T> =
  | { type: 'SET_DATA'; payload: T[] }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | undefined }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'SET_FILTERS'; payload: Record<string, any> }
  | { type: 'SET_SORT'; payload: SortConfig<T> | null }
  | { type: 'SET_PAGE'; payload: number }
  | { type: 'SET_PAGE_SIZE'; payload: number }
  | { type: 'SET_SELECTED_ITEMS'; payload: T[] }
  | { type: 'TOGGLE_ITEM_SELECTION'; payload: T }
  | { type: 'SELECT_ALL'; payload: T[] }
  | { type: 'CLEAR_SELECTION' };

/**
 * Table state reducer
 */
export function tableReducer<T>(
  state: TableState<T>,
  action: TableAction<T>
): TableState<T> {
  switch (action.type) {
    case 'SET_DATA':
      return { ...state, data: action.payload };
    
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    case 'SET_SEARCH':
      return { 
        ...state, 
        search: action.payload,
        pagination: { ...state.pagination, page: 1 } // Reset to first page
      };
    
    case 'SET_FILTERS':
      return { 
        ...state, 
        filters: action.payload,
        pagination: { ...state.pagination, page: 1 } // Reset to first page
      };
    
    case 'SET_SORT':
      return { ...state, sort: action.payload };
    
    case 'SET_PAGE':
      return { 
        ...state, 
        pagination: { ...state.pagination, page: action.payload }
      };
    
    case 'SET_PAGE_SIZE':
      return { 
        ...state, 
        pagination: { page: 1, pageSize: action.payload }
      };
    
    case 'SET_SELECTED_ITEMS':
      return { ...state, selectedItems: action.payload };
    
    case 'TOGGLE_ITEM_SELECTION':
      const isSelected = state.selectedItems.includes(action.payload);
      return {
        ...state,
        selectedItems: isSelected
          ? state.selectedItems.filter(item => item !== action.payload)
          : [...state.selectedItems, action.payload]
      };
    
    case 'SELECT_ALL':
      return { ...state, selectedItems: action.payload };
    
    case 'CLEAR_SELECTION':
      return { ...state, selectedItems: [] };
    
    default:
      return state;
  }
}