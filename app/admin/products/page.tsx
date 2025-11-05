'use client';

import { useState, useCallback, useMemo } from 'react';
import { Product, ProductFilters as ProductFiltersType } from '@/lib/types/admin';
import {
  mockProducts,
  mockProductStats,
  mockProductCategories,
  mockProductBrands,
  filterProducts,
  sortProducts
} from '@/lib/mock-data/products-data';
import { useProducts } from '@/hooks/useProducts';
import ProductStats from '@/components/admin/products/product-stats';
import ProductFilters from '@/components/admin/products/product-filters';
import ProductsTable from '@/components/admin/products/products-table';
import ProductViewModal from '@/components/admin/products/product-view-modal';
import ProductEditModal from '@/components/admin/products/product-edit-modal';
import { Button } from '@/components/ui/button';
import { Plus, Download, Upload } from 'lucide-react';

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<ProductFiltersType>({
    status: 'all',
    category: 'all',
    brand: 'all',
    priceRange: {},
    stockRange: {}
  });
  const [sortField, setSortField] = useState<keyof Product>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // Modal states
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isNewProduct, setIsNewProduct] = useState(false);

  // Fetch products from API with TanStack Query
  const { data: apiResponse, error, isLoading } = useProducts({
    page: 1,
    limit: 100,
    search: searchQuery
  });

  // Use API data or fallback to mock data
  const products = apiResponse || mockProducts;

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    const filtered = filterProducts(products, filters, searchQuery);
    return sortProducts(filtered, sortField, sortDirection);
  }, [products, searchQuery, filters, sortField, sortDirection]);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleFilterChange = useCallback((newFilters: ProductFiltersType) => {
    setFilters(newFilters);
  }, []);

  const handleFilterReset = useCallback(() => {
    setSearchQuery('');
    setFilters({
      status: 'all',
      category: 'all',
      brand: 'all',
      priceRange: {},
      stockRange: {}
    });
  }, []);

  const handleSort = useCallback((field: keyof Product, direction: 'asc' | 'desc') => {
    setSortField(field);
    setSortDirection(direction);
  }, []);

  const handleProductSelect = useCallback((product: Product) => {
    setSelectedProduct(product);
    setIsViewModalOpen(true);
  }, []);

  const handleAddProduct = useCallback(() => {
    setSelectedProduct(null);
    setIsNewProduct(true);
    setIsEditModalOpen(true);
  }, []);

  const handleEditProduct = useCallback((product: Product) => {
    setSelectedProduct(product);
    setIsNewProduct(false);
    setIsEditModalOpen(true);
    setIsViewModalOpen(false);
  }, []);

  const handleSaveProduct = useCallback((product: Product) => {
    // TODO: Implement API call to save product
    if (isNewProduct) {
      console.log('Create new product:', product);
      // Example: createProduct(product);
    } else {
      console.log('Update product:', product);
      // Example: updateProduct(product);
    }
    setIsEditModalOpen(false);
    setSelectedProduct(null);
    setIsNewProduct(false);
  }, [isNewProduct]);

  const handleDeleteProduct = useCallback((productId: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      // TODO: Implement API call to delete product
      console.log('Delete product:', productId);
      // Example: deleteProduct(productId);
      setIsViewModalOpen(false);
      setSelectedProduct(null);
    }
  }, []);

  const handleCloseModals = useCallback(() => {
    setIsViewModalOpen(false);
    setIsEditModalOpen(false);
    setSelectedProduct(null);
    setIsNewProduct(false);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-600 mt-1">
            Manage your product catalog and inventory
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="flex items-center gap-2">
            <Upload className="h-4 w-4" />
            Import
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Button 
            onClick={handleAddProduct}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <ProductStats stats={mockProductStats} />

      {/* Filters */}
      <ProductFilters
        onSearch={handleSearch}
        onFilterChange={handleFilterChange}
        onReset={handleFilterReset}
        categories={mockProductCategories}
        brands={mockProductBrands}
      />

      {/* Products Table */}
      <ProductsTable
        products={filteredAndSortedProducts}
        onProductSelect={handleProductSelect}
        onSort={handleSort}
        sortField={sortField}
        sortDirection={sortDirection}
        onEdit={handleEditProduct}
        onDelete={handleDeleteProduct}
      />

      {/* Results Summary */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>
            Showing {filteredAndSortedProducts.length} of {products.length} products
          </span>
          <span>
            Total inventory value: ${mockProductStats.totalValue.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Modals */}
      <ProductViewModal
        product={selectedProduct}
        isOpen={isViewModalOpen}
        onClose={handleCloseModals}
        onEdit={handleEditProduct}
        onDelete={handleDeleteProduct}
      />

      <ProductEditModal
        product={selectedProduct}
        isOpen={isEditModalOpen}
        onClose={handleCloseModals}
        onSave={handleSaveProduct}
        isNew={isNewProduct}
      />
    </div>
  );
}