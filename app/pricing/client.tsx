'use client'

import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'
import { routes } from '@/lib/routes'

const pricingPlans = [
  {
    name: 'Starter',
    price: 'Free',
    description: 'Perfect for trying out iConverNow',
    features: [
      'Up to 5 files per day',
      'Basic file formats',
      'Standard compression',
      'Community support',
      'Web interface access',
      'No ads',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Professional',
    price: '$9.99',
    billingPeriod: '/month',
    description: 'For power users and small teams',
    features: [
      'Unlimited daily files',
      'All file formats',
      'Advanced compression',
      'Priority email support',
      'API access',
      'Batch processing',
      'Custom presets',
      'Ad-free experience',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large organizations',
    features: [
      'Unlimited everything',
      'Dedicated support',
      'Custom integrations',
      'SLA guarantee',
      'Advanced analytics',
      'Team management',
      'White-label options',
      'On-premise deployment',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
]

const faqs = [
  {
    question: 'Can I upgrade or downgrade my plan anytime?',
    answer:
      'Yes, you can change your plan at any time. If you upgrade, you will be prorated. If you downgrade, your account will be adjusted for the next billing cycle.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and bank transfers for enterprise customers.',
  },
  {
    question: 'Is there a free trial for paid plans?',
    answer:
      'Yes, all paid plans come with a 7-day free trial. No credit card required to start your trial.',
  },
  {
    question: 'What happens to my files after conversion?',
    answer:
      'All converted files are automatically deleted from our servers after 24 hours. Your files are never shared or stored permanently.',
  },
  {
    question: 'Do you offer refunds?',
    answer:
      'We offer 30-day refunds if you are not satisfied with our service. No questions asked.',
  },
  {
    question: 'Can I use iConverNow commercially?',
    answer:
      'Yes, all paid plans include commercial use rights. The free plan is for personal use only.',
  },
]

export function PricingClient() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-background py-12 sm:py-16 md:py-20 border-b border-border">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
              Simple, Transparent Pricing
            </h1>
            <p className="text-lg text-foreground/60 text-balance">
              Choose the perfect plan for your file conversion needs. All plans include access to all tools.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-12 sm:py-16 md:py-20 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {pricingPlans.map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                    plan.popular
                      ? 'border-primary shadow-lg shadow-primary/10 md:scale-105'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  {/* Plan Header */}
                  <div className={`p-6 ${plan.popular ? 'bg-primary/5' : 'bg-secondary/50'}`}>
                    {plan.popular && (
                      <div className="mb-4 inline-block px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full">
                        Most Popular
                      </div>
                    )}
                    <h3 className="text-xl font-bold text-foreground mb-2">{plan.name}</h3>
                    <p className="text-sm text-foreground/60 mb-4">{plan.description}</p>
                    <div className="mb-4">
                      <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                      {plan.billingPeriod && (
                        <span className="text-foreground/60 ml-2">{plan.billingPeriod}</span>
                      )}
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="px-6 py-6 border-t border-border">
                    <ul className="space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-foreground/80">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <div className="px-6 py-6 border-t border-border">
                    <Button
                      asChild
                      className={`w-full font-semibold ${
                        plan.popular
                          ? 'bg-primary hover:bg-primary/90 text-white'
                          : 'border border-border hover:border-primary/50 text-foreground'
                      }`}
                    >
                      <Link href={routes.tools.home}>{plan.cta}</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 sm:py-16 md:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-foreground/60">
                Have questions? We have answers.
              </p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-border p-6 hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                  <p className="text-foreground/60 text-sm">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary/5 border-t border-border py-12 sm:py-16 md:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
              Ready to get started?
            </h2>
            <p className="text-lg text-foreground/60 mb-8">
              Join thousands of users converting files with iConverNow
            </p>
            <Button
              asChild
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-3"
            >
              <Link href={routes.tools.home}>Start Converting Free</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
