import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Anatomy() {
  const regions = [
    { name: 'Hepatic Lobule', description: 'Central functional unit of the liver' },
    { name: 'Portal Triad', description: 'Portal vein, hepatic artery, and bile duct' },
    { name: 'Sinusoid', description: 'Highly specialized capillaries for exchange' },
    { name: 'Bile Canaliculus', description: 'Network for bile collection' },
  ]

  return (
    <>
      <Header />
      <main className="pt-16">
        <section className="bg-primary-600 text-white py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-5xl font-bold mb-4">Anatomical Maps</h1>
            <p className="text-xl text-gray-100">3D liver structure and spatial organization</p>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold mb-6 text-primary-600">3D Liver Structure</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {regions.map((region, idx) => (
                <div key={idx} className="bg-gray-50 border border-gray-200 p-6 rounded-lg hover:shadow-card-hover transition">
                  <h4 className="text-xl font-bold text-primary-600 mb-2">{region.name}</h4>
                  <p className="text-gray-600">{region.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
