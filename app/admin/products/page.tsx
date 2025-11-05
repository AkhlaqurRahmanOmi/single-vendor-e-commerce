'use client';

import { useState, useCallback, useMemo } from 'react';
import { Product, ProductFilters as ProductFiltersType, ProductStatistics } from '@/lib/types/admin';
import { useProducts, useDeleteProduct, useCreateCompleteProduct, useUpdateProduct } from '@/hooks/useProducts';
import { useCategories } from '@/hooks/useCategories';
import { ProductListItem, ProductFilters as ApiProductFilters } from '@/lib/api-types';
import ProductStats from '@/components/admin/products/product-stats';
import ProductFilters from '@/components/admin/products/product-filters';
import ProductsTable from '@/components/admin/products/products-table';
import ProductViewModal from '@/components/admin/products/product-view-modal';
import ProductEditModal from '@/components/admin/products/product-edit-modal';
import { Button } from '@/components/ui/button';
import { Plus, Download, Upload, AlertCircle, Package } from 'lucide-react';

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [categoryFilter, setCategoryFilter] = useState<number | undefined>(undefined);
  const [minPrice, setMinPrice] = useState<number | undefined>(undefined);
  const [maxPrice, setMaxPrice] = useState<number | undefined>(undefined);
  const [isActiveFilter, setIsActiveFilter] = useState<boolean | undefined>(undefined);
  const [sortField, setSortField] = useState<'name' | 'price' | 'createdAt'>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // Modal states
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isNewProduct, setIsNewProduct] = useState(false);

  // Fetch categories from API
  const { data: categories = [], isLoading: categoriesLoading } = useCategories();

  // Build API filters
  const apiFilters: ApiProductFilters = useMemo(() => ({
    page,
    limit: 100,
    search: searchQuery || undefined,
    categoryId: categoryFilter,
    minPrice,
    maxPrice,
    isActive: isActiveFilter,
    sortBy: sortField,
    sortOrder: sortDirection,
  }), [page, searchQuery, categoryFilter, minPrice, maxPrice, isActiveFilter, sortField, sortDirection]);

  // Fetch products from API with TanStack Query
  const { data: apiResponse, error, isLoading } = useProducts(apiFilters);
  const deleteMutation = useDeleteProduct();
  const createMutation = useCreateCompleteProduct();
  const updateMutation = useUpdateProduct();

  // Use only real API data
  const products = apiResponse?.data || [];
  const totalProducts = apiResponse?.meta?.total || 0;
  const totalPages = apiResponse?.meta?.totalPages || 0;

  // Convert API products to match existing Product type for display
  const displayProducts: Product[] = useMemo(() => {
    return products.map((product: any) => ({
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.variants?.[0]?.price || product.price || 0,
      category: product.categories?.[0]?.name || product.category || 'Uncategorized',
      brand: product.brand || 'N/A',
      sku: product.variants?.[0]?.sku || product.sku || 'N/A',
      stock: product.variants?.[0]?.inventoryQuantity || product.stock || 0,
      status: product.isActive !== undefined ? (product.isActive ? 'active' : 'inactive') : product.status || 'inactive',
      images: product.images?.map?.((img: any) => img.imageUrl || img) || product.images || [],
      createdAt: product.createdAt || new Date().toISOString(),
      updatedAt: product.updatedAt || new Date().toISOString(),
      totalSold: product.totalSold || 0,
      rating: product.rating || 0,
      reviewCount: product.reviewCount || 0,
    }));
  }, [products]);

  // Calculate real statistics from API data
  const productStats: ProductStatistics = useMemo(() => {
    const activeProducts = displayProducts.filter(p => p.status === 'active').length;
    const lowStockProducts = displayProducts.filter(p => p.stock > 0 && p.stock < 10).length;
    const outOfStockProducts = displayProducts.filter(p => p.stock === 0).length;
    const totalValue = displayProducts.reduce((sum, p) => sum + (p.price * p.stock), 0);
    const averagePrice = displayProducts.length > 0
      ? displayProducts.reduce((sum, p) => sum + p.price, 0) / displayProducts.length
      : 0;

    return {
      totalProducts: totalProducts,
      activeProducts,
      lowStockProducts,
      outOfStockProducts,
      totalValue,
      averagePrice,
      topSellingProducts: displayProducts.slice(0, 5)
    };
  }, [displayProducts, totalProducts]);

  // Extract unique brands from products for filtering
  const availableBrands = useMemo(() => {
    const brandsSet = new Set(displayProducts.map(p => p.brand).filter(b => b !== 'N/A'));
    return Array.from(brandsSet);
  }, [displayProducts]);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setPage(1); // Reset to first page on search
  }, []);

  const handleFilterChange = useCallback((newFilters: ProductFiltersType) => {
    // Map old filter format to new API filter format
    setCategoryFilter(
      newFilters.category && newFilters.category !== 'all'
        ? parseInt(newFilters.category)
        : undefined
    );
    setMinPrice(newFilters.priceRange?.min);
    setMaxPrice(newFilters.priceRange?.max);
    setIsActiveFilter(
      newFilters.status === 'all' ? undefined :
      newFilters.status === 'active' ? true : false
    );
    setPage(1); // Reset to first page on filter change
  }, []);

  const handleFilterReset = useCallback(() => {
    setSearchQuery('');
    setCategoryFilter(undefined);
    setMinPrice(undefined);
    setMaxPrice(undefined);
    setIsActiveFilter(undefined);
    setPage(1);
  }, []);

  const handleSort = useCallback((field: keyof Product, direction: 'asc' | 'desc') => {
    // Map sort field to API field names
    const apiSortField = field === 'name' ? 'name' : field === 'price' ? 'price' : 'createdAt';
    setSortField(apiSortField);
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

  const handleSaveProduct = useCallback(async (payload: any) => {
    try {
      if (isNewProduct) {
        // If modal already provided a complete payload, use it directly
        if (payload && payload.product && (payload.variants || payload.options || payload.images)) {
          await createMutation.mutateAsync(payload);
        } else {
          // Fallback: build a minimal complete payload from basic product data
          const product = payload as Product;
          const seoSlug = (product?.name || '')
            .toLowerCase()
            .replace(/\s+/g, '-')
            .replace(/[^a-z0-9-]/g, '') || 'untitled-product';

          const completeProductData = {
            product: {
              name: (product?.name || '').trim(),
              description: (product?.description || '').trim(),
              seoTitle: (product?.name || '').trim(),
              seoDescription: (product?.description || '').trim(),
              seoKeywords: '',
              seoSlug,
              isActive: product?.status === 'active',
            },
            options: [],
            variants: [
              {
                sku: (product?.sku || `SKU-${Date.now()}`).trim(),
                price: product?.price || 0,
                compareAtPrice: product?.price ? product.price * 1.2 : undefined,
                currency: 'USD',
                weight: undefined,
                barcode: undefined,
                isActive: true,
              },
            ],
            images:
              product?.images && product.images.length > 0
                ? product.images.map((url, index) => ({
                    imageUrl: url,
                    altText: product.name,
                    position: index + 1,
                    isMain: index === 0,
                  }))
                : [],
          };
          await createMutation.mutateAsync(completeProductData);
        }
        console.log('Product created successfully');
      } else {
        // Update existing product
        const product = payload as Product;
        const updateData = {
          name: product.name,
          description: product.description,
          isActive: product.status === 'active',
        };
        await updateMutation.mutateAsync({ id: product.id, data: updateData });
        console.log('Product updated successfully');
      }
      setIsEditModalOpen(false);
      setSelectedProduct(null);
      setIsNewProduct(false);
    } catch (error) {
      console.error('Failed to save product:', error);
      alert('Failed to save product. Please try again.');
    }
  }, [isNewProduct, createMutation, updateMutation]);

  const handleDeleteProduct = useCallback(async (productId: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteMutation.mutateAsync(productId);
        setIsViewModalOpen(false);
        setSelectedProduct(null);
        // Show success message (you can add toast notification here)
        console.log('Product deleted successfully');
      } catch (error) {
        console.error('Failed to delete product:', error);
        // Show error message (you can add toast notification here)
        alert('Failed to delete product. Please try again.');
      }
    }
  }, [deleteMutation]);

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
      {!error && <ProductStats stats={productStats} />}

      {/* Filters */}
      <ProductFilters
        onSearch={handleSearch}
        onFilterChange={handleFilterChange}
        onReset={handleFilterReset}
        categories={categories.map(cat => ({
          id: cat.id.toString(),
          name: cat.name,
          count: 0
        }))}
        brands={availableBrands}
      />

      {/* Loading State */}
      {isLoading && (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading products...</p>
        </div>
      )}

      {/* Error State */}
      {error && !isLoading && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-red-800 mb-2">Failed to Load Products</h3>
          <p className="text-red-600 mb-4">
            Unable to connect to the API. Please make sure the backend server is running at{' '}
            <code className="bg-red-100 px-2 py-1 rounded">http://localhost:4000</code>
          </p>
          <Button
            onClick={() => window.location.reload()}
            variant="outline"
            className="text-red-600 border-red-600 hover:bg-red-50"
          >
            Retry
          </Button>
        </div>
      )}

      {/* Products Table */}
      {!isLoading && !error && (
        <>
          <ProductsTable
            products={displayProducts}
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
                Showing {displayProducts.length} of {totalProducts} products
              </span>
              <span>
                Page {page} of {totalPages || 1}
              </span>
            </div>
          </div>

          {/* Empty State */}
          {displayProducts.length === 0 && (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Products Found</h3>
              <p className="text-gray-600 mb-4">
                {searchQuery || categoryFilter || minPrice || maxPrice
                  ? 'No products match your current filters. Try adjusting your search criteria.'
                  : 'Get started by adding your first product.'}
              </p>
              <Button onClick={handleAddProduct} className="flex items-center gap-2 mx-auto">
                <Plus className="h-4 w-4" />
                Add Product
              </Button>
            </div>
          )}
        </>
      )}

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
        categories={categories.map(cat => ({
          id: cat.id.toString(),
          name: cat.name,
          count: 0
        }))}
        brands={availableBrands}
      />
    </div>
  );
}