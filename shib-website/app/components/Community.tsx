export default function Community() {
  const socials = [
    { name: "Twitter", followers: "500K+", color: "#1DA1F2" },
    { name: "Discord", members: "250K+", color: "#5865F2" },
    { name: "Telegram", members: "300K+", color: "#0088cc" },
    { name: "GitHub", stars: "15K+", color: "#333" }
  ];

  return (
    <section id="community" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Join Our <span className="gradient-text">Community</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Connect with thousands of developers, traders, and blockchain enthusiasts
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {socials.map((social, index) => (
            <div
              key={index}
              className="glass-effect rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300 cursor-pointer group"
            >
              <div
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: social.color + "20", border: `2px solid ${social.color}` }}
              >
                <div className="w-8 h-8 rounded-full" style={{ backgroundColor: social.color }}></div>
              </div>
              <h3 className="text-2xl font-bold mb-2">{social.name}</h3>
              <p className="text-gray-400">{social.followers || social.members}</p>
            </div>
          ))}
        </div>

        <div className="glass-effect rounded-3xl p-8 md:p-12 text-center">
          <h3 className="text-3xl font-bold mb-4">Stay Updated</h3>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Subscribe to our newsletter for the latest updates, announcements, and ecosystem news
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full bg-white bg-opacity-5 border border-gray-700 focus:border-purple-500 focus:outline-none transition-colors duration-300"
            />
            <button className="px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 glow-effect whitespace-nowrap" style={{background: 'linear-gradient(135deg, #7B3FF2 0%, #6329d6 100%)'}}>
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
