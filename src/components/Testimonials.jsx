import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Small Business Owner",
      content: "TaxPro Solutions saved me thousands on my business taxes. Their expertise in small business deductions is unmatched!",
      rating: 5,
      image: "Professional businesswoman smiling in office setting"
    },
    {
      name: "Michael Chen",
      role: "Software Engineer",
      content: "Filing my taxes used to be stressful, but their team made it so easy. Got my refund in just 8 days!",
      rating: 5,
      image: "Young professional man in casual business attire"
    },
    {
      name: "Emily Rodriguez",
      role: "Freelance Designer",
      content: "As a freelancer, my taxes are complicated. They handled everything perfectly and found deductions I didn't know existed.",
      rating: 5,
      image: "Creative professional woman working at desk"
    },
    {
      name: "David Thompson",
      role: "Retiree",
      content: "Been using their services for 5 years. Always professional, accurate, and they explain everything clearly.",
      rating: 5,
      image: "Mature gentleman in professional setting"
    },
    {
      name: "Lisa Park",
      role: "Marketing Manager",
      content: "Their investment tax expertise helped me navigate complex stock options. Highly recommend!",
      rating: 5,
      image: "Professional woman in modern office environment"
    },
    {
      name: "James Wilson",
      role: "Restaurant Owner",
      content: "They've been handling my restaurant's taxes for years. Always on time, always accurate. Great team!",
      rating: 5,
      image: "Business owner in restaurant setting"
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
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say about our services.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="glass-effect rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 relative"
            >
              <Quote className="h-8 w-8 text-blue-400 mb-4" />
              
              <p className="text-gray-300 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <div className="flex items-center">
                <img
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                  alt={`${testimonial.name} profile photo`}
                 src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                <div>
                  <h4 className="font-semibold text-white">{testimonial.name}</h4>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;