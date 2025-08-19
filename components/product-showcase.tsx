export default function ProductShowcase() {
  const showcaseItems = [
    {
      title: "Earrings",
      image: "/earrings-showcase.png",
      category: "Earrings",
    },
    {
      title: "Necklaces",
      image: "/necklaces-showcase.png",
      category: "Necklaces",
    },
    {
      title: "Bangles",
      image: "/bangles-showcase.png",
      category: "Bangles",
    },
    {
      title: "Bracelet",
      image: "/bracelet-showcase.png",
      category: "Bracelet",
    },
    {
      title: "Hair Accessories",
      image: "/hair-accessories-showcase.png",
      category: "Hair Accessories",
    },
    {
      title: "Anklets",
      image: "/anklets-showcase.png",
      category: "Anklets",
    },
  ]

  return (
    <section className="py-12 bg-white">
  <div className="w-full mx-auto px-2 sm:px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {showcaseItems.map((item, index) => (
            <div key={index} className="group cursor-pointer bg-white overflow-hidden">
              <div className="relative overflow-hidden rounded-lg border border-gray-200">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-64 md:h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-opacity duration-300"></div>
              </div>
              <div className="py-4 text-center">
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 group-hover:text-red-600 transition-colors">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
