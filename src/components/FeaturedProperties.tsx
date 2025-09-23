import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Bed, Bath, Square } from 'lucide-react';

interface Property {
  id: number;
  title: string;
  price: string;
  address: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
}

const FeaturedProperties: React.FC = () => {
  const featuredProperties: Property[] = [
    {
      id: 1,
      title: 'Modern Downtown Loft',
      price: '$650,000',
      address: '123 Urban St, New York, NY',
      beds: 2,
      baths: 2,
      sqft: 1500,
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400'
    },
    {
      id: 2,
      title: 'Suburban Family Home',
      price: '$850,000',
      address: '456 Green Ave, Austin, TX',
      beds: 4,
      baths: 3,
      sqft: 2800,
      image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=400'
    },
    {
      id: 3,
      title: 'Luxury Beachfront Condo',
      price: '$1,200,000',
      address: '789 Ocean Dr, Miami, FL',
      beds: 3,
      baths: 2.5,
      sqft: 2200,
      image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=400'
    }
  ];

  return (
    <section className="py-16 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Properties
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Handpicked selections of our finest properties
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {featuredProperties.map((property) => (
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

                <Link
                  to="/properties"
                  className="block w-full mt-4 bg-blue-600 text-white text-center py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/properties"
            className="inline-flex items-center bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            View All Properties
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
