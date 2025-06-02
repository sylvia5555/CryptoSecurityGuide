import { Lock, Shield, Globe, Monitor, HardDrive, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ToolkitSection() {
  return (
    <section id="toolkit" className="py-20 bg-cyber-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-6 text-cyber-gold">Security Toolkit</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Essential tools and services to fortify your crypto security posture.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Password Managers */}
          <div className="bg-cyber-slate p-6 rounded-xl border border-cyber-gold/20 shadow-none">
            <div className="text-center mb-4">
              <Lock className="w-12 h-12 text-cyber-gold mb-3 mx-auto" />
              <h3 className="font-orbitron text-lg font-bold text-white">Password Managers</h3>
            </div>
            <ul className="text-sm text-gray-300 space-y-2">
              <li>• Bitwarden (Open source)</li>
              <li>• 1Password</li>
              <li>• KeePass (Local storage)</li>
            </ul>
          </div>
          
          {/* 2FA Apps */}
          <div className="bg-cyber-slate p-6 rounded-xl border border-cyber-gold/20 shadow-none">
            <div className="text-center mb-4">
              <Shield className="w-12 h-12 text-cyber-gold mb-3 mx-auto" />
              <h3 className="font-orbitron text-lg font-bold text-white">2FA Apps</h3>
            </div>
            <ul className="text-sm text-gray-300 space-y-2">
              <li>• Authy</li>
              <li>• Google Authenticator</li>
              <li>• Hardware keys (YubiKey)</li>
            </ul>
          </div>
          
          {/* VPN Services */}
          <div className="bg-cyber-slate p-6 rounded-xl border border-cyber-gold/20 shadow-none">
            <div className="text-center mb-4">
              <Globe className="w-12 h-12 text-cyber-gold mb-3 mx-auto" />
              <h3 className="font-orbitron text-lg font-bold text-white">VPN Services</h3>
            </div>
            <ul className="text-sm text-gray-300 space-y-2">
              <li>• ProtonVPN</li>
              <li>• Mullvad</li>
              <li>• NordVPN</li>
            </ul>
          </div>
          
          {/* Secure OS */}
          <div className="bg-cyber-slate p-6 rounded-xl border border-cyber-gold/20 shadow-none">
            <div className="text-center mb-4">
              <Monitor className="w-12 h-12 text-cyber-gold mb-3 mx-auto" />
              <h3 className="font-orbitron text-lg font-bold text-white">Secure Operating Systems</h3>
            </div>
            <ul className="text-sm text-gray-300 space-y-2">
              <li>• Qubes OS</li>
              <li>• Tails</li>
              <li>• GrapheneOS (Mobile)</li>
            </ul>
          </div>
          
          {/* Hardware */}
          <div className="bg-cyber-slate p-6 rounded-xl border border-cyber-gold/20 shadow-none">
            <div className="text-center mb-4">
              <HardDrive className="w-12 h-12 text-cyber-gold mb-3 mx-auto" />
              <h3 className="font-orbitron text-lg font-bold text-white">Hardware Security</h3>
            </div>
            <ul className="text-sm text-gray-300 space-y-2">
              <li>• Ledger Nano S/X</li>
              <li>• Trezor Model T</li>
              <li>• Coldcard</li>
            </ul>
          </div>
          
          {/* Coming Soon */}
          <div className="bg-gradient-to-br from-cyber-gold/10 to-cyber-gold/5 p-6 rounded-xl border border-cyber-gold/50 shadow-none">
            <div className="text-center mb-4">
              <Rocket className="w-12 h-12 text-cyber-gold mb-3 mx-auto" />
              <h3 className="font-orbitron text-lg font-bold text-cyber-gold">CryptoOpsec Tools</h3>
            </div>
            <p className="text-sm text-gray-300 text-center mb-4">
              Exclusive security tools coming soon. Join our waitlist for early access.
            </p>
            <Button className="w-full bg-cyber-gold hover:bg-cyber-gold-dark text-cyber-dark font-semibold shadow-none">
              Join Waitlist
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
