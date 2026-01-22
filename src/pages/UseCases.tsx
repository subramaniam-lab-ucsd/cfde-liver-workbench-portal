import Header from '../components/Header'
import Footer from '../components/Footer'

export default function UseCases() {
    return (
        <>
            <Header />
            <main className="pt-16">
                {/* Hero Section */}
                <section className="bg-primary-600 text-white py-16">
                    <div className="max-w-7xl mx-auto px-4">
                        <h1 className="text-5xl font-bold mb-4">Use Cases</h1>
                        <p className="text-xl text-gray-100">Real-world research applications of the Liver Workbench</p>
                    </div>
                </section>

                {/* Featured Use Case */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-4xl font-bold mb-6 text-primary-600">Featured Research</h2>
                                <h3 className="text-2xl font-bold text-gray-800 mb-4">HCC Subtype Classification Using Multi-Omics</h3>
                                <p className="text-gray-700 mb-6">
                                    Researchers used integrated genomic, transcriptomic, and proteomic data from the Liver Workbench to identify novel hepatocellular carcinoma subtypes with distinct prognoses and treatment responses.
                                </p>
                                <ul className="space-y-3 mb-6">
                                    <li className="flex items-start gap-3">
                                        <span className="text-teal-600 font-bold">→</span>
                                        <span className="text-gray-700">Identified 5 distinct molecular subtypes</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-teal-600 font-bold">→</span>
                                        <span className="text-gray-700">Validated findings in independent cohort</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-teal-600 font-bold">→</span>
                                        <span className="text-gray-700">Published in Nature Cancer 2024</span>
                                    </li>
                                </ul>
                                <button className="px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition">
                                    Read Publication
                                </button>
                            </div>
                            <div className="bg-gradient-to-br from-primary-50 to-teal-50 p-8 rounded-lg border border-primary-200 aspect-square flex items-center justify-center">
                                <div className="text-center">
                                    <p className="text-2xl font-bold text-primary-600 mb-2">5 Subtypes</p>
                                    <p className="text-gray-600">Identified through ML analysis</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Use Case Categories */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4">
                        <h2 className="text-4xl font-bold mb-12 text-primary-600 text-center">Research Application Categories</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <UseCaseCard
                                category="Drug Development"
                                items={[
                                    'Target identification and validation',
                                    'Biomarker discovery for patient stratification',
                                    'Toxicity prediction and DILI modeling',
                                    'Clinical trial patient selection'
                                ]}
                            />
                            <UseCaseCard
                                category="Disease Mechanisms"
                                items={[
                                    'Pathway analysis and network biology',
                                    'Cell type specific changes in disease',
                                    'Temporal disease progression modeling',
                                    'Cross-disease comparisons'
                                ]}
                            />
                            <UseCaseCard
                                category="Clinical Translation"
                                items={[
                                    'Diagnostic marker development',
                                    'Prognosis prediction models',
                                    'Treatment response prediction',
                                    'Clinical trial enrichment'
                                ]}
                            />
                            <UseCaseCard
                                category="Systems Biology"
                                items={[
                                    'Metabolic flux analysis',
                                    'Signaling pathway reconstruction',
                                    'Gene regulatory network inference',
                                    'Multi-omics integration'
                                ]}
                            />
                        </div>
                    </div>
                </section>

                {/* Success Stories */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4">
                        <h2 className="text-4xl font-bold mb-12 text-primary-600 text-center">Success Stories</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <StoryCard
                                title="Fibrosis Biomarkers"
                                institution="Research University"
                                quote="The integrated datasets enabled us to identify novel fibrosis progression biomarkers in just 6 months."
                            />
                            <StoryCard
                                title="HCC Drug Discovery"
                                institution="Biotech Company"
                                quote="Using the multi-omics data, we accelerated our HCC drug target selection by 50%."
                            />
                            <StoryCard
                                title="Personalized Medicine"
                                institution="Medical Center"
                                quote="The data model helped us develop a clinical decision support system for liver disease management."
                            />
                        </div>
                    </div>
                </section>

                {/* Getting Started */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4">
                        <h2 className="text-4xl font-bold mb-8 text-primary-600 text-center">Ready to Start Your Research?</h2>
                        <p className="text-lg text-gray-700 mb-12 max-w-3xl mx-auto text-center">
                            Explore our datasets, join the research community, and accelerate your liver research with the Liver Workbench.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
                            <GetStartedCard
                                step="1"
                                title="Browse Data"
                                description="Explore our comprehensive collection of datasets and resources"
                            />
                            <GetStartedCard
                                step="2"
                                title="Access & Download"
                                description="Request access and download data that matches your research"
                            />
                            <GetStartedCard
                                step="3"
                                title="Analyze & Discover"
                                description="Use our tools and community insights for your research"
                            />
                        </div>
                        <div className="text-center mt-12">
                            <button className="px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition">
                                Get Started Today
                            </button>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}

function UseCaseCard({ category, items }: any) {
    return (
        <div className="bg-white border border-gray-200 p-8 rounded-lg hover:shadow-card-hover transition">
            <h3 className="text-2xl font-bold text-primary-600 mb-6">{category}</h3>
            <ul className="space-y-4">
                {items.map((item: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-3">
                        <span className="text-teal-600 font-bold text-lg">•</span>
                        <span className="text-gray-700">{item}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

function StoryCard({ title, institution, quote }: any) {
    return (
        <div className="bg-gradient-to-br from-primary-50 to-gray-50 border border-primary-200 p-8 rounded-lg">
            <div className="text-3xl text-gold-400 mb-4">"</div>
            <p className="text-gray-700 mb-6 italic">{quote}</p>
            <div className="border-t border-primary-200 pt-4">
                <p className="font-bold text-primary-600">{title}</p>
                <p className="text-sm text-gray-600">{institution}</p>
            </div>
        </div>
    )
}

function GetStartedCard({ step, title, description }: any) {
    return (
        <div className="bg-white border border-gray-200 p-6 rounded-lg text-center hover:shadow-card-hover transition">
            <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">
                {step}
            </div>
            <h3 className="text-xl font-bold text-primary-600 mb-3">{title}</h3>
            <p className="text-gray-600">{description}</p>
        </div>
    )
}