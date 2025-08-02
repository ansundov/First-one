import React, { useState, useMemo } from 'react';
import { ServiceProvider, FilterOptions } from '../types';
import ServiceProviderCard from './ServiceProviderCard';
import SearchFilter from './SearchFilter';
import { ArrowUpDown, Users } from 'lucide-react';

interface ServiceProviderListProps {
  providers: ServiceProvider[];
}

type SortOption = 'rating' | 'price-low' | 'price-high' | 'experience' | 'name';

const ServiceProviderList: React.FC<ServiceProviderListProps> = ({ providers }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({
    serviceType: 'all',
    location: 'All Locations',
    minRate: 0,
    maxPrice: 1000,
    availableOnly: false
  });
  const [sortBy, setSortBy] = useState<SortOption>('rating');

  const filteredAndSortedProviders = useMemo(() => {
    let filtered = providers.filter(provider => {
      // Search query filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch = 
          provider.name.toLowerCase().includes(query) ||
          provider.serviceType.toLowerCase().includes(query) ||
          provider.specialties.some(specialty => specialty.toLowerCase().includes(query)) ||
          provider.location.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // Service type filter
      if (filters.serviceType !== 'all' && provider.serviceType !== filters.serviceType) {
        return false;
      }

      // Location filter
      if (filters.location !== 'All Locations' && provider.location !== filters.location) {
        return false;
      }

      // Rating filter
      if (provider.rate < filters.minRate) {
        return false;
      }

      // Price filter
      if (provider.pricePerHour > filters.maxPrice) {
        return false;
      }

      // Availability filter
      if (filters.availableOnly && !provider.availability) {
        return false;
      }

      return true;
    });

    // Sort the filtered results
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rate - a.rate;
        case 'price-low':
          return a.pricePerHour - b.pricePerHour;
        case 'price-high':
          return b.pricePerHour - a.pricePerHour;
        case 'experience':
          return b.experience - a.experience;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return filtered;
  }, [providers, searchQuery, filters, sortBy]);

  const handleContact = (provider: ServiceProvider) => {
    // In a real app, this would open a contact modal or navigate to a contact page
    alert(`Contacting ${provider.name}\nPhone: ${provider.phone}\nEmail: ${provider.email}`);
  };

  const getSortLabel = (option: SortOption) => {
    const labels = {
      'rating': 'Highest Rating',
      'price-low': 'Price: Low to High',
      'price-high': 'Price: High to Low',
      'experience': 'Most Experience',
      'name': 'Name A-Z'
    };
    return labels[option];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Find Home Service Professionals
          </h1>
          <p className="text-lg text-gray-600">
            Connect with verified electricians, plumbers, and other home workers in your area
          </p>
        </div>

        {/* Search and Filters */}
        <SearchFilter
          filters={filters}
          onFiltersChange={setFilters}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2 text-gray-600">
            <Users className="w-5 h-5" />
            <span>{filteredAndSortedProviders.length} service providers found</span>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center space-x-2">
            <ArrowUpDown className="w-4 h-4 text-gray-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="rating">Highest Rating</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="experience">Most Experience</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>

        {/* Results Grid */}
        {filteredAndSortedProviders.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedProviders.map(provider => (
              <ServiceProviderCard
                key={provider.id}
                provider={provider}
                onContact={handleContact}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No service providers found</h3>
            <p className="text-gray-500 mb-4">
              Try adjusting your search criteria or filters to find more results.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setFilters({
                  serviceType: 'all',
                  location: 'All Locations',
                  minRate: 0,
                  maxPrice: 1000,
                  availableOnly: false
                });
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ServiceProviderList;