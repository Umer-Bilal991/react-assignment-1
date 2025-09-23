import React, { useState } from 'react';
import { Search, Filter, Home, MapPin, Bed, Bath, Square } from 'lucide-react';

interface Property {
  id: number;
  title: string;
  price: string;
  address: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  type: 'house' | 'apartment' | 'villa';
}

const Properties: React.FC = () => {
  const [filter, setFilter] = useState('all');

  const properties: Property[] = [
    {
      id: 1,
      title: 'Modern Family Home',
      price: '$750,000',
      address: '123 Main St, San Francisco, CA',
      beds: 4,
      baths: 3,
      sqft: 2500,
      image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=400',
      type: 'house'
    },
    {
      id: 2,
      title: 'Luxury Apartment',
      price: '$450,000',
      address: '456 Downtown Ave, New York, NY',
      beds: 2,
      baths: 2,
      sqft: 1200,
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400',
      type: 'apartment'
    },
    {
      id: 3,
      title: 'Beachfront Villa',
      price: '$1,200,000',
      address: '789 Ocean Dr, Miami, FL',
      beds: 5,
      baths: 4,
      sqft: 3500,
      image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=400',
      type: 'villa'
    },
    {
      id: 4,
      title: 'City Townhouse',
      price: '$550,000',
      address: '321 Urban St, Chicago, IL',
      beds: 3,
      baths: 2.5,
      sqft: 1800,
      image: 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=400',
      type: 'house'
    },
    {
      id: 5,
      title: 'Studio Apartment',
      price: '$300,000',
      address: '654 City Rd, Boston, MA',
      beds: 1,
      baths: 1,
      sqft: 800,
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400',
      type: 'apartment'
    },
    {
      id: 6,
      title: 'Mountain Retreat',
      price: '$900,000',
      address: '987 Mountain View, Denver, CO',
      beds: 4,
      baths: 3,
      sqft: 2800,
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400',
      type: 'villa'
    }
  ];

  const filteredProperties = filter === 'all' 
    ? properties 
    : properties.filter(prop => prop.type === filter);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Properties
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Discover your perfect home from our curated collection
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-full font-semibold transition-colors ${
              filter === 'all' 
                ? 'bg-blue-600 text-white' 
                : 'bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300'
            }`}
          >
            All Properties
          </button>
          <button
            onClick={() => setFilter('house')}
            className={`px-6 py-2 rounded-full font-semibold transition-colors ${
              filter === 'house' 
                ? 'bg-blue-600 text-white' 
                : 'bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300'
            }`}
          >
            Houses
          </button>
          <button
            onClick={() => setFilter('apartment')}
            className={`px-6 py-2 rounded-full font-semibold transition-colors ${
              filter === 'apartment' 
                ? 'bg-blue-600 text-white' 
                : 'bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300'
            }`}
          >
            Apartments
          </button>
          <button
            onClick={() => setFilter('villa')}
            className={`px-6 py-2 rounded-full font-semibold transition-colors ${
              filter === 'villa' 
                ? 'bg-blue-600 text-white' 
                : 'bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300'
            }`}
          >
            Villas
          </button>
        </div>

        {/* Properties Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <div key={property.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <img 
                src={property.image} 
                alt={property.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {property.title}
                  </h3>
                  <span className="text-2xl font-bold text-blue-600">{property.price}</span>
                </div>
                
                <div className="flex items-center text-gray-600 dark:text-gray-300 mb-4">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm">{property.address}</span>
                </div>

                <div className="flex justify-between border-t border-gray-200 dark:border-gray-700 pt-4">
                  <div className="flex items-center">
                    <Bed className="h-4 w-4 mr-1 text-gray-600 dark:text-gray-300" />
                    <span className="text-sm">{property.beds} beds</span>
                  </div>
                  <div className="flex items-center">
                    <Bath className="h-4 w-4 mr-1 text-gray-600 dark:text-gray-300" />
                    <span className="text-sm">{property.baths} baths</span>
                  </div>
                  <div className="flex items-center">
                    <Square className="h-4 w-4 mr-1 text-gray-600 dark:text-gray-300" />
                    <span className="text-sm">{property.sqft} sqft</span>
                  </div>
                </div>

                <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Properties;
