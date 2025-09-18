"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

export default function CatalogoPage() {
  const [selectedCategory, setSelectedCategory] = useState("todos")
  const [sortBy, setSortBy] = useState("nombre")

  const products = [
    {
      id: 1,
      name: "Vestido Floral Primavera",
      price: 89.99,
      originalPrice: 120.0,
      image: "/elegant-floral-spring-dress-pastel-colors.jpg",
      category: "vestidos",
      badge: "Nuevo",
    },
    {
      id: 2,
      name: "Blusa de Seda Suave",
      price: 65.99,
      originalPrice: 85.0,
      image: "/soft-silk-blouse-pastel-pink-elegant.jpg",
      category: "blusas",
      badge: "Oferta",
    },
    {
      id: 3,
      name: "Falda Midi Elegante",
      price: 55.99,
      image: "/elegant-midi-skirt-soft-blue-pastel.jpg",
      category: "faldas",
      badge: "Tendencia",
    },
    {
      id: 4,
      name: "Cardigan Acogedor",
      price: 75.99,
      image: "/cozy-cardigan-cream-pastel-soft-knit.jpg",
      category: "cardigans",
      badge: "Favorito",
    },
    {
      id: 5,
      name: "Pantalón Palazzo Fluido",
      price: 68.99,
      image: "/flowing-palazzo-pants-soft-lavender.jpg",
      category: "pantalones",
      badge: "Nuevo",
    },
    {
      id: 6,
      name: "Blazer Estructurado",
      price: 95.99,
      image: "/structured-blazer-cream-professional.jpg",
      category: "blazers",
      badge: "Clásico",
    },
    {
      id: 7,
      name: "Vestido Midi Satinado",
      price: 78.99,
      originalPrice: 98.0,
      image: "/satin-midi-dress-soft-pink-elegant.jpg",
      category: "vestidos",
      badge: "Oferta",
    },
    {
      id: 8,
      name: "Suéter Cuello Alto",
      price: 52.99,
      image: "/turtleneck-sweater-pastel-blue-cozy.jpg",
      category: "sueteres",
      badge: "Básico",
    },
  ]

  const categories = [
    { value: "todos", label: "Todos los productos" },
    { value: "vestidos", label: "Vestidos" },
    { value: "blusas", label: "Blusas" },
    { value: "faldas", label: "Faldas" },
    { value: "pantalones", label: "Pantalones" },
    { value: "cardigans", label: "Cardigans" },
    { value: "blazers", label: "Blazers" },
    { value: "sueteres", label: "Suéteres" },
  ]

  const filteredProducts = products.filter((product) =>
    selectedCategory === "todos" ? true : product.category === selectedCategory,
  )

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "precio-asc":
        return a.price - b.price
      case "precio-desc":
        return b.price - a.price
      case "nombre":
      default:
        return a.name.localeCompare(b.name)
    }
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-primary/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-primary-foreground">
              Boutique Luna
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-primary-foreground hover:text-primary-foreground/80 transition-colors">
                Inicio
              </Link>
              <Link
                href="/catalogo"
                className="text-primary-foreground hover:text-primary-foreground/80 transition-colors font-semibold"
              >
                Catálogo
              </Link>
              <Link
                href="/sobre-nosotros"
                className="text-primary-foreground hover:text-primary-foreground/80 transition-colors"
              >
                Sobre Nosotros
              </Link>
              <Link
                href="/contacto"
                className="text-primary-foreground hover:text-primary-foreground/80 transition-colors"
              >
                Contacto
              </Link>
            </nav>
            <Button variant="secondary" size="sm">
              Carrito (0)
            </Button>
          </div>
        </div>
      </header>

      {/* Page Header */}
      <section className="py-12 px-4 bg-card">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-balance mb-4">Nuestra Colección</h1>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Explora nuestra cuidadosa selección de prendas elegantes y atemporales
          </p>
        </div>
      </section>

      {/* Filters and Sort */}
      <section className="py-8 px-4 border-b border-border">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <span className="text-sm font-medium">Filtrar por:</span>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <span className="text-sm font-medium">Ordenar por:</span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nombre">Nombre A-Z</SelectItem>
                  <SelectItem value="precio-asc">Precio: Menor a Mayor</SelectItem>
                  <SelectItem value="precio-desc">Precio: Mayor a Menor</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="mt-4 text-sm text-muted-foreground">
            Mostrando {sortedProducts.length} de {products.length} productos
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-all duration-300 border-border/50">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className="absolute top-3 left-3 bg-secondary text-secondary-foreground">
                      {product.badge}
                    </Badge>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-2 text-balance">{product.name}</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xl font-bold text-primary">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                      )}
                    </div>
                    <Button className="w-full bg-transparent" variant="outline" asChild>
                      <Link href={`/producto/${product.id}`}>Ver Detalles</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {sortedProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">No se encontraron productos en esta categoría.</p>
              <Button className="mt-4" onClick={() => setSelectedCategory("todos")}>
                Ver todos los productos
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">Boutique Luna</h3>
              <p className="text-muted-foreground text-pretty">Moda elegante y atemporal para la mujer moderna.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Navegación</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="/" className="hover:text-foreground transition-colors">
                    Inicio
                  </Link>
                </li>
                <li>
                  <Link href="/catalogo" className="hover:text-foreground transition-colors">
                    Catálogo
                  </Link>
                </li>
                <li>
                  <Link href="/sobre-nosotros" className="hover:text-foreground transition-colors">
                    Sobre Nosotros
                  </Link>
                </li>
                <li>
                  <Link href="/contacto" className="hover:text-foreground transition-colors">
                    Contacto
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Ayuda</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="/envios" className="hover:text-foreground transition-colors">
                    Envíos
                  </Link>
                </li>
                <li>
                  <Link href="/devoluciones" className="hover:text-foreground transition-colors">
                    Devoluciones
                  </Link>
                </li>
                <li>
                  <Link href="/tallas" className="hover:text-foreground transition-colors">
                    Guía de Tallas
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-foreground transition-colors">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Síguenos</h4>
              <div className="flex space-x-4">
                <Button variant="ghost" size="sm">
                  Instagram
                </Button>
                <Button variant="ghost" size="sm">
                  Facebook
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Boutique Luna. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
