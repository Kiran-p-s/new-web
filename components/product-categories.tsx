import ProductCarousel from "./product-carousel";
export default function ProductCategories() {
  const categories = [
    {
      name: "Earrings",
      image: "/ear.png",
      bgColor: "bg-amber-100",
    },
    {
      name: "Necklace",
      image: "/MKNGRN01-300x300.webp",
      bgColor: "bg-red-700",
    },
    {
      name: "Ring",
      image: "/KDRWHT01-300x300.webp",
      bgColor: "bg-yellow-200",
    },
    {
      name: "Bracelet",
      image: "/ADBMLT01-300x300.webp",
      bgColor: "bg-gray-900",
    },
    {
      name: "Anklets",
      image: "/ANSKBLU01-1-300x300.webp",
      bgColor: "bg-purple-700",
    },
    {
      name: "Bangles",
      image: "/bangles-showcase.png",
      bgColor: "bg-amber-600",
    },
  ]

  return (
    <section className="py-8 bg-white">
      <div className="w-full mx-auto px-2 sm:px-4 lg:px-8">
        {/* Move carousel up, remove 'Our Products' heading */}
        <ProductCarousel />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Earrings Section */}
          <div className="group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="relative h-80 md:h-96">
              <img
                src="/earrings-showcase.png"
                alt="Earrings Collection"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl md:text-3xl font-bold text-white font-serif">Earrings</h3>
              </div>
            </div>
          </div>

          {/* Necklaces Section */}
          <div className="group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="relative h-80 md:h-96">
              <img
                src="/necklaces-showcase.png"
                alt="Necklaces Collection"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl md:text-3xl font-bold text-white font-serif">Necklaces</h3>
              </div>
            </div>
          </div>

          {/* Bangles Section */}
          <div className="group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="relative h-80 md:h-96">
              <img
                src="/bangles-showcase.png"
                alt="Bangles Collection"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl md:text-3xl font-bold text-white font-serif">Bangles</h3>
              </div>
            </div>
          </div>

          {/* Bracelet Section */}
          <div className="group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="relative h-80 md:h-96">
              <img
                src="/bracelet-showcase.png"
                alt="Bracelet Collection"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl md:text-3xl font-bold text-white font-serif">Bracelet</h3>
              </div>
            </div>
          </div>

          {/* Hair Accessories Section */}
          <div className="group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="relative h-80 md:h-96">
              <img
                src="/hair-accessories-showcase.png"
                alt="Hair Accessories Collection"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl md:text-3xl font-bold text-white font-serif">Hair Accessories</h3>
              </div>
            </div>
          </div>

          {/* Anklets Section */}
          <div className="group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="relative h-80 md:h-96">
              <img
                src="/anklets-showcase.png"
                alt="Anklets Collection"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl md:text-3xl font-bold text-white font-serif">Anklets</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
