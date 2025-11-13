export default function Developers() {
  return (
    <section id="developers" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="glass-effect rounded-3xl p-8 md:p-12 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 blur-3xl" style={{background: 'radial-gradient(circle, #7B3FF2 0%, transparent 70%)'}}></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Built for <span className="gradient-text">Developers</span>
              </h2>
              <p className="text-xl text-gray-400 mb-8">
                Everything you need to build, deploy, and scale your decentralized applications
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{backgroundColor: '#7B3FF2'}}>
                    <span className="text-white font-bold">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Comprehensive Documentation</h4>
                    <p className="text-gray-400 text-sm">Step-by-step guides and API references</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{backgroundColor: '#00D4FF'}}>
                    <span className="text-white font-bold">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Developer Tools & SDKs</h4>
                    <p className="text-gray-400 text-sm">Libraries for all major programming languages</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{backgroundColor: '#FF6B35'}}>
                    <span className="text-white font-bold">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Testnet & Faucet</h4>
                    <p className="text-gray-400 text-sm">Test your dApps risk-free before mainnet</p>
                  </div>
                </div>
              </div>

              <button className="px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 glow-effect" style={{background: 'linear-gradient(135deg, #7B3FF2 0%, #6329d6 100%)'}}>
                View Documentation
              </button>
            </div>

            <div className="glass-effect rounded-2xl p-6 font-mono text-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="ml-2 text-gray-400">example.js</span>
              </div>
              <pre className="text-gray-300 overflow-x-auto">
{`import { ShibChain } from '@shib/sdk';

const shib = new ShibChain({
  network: 'mainnet',
  apiKey: 'your-api-key'
});

async function transfer() {
  const tx = await shib.transfer({
    to: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    amount: '1.5',
    token: 'SHIB'
  });
  
  console.log('Transaction:', tx.hash);
}`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
