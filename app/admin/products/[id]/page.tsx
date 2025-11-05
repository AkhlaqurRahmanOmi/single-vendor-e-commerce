'use client';

import { useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Product } from '@/lib/types/admin';
import { useProduct, useDeleteProduct, usePublishProduct, useUnpublishProduct } from '@/hooks/useProducts';
import { formatCurrency, formatNumber, formatDate } from '@/lib/utils/admin-utils';
import { getProductStatusColor, getStockStatusColor, getStockStatusText } from '@/lib/mock-data/products-data';
import { Button } from '@/components/ui/button';
import {
  ArrowLeft,
  Edit,
  Trash2,
  Package,
  Star,
  TrendingUp,
  Calendar,
  Tag,
  Barcode,
  Building2
} from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = parseInt(params.id as string);

  // Fetch product from API
  const { data: apiProduct, isLoading, error } = useProduct(productId);
  const deleteMutation = useDeleteProduct();
  const publishMutation = usePublishProduct();
  const unpublishMutation = useUnpublishProduct();

  // Convert API product to display format
  const product: Product | null = useMemo(() => {
    if (!apiProduct) return null;

    return {
      id: apiProduct.id,
      name: apiProduct.name,
      description: apiProduct.description,
      price: apiProduct.variants?.[0]?.price || 0,
      category: apiProduct.categories?.[0]?.name || 'Uncategorized',
      brand: 'N/A', // Backend doesn't have brand field
      sku: apiProduct.variants?.[0]?.sku || 'N/A',
      stock: apiProduct.variants?.[0]?.inventoryQuantity || 0,
      status: apiProduct.isActive ? 'active' : 'inactive',
      images: apiProduct.images?.map((img) => img.imageUrl) || [],
      createdAt: apiProduct.createdAt,
      updatedAt: apiProduct.updatedAt,
      totalSold: 0, // Not available from API
      rating: 0, // Not available from API
      reviewCount: 0, // Not available from API
    };
  }, [apiProduct]);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteMutation.mutateAsync(productId);
        router.push('/admin/products');
      } catch (error) {
        console.error('Failed to delete product:', error);
        alert('Failed to delete product. Please try again.');
      }
    }
  };

  const handleTogglePublish = async () => {
    try {
      if (product?.status === 'active') {
        await unpublishMutation.mutateAsync(productId);
      } else {
        await publishMutation.mutateAsync(productId);
      }
    } catch (error) {
      console.error('Failed to toggle publish status:', error);
      alert('Failed to update product status. Please try again.');
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-64 mb-4"></div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="h-6 bg-gray-200 rounded w-48 mb-4"></div>
                <div className="space-y-3">
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
                <div className="space-y-3">
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || (!isLoading && !product)) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        </div>
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Product not found</h3>
          <p className="text-gray-600">
            {error ? 'Failed to load product. Please try again later.' : "The product you're looking for doesn't exist."}
          </p>
        </div>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
            <p className="text-gray-600 mt-1">Product Details</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="flex items-center gap-2"
            onClick={handleTogglePublish}
            disabled={publishMutation.isPending || unpublishMutation.isPending}
          >
            {product.status === 'active' ? 'Unpublish' : 'Publish'}
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <Edit className="h-4 w-4" />
            Edit
          </Button>
          <Button
            variant="outline"
            className="flex items-center gap-2 text-red-600 hover:text-red-700"
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
          >
            <Trash2 className="h-4 w-4" />
            {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Product Information */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Product Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <p className="text-gray-900">{product.description}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <Building2 className="inline h-4 w-4 mr-1" />
                    Brand
                  </label>
                  <p className="text-gray-900">{product.brand}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <Tag className="inline h-4 w-4 mr-1" />
                    Category
                  </label>
                  <p className="text-gray-900">{product.category}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <Barcode className="inline h-4 w-4 mr-1" />
                    SKU
                  </label>
                  <p className="text-gray-900 font-mono">{product.sku}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <Calendar className="inline h-4 w-4 mr-1" />
                    Created
                  </label>
                  <p className="text-gray-900">{formatDate(product.createdAt)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sales Performance */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Sales Performance</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-600">{formatNumber(product.totalSold)}</p>
                <p className="text-sm text-gray-600">Total Sold</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <Star className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-600">{product.rating}</p>
                <p className="text-sm text-gray-600">Average Rating</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <Package className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-purple-600">{formatNumber(product.reviewCount)}</p>
                <p className="text-sm text-gray-600">Reviews</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Price</span>
                <span className="text-lg font-bold text-gray-900">
                  {formatCurrency(product.price)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Stock</span>
                <div className="text-right">
                  <span className="text-lg font-bold text-gray-900">
                    {formatNumber(product.stock)}
                  </span>
                  <div className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ml-2 ${getStockStatusColor(product.stock)}`}>
                    {getStockStatusText(product.stock)}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Status</span>
                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getProductStatusColor(product.status)}`}>
                  {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Revenue</span>
                <span className="text-lg font-bold text-green-600">
                  {formatCurrency(product.price * product.totalSold)}
                </span>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">Stock updated</p>
                  <p className="text-xs text-gray-500">{formatDate(product.updatedAt)}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">Product created</p>
                  <p className="text-xs text-gray-500">{formatDate(product.createdAt)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions</h3>
            <div className="space-y-3">
              <Button className="w-full justify-start" variant="outline">
                <Edit className="h-4 w-4 mr-2" />
                Edit Product
              </Button>
              <Button
                className="w-full justify-start"
                variant="outline"
                onClick={handleTogglePublish}
                disabled={publishMutation.isPending || unpublishMutation.isPending}
              >
                <Package className="h-4 w-4 mr-2" />
                {product.status === 'active' ? 'Unpublish Product' : 'Publish Product'}
              </Button>
              <Button
                className="w-full justify-start text-red-600 hover:text-red-700"
                variant="outline"
                onClick={handleDelete}
                disabled={deleteMutation.isPending}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                {deleteMutation.isPending ? 'Deleting...' : 'Delete Product'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}