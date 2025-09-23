import React from 'react';
import { Facebook, Twitter, Github, Instagram, Linkedin } from 'lucide-react';

interface FooterLink {
  name: string;
  href: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

const Footer: React.FC = () => {
  const footerSections: FooterSection[] = [
    {
      title: 'Company',
      links: [
        { name: 'About', href: '#' },
        { name: 'Careers', href: '#' },
        { name: 'Brand Center', href: '#' },
        { name: 'Blog', href: '#' },
      ],
    },
    {
      title: 'Help Center',
      links: [
        { name: 'Discord', href: '#' },
        { name: 'Twitter', href: '#' },
        { name: 'Facebook', href: '#' },
        { name: 'Contact Us', href: '#' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', href: '#' },
        { name: 'Licensing', href: '#' },
        { name: 'Terms & Conditions', href: '#' },
      ],
    },
    {
      title: 'Download',
      links: [
        { name: 'iOS', href: '#' },
        { name: 'Android', href: '#' },
        { name: 'Windows', href: '#' },
        { name: 'MacOS', href: '#' },
      ],
    },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-white dark:bg-gray-900">
      <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
        <div className="md:flex md:justify-between">
          <div className="mb-6 md:mb-0">
            <a href="#" className="flex items-center">
              <img src="https://flowbite.com/docs/images/logo.svg" className="me-3 h-8" alt="FlowBite Logo" />
              <span className="self-center whitespace-nowrap text-2xl font-semibold dark:text-white">Flowbite</span>
            </a>
            <p className="mt-4 max-w-xs text-gray-500 dark:text-gray-400">
              Making the world a better place through constructing elegant hierarchies.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerSections.map((section) => (
              <div key={section.title}>
                <h2 className="mb-6 text-sm font-semibold uppercase text-gray-900 dark:text-white">
                  {section.title}
                </h2>
                <ul className="font-medium text-gray-500 dark:text-gray-400">
                  {section.links.map((link) => (
                    <li key={link.name} className="mb-4">
                      <a href={link.href} className="hover:underline">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        
        <hr className="my-6 border-gray-200 sm:mx-auto lg:my-8 dark:border-gray-700" />
        
        <div className="sm:flex sm:items-center sm:justify-between">
          <span className="text-sm text-gray-500 sm:text-center dark:text-gray-400">
            © 2024 <a href="#" className="hover:underline">Flowbite™</a>. All Rights Reserved.
          </span>
          
          <div className="mt-4 flex space-x-5 sm:mt-0 sm:justify-center">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="text-gray-500 hover:text-gray-900 dark:hover:text-white"
                aria-label={social.label}
              >
                <social.icon className="h-4 w-4" />
                <span className="sr-only">{social.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
