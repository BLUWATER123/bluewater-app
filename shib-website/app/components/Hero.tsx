"use client";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse" style={{background: 'radial-gradient(circle, #7B3FF2 0%, transparent 70%)'}}></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse" style={{background: 'radial-gradient(circle, #00D4FF 0%, transparent 70%)', animationDelay: '1s'}}></div>
      </div>

      <div className="container mx-auto px-6 z-10">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Welcome to the Future of
            <span className="gradient-text"> Blockchain</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-8 animate-fade-in" style={{animationDelay: '0.2s'}}>
            Experience lightning-fast transactions with ultra-low fees on our Layer 2 solution
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in" style={{animationDelay: '0.4s'}}>
            <button className="px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 glow-effect" style={{background: 'linear-gradient(135deg, #7B3FF2 0%, #6329d6 100%)'}}>
              Get Started
            </button>
            <button className="px-8 py-4 rounded-full text-lg font-semibold border-2 transition-all duration-300 hover:scale-105" style={{borderColor: '#7B3FF2', color: '#7B3FF2'}}>
              Learn More
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 animate-fade-in" style={{animationDelay: '0.6s'}}>
            <div className="glass-effect rounded-2xl p-6 hover:scale-105 transition-transform duration-300">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">$2.5B+</div>
              <div className="text-gray-400">Total Value Locked</div>
            </div>
            <div className="glass-effect rounded-2xl p-6 hover:scale-105 transition-transform duration-300">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">1M+</div>
              <div className="text-gray-400">Active Users</div>
            </div>
            <div className="glass-effect rounded-2xl p-6 hover:scale-105 transition-transform duration-300">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">50+</div>
              <div className="text-gray-400">dApps</div>
            </div>
            <div className="glass-effect rounded-2xl p-6 hover:scale-105 transition-transform duration-300">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">&lt;$0.01</div>
              <div className="text-gray-400">Avg. Fee</div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
}
