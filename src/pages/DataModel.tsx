import Header from '../components/Header'
import Footer from '../components/Footer'
import { IconExternalLink } from '../components/Icons'

export default function DataModel() {
    return (
        <>
            <Header />
            <main className="pt-16">
                {/* Hero Section */}
                <section className="bg-primary-600 text-white py-16">
                    <div className="max-w-7xl mx-auto px-4">
                        <h1 className="text-5xl font-bold mb-4">Data Model</h1>
                        <p className="text-xl text-gray-100">Unified data architecture for liver research</p>
                    </div>
                </section>

                {/* Overview Section */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-4xl font-bold mb-6 text-primary-600">Architecture Overview</h2>
                                <p className="text-lg text-gray-700 mb-6">
                                    The Liver Workbench data model provides a comprehensive, standardized framework for integrating diverse liver research data types while maintaining data provenance and quality.
                                </p>
                                <ul className="space-y-4">
                                    <li className="flex items-start gap-3">
                                        <span className="text-teal-600 font-bold text-2xl">✓</span>
                                        <div>
                                            <h3 className="font-semibold text-gray-800">Modular Design</h3>
                                            <p className="text-gray-600">Flexible architecture supporting multiple data types</p>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-teal-600 font-bold text-2xl">✓</span>
                                        <div>
                                            <h3 className="font-semibold text-gray-800">FAIR Principles</h3>
                                            <p className="text-gray-600">Findable, Accessible, Interoperable, Reusable data</p>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-teal-600 font-bold text-2xl">✓</span>
                                        <div>
                                            <h3 className="font-semibold text-gray-800">Linked Data</h3>
                                            <p className="text-gray-600">Semantic web standards for data integration</p>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-teal-600 font-bold text-2xl">✓</span>
                                        <div>
                                            <h3 className="font-semibold text-gray-800">Versioning</h3>
                                            <p className="text-gray-600">Complete audit trail and version history</p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            <div className="bg-gradient-to-br from-primary-50 to-teal-50 p-8 rounded-lg border border-primary-200">
                                <div className="aspect-square flex items-center justify-center">
                                    <div className="text-center">
                                        <h3 className="text-2xl font-bold text-primary-600 mb-4">Data Model Schema</h3>
                                        <p className="text-gray-600">Hierarchical entity relationships and data flows</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Entities Section */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4">
                        <h2 className="text-4xl font-bold mb-12 text-primary-600 text-center">Core Entities</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <EntityCard
                                title="Study"
                                description="Research projects and studies"
                                items={['Project metadata', 'Funding information', 'Publications']}
                            />
                            <EntityCard
                                title="Subject"
                                description="Research participants and samples"
                                items={['Demographics', 'Clinical data', 'Phenotypes']}
                            />
                            <EntityCard
                                title="Biospecimen"
                                description="Biological samples"
                                items={['Sample type', 'Collection method', 'Processing']}
                            />
                            <EntityCard
                                title="Assay"
                                description="Experimental measurements"
                                items={['Technology', 'Protocol', 'Parameters']}
                            />
                            <EntityCard
                                title="Dataset"
                                description="Raw and processed data"
                                items={['File format', 'Submission date', 'Quality metrics']}
                            />
                            <EntityCard
                                title="Analysis"
                                description="Computational analysis results"
                                items={['Methods', 'Parameters', 'Outputs']}
                            />
                        </div>
                    </div>
                </section>

                {/* Standards Section */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4">
                        <h2 className="text-4xl font-bold mb-12 text-primary-600 text-center">Data Standards</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <StandardSection
                                title="File Formats"
                                items={['BAM/SAM', 'VCF', 'FASTQ', 'H5AD', 'NetCDF', 'CSV/TSV']}
                            />
                            <StandardSection
                                title="Metadata Standards"
                                items={['DICOM', 'GA4GH', 'ISA-Tab', 'MIAME', 'MINSEQE', 'Ontologies']}
                            />
                            <StandardSection
                                title="Identifiers"
                                items={['DOI', 'ORCID', 'NCBI IDs', 'Ensembl IDs', 'UniProt', 'ChEBI']}
                            />
                            <StandardSection
                                title="Ontologies"
                                items={['OBO Foundry', 'HPO', 'DOID', 'UBERON', 'CL', 'CHEBI']}
                            />
                        </div>
                    </div>
                </section>

                {/* Query Section */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4">
                        <h2 className="text-4xl font-bold mb-8 text-primary-600 text-center">Query & Access</h2>
                        <div className="bg-white border border-gray-200 p-8 rounded-lg max-w-3xl mx-auto">
                            <h3 className="text-2xl font-bold text-primary-600 mb-4">API Access</h3>
                            <p className="text-gray-700 mb-6">
                                The Liver Workbench provides RESTful and GraphQL APIs for programmatic access to all data and metadata. Query the complete data model with flexible filters and aggregations.
                            </p>
                            <div className="bg-gray-50 p-4 rounded border border-gray-200 mb-6 font-mono text-sm text-gray-700 overflow-auto">
                                GET /api/v1/datasets?disease=HCC&dataType=RNA-seq
                            </div>
                            <button className="text-primary-600 font-semibold hover:text-primary-700 transition flex items-center gap-2">
                                View API Documentation <IconExternalLink />
                            </button>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}

function EntityCard({ title, description, items }: any) {
    return (
        <div className="bg-white border border-gray-200 p-6 rounded-lg hover:shadow-card-hover transition">
            <h3 className="text-xl font-bold text-primary-600 mb-2">{title}</h3>
            <p className="text-gray-600 mb-4">{description}</p>
            <ul className="space-y-2">
                {items.map((item: string, idx: number) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                        <span className="w-2 h-2 bg-teal-600 rounded-full"></span>
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    )
}

function StandardSection({ title, items }: any) {
    return (
        <div className="bg-gray-50 border border-gray-200 p-6 rounded-lg">
            <h3 className="text-lg font-bold text-primary-600 mb-4">{title}</h3>
            <ul className="space-y-2">
                {items.map((item: string, idx: number) => (
                    <li key={idx} className="text-gray-700 font-mono text-sm bg-white px-3 py-1 rounded border border-gray-200 inline-block mr-2 mb-2">
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    )
}