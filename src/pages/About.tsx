import Header from '../components/Header'
import Footer from '../components/Footer'

export default function About() {
    return (
        <>
            <Header />
            <main className="pt-16">
                {/* Hero Section */}
                <section className="bg-primary-600 text-white py-16">
                    <div className="max-w-7xl mx-auto px-4">
                        <h1 className="text-5xl font-bold mb-4">About Liver Workbench</h1>
                        <p className="text-xl text-gray-100">Understanding liver biology through collaborative research and data integration</p>
                    </div>
                </section>

                {/* Mission Section */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4">
                        <h2 className="text-4xl font-bold mb-8 text-primary-600">Our Mission</h2>
                        <p className="text-lg text-gray-700 mb-6 max-w-3xl">
                            The Liver Workbench is an NIH-funded research initiative dedicated to advancing our understanding of liver biology and disease through comprehensive data integration, innovative visualization tools, and collaborative research resources.
                        </p>
                        <p className="text-lg text-gray-700 max-w-3xl">
                            We provide researchers with access to high-quality datasets, analytical tools, and a collaborative community to accelerate discovery in hepatology, liver disease mechanisms, and therapeutic development.
                        </p>
                    </div>
                </section>

                {/* Team Section */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4">
                        <h2 className="text-4xl font-bold mb-12 text-primary-600 text-center">Leadership Team</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <TeamMember
                                name="Dr. Principal Investigator"
                                title="Director"
                                affiliation="Subramaniam Lab, UCSD"
                            />
                            <TeamMember
                                name="Dr. Research Scientist"
                                title="Lead Researcher"
                                affiliation="UCSD School of Medicine"
                            />
                            <TeamMember
                                name="Dr. Data Integration"
                                title="Data Science Lead"
                                affiliation="UCSD Bioinformatics"
                            />
                            <TeamMember
                                name="Dr. Computational"
                                title="Senior Analyst"
                                affiliation="UCSD Research"
                            />
                        </div>
                    </div>
                </section>

                {/* Funding Section */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4">
                        <h2 className="text-4xl font-bold mb-8 text-primary-600">Funding & Support</h2>
                        <p className="text-lg text-gray-700 mb-8 max-w-3xl">
                            The Liver Workbench is funded by the National Institutes of Health (NIH) and supported by the research community at UCSD and partner institutions.
                        </p>
                        <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
                            <h3 className="text-2xl font-bold text-primary-600 mb-4">NIH Grant Support</h3>
                            <p className="text-gray-700">
                                This research is supported by grants from the National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK) and the National Center for Data to Health (CD2H).
                            </p>
                        </div>
                    </div>
                </section>

                {/* Collaboration Section */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4">
                        <h2 className="text-4xl font-bold mb-12 text-primary-600 text-center">Collaborations</h2>
                        <p className="text-lg text-gray-700 mb-12 max-w-3xl mx-auto text-center">
                            We collaborate with leading research institutions, academic medical centers, and industry partners to provide comprehensive liver research resources.
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            <CollaborationBadge name="UCSD" />
                            <CollaborationBadge name="NIH/NIDDK" />
                            <CollaborationBadge name="CD2H" />
                            <CollaborationBadge name="Research Partners" />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}

function TeamMember({ name, title, affiliation }: any) {
    return (
        <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-card-hover transition text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-primary-200 to-teal-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-3xl font-bold text-primary-600">{name.charAt(0)}</span>
            </div>
            <h3 className="text-lg font-bold text-primary-600 mb-1">{name}</h3>
            <p className="text-sm font-semibold text-teal-600 mb-2">{title}</p>
            <p className="text-sm text-gray-600">{affiliation}</p>
        </div>
    )
}

function CollaborationBadge({ name }: any) {
    return (
        <div className="bg-white border-2 border-primary-200 rounded-lg p-4 flex items-center justify-center h-20 hover:border-primary-600 transition">
            <span className="text-center font-semibold text-primary-600">{name}</span>
        </div>
    )
}