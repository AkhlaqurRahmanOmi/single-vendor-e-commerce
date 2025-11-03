'use client';

import { Product } from '@/lib/types/admin';
import { formatCurrency, formatNumber, formatDate } from '@/lib/utils/admin-utils';
import { getProductStatusColor, getStockStatusColor, getStockStatusText } from '@/lib/mock-data/products-data';
import Modal from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
import { 
  Package, 
  Star, 
  TrendingUp,
  Calendar,
  Tag,
  Barcode,
  Building2,
  Edit,
  Trash2
} from 'lucide-react';

interface ProductViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: (product: Product) => void;
  onDelete: (productId: number) => void;
}

export default function ProductViewModal({ 
  product, 
  isOpen, 
  onClose, 
  onEdit, 
  onDelete 
}: ProductViewModalProps) {
  if (!product) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={product.name}
      size="xl"
    >
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Product Information */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Information</h3>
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
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Sales Performance</h3>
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
            <div>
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
            <div>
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
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 mt-6 pt-6 border-t border-gray-200">
          <Button
            variant="outline"
            onClick={onClose}
          >
            Close
          </Button>
          <Button
            variant="outline"
            onClick={() => onEdit(product)}
            className="flex items-center gap-2"
          >
            <Edit className="h-4 w-4" />
            Edit Product
          </Button>
          <Button
            variant="outline"
            onClick={() => onDelete(product.id)}
            className="flex items-center gap-2 text-red-600 hover:text-red-700"
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </Button>
        </div>
      </div>
    </Modal>
  );
}