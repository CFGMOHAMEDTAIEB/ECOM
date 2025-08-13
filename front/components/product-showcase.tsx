"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Shield, Leaf, Heart, Globe, AlertCircle } from "lucide-react"
import { useState, useEffect } from "react"
import { getProduct, type Product } from "@/lib/api"

interface ProductShowcaseProps {
  isSoldOut?: boolean
  productId?: number
}

const descriptions = {
  en: {
    title: "Radiance Renewal Serum",
    description:
      "Transform your skin with our premium anti-aging serum. Formulated with vitamin C, hyaluronic acid, and botanical extracts to reduce fine lines, boost hydration, and restore your natural glow.",
    dermatologist: "Dermatologist Tested",
    natural: "Natural Ingredients",
    guarantee: "30-Day Money Back Guarantee",
    guaranteeText: "Not satisfied? Get a full refund within 30 days of purchase.",
    soldOut: "Sold Out",
    soldOutMessage: "This product is currently out of stock. We'll notify you when it's available again.",
  },
  ar: {
    title: "سيروم تجديد الإشراق",
    description:
      "حولي بشرتك مع سيروم مكافحة الشيخوخة المتميز. مُركب بفيتامين سي وحمض الهيالورونيك والمستخلصات النباتية لتقليل الخطوط الدقيقة وتعزيز الترطيب واستعادة إشراقك الطبيعي.",
    dermatologist: "مُختبر من قبل أطباء الجلدية",
    natural: "مكونات طبيعية",
    guarantee: "ضمان استرداد الأموال لمدة 30 يوماً",
    guaranteeText: "غير راضية؟ احصلي على استرداد كامل خلال 30 يوماً من الشراء.",
    soldOut: "نفد المخزون",
    soldOutMessage: "هذا المنتج غير متوفر حالياً. سنقوم بإشعارك عند توفره مرة أخرى.",
  },
  fr: {
    title: "Sérum Renouvellement Éclat",
    description:
      "Transformez votre peau avec notre sérum anti-âge premium. Formulé avec de la vitamine C, de l'acide hyaluronique et des extraits botaniques pour réduire les ridules, stimuler l'hydratation et restaurer votre éclat naturel.",
    dermatologist: "Testé par des Dermatologues",
    natural: "Ingrédients Naturels",
    guarantee: "Garantie Satisfait ou Remboursé 30 Jours",
    guaranteeText: "Pas satisfaite ? Obtenez un remboursement complet dans les 30 jours suivant l'achat.",
    soldOut: "Épuisé",
    soldOutMessage:
      "Ce produit est actuellement en rupture de stock. Nous vous préviendrons quand il sera à nouveau disponible.",
  },
}

export function ProductShowcase({ isSoldOut = false, productId = 1 }: ProductShowcaseProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<"en" | "ar" | "fr">("en")
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [apiError, setApiError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true)
      setApiError(null)

      const result = await getProduct(productId)

      if (result.success && result.data) {
        setProduct(result.data)
      } else {
        console.warn("API fetch failed, using fallback data:", result.error)
        setApiError(result.error || "Failed to connect to backend")
        // Fallback to default product data
        setProduct({
          id: productId,
          name: descriptions[selectedLanguage].title,
          description: descriptions[selectedLanguage].description,
          price: 89.99,
          inStock: !isSoldOut,
        })
      }
      setLoading(false)
    }

    fetchProduct()
  }, [productId, isSoldOut, selectedLanguage])

  const currentDesc = descriptions[selectedLanguage]

  if (loading) {
    return (
      <section className="mb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="aspect-square rounded-2xl bg-gray-200 animate-pulse"></div>
          <div className="space-y-4">
            <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
          </div>
        </div>
      </section>
    )
  }

  const productName = product?.name || currentDesc.title
  const productPrice = product?.price || 89.99
  const isProductSoldOut = isSoldOut || !product?.inStock

  return (
    <section className="mb-16">
      {/* API Connection Warning */}
      {apiError && (
        <div className="max-w-6xl mx-auto mb-6">
          <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-yellow-600" />
              <span className="text-sm text-yellow-800">
                Backend API not connected. Using demo data. Error: {apiError}
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
        {/* Product Image */}
        <div className="relative">
          <div
            className={`aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 p-8 shadow-2xl ${isProductSoldOut ? "opacity-60" : ""}`}
          >
            <img
              src={product?.imageUrl || "/placeholder.svg?height=500&width=500&query=premium skincare serum bottle"}
              alt={productName}
              className="w-full h-full object-contain"
            />
            {isProductSoldOut && (
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <div className="bg-white px-6 py-3 rounded-lg shadow-lg">
                  <p className="text-gray-800 font-semibold text-lg">{currentDesc.soldOut}</p>
                </div>
              </div>
            )}
          </div>
          {isProductSoldOut && (
            <Badge className="absolute top-4 left-4 bg-gray-500 hover:bg-gray-600">{currentDesc.soldOut}</Badge>
          )}
        </div>

        {/* Product Details */}
        <div className="space-y-6" dir={selectedLanguage === "ar" ? "rtl" : "ltr"}>
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-4 h-4 text-blue-600" />
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedLanguage("en")}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  selectedLanguage === "en" ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-700 hover:bg-blue-100"
                }`}
              >
                English
              </button>
              <button
                onClick={() => setSelectedLanguage("ar")}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  selectedLanguage === "ar" ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-700 hover:bg-blue-100"
                }`}
              >
                العربية
              </button>
              <button
                onClick={() => setSelectedLanguage("fr")}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  selectedLanguage === "fr" ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-700 hover:bg-blue-100"
                }`}
              >
                Français
              </button>
            </div>
          </div>

          <div>
            <h1 className={`text-4xl font-bold mb-4 ${isProductSoldOut ? "text-gray-500" : "text-gray-900"}`}>
              {productName}
            </h1>
            <div className="flex items-center gap-3 mb-2">
              <p className={`text-3xl font-bold ${isProductSoldOut ? "text-gray-400 line-through" : "text-blue-600"}`}>
                ${productPrice.toFixed(2)}
              </p>
              {!isProductSoldOut && (
                <>
                  <span className="text-lg text-gray-500 line-through">${(productPrice * 1.44).toFixed(2)}</span>
                  <Badge className="bg-blue-600 text-white">Save ${(productPrice * 0.44).toFixed(2)}!</Badge>
                </>
              )}
            </div>
          </div>

          {isProductSoldOut && (
            <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle className="w-5 h-5 text-red-500" />
                <span className="font-semibold text-red-700">{currentDesc.soldOut}</span>
              </div>
              <p className="text-sm text-red-600">{currentDesc.soldOutMessage}</p>
            </div>
          )}

          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-blue-400 text-blue-400" />
              ))}
            </div>
            <span className="text-gray-600">(2,847 reviews)</span>
          </div>

          <p className={`text-lg leading-relaxed ${isProductSoldOut ? "text-gray-500" : "text-gray-700"}`}>
            {product?.description || currentDesc.description}
          </p>

          <div className="grid grid-cols-2 gap-4">
            <Card className={`p-4 text-center ${isProductSoldOut ? "opacity-60" : ""}`}>
              <Shield className={`w-6 h-6 mx-auto mb-2 ${isProductSoldOut ? "text-gray-400" : "text-blue-600"}`} />
              <p className={`text-sm font-medium ${isProductSoldOut ? "text-gray-500" : "text-gray-700"}`}>
                {currentDesc.dermatologist}
              </p>
            </Card>
            <Card className={`p-4 text-center ${isProductSoldOut ? "opacity-60" : ""}`}>
              <Leaf className={`w-6 h-6 mx-auto mb-2 ${isProductSoldOut ? "text-gray-400" : "text-blue-600"}`} />
              <p className={`text-sm font-medium ${isProductSoldOut ? "text-gray-500" : "text-gray-700"}`}>
                {currentDesc.natural}
              </p>
            </Card>
          </div>

          {!isProductSoldOut && (
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <div className="flex items-center gap-2 mb-2">
                <Heart className="w-5 h-5 text-blue-600" />
                <span className="font-semibold text-blue-700">{currentDesc.guarantee}</span>
              </div>
              <p className="text-sm text-blue-600">{currentDesc.guaranteeText}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
