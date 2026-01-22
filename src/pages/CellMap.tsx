import Header from '../components/Header'
import Footer from '../components/Footer'

export default function CellMap() {
  const cellTypes = [
    { name: 'Hepatocytes', percentage: 45, description: 'Primary metabolic cells' },
    { name: 'Kupffer Cells', percentage: 18, description: 'Resident macrophages' },
    { name: 'Endothelial Cells', percentage: 15, description: 'Vascular cells' },
    { name: 'Fibroblasts', percentage: 12, description: 'Structural support' },
    { name: 'Immune Cells', percentage: 7, description: 'Defense and inflammation' },
    { name: 'Cholangiocytes', percentage: 3, description: 'Bile duct cells' },
  ]

  return (
    <>
      <Header />
      <main className="pt-16">
        <section className="bg-primary-600 text-white py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-5xl font-bold mb-4">Cell Map</h1>
            <p className="text-xl text-gray-100">Single-cell transcriptomics analysis of liver cells</p>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold mb-12 text-primary-600">Cell Type Composition</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {cellTypes.map((cell, idx) => (
                <div key={idx} className="bg-white border border-gray-200 p-6 rounded-lg">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-primary-600">{cell.name}</h3>
                    <span className="text-2xl font-bold text-teal-600">{cell.percentage}%</span>
                  </div>
                  <p className="text-gray-600 mb-4">{cell.description}</p>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-primary-500 to-teal-500 h-2 rounded-full"
                      style={{ width: `${cell.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white border border-gray-200 p-8 rounded-lg mb-16">
              <h3 className="text-2xl font-bold text-primary-600 mb-6">UMAP Visualization</h3>
              <div className="w-full h-96 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <p className="text-gray-600 text-lg">Interactive cell clustering visualization</p>
                  <p className="text-gray-500 text-sm mt-2">Hover to explore cell populations</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-primary-50 border border-primary-200 p-6 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Total Cells</p>
                <p className="text-3xl font-bold text-primary-600">148,250</p>
              </div>
              <div className="bg-teal-50 border border-teal-200 p-6 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Cell Types</p>
                <p className="text-3xl font-bold text-teal-600">{cellTypes.length}</p>
              </div>
              <div className="bg-gold-50 border border-gold-200 p-6 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Genes Detected</p>
                <p className="text-3xl font-bold text-gold-600">18,945</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
