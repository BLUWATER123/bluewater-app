export default function Features() {
  const features = [
    {
      title: "Lightning Fast",
      description: "Process thousands of transactions per second with instant finality",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Ultra Low Fees",
      description: "Pay minimal gas fees, making microtransactions economically viable",
      gradient: "from-cyan-500 to-blue-500"
    },
    {
      title: "Highly Scalable",
      description: "Built to handle massive growth without compromising performance",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      title: "Secure & Decentralized",
      description: "Inherit security from Layer 1 while maintaining full decentralization",
      gradient: "from-orange-500 to-red-500"
    },
    {
      title: "EVM Compatible",
      description: "Deploy your existing Ethereum smart contracts without modifications",
      gradient: "from-violet-500 to-purple-500"
    },
    {
      title: "Developer Friendly",
      description: "Comprehensive tools and documentation to build amazing dApps",
      gradient: "from-blue-500 to-indigo-500"
    }
  ];

  return (
    <section id="features" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="gradient-text">Our Platform</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Built for the next generation of decentralized applications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass-effect rounded-2xl p-8 hover:scale-105 transition-all duration-300 group cursor-pointer"
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} mb-6 flex items-center justify-center group-hover:rotate-6 transition-transform duration-300`}>
                <div className="w-8 h-8 bg-white rounded-lg"></div>
              </div>
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
