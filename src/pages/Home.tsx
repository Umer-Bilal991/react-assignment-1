import React from 'react';
import { Link } from 'react-router-dom';
import { Search, HomeIcon, TrendingUp, Shield } from 'lucide-react';
import FeaturedProperties from '../components/FeaturedProperties';

const Home: React.FC = () => {
  const features = [
    {
      icon: Search,
      title: 'Find Your Dream Home',
      description: 'Browse thousands of properties with detailed information and virtual tours.'
    },
    {
      icon: HomeIcon,
      title: 'Expert Agents',
      description: 'Our experienced agents will guide you through every step of the process.'
    },
    {
      icon: TrendingUp,
      title: 'Market Insights',
      description: 'Get the latest market trends and pricing information.'
    },
    {
      icon: Shield,
      title: 'Secure Transactions',
      description: 'Safe and transparent property transactions with legal support.'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Find Your Perfect Home
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Discover the best properties in your desired location with EliteEstates
            </p>
            <Link
              to="/properties"
              className="inline-flex items-center bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <Search className="mr-2 h-5 w-5" />
              Browse Properties
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose EliteEstates?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              We make real estate simple, transparent, and rewarding
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center p-6 bg-white dark:bg-gray-700 rounded-lg shadow-lg">
                  <div className="bg-blue-100 dark:bg-blue-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-blue-600 dark:text-blue-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <FeaturedProperties />

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Find Your Dream Home?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Contact our experts today and start your journey
          </p>
          <div className="space-x-4">
            <Link
              to="/contact"
              className="inline-flex items-center bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Get In Touch
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
