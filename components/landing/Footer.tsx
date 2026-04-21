import React from 'react'

const Footer = () => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="border-t border-border-primary bg-bg-primary/50 backdrop-blur-sm">
            <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
                    <div className="space-y-4 lg:col-span-2">
                        <div className="flex items-center gap-2">
                            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-primary text-text-primary font-bold text-lg">
                                In
                            </div>
                            <span className="text-lg font-semibold">Invoice Hub</span>
                        </div>
                        <p className="text-sm text-text-secondary max-w-xs">
                            The complete platform for Indian businesses to manage inventory, billing, and GST compliance.
                        </p>
                    </div>
                    <div>
                        <h3 className="font-semibold text-text-primary mb-4">Product</h3>
                        <ul className="space-y-2 text-sm text-text-secondary">
                            <li><a href="#features" className="hover:text-primary-400 transition">Features</a></li>
                            <li><a href="#pricing" className="hover:text-primary-400 transition">Pricing</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition">Security</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition">Roadmap</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-text-primary mb-4">Company</h3>
                        <ul className="space-y-2 text-sm text-text-secondary">
                            <li><a href="#" className="hover:text-primary-400 transition">About</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition">Blog</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition">Careers</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-text-primary mb-4">Legal</h3>
                        <ul className="space-y-2 text-sm text-text-secondary">
                            <li><a href="#" className="hover:text-primary-400 transition">Privacy</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition">Terms</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition">Support</a></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-border-primary pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-text-muted">
                    <p>&copy; {currentYear} Invoice Hub. All rights reserved.</p>
                    <p>Built with ❤️ for Indian businesses</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
