import React from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CMO, TechCorp',
    image: 'https://i.pravatar.cc/150?img=1',
    content: 'This platform transformed our marketing strategy. We saw a 300% increase in ROI within the first quarter. The AI insights are incredibly accurate.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Director of Marketing, GrowthLabs',
    image: 'https://i.pravatar.cc/150?img=2',
    content: 'The automation capabilities saved our team countless hours. We can now focus on strategy while the AI handles optimization. Game-changing.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'VP Marketing, InnovateCo',
    image: 'https://i.pravatar.cc/150?img=3',
    content: 'Best marketing platform we have ever used. The predictive analytics are spot-on, and the customer support is exceptional. Highly recommended.',
    rating: 5,
  },
]

const Testimonials = () => {
  return (
    <section className="py-32 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-gradient">Loved by Marketing Leaders</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Join thousands of companies that trust us to power their marketing success.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="glass-effect rounded-2xl p-8 hover:bg-white/5 transition-all duration-300"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-white text-white" />
                ))}
              </div>

              <p className="text-gray-300 mb-8 leading-relaxed">{testimonial.content}</p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20 text-center"
        >
          <p className="text-gray-500 mb-8">Trusted by leading brands worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50">
            <div className="text-2xl font-bold">ACME Corp</div>
            <div className="text-2xl font-bold">TechFlow</div>
            <div className="text-2xl font-bold">DataSync</div>
            <div className="text-2xl font-bold">CloudWave</div>
            <div className="text-2xl font-bold">NexGen</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
