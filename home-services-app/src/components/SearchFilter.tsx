import React from 'react';
import { Search, Filter, MapPin, DollarSign, Star } from 'lucide-react';
import { ServiceType, FilterOptions } from '../types';

interface SearchFilterProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const SearchFilter: React.FC<SearchFilterProps> = ({
  filters,
  onFiltersChange,
  searchQuery,
  onSearchChange
}) => {
  const serviceTypes: { value: ServiceType | 'all'; label: string; icon: string }[] = [
    { value: 'all', label: 'All Services', icon: '🏠' },
    { value: 'electrician', label: 'Electrician', icon: '⚡' },
    { value: 'plumber', label: 'Plumber', icon: '🔧' },
    { value: 'hvac', label: 'HVAC', icon: '❄️' },
    { value: 'carpenter', label: 'Carpenter', icon: '🔨' },
    { value: 'painter', label: 'Painter', icon: '🎨' },
    { value: 'handyman', label: 'Handyman', icon: '🛠️' },
    { value: 'roofer', label: 'Roofer', icon: '🏠' },
    { value: 'locksmith', label: 'Locksmith', icon: '🔑' },
    { value: 'appliance-repair', label: 'Appliance Repair', icon: '🔌' },
    { value: 'cleaning', label: 'Cleaning', icon: '🧽' }
  ];

  const locations = [
    'All Locations',
    'Downtown',
    'Midtown',
    'Uptown',
    'Eastside',
    'Westside',
    'Suburbs'
  ];

  const handleFilterChange = (key: keyof FilterOptions, value: any) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search for service providers..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Service Type Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Filter className="inline w-4 h-4 mr-1" />
            Service Type
          </label>
          <select
            value={filters.serviceType}
            onChange={(e) => handleFilterChange('serviceType', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {serviceTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.icon} {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* Location Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <MapPin className="inline w-4 h-4 mr-1" />
            Location
          </label>
          <select
            value={filters.location}
            onChange={(e) => handleFilterChange('location', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        {/* Rating Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Star className="inline w-4 h-4 mr-1" />
            Minimum Rating
          </label>
          <select
            value={filters.minRate}
            onChange={(e) => handleFilterChange('minRate', parseFloat(e.target.value))}
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value={0}>Any Rating</option>
            <option value={3}>3+ Stars</option>
            <option value={4}>4+ Stars</option>
            <option value={4.5}>4.5+ Stars</option>
          </select>
        </div>

        {/* Price Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <DollarSign className="inline w-4 h-4 mr-1" />
            Max Price/Hour
          </label>
          <select
            value={filters.maxPrice}
            onChange={(e) => handleFilterChange('maxPrice', parseInt(e.target.value))}
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value={1000}>Any Price</option>
            <option value={50}>Under $50</option>
            <option value={75}>Under $75</option>
            <option value={100}>Under $100</option>
          </select>
        </div>
      </div>

      {/* Additional Filters */}
      <div className="mt-4 flex items-center space-x-4">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={filters.availableOnly}
            onChange={(e) => handleFilterChange('availableOnly', e.target.checked)}
            className="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="text-sm text-gray-700">Available only</span>
        </label>

        {/* Clear Filters */}
        <button
          onClick={() => {
            onFiltersChange({
              serviceType: 'all',
              location: 'All Locations',
              minRate: 0,
              maxPrice: 1000,
              availableOnly: false
            });
            onSearchChange('');
          }}
          className="text-sm text-blue-600 hover:text-blue-800 underline"
        >
          Clear all filters
        </button>
      </div>
    </div>
  );
};

export default SearchFilter;