'use client';

import { User } from '@/lib/types/admin';
import { Edit, Trash2, UserCheck, UserX, Mail, Calendar, ShoppingCart, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface UserCardProps {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (userId: number) => void;
  onToggleStatus: (userId: number) => void;
  onClick?: (user: User) => void;
  className?: string;
}

export default function UserCard({
  user,
  onEdit,
  onDelete,
  onToggleStatus,
  onClick,
  className = ''
}: UserCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName[0]}${lastName[0]}`.toUpperCase();
  };

  const handleCardClick = () => {
    if (onClick) {
      onClick(user);
    }
  };

  return (
    <div 
      className={`
        bg-white rounded-lg border border-gray-200 p-6 
        hover:shadow-lg hover:border-gray-300 
        transition-all duration-300 ease-in-out
        transform hover:-translate-y-1
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      onClick={handleCardClick}
    >
      {/* Header Section */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          {/* Avatar */}
          <div className="relative">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-md">
              <span className="text-white font-semibold text-lg">
                {getInitials(user.firstName, user.lastName)}
              </span>
            </div>
            {/* Online indicator */}
            <div className={`
              absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-white
              ${user.isActive ? 'bg-green-500' : 'bg-gray-400'}
            `} />
          </div>
          
          {/* User Info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors duration-200">
              {user.firstName} {user.lastName}
            </h3>
            <div className="flex items-center text-sm text-gray-500 mt-1">
              <Mail className="h-4 w-4 mr-1" />
              {user.email}
            </div>
          </div>
        </div>

        {/* Status Badge */}
        <span
          className={`
            inline-flex px-3 py-1 text-xs font-semibold rounded-full
            ${user.isActive
              ? 'bg-green-100 text-green-800 border border-green-200'
              : 'bg-red-100 text-red-800 border border-red-200'
            }
          `}
        >
          {user.isActive ? 'Active' : 'Inactive'}
        </span>
      </div>

      {/* Roles Section */}
      <div className="mb-4">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Roles</p>
        <div className="flex flex-wrap gap-2">
          {user.roles.map((role) => (
            <span
              key={role}
              className={`
                inline-flex px-2 py-1 text-xs font-medium rounded-md
                ${role === 'ADMIN'
                  ? 'bg-purple-100 text-purple-800 border border-purple-200'
                  : 'bg-blue-100 text-blue-800 border border-blue-200'
                }
              `}
            >
              {role}
            </span>
          ))}
        </div>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Orders</p>
              <p className="text-lg font-bold text-gray-900">{user.totalOrders}</p>
            </div>
            <div className="h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <ShoppingCart className="h-4 w-4 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Total Spent</p>
              <p className="text-lg font-bold text-gray-900">{formatCurrency(user.totalSpent)}</p>
            </div>
            <div className="h-8 w-8 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="h-4 w-4 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Dates Section */}
      <div className="grid grid-cols-1 gap-3 mb-6">
        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="h-4 w-4 mr-2 text-gray-400" />
          <span className="font-medium">Joined:</span>
          <span className="ml-1">{formatDate(user.createdAt)}</span>
        </div>
        
        <div className="flex items-center text-sm text-gray-600">
          <div className="h-4 w-4 mr-2 flex items-center justify-center">
            <div className={`h-2 w-2 rounded-full ${user.lastLogin ? 'bg-green-500' : 'bg-gray-400'}`} />
          </div>
          <span className="font-medium">Last Login:</span>
          <span className="ml-1">
            {user.lastLogin ? formatDate(user.lastLogin) : 'Never'}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-2 pt-4 border-t border-gray-100">
        <Button
          variant="outline"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            onEdit(user);
          }}
          className="flex items-center space-x-1 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-all duration-200"
        >
          <Edit className="h-4 w-4" />
          <span>Edit</span>
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            onToggleStatus(user.id);
          }}
          className={`
            flex items-center space-x-1 transition-all duration-200
            ${user.isActive 
              ? 'hover:bg-yellow-50 hover:border-yellow-300 hover:text-yellow-700' 
              : 'hover:bg-green-50 hover:border-green-300 hover:text-green-700'
            }
          `}
        >
          {user.isActive ? (
            <>
              <UserX className="h-4 w-4" />
              <span>Deactivate</span>
            </>
          ) : (
            <>
              <UserCheck className="h-4 w-4" />
              <span>Activate</span>
            </>
          )}
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(user.id);
          }}
          className="flex items-center space-x-1 hover:bg-red-50 hover:border-red-300 hover:text-red-700 transition-all duration-200"
        >
          <Trash2 className="h-4 w-4" />
          <span>Delete</span>
        </Button>
      </div>
    </div>
  );
}