import React from 'react'
import { motion } from 'framer-motion'
import { Brain, BarChart3, Target, Users, Rocket, Shield } from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'AI-Driven Insights',
    description: 'Leverage machine learning to uncover hidden patterns and predict campaign performance with unprecedented accuracy.',
  },
  {
    icon: BarChart3,
    title: 'Real-Time Analytics',
    description: 'Monitor your campaigns in real-time with interactive dashboards and automated reporting that scales with your business.',
  },
  {
    icon: Target,
    title: 'Precision Targeting',
    description: 'Reach the right audience at the right time with AI-powered audience segmentation and predictive targeting.',
  },
  {
    icon: Users,
    title: 'Customer Intelligence',
    description: 'Understand your customers deeply with behavioral analysis, sentiment tracking, and lifecycle optimization.',
  },
  {
    icon: Rocket,
    title: 'Campaign Automation',
    description: 'Scale your marketing operations effortlessly with intelligent automation that learns and adapts to your goals.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-grade encryption and compliance with GDPR, CCPA, and SOC 2 standards to protect your data.',
  },
]

const Features = () => {
  return (
    <section className="py-32 px-6 bg-black relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-gradient">Powerful Features</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to transform your marketing strategy and drive unprecedented growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="glass-effect rounded-2xl p-8 hover:bg-white/5 transition-all duration-300"
            >
              <div className="mb-6">
                <feature.icon className="w-12 h-12 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
