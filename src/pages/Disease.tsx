import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { IconExternalLink } from '../components/Icons'

export default function Disease() {
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('all')

    const diseases = [
        { name: 'Hepatocellular Carcinoma', category: 'Cancer', markers: 'TP53, CTNNB1, TERT', description: 'Primary liver cancer with genomic classification' },
        { name: 'Liver Fibrosis', category: 'Fibrosis', markers: 'COL1A1, TIMP1, ACTA2', description: 'Progressive liver scarring and ECM remodeling' },
        { name: 'Hepatitis C', category: 'Viral', markers: 'NS5A, NS3, E1E2', description: 'HCV infection and viral hepatitis' },
        { name: 'Hepatitis B', category: 'Viral', markers: 'HBsAg, HBeAg, HBV DNA', description: 'HBV infection and chronic hepatitis' },
        { name: 'NAFLD', category: 'Metabolic', markers: 'PNPLA3, TM6SF2, GCKR', description: 'Non-alcoholic fatty liver disease' },
        { name: 'Primary Biliary Cholangitis', category: 'Cholestasis', markers: 'MICA, PBC-125', description: 'Autoimmune bile duct destruction' },
        { name: 'Primary Sclerosing Cholangitis', category: 'Cholestasis', markers: 'IL2RA, CARD9', description: 'Progressive bile duct fibrosis' },
        { name: 'Drug-Induced Liver Injury', category: 'Toxicity', markers: 'CYP3A4, DILI-Risk', description: 'Hepatotoxicity from medications' },
        { name: 'Acute Liver Failure', category: 'Acute', markers: 'ALT, AST, INR', description: 'Rapid hepatic decompensation' },
    ]

    const categories = ['all', 'Cancer', 'Fibrosis', 'Viral', 'Metabolic', 'Cholestasis', 'Toxicity', 'Acute']

    const filteredDiseases = diseases.filter(disease => {
        const matchesSearch = disease.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            disease.description.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesCategory = selectedCategory === 'all' || disease.category === selectedCategory
        return matchesSearch && matchesCategory
    })

    return (
        <>
            <Header />
            <main className="pt-16">
                {/* Hero Section */}
                <section className="bg-primary-600 text-white py-16">
                    <div className="max-w-7xl mx-auto px-4">
                        <h1 className="text-5xl font-bold mb-4">Disease Data</h1>
                        <p className="text-xl text-gray-100">Comprehensive liver disease research and clinical data</p>
                    </div>
                </section>

                {/* Search and Filter Section */}
                <section className="py-12 bg-gray-50 border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="mb-6">
                            <input
                                type="text"
                                placeholder="Search diseases..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none"
                            />
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`px-4 py-2 rounded-lg font-medium transition ${selectedCategory === cat
                                            ? 'bg-primary-600 text-white'
                                            : 'bg-white border border-gray-300 text-gray-700 hover:border-primary-600'
                                        }`}
                                >
                                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                </button>
                            ))}
                        </div>
                        <p className="mt-4 text-gray-600">
                            Showing {filteredDiseases.length} of {diseases.length} diseases
                        </p>
                    </div>
                </section>

                {/* Disease Cards Section */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {filteredDiseases.map((disease, idx) => (
                                <DiseaseCard key={idx} disease={disease} />
                            ))}
                        </div>
                        {filteredDiseases.length === 0 && (
                            <div className="text-center py-12">
                                <p className="text-gray-600 text-lg">No diseases found matching your criteria</p>
                            </div>
                        )}
                    </div>
                </section>

                {/* Research Initiative Section */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4">
                        <h2 className="text-4xl font-bold mb-8 text-primary-600 text-center">Research Initiatives</h2>
                        <p className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto text-center">
                            The Liver Workbench supports multiple research initiatives focused on understanding disease mechanisms, developing new therapeutics, and improving patient outcomes.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <InitiativeCard
                                title="Genomic Profiling"
                                description="High-throughput sequencing and genomic analysis of liver diseases"
                            />
                            <InitiativeCard
                                title="Clinical Translation"
                                description="Bridging basic research findings to clinical applications"
                            />
                            <InitiativeCard
                                title="Therapeutic Development"
                                description="Target discovery and drug development pipeline"
                            />
                            <InitiativeCard
                                title="Patient Outcomes"
                                description="Clinical data integration and outcomes research"
                            />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}

function DiseaseCard({ disease }: any) {
    return (
        <div className="bg-white border border-gray-200 p-6 rounded-lg hover:shadow-card-hover transition">
            <div className="flex items-start justify-between mb-3">
                <h3 className="text-2xl font-bold text-primary-600 flex-1">{disease.name}</h3>
                <span className="inline-block px-3 py-1 bg-teal-100 text-teal-700 text-sm font-semibold rounded-full ml-2">
                    {disease.category}
                </span>
            </div>
            <p className="text-gray-600 mb-4">{disease.description}</p>
            <div className="mb-4">
                <p className="text-sm text-gray-600 font-semibold mb-2">Genetic Markers:</p>
                <div className="flex flex-wrap gap-2">
                    {disease.markers.split(', ').map((marker: string, idx: number) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded font-mono">
                            {marker}
                        </span>
                    ))}
                </div>
            </div>
            <button className="text-primary-600 font-semibold hover:text-primary-700 transition flex items-center gap-2">
                View Data <IconExternalLink />
            </button>
        </div>
    )
}

function InitiativeCard({ title, description }: any) {
    return (
        <div className="bg-white border border-gray-200 p-6 rounded-lg hover:shadow-card-hover transition">
            <h3 className="text-xl font-bold text-primary-600 mb-3">{title}</h3>
            <p className="text-gray-600">{description}</p>
        </div>
    )
}
