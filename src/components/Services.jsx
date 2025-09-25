import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Users, Building, Calculator, TrendingUp, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const Services = () => {
  const handleServiceClick = (service) => {
    toast({
      title: `${service} Service`,
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const services = [
    {
      icon: FileText,
      title: "Individual Tax Filing",
      description: "Complete tax preparation for individuals with personalized attention to maximize your refund.",
      price: "Starting at $99",
      features: ["Form 1040", "Deduction optimization", "E-filing included", "Audit support"]
    },
    {
      icon: Building,
      title: "Business Tax Services",
      description: "Comprehensive tax solutions for small businesses, corporations, and partnerships.",
      price: "Starting at $299",
      features: ["Business returns", "Quarterly filings", "Tax planning", "Bookkeeping support"]
    },
    {
      icon: Users,
      title: "Family Tax Planning",
      description: "Specialized tax strategies for families with multiple income sources and dependents.",
      price: "Starting at $199",
      features: ["Multi-state returns", "Child tax credits", "Education credits", "Family planning"]
    },
    {
      icon: TrendingUp,
      title: "Investment Tax Help",
      description: "Expert guidance on capital gains, losses, and investment-related tax implications.",
      price: "Starting at $149",
      features: ["Capital gains/losses", "Dividend reporting", "Crypto taxes", "Portfolio analysis"]
    },
    {
      icon: Calculator,
      title: "Tax Amendment",
      description: "Correct and amend previous tax returns to ensure accuracy and compliance.",
      price: "Starting at $179",
      features: ["Form 1040X", "Error correction", "Refund recovery", "IRS communication"]
    },
    {
      icon: Shield,
      title: "Audit Protection",
      description: "Complete audit defense and representation before the IRS with expert support.",
      price: "Starting at $499",
      features: ["IRS representation", "Document preparation", "Audit defense", "Resolution support"]
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive tax solutions tailored to your unique needs. From simple returns to complex business filings.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="glass-effect rounded-2xl p-8 hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-3 rounded-full mr-4">
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{service.title}</h3>
                  <p className="text-blue-400 font-semibold">{service.price}</p>
                </div>
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>
              
              <ul className="space-y-2 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-300">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Button
                onClick={() => handleServiceClick(service.title)}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 rounded-full"
              >
                Choose This Service
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;