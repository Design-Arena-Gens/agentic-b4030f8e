import React from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: '$499',
    period: '/month',
    description: 'Perfect for small teams getting started with AI marketing',
    features: [
      'Up to 10,000 contacts',
      'Basic AI analytics',
      '5 campaign automations',
      'Email support',
      'Standard reporting',
      'API access',
    ],
    highlighted: false,
  },
  {
    name: 'Professional',
    price: '$999',
    period: '/month',
    description: 'For growing businesses ready to scale their marketing',
    features: [
      'Up to 50,000 contacts',
      'Advanced AI insights',
      'Unlimited automations',
      'Priority support',
      'Custom reporting',
      'Advanced API access',
      'Multi-channel campaigns',
      'A/B testing',
    ],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Tailored solutions for large organizations',
    features: [
      'Unlimited contacts',
      'Enterprise AI suite',
      'Dedicated account manager',
      '24/7 phone support',
      'Custom integrations',
      'White-label options',
      'SLA guarantee',
      'Training & onboarding',
    ],
    highlighted: false,
  },
]

const Pricing = () => {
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
            <span className="text-gradient">Simple, Transparent Pricing</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Choose the perfect plan for your business. No hidden fees, cancel anytime.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className={`rounded-2xl p-8 ${
                plan.highlighted
                  ? 'bg-white text-black'
                  : 'glass-effect hover:bg-white/5'
              } transition-all duration-300 relative`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-gray-600 to-gray-900 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-4">
                <span className="text-5xl font-bold">{plan.price}</span>
                <span className={plan.highlighted ? 'text-gray-700' : 'text-gray-400'}>
                  {plan.period}
                </span>
              </div>
              <p className={`mb-8 ${plan.highlighted ? 'text-gray-700' : 'text-gray-400'}`}>
                {plan.description}
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-4 rounded-full font-semibold mb-8 transition-all ${
                  plan.highlighted
                    ? 'bg-black text-white hover:bg-gray-800'
                    : 'bg-white text-black hover:bg-gray-200'
                }`}
              >
                Get Started
              </motion.button>

              <ul className="space-y-4">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check
                      className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                        plan.highlighted ? 'text-black' : 'text-white'
                      }`}
                    />
                    <span className={plan.highlighted ? 'text-gray-700' : 'text-gray-300'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing
