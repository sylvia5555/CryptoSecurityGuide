import { GitBranch, Key, AlertTriangle } from "lucide-react";

export default function FoundationsSection() {
  return (
    <section id="foundations" className="py-20 bg-cyber-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-6 text-cyber-gold">Security Foundations</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Master these core concepts before diving into advanced security practices.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* Blockchain Basics */}
          <div className="bg-cyber-slate p-8 rounded-xl border border-cyber-gold/20 hover:border-cyber-gold/40 transition-all duration-300 shadow-none">
            <div className="text-center mb-6">
              <GitBranch className="w-12 h-12 text-cyber-gold mb-4 mx-auto" />
              <h3 className="font-orbitron text-xl font-bold text-white">Blockchain Basics</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Understand distributed ledgers, consensus mechanisms, and why decentralization 
              matters for your financial sovereignty.
            </p>
          </div>
          
          {/* Wallets & Keys */}
          <div className="bg-cyber-slate p-8 rounded-xl border border-cyber-gold/20 hover:border-cyber-gold/40 transition-all duration-300 shadow-none">
            <div className="text-center mb-6">
              <Key className="w-12 h-12 text-cyber-gold mb-4 mx-auto" />
              <h3 className="font-orbitron text-xl font-bold text-white">Wallets & Keys</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Learn the difference between public/private keys, seed phrases, and why 
              "not your keys, not your crypto" is the golden rule.
            </p>
          </div>
          
          {/* Threat Landscape */}
          <div className="bg-cyber-slate p-8 rounded-xl border border-cyber-gold/20 hover:border-cyber-gold/40 transition-all duration-300 shadow-none">
            <div className="text-center mb-6">
              <AlertTriangle className="w-12 h-12 text-cyber-gold mb-4 mx-auto" />
              <h3 className="font-orbitron text-xl font-bold text-white">Threat Landscape</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Identify common attack vectors: phishing, SIM swaps, clipboard malware, 
              social engineering, and smart contract vulnerabilities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
