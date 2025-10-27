
import { motion } from 'framer-motion'
import { SignInButton, SignUpButton } from '@clerk/clerk-react'
import {
    Brain,
    TrendingUp,
    CreditCard,
    BarChart3,
    ArrowRight,
    Star,
    Shield,
    Zap
} from 'lucide-react'

const LandingPage = () => {
    // Dark theme only
    const bgClass = 'bg-black'
    const cardBg = 'bg-zinc-900'
    const textClass = 'text-zinc-100'
    const textSecondary = 'text-zinc-400'
    const borderClass = 'border-zinc-800'

    const features = [
        {
            icon: <Brain className="h-6 w-6" />,
            title: "Intelligent Analysis",
            description: "Advanced analysis tools that process market trends, data patterns, and insights in real-time."
        },
        {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "Data Intelligence",
            description: "Advanced market analysis with trend identification and opportunity detection."
        },
        {
            icon: <CreditCard className="h-6 w-6" />,
            title: "Payment Processing",
            description: "Secure payment processing and transaction management for your business needs."
        },
        {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Advanced Analytics",
            description: "Deep insights and visualizations to help you make informed financial decisions."
        },
        {
            icon: <Shield className="h-6 w-6" />,
            title: "Secure & Private",
            description: "Bank-level security with end-to-end encryption to protect your sensitive data."
        },
        {
            icon: <Zap className="h-6 w-6" />,
            title: "Real-time Updates",
            description: "Instant notifications and updates on market changes and data insights."
        }
    ]

    const testimonials = [
        {
            name: "Sarah Chen",
            role: "Data Analyst",
            content: "Kinos has transformed how I analyze market data. The insights are incredibly accurate.",
            rating: 5
        },
        {
            name: "Michael Rodriguez",
            role: "Research Director",
            content: "The platform gives us access to powerful features that enhance our analysis capabilities.",
            rating: 5
        },
        {
            name: "Emily Johnson",
            role: "Market Researcher",
            content: "Finally, an intelligent assistant that provides comprehensive market analysis and data insights.",
            rating: 5
        }
    ]

    const stats = [
        { value: "10K+", label: "Active Users" },
        { value: "95%", label: "Accuracy Rate" },
        { value: "$2.5B+", label: "Assets Analyzed" },
        { value: "24/7", label: "AI Monitoring" }
    ]

    return (
        <div className={`min-h-screen ${bgClass} transition-colors duration-300`}>
            {/* Header */}
            <header className={`${cardBg} ${borderClass} border-b backdrop-blur-xl bg-opacity-90 sticky top-0 z-50`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center">
                                <Brain className="h-5 w-5 text-zinc-100" />
                            </div>
                            <span className={`text-xl font-bold ${textClass}`}>Kinos</span>
                        </div>

                        <div className="flex items-center space-x-4">
                            <SignInButton mode="modal">
                                <button className={`px-4 py-2 text-sm font-medium ${textSecondary} hover:${textClass} transition-colors`}>
                                    Sign In
                                </button>
                            </SignInButton>
                            <SignUpButton mode="modal">
                                <button className="px-6 py-2 bg-zinc-800 text-zinc-100 rounded-lg hover:opacity-90 transition-all text-sm font-medium">
                                    Get Started
                                </button>
                            </SignUpButton>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative overflow-hidden py-20 sm:py-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className={`text-4xl sm:text-6xl font-bold ${textClass} mb-6`}
                        >
                            Kinos
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className={`text-xl ${textSecondary} mb-8 max-w-3xl mx-auto`}
                        >
                            Your intelligent assistant for market analysis, data insights, and automated workflows.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4"
                        >
                            <SignUpButton mode="modal">
                                <button className="px-8 py-4 bg-zinc-800 text-zinc-100 rounded-lg hover:opacity-90 transition-all font-medium flex items-center space-x-2">
                                    <span>Start Free Trial</span>
                                    <ArrowRight className="h-4 w-4" />
                                </button>
                            </SignUpButton>
                            <button className={`px-8 py-4 ${borderClass} border rounded-lg ${textClass} hover:bg-zinc-800 transition-all font-medium`}>
                                Watch Demo
                            </button>
                        </motion.div>
                    </div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
                    >
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className={`text-3xl font-bold ${textClass} mb-2`}>{stat.value}</div>
                                <div className={`text-sm ${textSecondary}`}>{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className={`text-3xl sm:text-4xl font-bold ${textClass} mb-4`}>
                            Powerful Features for Smart Analysis
                        </h2>
                        <p className={`text-lg ${textSecondary} max-w-2xl mx-auto`}>
                            Our intelligent platform combines market analysis with premium features
                            to give you comprehensive insights and intelligence.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className={`${cardBg} ${borderClass} border rounded-xl p-6 hover:border-zinc-600 transition-all`}
                            >
                                <div className="w-12 h-12 bg-zinc-800 rounded-lg flex items-center justify-center text-zinc-100 mb-4">
                                    {feature.icon}
                                </div>
                                <h3 className={`text-xl font-semibold ${textClass} mb-2`}>{feature.title}</h3>
                                <p className={textSecondary}>{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className={`py-20 bg-zinc-900/50`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className={`text-3xl sm:text-4xl font-bold ${textClass} mb-4`}>
                            Trusted by Data Professionals
                        </h2>
                        <p className={`text-lg ${textSecondary}`}>
                            See what our users are saying about Kinos
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className={`${cardBg} ${borderClass} border rounded-xl p-6`}
                            >
                                <div className="flex items-center mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                                    ))}
                                </div>
                                <p className={`${textSecondary} mb-4`}>"{testimonial.content}"</p>
                                <div>
                                    <div className={`font-semibold ${textClass}`}>{testimonial.name}</div>
                                    <div className={`text-sm ${textSecondary}`}>{testimonial.role}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className={`text-3xl sm:text-4xl font-bold ${textClass} mb-4`}>
                        Ready to Transform Your Analysis?
                    </h2>
                    <p className={`text-lg ${textSecondary} mb-8`}>
                        Join thousands of professionals who are already using AI to make smarter data-driven decisions.
                    </p>
                    <SignUpButton mode="modal">
                        <button className="px-8 py-4 bg-zinc-800 text-zinc-100 rounded-lg hover:opacity-90 transition-all font-medium flex items-center space-x-2 mx-auto">
                            <span>Get Started Free</span>
                            <ArrowRight className="h-4 w-4" />
                        </button>
                    </SignUpButton>
                </div>
            </section>

            {/* Footer */}
            <footer className={`${cardBg} ${borderClass} border-t py-12`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center">
                                <Brain className="h-5 w-5 text-zinc-100" />
                            </div>
                            <span className={`text-lg font-bold ${textClass}`}>Kinos</span>
                        </div>
                        <div className={`text-sm ${textSecondary}`}>
                            © 2024 Kinos. All rights reserved.
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default LandingPage