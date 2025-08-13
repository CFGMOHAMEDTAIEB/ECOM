"use client"

import { ProductShowcase } from "@/components/product-showcase"
import { OrderForm } from "@/components/order-form"

export default function Home() {
  const isSoldOut = false // Set to true to show sold out state
  const productId = 1 // Product ID to fetch from your backend

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="container mx-auto px-4 py-8">
        <ProductShowcase isSoldOut={isSoldOut} productId={productId} />
        <OrderForm isSoldOut={isSoldOut} productId={productId} />
      </div>
    </main>
  )
}
