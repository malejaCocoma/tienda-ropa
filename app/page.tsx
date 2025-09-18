import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function HomePage() {
  const featuredProducts = [
    {
      id: 1,
      name: "Vestido Floral Primavera",
      price: 89.99,
      originalPrice: 120.0,
      image: "/elegant-floral-spring-dress-pastel-colors.jpg",
      badge: "Nuevo",
    },
    {
      id: 2,
      name: "Blusa de Seda Suave",
      price: 65.99,
      originalPrice: 85.0,
      image: "/soft-silk-blouse-pastel-pink-elegant.jpg",
      badge: "Oferta",
    },
    {
      id: 3,
      name: "Falda Midi Elegante",
      price: 55.99,
      image: "/elegant-midi-skirt-soft-blue-pastel.jpg",
      badge: "Tendencia",
    },
    {
      id: 4,
      name: "Cardigan Acogedor",
      price: 75.99,
      image: "/cozy-cardigan-cream-pastel-soft-knit.jpg",
      badge: "Favorito",
    },
  ]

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
                className="text-primary-foreground hover:text-primary-foreground/80 transition-colors"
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

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
            Moda Elegante y<span className="text-primary"> Atemporal</span>
          </h1>
          <p className="text-xl text-muted-foreground text-pretty mb-8 max-w-2xl mx-auto">
            Descubre nuestra colección cuidadosamente seleccionada de prendas que combinan estilo, comodidad y calidad
            excepcional.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/catalogo">Explorar Colección</Link>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <Link href="/sobre-nosotros">Nuestra Historia</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Productos Destacados</h2>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              Nuestras piezas más populares, seleccionadas especialmente para ti
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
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

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link href="/catalogo">Ver Toda la Colección</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 px-4 bg-secondary/20">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Mantente al Día</h2>
          <p className="text-lg text-muted-foreground mb-8 text-pretty max-w-xl mx-auto">
            Suscríbete a nuestro newsletter y sé la primera en conocer nuestras nuevas colecciones y ofertas especiales
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Tu email"
              className="flex-1 px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <Button>Suscribirse</Button>
          </div>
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
