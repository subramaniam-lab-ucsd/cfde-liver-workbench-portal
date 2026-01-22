import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Outreach() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        affiliation: '',
        message: '',
        topic: 'general',
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log('Form submitted:', formData)
        // Handle form submission
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    return (
        <>
            <Header />
            <main className="pt-16">
                {/* Hero Section */}
                <section className="bg-primary-600 text-white py-16">
                    <div className="max-w-7xl mx-auto px-4">
                        <h1 className="text-5xl font-bold mb-4">Outreach & Contact</h1>
                        <p className="text-xl text-gray-100">Connect with the Liver Workbench team and community</p>
                    </div>
                </section>

                {/* Contact Section */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            {/* Contact Form */}
                            <div>
                                <h2 className="text-4xl font-bold mb-8 text-primary-600">Get in Touch</h2>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Affiliation</label>
                                        <input
                                            type="text"
                                            name="affiliation"
                                            value={formData.affiliation}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Topic</label>
                                        <select
                                            name="topic"
                                            value={formData.topic}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none"
                                        >
                                            <option value="general">General Inquiry</option>
                                            <option value="data">Data Access</option>
                                            <option value="collaboration">Collaboration</option>
                                            <option value="support">Technical Support</option>
                                            <option value="feedback">Feedback</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows={5}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none"
                                            required
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition"
                                    >
                                        Send Message
                                    </button>
                                </form>
                            </div>

                            {/* Info Section */}
                            <div>
                                <h2 className="text-4xl font-bold mb-8 text-primary-600">Contact Information</h2>
                                <div className="space-y-8">
                                    <ContactBlock
                                        title="Email"
                                        content="workbench@liver.research"
                                        description="For general inquiries and support"
                                    />
                                    <ContactBlock
                                        title="Data Access"
                                        content="data@liver.research"
                                        description="For dataset access and data requests"
                                    />
                                    <ContactBlock
                                        title="Location"
                                        content="UC San Diego, School of Medicine"
                                        description="Subramaniam Lab, Department of Bioengineering"
                                    />
                                    <ContactBlock
                                        title="Office Hours"
                                        content="Monday - Friday, 9AM - 5PM PST"
                                        description="Virtual meetings available upon request"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Events Section */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4">
                        <h2 className="text-4xl font-bold mb-12 text-primary-600 text-center">Upcoming Events</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <EventCard
                                date="March 15, 2025"
                                title="Data Integration Workshop"
                                description="Learn how to integrate your data with the Liver Workbench platform"
                            />
                            <EventCard
                                date="April 20, 2025"
                                title="Research Symposium"
                                description="Annual gathering of Liver Workbench researchers and collaborators"
                            />
                            <EventCard
                                date="May 10, 2025"
                                title="Webinar: Multi-Omics Analysis"
                                description="Expert discussion on integrated multi-omics data analysis"
                            />
                        </div>
                    </div>
                </section>

                {/* Resources Section */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4">
                        <h2 className="text-4xl font-bold mb-12 text-primary-600 text-center">Resources & Documentation</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <ResourceLink
                                title="Getting Started Guide"
                                description="Quick start guide for new users of the Liver Workbench"
                            />
                            <ResourceLink
                                title="API Documentation"
                                description="Comprehensive guide to the Liver Workbench REST and GraphQL APIs"
                            />
                            <ResourceLink
                                title="Data Standards"
                                description="Information about data formats, metadata, and quality standards"
                            />
                            <ResourceLink
                                title="FAQ"
                                description="Frequently asked questions and troubleshooting"
                            />
                            <ResourceLink
                                title="Publication Guide"
                                description="Guidelines for acknowledging the Liver Workbench in publications"
                            />
                            <ResourceLink
                                title="Community Forum"
                                description="Join discussions with other researchers using our platform"
                            />
                        </div>
                    </div>
                </section>

                {/* Newsletter Section */}
                <section className="py-20 bg-primary-600 text-white">
                    <div className="max-w-3xl mx-auto px-4 text-center">
                        <h2 className="text-4xl font-bold mb-4">Stay Updated</h2>
                        <p className="text-xl mb-8 text-gray-100">Subscribe to our newsletter for updates on new datasets, features, and research highlights</p>
                        <div className="flex gap-4 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-4 py-3 rounded-lg focus:ring-2 focus:ring-gold-400 focus:border-transparent outline-none text-gray-900"
                            />
                            <button className="px-6 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}

function ContactBlock({ title, content, description }: any) {
    return (
        <div className="border-l-4 border-primary-600 pl-4">
            <h3 className="text-lg font-bold text-primary-600 mb-1">{title}</h3>
            <p className="text-gray-800 font-semibold mb-1">{content}</p>
            <p className="text-gray-600 text-sm">{description}</p>
        </div>
    )
}

function EventCard({ date, title, description }: any) {
    return (
        <div className="bg-white border border-gray-200 p-6 rounded-lg hover:shadow-card-hover transition">
            <p className="text-sm font-semibold text-primary-600 mb-2">{date}</p>
            <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
            <p className="text-gray-600 mb-4">{description}</p>
            <button className="text-primary-600 font-semibold hover:text-primary-700 transition">
                Learn More →
            </button>
        </div>
    )
}

function ResourceLink({ title, description }: any) {
    return (
        <a href="#" className="bg-gray-50 border border-gray-200 p-6 rounded-lg hover:shadow-card-hover transition block">
            <h3 className="text-lg font-bold text-primary-600 mb-2">{title}</h3>
            <p className="text-gray-600">{description}</p>
        </a>
    )
}