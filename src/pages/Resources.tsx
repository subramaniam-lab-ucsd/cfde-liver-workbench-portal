import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Resources() {
  const datasets = [
    { name: 'RNA-seq', type: 'Genomics', samples: 1200 },
    { name: 'Proteomics', type: 'Protein', samples: 450 },
    { name: 'Metabolomics', type: 'Metabolites', samples: 380 },
    { name: 'Genomics', type: 'DNA', samples: 890 },
    { name: 'Imaging', type: 'Imaging', samples: 250 },
    { name: 'Clinical', type: 'Clinical', samples: 2100 },
  ]

  return (
    <>
      <Header />
      <main className="pt-16">
        <section className="bg-primary-600 text-white py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-5xl font-bold mb-4">Datasets</h1>
            <p className="text-xl text-gray-100">Access comprehensive liver research data</p>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold mb-12 text-primary-600">Available Datasets</h2>
            <div className="space-y-6">
              {datasets.map((dataset, idx) => (
                <div key={idx} className="bg-white border border-gray-200 p-8 rounded-lg">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-primary-600 mb-2">{dataset.name}</h3>
                    </div>
                    <span className="px-3 py-1 bg-primary-100 text-primary-700 text-sm font-semibold rounded-full">
                      {dataset.type}
                    </span>
                  </div>
                  <div className="bg-gray-50 p-4 rounded">
                    <p className="text-sm text-gray-600 mb-1">Samples</p>
                    <p className="text-2xl font-bold text-primary-600">{dataset.samples}</p>
                  </div>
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
