import React from 'react';
import { BarChart3, Shield, Zap, DollarSign, Layout, Settings } from 'lucide-react';
import FeatureCard from './FeatureCard';

const Features: React.FC = () => {
  const features = [
    {
      id: 1,
      title: 'Marketing',
      description: 'Plan it, create it, launch it. Collaborate seamlessly with all the organization and hit your marketing goals every month with our marketing plan.',
      icon: <BarChart3 className="text-primary-600 dark:text-primary-300 h-5 w-5 lg:h-6 lg:w-6" />,
    },
    {
      id: 2,
      title: 'Legal',
      description: 'Protect your organization, devices and stay compliant with our structured workflows and custom permissions made for you.',
      icon: <Shield className="text-primary-600 dark:text-primary-300 h-5 w-5 lg:h-6 lg:w-6" />,
    },
    {
      id: 3,
      title: 'Business Automation',
      description: 'Auto-assign tasks, send Slack messages, and much more. Now power up with hundreds of new templates to help you get started.',
      icon: <Zap className="text-primary-600 dark:text-primary-300 h-5 w-5 lg:h-6 lg:w-6" />,
    },
    {
      id: 4,
      title: 'Finance',
      description: 'Audit-proof software built for critical financial operations like month-end close and quarterly budgeting.',
      icon: <DollarSign className="text-primary-600 dark:text-primary-300 h-5 w-5 lg:h-6 lg:w-6" />,
    },
    {
      id: 5,
      title: 'Enterprise Design',
      description: 'Craft beautiful, delightful experiences for both marketing and product with real cross-company collaboration.',
      icon: <Layout className="text-primary-600 dark:text-primary-300 h-5 w-5 lg:h-6 lg:w-6" />,
    },
    {
      id: 6,
      title: 'Operations',
      description: 'Keep your company\'s lights on with customizable, iterative, and structured workflows built for all efficient teams and individual.',
      icon: <Settings className="text-primary-600 dark:text-primary-300 h-5 w-5 lg:h-6 lg:w-6" />,
    },
  ];

  return (
    <section className="bg-white dark:bg-gray-900">
      <div className="mx-auto max-w-screen-xl px-4 py-8 sm:py-16 lg:px-6">
        <div className="mb-8 max-w-screen-md lg:mb-16">
          <h2 className="mb-4 text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Designed for business teams like yours
          </h2>
          <p className="text-gray-500 sm:text-xl dark:text-gray-400">
            Here at Flowbite we focus on markets where technology, innovation, and
            capital can unlock long-term value and drive economic growth.
          </p>
        </div>
        <div className="space-y-8 md:grid md:grid-cols-2 md:gap-12 md:space-y-0 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
