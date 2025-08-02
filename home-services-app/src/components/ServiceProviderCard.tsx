import React from 'react';
import { ServiceProvider } from '../types';
import { Star, MapPin, Clock, Phone, Mail, CheckCircle, AlertCircle } from 'lucide-react';

interface ServiceProviderCardProps {
  provider: ServiceProvider;
  onContact: (provider: ServiceProvider) => void;
}

const ServiceProviderCard: React.FC<ServiceProviderCardProps> = ({ provider, onContact }) => {
  const getServiceTypeIcon = (serviceType: string) => {
    const icons: { [key: string]: string } = {
      electrician: '⚡',
      plumber: '🔧',
      hvac: '❄️',
      carpenter: '🔨',
      painter: '🎨',
      handyman: '🛠️',
      roofer: '🏠',
      locksmith: '🔑',
      'appliance-repair': '🔌',
      cleaning: '🧽'
    };
    return icons[serviceType] || '🏠';
  };

  const formatServiceType = (serviceType: string) => {
    return serviceType.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(
        <div key="half" className="relative">
          <Star className="w-4 h-4 text-gray-300" />
          <div className="absolute top-0 left-0 w-1/2 overflow-hidden">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          </div>
        </div>
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />);
    }

    return stars;
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 border border-gray-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <img
              src={provider.profileImage}
              alt={provider.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            {provider.verificationStatus === 'verified' && (
              <CheckCircle className="absolute -bottom-1 -right-1 w-5 h-5 text-green-500 bg-white rounded-full" />
            )}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{provider.name}</h3>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span className="text-lg">{getServiceTypeIcon(provider.serviceType)}</span>
              <span>{formatServiceType(provider.serviceType)}</span>
              <span>•</span>
              <span>{provider.age} years old</span>
            </div>
          </div>
        </div>
        
        {/* Availability indicator */}
        <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
          provider.availability 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          <div className={`w-2 h-2 rounded-full ${
            provider.availability ? 'bg-green-500' : 'bg-red-500'
          }`} />
          <span>{provider.availability ? 'Available' : 'Busy'}</span>
        </div>
      </div>

      {/* Rating and Experience */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            {renderStars(provider.rate)}
          </div>
          <span className="text-sm font-medium text-gray-700">{provider.rate}</span>
          <span className="text-sm text-gray-500">({provider.reviews.length} reviews)</span>
        </div>
        
        <div className="flex items-center space-x-1 text-sm text-gray-600">
          <Clock className="w-4 h-4" />
          <span>{provider.experience} years exp.</span>
        </div>
      </div>

      {/* Location and Price */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-1 text-sm text-gray-600">
          <MapPin className="w-4 h-4" />
          <span>{provider.location}</span>
        </div>
        
        <div className="text-right">
          <div className="text-2xl font-bold text-blue-600">${provider.pricePerHour}</div>
          <div className="text-sm text-gray-500">per hour</div>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-700 text-sm mb-4 line-clamp-2">{provider.description}</p>

      {/* Specialties */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {provider.specialties.slice(0, 3).map((specialty, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
            >
              {specialty}
            </span>
          ))}
          {provider.specialties.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
              +{provider.specialties.length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Contact Button */}
      <button
        onClick={() => onContact(provider)}
        disabled={!provider.availability}
        className={`w-full py-3 px-4 rounded-lg font-medium transition-colors duration-200 ${
          provider.availability
            ? 'bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        {provider.availability ? 'Contact Now' : 'Currently Unavailable'}
      </button>
    </div>
  );
};

export default ServiceProviderCard;