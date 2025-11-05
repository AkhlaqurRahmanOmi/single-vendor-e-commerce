'use client';

import { useState } from 'react';
import Modal from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
import { Save, X, Plus, Trash2 } from 'lucide-react';
import { useCreateCompleteProduct } from '@/hooks/useProducts';

interface ProductVariant {
  sku: string;
  price: number;
  compareAtPrice?: number;
  currency?: string;
  weight?: number;
  barcode?: string;
  inventoryQuantity: number;
  isActive: boolean;
  optionValues?: string[]; // Links to option values
}

interface ProductImage {
  imageUrl: string;
  altText: string;
  position: number;
  isMain: boolean;
}

interface OptionValue {
  value: string;
  position: number;
}

interface ProductOption {
  name: string;
  position: number;
  values: OptionValue[]; // Added option values
}

interface ProductCreateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductCreateModal({
  isOpen,
  onClose
}: ProductCreateModalProps) {
  const createMutation = useCreateCompleteProduct();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [seoKeywords, setSeoKeywords] = useState('');
  const [isActive, setIsActive] = useState(true);

  const [variants, setVariants] = useState<ProductVariant[]>([{
    sku: '',
    price: 0,
    compareAtPrice: undefined,
    currency: 'USD',
    weight: undefined,
    barcode: '',
    inventoryQuantity: 0,
    isActive: true,
    optionValues: []
  }]);

  const [images, setImages] = useState<ProductImage[]>([]);
  const [imageUrl, setImageUrl] = useState('');
  const [imageAlt, setImageAlt] = useState('');

  const [options, setOptions] = useState<ProductOption[]>([]);
  const [optionName, setOptionName] = useState('');
  const OPTION_TEMPLATES = ['Size', 'Color', 'Volume', 'Vintage', 'Material', 'Style'];
  const [optionMode, setOptionMode] = useState<'select' | 'custom'>('select');
  const [selectedOption, setSelectedOption] = useState<string>('Size');

  // Option value management
  const [editingOptionIndex, setEditingOptionIndex] = useState<number | null>(null);
  const [optionValueInput, setOptionValueInput] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleAddVariant = () => {
    setVariants([...variants, {
      sku: '',
      price: 0,
      compareAtPrice: undefined,
      currency: 'USD',
      weight: undefined,
      barcode: '',
      inventoryQuantity: 0,
      isActive: true,
      optionValues: []
    }]);
  };

  const handleRemoveVariant = (index: number) => {
    if (variants.length > 1) {
      setVariants(variants.filter((_, i) => i !== index));
    }
  };

  const handleVariantChange = (index: number, field: keyof ProductVariant, value: any) => {
    const newVariants = [...variants];
    newVariants[index] = { ...newVariants[index], [field]: value };
    setVariants(newVariants);
  };

  const handleAddImage = () => {
    if (imageUrl.trim()) {
      setImages([...images, {
        imageUrl: imageUrl.trim(),
        altText: imageAlt.trim() || name,
        position: images.length + 1,
        isMain: images.length === 0
      }]);
      setImageUrl('');
      setImageAlt('');
    }
  };

  const handleRemoveImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    const updatedImages = newImages.map((img, i) => ({
      ...img,
      position: i + 1,
      isMain: i === 0
    }));
    setImages(updatedImages);
  };

  const handleAddOption = () => {
    const nameToAdd = optionMode === 'select' ? selectedOption : optionName.trim();
    if (!nameToAdd) return;

    // Check for duplicate option names
    if (options.some(opt => opt.name.toLowerCase() === nameToAdd.toLowerCase())) {
      setErrors({ ...errors, options: 'Option name already exists' });
      return;
    }

    setOptions(prev => [
      ...prev,
      {
        name: nameToAdd,
        position: prev.length + 1,
        values: []
      }
    ]);

    setOptionName('');
    setSelectedOption('Size');
    setOptionMode('select');
    setErrors({ ...errors, options: '' });
  };

  const handleRemoveOption = (index: number) => {
    const newOptions = options.filter((_, i) => i !== index);
    const updatedOptions = newOptions.map((opt, i) => ({
      ...opt,
      position: i + 1
    }));
    setOptions(updatedOptions);

    // Clear option values from all variants
    const updatedVariants = variants.map(v => ({
      ...v,
      optionValues: v.optionValues?.filter((_, i) => i !== index) || []
    }));
    setVariants(updatedVariants);
  };

  // Add option value to a specific option
  const handleAddOptionValue = (optionIndex: number) => {
    const value = optionValueInput.trim();
    if (!value) return;

    const newOptions = [...options];
    const existingValues = newOptions[optionIndex].values || [];

    // Check for duplicate values
    if (existingValues.some(v => v.value.toLowerCase() === value.toLowerCase())) {
      setErrors({ ...errors, [`option_value_${optionIndex}`]: 'Value already exists' });
      return;
    }

    newOptions[optionIndex].values = [
      ...existingValues,
      { value, position: existingValues.length + 1 }
    ];

    setOptions(newOptions);
    setOptionValueInput('');
    setErrors({ ...errors, [`option_value_${optionIndex}`]: '' });
  };

  // Remove option value
  const handleRemoveOptionValue = (optionIndex: number, valueIndex: number) => {
    const newOptions = [...options];
    newOptions[optionIndex].values = newOptions[optionIndex].values
      .filter((_, i) => i !== valueIndex)
      .map((v, i) => ({ ...v, position: i + 1 }));
    setOptions(newOptions);
  };

  // Update variant option value selection
  const handleVariantOptionValueChange = (variantIndex: number, optionIndex: number, value: string) => {
    const newVariants = [...variants];
    const optionValues = newVariants[variantIndex].optionValues || [];
    optionValues[optionIndex] = value;
    newVariants[variantIndex].optionValues = optionValues;
    setVariants(newVariants);
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = 'Product name is required';
    }

    if (!description.trim()) {
      newErrors.description = 'Description is required';
    }

    // Validate options have values
    options.forEach((option, index) => {
      if (!option.values || option.values.length === 0) {
        newErrors[`option_values_${index}`] = `Add at least one value for ${option.name}`;
      }
    });

    variants.forEach((variant, index) => {
      if (!variant.sku.trim()) {
        newErrors[`variant_sku_${index}`] = 'SKU is required';
      }
      if (variant.price <= 0) {
        newErrors[`variant_price_${index}`] = 'Price must be greater than 0';
      }
      if (variant.inventoryQuantity < 0) {
        newErrors[`variant_inventory_${index}`] = 'Inventory cannot be negative';
      }

      // Validate variant option values if options exist
      if (options.length > 0) {
        const variantOptionValues = variant.optionValues || [];
        if (variantOptionValues.length !== options.length) {
          newErrors[`variant_options_${index}`] = 'Select all option values for this variant';
        }
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    const seoSlug =
      name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') || 'untitled-product';

    // Prepare options without values (backend might not need them in this format)
    const normalizedOptions = options.map((opt, i) => ({
      name: opt.name.trim(),
      position: opt.position,
      // Include values if your backend supports it
      values: opt.values.map(v => v.value)
    }));

    const normalizedVariants = variants.map((v) => ({
      sku: (v.sku ?? '').trim(),
      price: typeof v.price === 'number' ? v.price : 0,
      compareAtPrice: typeof v.compareAtPrice === 'number' ? v.compareAtPrice : null,
      currency: (v.currency ?? 'USD').trim() || 'USD',
      barcode: (v.barcode ?? '').trim(),
      weight: typeof v.weight === 'number' ? v.weight : null,
      isActive: !!v.isActive,
      inventoryQuantity: typeof v.inventoryQuantity === 'number' ? v.inventoryQuantity : 0,
      // Include option values for variant
      optionValues: v.optionValues || []
    }));

    const normalizedImages = images.map((img, i) => ({
      imageUrl: (img.imageUrl ?? '').trim(),
      altText: (img.altText ?? name).trim(),
      position: Number.isFinite(img.position) ? img.position : i + 1,
      isMain: i === 0 ? true : !!img.isMain,
    }));

    const completeProductData = {
      product: {
        name: name.trim(),
        description: description.trim(),
        seoTitle: seoTitle.trim() || name.trim(),
        seoDescription: seoDescription.trim() || description.trim(),
        seoKeywords: seoKeywords.trim(),
        seoSlug,
        isActive: !!isActive
      },
      options: normalizedOptions,
      variants: normalizedVariants,
      images: normalizedImages
    };

    try {
      await createMutation.mutateAsync(completeProductData);
      handleClose();
    } catch (error) {
      console.error('Failed to create product:', error);
      setErrors({ submit: 'Failed to create product. Please try again.' });
    }
  };

  const handleClose = () => {
    setName('');
    setDescription('');
    setSeoTitle('');
    setSeoDescription('');
    setSeoKeywords('');
    setIsActive(true);
    setVariants([{
      sku: '',
      price: 0,
      compareAtPrice: undefined,
      currency: 'USD',
      weight: undefined,
      barcode: '',
      inventoryQuantity: 0,
      isActive: true,
      optionValues: []
    }]);
    setImages([]);
    setImageUrl('');
    setImageAlt('');
    setOptions([]);
    setOptionName('');
    setOptionValueInput('');
    setEditingOptionIndex(null);
    setErrors({});
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Create New Product" size="xl">
      <div className="p-6 max-h-[80vh] overflow-y-auto">
        <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="space-y-6">
          {/* Basic Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Product Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.name ? 'border-red-500' : 'border-gray-300'
                    }`}
                  placeholder="Enter product name"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.description ? 'border-red-500' : 'border-gray-300'
                    }`}
                  placeholder="Enter product description"
                />
                {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 text-blue-600"
                />
                <label htmlFor="isActive" className="text-sm font-medium text-gray-700">
                  Active (Product visible to customers)
                </label>
              </div>
            </div>
          </div>

          {/* SEO Fields */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">SEO (Optional)</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">SEO Title</label>
                <input
                  type="text"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Leave empty to use product name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">SEO Description</label>
                <textarea
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Leave empty to use product description"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">SEO Keywords (comma-separated)</label>
                <input
                  type="text"
                  value={seoKeywords}
                  onChange={(e) => setSeoKeywords(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., wine, red wine, premium"
                />
              </div>
            </div>
          </div>

          {/* Product Options with Values */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Options</h3>
            {errors.options && <p className="text-red-500 text-sm mb-2">{errors.options}</p>}

            <div className="space-y-3">
              {/* Mode Switch */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm text-gray-700">Add option by:</span>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="optionMode"
                    value="select"
                    checked={optionMode === 'select'}
                    onChange={() => setOptionMode('select')}
                  />
                  <span className="text-sm text-gray-700">Choose</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="optionMode"
                    value="custom"
                    checked={optionMode === 'custom'}
                    onChange={() => setOptionMode('custom')}
                  />
                  <span className="text-sm text-gray-700">Custom</span>
                </label>
              </div>

              {/* Choose from common options */}
              {optionMode === 'select' && (
                <div className="flex gap-2">
                  <select
                    value={selectedOption}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {OPTION_TEMPLATES.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleAddOption}
                    disabled={!selectedOption}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add
                  </Button>
                </div>
              )}

              {/* Custom option input */}
              {optionMode === 'custom' && (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={optionName}
                    onChange={(e) => setOptionName(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter option name (e.g., Size, Color, Volume)"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddOption();
                      }
                    }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleAddOption}
                    disabled={!optionName.trim()}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add
                  </Button>
                </div>
              )}

              {/* Current options list with values */}
              {options.length > 0 && (
                <div className="space-y-3">
                  <p className="text-sm font-medium text-gray-700">Added Options:</p>
                  {options.map((option, optionIndex) => (
                    <div key={`${option.name}-${optionIndex}`} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-semibold text-gray-900">{option.name}</span>
                          <span className="text-xs text-gray-500">#{optionIndex + 1}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveOption(optionIndex)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Option Values */}
                      <div className="space-y-2">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={editingOptionIndex === optionIndex ? optionValueInput : ''}
                            onChange={(e) => {
                              setEditingOptionIndex(optionIndex);
                              setOptionValueInput(e.target.value);
                            }}
                            onFocus={() => setEditingOptionIndex(optionIndex)}
                            className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                            placeholder={`Add ${option.name} value (e.g., ${option.name === 'Size' ? 'Small, Medium, Large' : option.name === 'Color' ? 'Red, Blue, Green' : 'Value'})`}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleAddOptionValue(optionIndex);
                              }
                            }}
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => handleAddOptionValue(optionIndex)}
                            disabled={editingOptionIndex !== optionIndex || !optionValueInput.trim()}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        {errors[`option_value_${optionIndex}`] && (
                          <p className="text-red-500 text-xs">{errors[`option_value_${optionIndex}`]}</p>
                        )}
                        {errors[`option_values_${optionIndex}`] && (
                          <p className="text-red-500 text-xs">{errors[`option_values_${optionIndex}`]}</p>
                        )}

                        {/* Display option values */}
                        {option.values && option.values.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-2">
                            {option.values.map((val, valIndex) => (
                              <div
                                key={`${val.value}-${valIndex}`}
                                className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-gray-300 rounded-full text-sm"
                              >
                                <span>{val.value}</span>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveOptionValue(optionIndex, valIndex)}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Product Variants */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Product Variants *</h3>
              <Button type="button" variant="outline" size="sm" onClick={handleAddVariant}>
                <Plus className="h-4 w-4 mr-1" />
                Add Variant
              </Button>
            </div>
            <div className="space-y-4">
              {variants.map((variant, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-700">Variant {index + 1}</span>
                    {variants.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveVariant(index)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {/* Option Values Selection for Variant */}
                  {options.length > 0 && (
                    <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded">
                      <p className="text-xs font-medium text-blue-900 mb-2">Select option values for this variant:</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                        {options.map((option, optionIndex) => (
                          <div key={optionIndex}>
                            <label className="block text-xs font-medium text-gray-700 mb-1">{option.name}</label>
                            <select
                              value={variant.optionValues?.[optionIndex] || ''}
                              onChange={(e) => handleVariantOptionValueChange(index, optionIndex, e.target.value)}
                              className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="">Select {option.name}</option>
                              {option.values.map((val, valIndex) => (
                                <option key={valIndex} value={val.value}>{val.value}</option>
                              ))}
                            </select>
                          </div>
                        ))}
                      </div>
                      {errors[`variant_options_${index}`] && (
                        <p className="text-red-500 text-xs mt-2">{errors[`variant_options_${index}`]}</p>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">SKU *</label>
                      <input
                        type="text"
                        value={variant.sku}
                        onChange={(e) => handleVariantChange(index, 'sku', e.target.value)}
                        className={`w-full px-2 py-1.5 text-sm border rounded focus:ring-2 focus:ring-blue-500 ${errors[`variant_sku_${index}`] ? 'border-red-500' : 'border-gray-300'
                          }`}
                        placeholder="SKU-001"
                      />
                      {errors[`variant_sku_${index}`] && (
                        <p className="text-red-500 text-xs mt-1">{errors[`variant_sku_${index}`]}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Price * ($)</label>
                      <input
                        type="number"
                        step="0.01"
                        value={variant.price}
                        onChange={(e) => handleVariantChange(index, 'price', parseFloat(e.target.value) || 0)}
                        className={`w-full px-2 py-1.5 text-sm border rounded focus:ring-2 focus:ring-blue-500 ${errors[`variant_price_${index}`] ? 'border-red-500' : 'border-gray-300'
                          }`}
                        placeholder="0.00"
                      />
                      {errors[`variant_price_${index}`] && (
                        <p className="text-red-500 text-xs mt-1">{errors[`variant_price_${index}`]}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Compare Price ($)</label>
                      <input
                        type="number"
                        step="0.01"
                        value={variant.compareAtPrice || ''}
                        onChange={(e) => handleVariantChange(index, 'compareAtPrice', parseFloat(e.target.value) || undefined)}
                        className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                        placeholder="0.00"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Inventory *</label>
                      <input
                        type="number"
                        value={variant.inventoryQuantity}
                        onChange={(e) => handleVariantChange(index, 'inventoryQuantity', parseInt(e.target.value) || 0)}
                        className={`w-full px-2 py-1.5 text-sm border rounded focus:ring-2 focus:ring-blue-500 ${errors[`variant_inventory_${index}`] ? 'border-red-500' : 'border-gray-300'
                          }`}
                        placeholder="0"
                      />
                      {errors[`variant_inventory_${index}`] && (
                        <p className="text-red-500 text-xs mt-1">{errors[`variant_inventory_${index}`]}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Weight (kg)</label>
                      <input
                        type="number"
                        step="0.01"
                        value={variant.weight || ''}
                        onChange={(e) => handleVariantChange(index, 'weight', parseFloat(e.target.value) || undefined)}
                        className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                        placeholder="0.0"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Barcode</label>
                      <input
                        type="text"
                        value={variant.barcode || ''}
                        onChange={(e) => handleVariantChange(index, 'barcode', e.target.value)}
                        className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                        placeholder="Optional"
                      />
                    </div>

                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id={`variant-active-${index}`}
                        checked={variant.isActive}
                        onChange={(e) => handleVariantChange(index, 'isActive', e.target.checked)}
                        className="w-4 h-4 text-blue-600"
                      />
                      <label htmlFor={`variant-active-${index}`} className="ml-2 text-xs font-medium text-gray-700">
                        Active Variant
                      </label>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Product Images */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Images (Optional)</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Image URL"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddImage();
                    }
                  }}
                />
                <input
                  type="text"
                  value={imageAlt}
                  onChange={(e) => setImageAlt(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Alt text (optional)"
                />
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={handleAddImage}
                disabled={!imageUrl.trim()}
                className="w-full"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Image
              </Button>

              {images.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">Added Images:</p>
                  {images.map((img, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded border border-gray-200">
                      <img
                        src={img.imageUrl}
                        alt={img.altText}
                        className="w-12 h-12 object-cover rounded"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://via.placeholder.com/48?text=Invalid';
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-700 truncate">{img.imageUrl}</p>
                        <p className="text-xs text-gray-500">
                          {img.isMain && <span className="text-blue-600 font-medium">Main Image</span>}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(index)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <p className="text-xs text-gray-500">First image will be set as the main product image.</p>
            </div>
          </div>

          {/* Submit Error */}
          {errors.submit && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{errors.submit}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="flex items-center gap-2"
              disabled={createMutation.isPending}
            >
              <X className="h-4 w-4" />
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex items-center gap-2"
              disabled={createMutation.isPending}
            >
              <Save className="h-4 w-4" />
              {createMutation.isPending ? 'Creating...' : 'Create Product'}
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  );
}
