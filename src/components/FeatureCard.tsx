import React from 'react';

interface Feature {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface FeatureCardProps {
  feature: Feature;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ feature }) => {
  return (
    <div>
      <div className="bg-primary-100 dark:bg-primary-900 mb-4 flex h-10 w-10 items-center justify-center rounded-full lg:h-12 lg:w-12">
        {feature.icon}
      </div>
      <h3 className="mb-2 text-xl font-bold dark:text-white">{feature.title}</h3>
      <p className="text-gray-500 dark:text-gray-400">{feature.description}</p>
    </div>
  );
};

export default FeatureCard;
