import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'
import { ToolCategories } from '@/components/tool-categories'
import { Features } from '@/components/features'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <ToolCategories />
        <Features />
      </main>
      <Footer />
    </div>
  )
}
