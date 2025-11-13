export default function Ecosystem() {
  const dapps = [
    { name: "DeFi Exchange", category: "Trading", color: "#7B3FF2" },
    { name: "NFT Marketplace", category: "NFTs", color: "#00D4FF" },
    { name: "Lending Protocol", category: "DeFi", color: "#FF6B35" },
    { name: "Gaming Platform", category: "Gaming", color: "#10B981" },
    { name: "Staking Hub", category: "Staking", color: "#F59E0B" },
    { name: "Bridge Protocol", category: "Infrastructure", color: "#8B5CF6" }
  ];

  return (
    <section id="ecosystem" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Thriving <span className="gradient-text">Ecosystem</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Discover the growing network of dApps and protocols built on our platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {dapps.map((dapp, index) => (
            <div
              key={index}
              className="glass-effect rounded-2xl p-6 hover:scale-105 transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300"
                  style={{ backgroundColor: dapp.color + "20", border: `2px solid ${dapp.color}` }}
                >
                  <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: dapp.color }}></div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">{dapp.name}</h3>
                  <p className="text-gray-400 text-sm">{dapp.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="px-8 py-4 rounded-full text-lg font-semibold border-2 transition-all duration-300 hover:scale-105" style={{borderColor: '#7B3FF2', color: '#7B3FF2'}}>
            Explore All dApps
          </button>
        </div>
      </div>
    </section>
  );
}
