// api.ts or apiService.ts

export interface Product {
  id: number
  name: string
  description: string
  price: number
  imageUrl?: string
  inStock: boolean
  category?: string
}

export interface OrderRequest {
  fullName: string
  phone: string
  address: string
  productId: number
  quantity: number
  email?: string
  city?: string
  state?: string
  zipCode?: string
  country?: string
  specialInstructions?: string
}

export interface ApiResponse<T> {
  data?: T
  error?: string
  success: boolean
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8081/api"

async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    })

    if (!response.ok) {
      const errorText = await response.text()
      return {
        success: false,
        error: errorText || `HTTP error! status: ${response.status}`,
      }
    }

    const data = await response.json()
    return {
      success: true,
      data,
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "An unknown error occurred",
    }
  }
}

export async function getProduct(id: number): Promise<ApiResponse<Product>> {
  return apiRequest<Product>(`/product/${id}`, {
    method: "GET",
  })
}

export async function getProducts(): Promise<ApiResponse<Product[]>> {
  return apiRequest<Product[]>("/products", {
    method: "GET",
  })
}

export async function placeOrder(orderData: OrderRequest): Promise<ApiResponse<string>> {
  const backendOrderRequest = {
    fullName: orderData.fullName,
    phone: orderData.phone,
    address: `${orderData.address}, ${orderData.city}, ${orderData.state} ${orderData.zipCode}, ${orderData.country}`,
    productId: orderData.productId,
    quantity: orderData.quantity,
  }

  return apiRequest<string>("/order", {
    method: "POST",
    body: JSON.stringify(backendOrderRequest),
  })
}
