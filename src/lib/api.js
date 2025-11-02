const API_BASE = 'https://fakestoreapi.com'

export async function getProducts(limit = 6) {
  try {
    const response = await fetch(`${API_BASE}/products?limit=${limit}`, {
      next: { revalidate: 3600 },
    })
    
    if (!response.ok) {
      throw new Error('Failed to fetch products')
    }
    
    return await response.json()
  } catch (error) {
    console.error('Error fetching products:', error)
    return []
  }
}

export async function getProduct(id) {
  try {
    const response = await fetch(`${API_BASE}/products/${id}`, {
      next: { revalidate: 3600 },
    })
    
    if (!response.ok) {
      throw new Error('Failed to fetch product')
    }
    
    return await response.json()
  } catch (error) {
    console.error('Error fetching product:', error)
    return null
  }
}

