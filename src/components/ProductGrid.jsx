import Image from 'next/image'

const ProductCard = ({ product, index }) => {
  return (
    <div className="w-[300px] h-[462px] relative group">
      {/* Product Image */}
      <div className="w-[300px] h-[399px] bg-gray-100 relative overflow-hidden">
        {product.image && (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
          />
        )}
        {/* Heart Icon */}
        <button className="absolute top-2 right-2 w-6 h-6 z-10">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20.84 4.61C20.3292 4.099 19.7228 3.69364 19.0554 3.41708C18.3879 3.14052 17.6725 2.99817 16.95 2.99817C16.2275 2.99817 15.5121 3.14052 14.8446 3.41708C14.1772 3.69364 13.5708 4.099 13.06 4.61L12 5.67L10.94 4.61C9.9083 3.57831 8.50903 2.99871 7.05 2.99871C5.59096 2.99871 4.19169 3.57831 3.16 4.61C2.1283 5.64169 1.54871 7.04097 1.54871 8.5C1.54871 9.95903 2.1283 11.3583 3.16 12.39L4.22 13.45L12 21.23L19.78 13.45L20.84 12.39C21.351 11.8792 21.7564 11.2728 22.0329 10.6054C22.3095 9.93789 22.4518 9.22248 22.4518 8.5C22.4518 7.77752 22.3095 7.0621 22.0329 6.39464C21.7564 5.72718 21.351 5.12075 20.84 4.61Z" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Product Info */}
      <div className="w-[300px] h-[63px] bg-white p-0 flex flex-col gap-2 pt-2">
        <h3 className="text-[18px] font-bold text-text-primary uppercase line-clamp-1">
          {product.name}
        </h3>
        <p className="text-[14px] font-normal text-text-secondary">
          Sign in or Create an account to see pricing
        </p>
      </div>
    </div>
  )
}

const ProductGrid = () => {
  // Generate product data matching the design
  const products = [
    { name: 'PPXOC Milkyway dress in pressed flowers', image: '/images/product-1.svg' },
    { name: 'Product Name', image: null },
    { name: 'Product Name', image: null },
    { name: 'Product Name', image: null },
    { name: 'Product Name', image: null },
    { name: 'Product Name', image: null },
    { name: 'Product Name', image: null },
    { name: 'Product Name', image: null },
    { name: 'Product Name', image: null },
    { name: 'Product Name', image: null },
    { name: 'Product Name', image: null },
    { name: 'Product Name', image: null },
    { name: 'PPXOC Milkyway dress in pressed flowers', image: '/images/product-2.svg' },
    { name: 'Product Name', image: null },
    { name: 'Product Name', image: null },
    { name: 'Product Name', image: null },
  ]

  // Generate placeholder colors for products without images
  const placeholderColors = [
    '#E8E8E8', '#F5F5F5', '#E0E0E0', '#F0F0F0',
    '#E5E5E5', '#FAFAFA', '#EBEBEB', '#F8F8F8',
    '#DDDDDD', '#F3F3F3', '#E8E8E8', '#F5F5F5',
    '#E0E0E0', '#FAFAFA', '#EBEBEB', '#F3F3F3'
  ]

  return (
    <div className="w-[932px]">
      {/* Sort/Filter Bar */}
      <div className="w-full h-[88px] border-b border-stroke mb-8 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <span className="text-[18px] font-bold text-text-primary uppercase leading-[40px]">
            3425 Items
          </span>
          <button className="flex items-center gap-2 px-2 py-0">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 6L8 8L6 6" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-[16px] font-normal text-text-secondary">
              HIDE FILTER
            </span>
          </button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[18px] font-bold text-text-primary uppercase leading-[40px]">
            RECOMMENDED
          </span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 6L8 8L6 6" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-3 gap-4">
        {products.map((product, index) => (
          <div key={index}>
            <div className="w-[300px] h-[462px] relative group">
              {/* Product Image */}
              <div 
                className="w-[300px] h-[399px] relative overflow-hidden"
                style={{ backgroundColor: product.image ? 'transparent' : placeholderColors[index] }}
              >
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200"></div>
                )}
                {/* Heart Icon */}
                <button className="absolute top-2 right-2 w-6 h-6 z-10">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20.84 4.61C20.3292 4.099 19.7228 3.69364 19.0554 3.41708C18.3879 3.14052 17.6725 2.99817 16.95 2.99817C16.2275 2.99817 15.5121 3.14052 14.8446 3.41708C14.1772 3.69364 13.5708 4.099 13.06 4.61L12 5.67L10.94 4.61C9.9083 3.57831 8.50903 2.99871 7.05 2.99871C5.59096 2.99871 4.19169 3.57831 3.16 4.61C2.1283 5.64169 1.54871 7.04097 1.54871 8.5C1.54871 9.95903 2.1283 11.3583 3.16 12.39L4.22 13.45L12 21.23L19.78 13.45L20.84 12.39C21.351 11.8792 21.7564 11.2728 22.0329 10.6054C22.3095 9.93789 22.4518 9.22248 22.4518 8.5C22.4518 7.77752 22.3095 7.0621 22.0329 6.39464C21.7564 5.72718 21.351 5.12075 20.84 4.61Z" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>

              {/* Product Info */}
              <div className="w-[300px] h-[63px] bg-white flex flex-col gap-2 pt-2">
                <h3 className="text-[18px] font-bold text-text-primary uppercase line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-[14px] font-normal text-text-secondary">
                  Sign in or Create an account to see pricing
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductGrid

