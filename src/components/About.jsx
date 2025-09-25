import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Clock, Star } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, number: "10,000+", label: "Happy Clients" },
    { icon: Clock, number: "15+", label: "Years Experience" },
    { icon: Award, number: "98%", label: "Accuracy Rate" },
    { icon: Star, number: "4.9/5", label: "Client Rating" }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-r from-slate-800/50 to-blue-900/50">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              className="w-full h-auto rounded-2xl shadow-2xl"
              alt="Tax professionals team working together"
             src="https://images.unsplash.com/photo-1531497684310-0f15276c39ab" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Why Choose <span className="gradient-text">TaxPro Solutions</span>?
              </h2>
              <p className="text-xl text-gray-300 leading-relaxed mb-8">
                With over 15 years of experience, our certified tax professionals are dedicated to maximizing your refunds while ensuring complete compliance with tax regulations.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-green-500 p-2 rounded-full mt-1">
                  <Award className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Certified Professionals</h3>
                  <p className="text-gray-300">Our team consists of CPAs and enrolled agents with extensive tax knowledge.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-blue-500 p-2 rounded-full mt-1">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Personalized Service</h3>
                  <p className="text-gray-300">Every client receives individual attention and customized tax strategies.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-purple-500 p-2 rounded-full mt-1">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Year-Round Support</h3>
                  <p className="text-gray-300">We're here to help with tax questions and planning throughout the year.</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center glass-effect rounded-xl p-6"
                >
                  <stat.icon className="h-8 w-8 text-blue-400 mx-auto mb-3" />
                  <div className="text-2xl font-bold gradient-text mb-1">{stat.number}</div>
                  <div className="text-sm text-gray-300">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;