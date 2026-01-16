'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export interface PropertyFiltersProps {
  onFilterChange: (filters: PropertyFilterState) => void;
}

export interface PropertyFilterState {
  type: 'all' | 'sale' | 'rent';
  propertyType: 'all' | string;
  bedrooms: 'all' | string;
  priceRange: 'all' | string;
}

export function PropertyFilters({ onFilterChange }: PropertyFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<PropertyFilterState>({
    type: 'all',
    propertyType: 'all',
    bedrooms: 'all',
    priceRange: 'all',
  });

  const handleFilterChange = (key: keyof PropertyFilterState, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const resetFilters = () => {
    const resetFilters: PropertyFilterState = {
      type: 'all',
      propertyType: 'all',
      bedrooms: 'all',
      priceRange: 'all',
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  const hasActiveFilters = Object.values(filters).some((value) => value !== 'all');

  return (
    <div className="mb-8">
      {/* Filter Toggle Button - Mobile */}
      <div className="lg:hidden mb-4">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          variant="outline"
          className="w-full justify-between"
        >
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            <span>Filters</span>
            {hasActiveFilters && (
              <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                Active
              </span>
            )}
          </div>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          />
        </Button>
      </div>

      {/* Filters Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mb-4"
          >
            <FilterContent
              filters={filters}
              onFilterChange={handleFilterChange}
              onReset={resetFilters}
              hasActiveFilters={hasActiveFilters}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Filters - Always Visible */}
      <div className="hidden lg:block">
        <FilterContent
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={resetFilters}
          hasActiveFilters={hasActiveFilters}
        />
      </div>
    </div>
  );
}

function FilterContent({
  filters,
  onFilterChange,
  onReset,
  hasActiveFilters,
}: {
  filters: PropertyFilterState;
  onFilterChange: (key: keyof PropertyFilterState, value: string) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Filter Properties
          </h3>
        </div>
        {hasActiveFilters && (
          <Button
            onClick={onReset}
            variant="ghost"
            size="sm"
            className="text-blue-600 hover:text-blue-700"
          >
            <X className="w-4 h-4 mr-1" />
            Reset
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Type Filter */}
        <div className="space-y-2">
          <Label htmlFor="type" className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Property Type
          </Label>
          <Select
            value={filters.type}
            onValueChange={(value) => onFilterChange('type', value)}
          >
            <SelectTrigger id="type">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="sale">For Sale</SelectItem>
              <SelectItem value="rent">For Rent</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Property Category Filter */}
        <div className="space-y-2">
          <Label htmlFor="propertyType" className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Category
          </Label>
          <Select
            value={filters.propertyType}
            onValueChange={(value) => onFilterChange('propertyType', value)}
          >
            <SelectTrigger id="propertyType">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Single Family">Single Family</SelectItem>
              <SelectItem value="Condo">Condo</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Bedrooms Filter */}
        <div className="space-y-2">
          <Label htmlFor="bedrooms" className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Bedrooms
          </Label>
          <Select
            value={filters.bedrooms}
            onValueChange={(value) => onFilterChange('bedrooms', value)}
          >
            <SelectTrigger id="bedrooms">
              <SelectValue placeholder="Any" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any</SelectItem>
              <SelectItem value="1">1+</SelectItem>
              <SelectItem value="2">2+</SelectItem>
              <SelectItem value="3">3+</SelectItem>
              <SelectItem value="4">4+</SelectItem>
              <SelectItem value="5">5+</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Price Range Filter */}
        <div className="space-y-2">
          <Label htmlFor="priceRange" className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Price Range
          </Label>
          <Select
            value={filters.priceRange}
            onValueChange={(value) => onFilterChange('priceRange', value)}
          >
            <SelectTrigger id="priceRange">
              <SelectValue placeholder="Any Price" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any Price</SelectItem>
              <SelectItem value="0-500000">Under $500K</SelectItem>
              <SelectItem value="500000-1000000">$500K - $1M</SelectItem>
              <SelectItem value="1000000-2000000">$1M - $2M</SelectItem>
              <SelectItem value="2000000-999999999">$2M+</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}
