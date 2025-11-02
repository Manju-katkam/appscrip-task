import Image from 'next/image'

const ProductShowcase = ({ products = [] }) => {
  const defaultProducts = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'Shopping',
      description: 'Build your online store with ease',
      price: 99,
      image: '🛍️',
    },
    {
      id: 2,
      title: 'SaaS Dashboard',
      category: 'Business',
      description: 'Complete business management solution',
      price: 149,
      image: '📊',
    },
    {
      id: 3,
      title: 'Mobile App Builder',
      category: 'Development',
      description: 'Create native mobile apps instantly',
      price: 199,
      image: '📱',
    },
  ]

  const displayProducts = products.length > 0 ? products.slice(0, 6) : defaultProducts

  return (
    <section id="products" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Explore Our
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Product Collection
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover a wide range of solutions tailored to meet your business needs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayProducts.map((product) => (
            <article
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group border border-gray-200"
            >
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-8 flex items-center justify-center h-48 relative overflow-hidden">
                {product.image ? (
                  product.image.startsWith('http') ? (
                    <Image
                      src={product.image}
                      alt={product.title || product.name || 'Product showcase image from Appscrip collection'}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="text-8xl" role="img" aria-label={product.title || product.name || 'Product icon'}>{product.image}</div>
                  )
                ) : (
                  <div className="text-8xl" role="img" aria-label="Product placeholder">📦</div>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                    {product.category || 'Product'}
                  </span>
                  <span className="text-2xl font-bold text-gray-900">${product.price || 99}</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {product.title || product.name || 'Product Name'}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {product.description || 'Premium product designed for your needs.'}
                </p>
                <button className="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
                  Learn More
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProductShowcase

