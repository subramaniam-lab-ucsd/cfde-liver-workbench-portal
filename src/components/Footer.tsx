import { IconTwitter, IconGitHub, IconLinkedIn } from './Icons'

export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-navy-900 text-white">
            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* Brand */}
                    <div>
                        <h3 className="font-bold text-lg mb-4 text-gold-400">Liver Workbench</h3>
                        <p className="text-gray-300 text-sm mb-4">An NIH-funded initiative providing comprehensive liver research resources and data integration tools.</p>
                        <div className="flex gap-4">
                            <a href="#" className="text-gray-300 hover:text-white transition">
                                <IconTwitter />
                            </a>
                            <a href="#" className="text-gray-300 hover:text-white transition">
                                <IconGitHub />
                            </a>
                            <a href="#" className="text-gray-300 hover:text-white transition">
                                <IconLinkedIn />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold mb-4 text-gold-400">Resources</h4>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li><a href="/datasets" className="hover:text-white transition">Datasets</a></li>
                            <li><a href="/diseases" className="hover:text-white transition">Diseases</a></li>
                            <li><a href="/liver-map/anatomical" className="hover:text-white transition">Anatomical Maps</a></li>
                            <li><a href="/liver-map/cell" className="hover:text-white transition">Cell Maps</a></li>
                        </ul>
                    </div>

                    {/* Research */}
                    <div>
                        <h4 className="font-semibold mb-4 text-gold-400">Research</h4>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li><a href="/data-model" className="hover:text-white transition">Data Model</a></li>
                            <li><a href="/use-cases" className="hover:text-white transition">Use Cases</a></li>
                            <li><a href="#" className="hover:text-white transition">Publications</a></li>
                            <li><a href="#" className="hover:text-white transition">Documentation</a></li>
                        </ul>
                    </div>

                    {/* NIH Info */}
                    <div>
                        <h4 className="font-semibold mb-4 text-gold-400">About NIH</h4>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li><a href="https://www.nih.gov" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">NIH.gov</a></li>
                            <li><a href="/about" className="hover:text-white transition">About This Project</a></li>
                            <li><a href="/outreach" className="hover:text-white transition">Contact & Outreach</a></li>
                            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-700 pt-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-gray-400 text-sm">
                            © {currentYear} Liver Workbench. NIH-funded research initiative.
                        </p>
                        <div className="flex items-center gap-4 text-gray-400 text-sm">
                            <a href="#" className="hover:text-white transition">Terms</a>
                            <a href="#" className="hover:text-white transition">Privacy</a>
                            <a href="#" className="hover:text-white transition">Accessibility</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
