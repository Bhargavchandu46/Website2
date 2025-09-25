import React from 'react';
import { motion } from 'framer-motion';
import { Calculator, Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const Footer = () => {
  const handleLinkClick = (link) => {
    toast({
      title: `${link} Link`,
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const handleSocialClick = (platform) => {
    toast({
      title: `${platform} Social`,
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  return (
    <footer className="bg-gradient-to-r from-slate-900 to-blue-900 py-16 px-6">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center space-x-2">
              <Calculator className="h-8 w-8 text-blue-400" />
              <span className="text-2xl font-bold gradient-text">TaxPro Solutions</span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Your trusted partner for professional tax filing services. Maximizing refunds and minimizing stress since 2008.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Facebook, name: 'Facebook' },
                { icon: Twitter, name: 'Twitter' },
                { icon: Linkedin, name: 'LinkedIn' },
                { icon: Instagram, name: 'Instagram' }
              ].map((social) => (
                <motion.button
                  key={social.name}
                  whileHover={{ scale: 1.2, y: -2 }}
                  onClick={() => handleSocialClick(social.name)}
                  className="bg-white/10 p-3 rounded-full hover:bg-blue-500 transition-colors"
                >
                  <social.icon className="h-5 w-5 text-white" />
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-white mb-6">Services</h3>
            <ul className="space-y-3">
              {[
                'Individual Tax Filing',
                'Business Tax Services',
                'Family Tax Planning',
                'Investment Tax Help',
                'Tax Amendment',
                'Audit Protection'
              ].map((service) => (
                <li key={service}>
                  <button
                    onClick={() => handleLinkClick(service)}
                    className="text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                'About Us',
                'Tax Calculator',
                'Resources',
                'Blog',
                'FAQ',
                'Privacy Policy'
              ].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => handleLinkClick(link)}
                    className="text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-white mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300">(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300">info@taxprosolutions.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-400 mt-1" />
                <span className="text-gray-300">
                  123 Business Ave, Suite 100<br />
                  Downtown Financial District<br />
                  City, State 12345
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="border-t border-white/20 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-center md:text-left">
              © 2024 TaxPro Solutions. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <button
                onClick={() => handleLinkClick('Terms of Service')}
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                Terms of Service
              </button>
              <button
                onClick={() => handleLinkClick('Privacy Policy')}
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                Privacy Policy
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;