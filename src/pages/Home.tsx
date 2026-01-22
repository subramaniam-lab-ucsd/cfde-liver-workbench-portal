import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { IconLiver, IconAnatomical, IconCell, IconExternalLink } from '../components/Icons'

export default function Home() {
    return (
        <>
            <Header />
            <main className="pt-16">
                {/* Hero Section */}
                <section className="bg-gradient-to-br from-primary-600 to-primary-700 text-white py-20">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="max-w-2xl">
                            <h1 className="text-5xl md:text-6xl font-bold mb-6">
                                Liver Workbench
                            </h1>
                            <p className="text-xl md:text-2xl mb-8 text-gray-100">
                                An NIH-funded research initiative providing comprehensive liver research resources, data integration, and collaborative analysis tools for the biomedical research community.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link to="/datasets" className="inline-block px-6 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition">
                                    Explore Datasets
                                </Link>
                                <Link to="/about" className="inline-block px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition">
                                    Learn More
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4">
                        <h2 className="text-4xl font-bold text-center mb-12 text-primary-600">Research Resources</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <ResourceCard
                                icon={<IconAnatomical />}
                                title="Anatomical Maps"
                                description="Explore detailed 3D anatomical structures and spatial organization of liver tissue with high-resolution imaging data."
                                link="/liver-map/anatomical"
                            />
                            <ResourceCard
                                icon={<IconCell />}
                                title="Cell Maps"
                                description="Investigate single-cell analysis data, cellular composition, and cell-type specific gene expression patterns."
                                link="/liver-map/cell"
                            />
                            <ResourceCard
                                icon={<IconLiver />}
                                title="Datasets"
                                description="Access comprehensive liver research datasets including genomics, proteomics, and metabolomics data."
                                link="/datasets"
                            />
                        </div>
                    </div>
                </section>

                {/* Data Model Section */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-4xl font-bold mb-6 text-primary-600">Unified Data Model</h2>
                                <p className="text-gray-700 mb-4 text-lg">
                                    Our comprehensive data model integrates multiple data types and sources, providing researchers with a unified view of liver research data.
                                </p>
                                <ul className="space-y-3 mb-8">
                                    <li className="flex items-start gap-3">
                                        <span className="text-teal-600 font-bold text-lg">✓</span>
                                        <span className="text-gray-700">Standardized data representation across studies</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-teal-600 font-bold text-lg">✓</span>
                                        <span className="text-gray-700">Integration of anatomical, cellular, and molecular data</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-teal-600 font-bold text-lg">✓</span>
                                        <span className="text-gray-700">Advanced query capabilities for discovery</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-teal-600 font-bold text-lg">✓</span>
                                        <span className="text-gray-700">FAIR data principles compliance</span>
                                    </li>
                                </ul>
                                <Link to="/data-model" className="inline-block px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition">
                                    Explore Data Model
                                </Link>
                            </div>
                            <div className="bg-white p-8 rounded-lg shadow-card">
                                <div className="bg-gradient-to-br from-primary-50 to-gray-50 h-64 rounded-lg flex items-center justify-center">
                                    <div className="text-center">
                                        <IconLiver className="w-16 h-16 mx-auto text-primary-600 mb-4" />
                                        <p className="text-gray-600">Data Architecture</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Disease Research Section */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4">
                        <h2 className="text-4xl font-bold text-center mb-12 text-primary-600">Disease Research</h2>
                        <p className="text-center text-gray-700 mb-12 max-w-2xl mx-auto text-lg">
                            Comprehensive disease data covering hepatocellular carcinoma, fibrosis, viral hepatitis, and metabolic liver disease with integrated genomic and clinical information.
                        </p>
                        <Link to="/diseases" className="flex mx-auto w-fit px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition">
                            Browse Diseases
                        </Link>
                    </div>
                </section>

                {/* Use Cases Section */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4">
                        <h2 className="text-4xl font-bold text-center mb-12 text-primary-600">Research Applications</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <UseCaseCard
                                title="Drug Development"
                                description="Accelerate drug discovery using our integrated datasets for target identification and validation."
                            />
                            <UseCaseCard
                                title="Disease Mechanism"
                                description="Understand liver disease pathogenesis through comprehensive multi-omics analysis."
                            />
                            <UseCaseCard
                                title="Clinical Translation"
                                description="Bridge basic research and clinical practice with curated case studies and datasets."
                            />
                            <UseCaseCard
                                title="Personalized Medicine"
                                description="Support precision medicine approaches with patient-specific data integration."
                            />
                        </div>
                        <div className="text-center mt-12">
                            <Link to="/use-cases" className="inline-block px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition">
                                View All Use Cases
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Partners Section */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4">
                        <h2 className="text-4xl font-bold text-center mb-12 text-primary-600">Our Partners</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
                            <PartnerLogo name="UCSD" />
                            <PartnerLogo name="NIH" />
                            <PartnerLogo name="Research Institute" />
                            <PartnerLogo name="University" />
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="bg-primary-600 text-white py-20">
                    <div className="max-w-7xl mx-auto px-4 text-center">
                        <h2 className="text-4xl font-bold mb-6">Ready to Advance Liver Research?</h2>
                        <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-100">
                            Join our research community and access cutting-edge liver research data, tools, and resources.
                        </p>
                        <Link to="/outreach" className="inline-block px-8 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition">
                            Get Started
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}

function ResourceCard({ icon, title, description, link }: any) {
    return (
        <Link to={link} className="bg-white border border-gray-200 p-8 rounded-lg hover:shadow-card-hover transition group">
            <div className="text-primary-600 mb-4 group-hover:scale-110 transition">
                {icon}
            </div>
            <h3 className="text-2xl font-bold mb-3 text-primary-600">{title}</h3>
            <p className="text-gray-600">{description}</p>
        </Link>
    )
}

function UseCaseCard({ title, description }: any) {
    return (
        <div className="bg-white p-8 rounded-lg border border-gray-200 hover:shadow-card-hover transition">
            <h3 className="text-2xl font-bold mb-3 text-primary-600">{title}</h3>
            <p className="text-gray-600 mb-4">{description}</p>
            <button className="text-primary-600 font-semibold hover:text-primary-700 transition flex items-center gap-2">
                Learn more <IconExternalLink />
            </button>
        </div>
    )
}

function PartnerLogo({ name }: any) {
    return (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 flex items-center justify-center h-24">
            <span className="text-gray-500 font-semibold text-center">{name}</span>
        </div>
    )
}
