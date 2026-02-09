import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { routes } from '@/lib/routes'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us | iConverNow',
  description: 'Learn about iConverNow, our mission, and the team behind the best file conversion platform.',
}

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-12 sm:py-16 md:py-20 border-b border-border">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">About iConverNow</h1>
            <p className="text-lg text-foreground/60">
              Simplifying file conversion for everyone, everywhere.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="py-12 sm:py-16 md:py-20 border-b border-border">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Our Mission</h2>
                <p className="text-foreground/70 leading-relaxed">
                  iConverNow exists to make file conversion effortless and accessible to everyone. We believe that powerful tools shouldn't be complicated. Our platform removes friction from the file conversion process, enabling users to focus on what matters.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Our Values</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    {
                      title: 'Simplicity',
                      description: 'Complex tasks should have simple solutions.',
                    },
                    {
                      title: 'Security',
                      description: 'Your data is your business. We protect it fiercely.',
                    },
                    {
                      title: 'Innovation',
                      description: 'We continuously improve and add new capabilities.',
                    },
                  ].map((value) => (
                    <div key={value.title} className="p-6 rounded-lg bg-secondary/30 border border-border">
                      <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                      <p className="text-foreground/60 text-sm">{value.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 sm:py-16 md:py-20 border-b border-border bg-secondary/20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              {[
                { number: '1M+', label: 'Files Converted' },
                { number: '50K+', label: 'Active Users' },
                { number: '100+', label: 'Conversion Tools' },
                { number: '99.9%', label: 'Uptime' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="text-foreground/60">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-12 sm:py-16 md:py-20 border-b border-border">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
              Content Coming Soon
            </h2>
            <p className="text-foreground/60 text-center">
              Learn more about our team and the people behind iConverNow.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 sm:py-16 md:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Join us today</h2>
            <p className="text-foreground/60 mb-8">
              Experience the easiest file conversion platform.
            </p>
            <Button asChild className="bg-primary hover:bg-primary/90 text-white font-semibold">
              <Link href={routes.tools.home}>Start Converting</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
