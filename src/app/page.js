import Header from '@/components/Header'
import GreyStrip from '@/components/GreyStrip'
import HeroSection from '@/components/HeroSection'
import Filters from '@/components/Filters'
import ProductGrid from '@/components/ProductGrid'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'mettā muse - Discover our products',
  description: 'Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor.',
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white w-full">
      <GreyStrip />
      <Header />
      <div className="max-w-[1440px] mx-auto">
        {/* Hero Section */}
        <HeroSection />
        
        {/* Main Content Area with Filters and Products */}
        <div className="relative px-24 pb-20">
          {/* Filters Sidebar */}
          <div className="w-[300px] absolute left-24 top-0">
            <Filters />
          </div>
          
          {/* Product Grid */}
          <div className="ml-[412px]">
            <ProductGrid />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
