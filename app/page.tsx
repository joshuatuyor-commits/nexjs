import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-indigo-900">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm">S</span>
          </div>
          <span className="text-xl font-bold text-gray-900 dark:text-white">SampleApp</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600 dark:text-gray-300">
          <a href="#features" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Features</a>
          <a href="#pricing" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Pricing</a>
          <a href="#about" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About</a>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
          >
            Sign up
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 pt-24 pb-20">
        <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold text-indigo-700 bg-indigo-100 dark:bg-indigo-900/50 dark:text-indigo-300 rounded-full tracking-wide uppercase">
          🚀 Now in Beta
        </span>
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight max-w-3xl">
          Build something{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
            amazing
          </span>{" "}
          today
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-500 dark:text-gray-400 max-w-2xl leading-relaxed">
          SampleApp gives you all the tools you need to launch your next big idea — fast, reliable, and beautifully designed.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link
            href="/signup"
            className="px-8 py-3.5 text-base font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 dark:shadow-indigo-900"
          >
            Get started for free
          </Link>
          <a
            href="#features"
            className="px-8 py-3.5 text-base font-semibold text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm"
          >
            Learn more
          </a>
        </div>
        <p className="mt-5 text-sm text-gray-400 dark:text-gray-500">No credit card required · Free forever plan available</p>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white dark:bg-gray-900 border-y border-gray-100 dark:border-gray-800">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "10K+", label: "Active Users" },
            { value: "99.9%", label: "Uptime" },
            { value: "50+", label: "Integrations" },
            { value: "4.9★", label: "User Rating" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">{stat.value}</p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Everything you need</h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Powerful features designed to help you move faster and build better products.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: "⚡",
              title: "Lightning Fast",
              desc: "Optimized for performance from the ground up. Your users will notice the difference.",
            },
            {
              icon: "🔒",
              title: "Secure by Default",
              desc: "Enterprise-grade security built in. Your data is always protected and private.",
            },
            {
              icon: "🎨",
              title: "Beautiful UI",
              desc: "Stunning, accessible components that look great on every device and screen size.",
            },
            {
              icon: "📊",
              title: "Analytics",
              desc: "Deep insights into how your users interact with your product in real time.",
            },
            {
              icon: "🔗",
              title: "Integrations",
              desc: "Connect with 50+ tools you already use. Slack, GitHub, Stripe, and more.",
            },
            {
              icon: "🌍",
              title: "Global Scale",
              desc: "Deploy to edge locations worldwide and serve users with minimal latency.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Simple, transparent pricing</h2>
            <p className="mt-4 text-gray-500 dark:text-gray-400">Start free, scale as you grow.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Free",
                price: "$0",
                period: "/month",
                desc: "Perfect for side projects",
                features: ["Up to 3 projects", "1GB storage", "Community support", "Basic analytics"],
                cta: "Get started",
                highlight: false,
              },
              {
                name: "Pro",
                price: "$19",
                period: "/month",
                desc: "For growing teams",
                features: ["Unlimited projects", "50GB storage", "Priority support", "Advanced analytics", "Custom domains"],
                cta: "Start free trial",
                highlight: true,
              },
              {
                name: "Enterprise",
                price: "$99",
                period: "/month",
                desc: "For large organizations",
                features: ["Everything in Pro", "500GB storage", "Dedicated support", "SSO & SAML", "SLA guarantee"],
                cta: "Contact sales",
                highlight: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`p-8 rounded-2xl border ${
                  plan.highlight
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-200 dark:shadow-indigo-900 scale-105"
                    : "bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700"
                }`}
              >
                <p className={`text-sm font-semibold uppercase tracking-wide ${plan.highlight ? "text-indigo-200" : "text-indigo-600 dark:text-indigo-400"}`}>
                  {plan.name}
                </p>
                <div className="mt-3 flex items-end gap-1">
                  <span className={`text-4xl font-extrabold ${plan.highlight ? "text-white" : "text-gray-900 dark:text-white"}`}>{plan.price}</span>
                  <span className={`text-sm mb-1 ${plan.highlight ? "text-indigo-200" : "text-gray-400"}`}>{plan.period}</span>
                </div>
                <p className={`mt-2 text-sm ${plan.highlight ? "text-indigo-200" : "text-gray-500 dark:text-gray-400"}`}>{plan.desc}</p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className={`flex items-center gap-2 text-sm ${plan.highlight ? "text-indigo-100" : "text-gray-600 dark:text-gray-300"}`}>
                      <span className={plan.highlight ? "text-indigo-200" : "text-indigo-500"}>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/signup"
                  className={`mt-8 block text-center py-3 rounded-xl text-sm font-semibold transition-colors ${
                    plan.highlight
                      ? "bg-white text-indigo-600 hover:bg-indigo-50"
                      : "bg-indigo-600 text-white hover:bg-indigo-700"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Ready to get started?</h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400">
            Join thousands of developers and teams already building with SampleApp.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="px-8 py-3.5 text-base font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 dark:shadow-indigo-900"
            >
              Create free account
            </Link>
            <Link
              href="/login"
              className="px-8 py-3.5 text-base font-semibold text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Sign in
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="py-10 px-6 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-xs">S</span>
            </div>
            <span className="font-bold text-gray-900 dark:text-white">SampleApp</span>
          </div>
          <p className="text-sm text-gray-400 dark:text-gray-500">© 2026 SampleApp. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-gray-400 dark:text-gray-500">
            <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
