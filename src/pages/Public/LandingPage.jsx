import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, Activity, Shield, Bus, Navigation, Building2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { useAuth } from '../../context/AuthContext';
import { ROUTES, getDashboardRoute } from '../../config/routes';

export const LandingPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const features = [
    { title: 'IoT Digital Twin', desc: 'Real-time 2.5D building floorplans, occupancy tracking, and energy metrics.', icon: Building2, color: 'text-blue-400' },
    { title: 'BIFROST Core AI', desc: 'Omnipresent assistant with context awareness and instant action cards.', icon: Sparkles, color: 'text-purple-400' },
    { title: 'Campus Wayfinding', desc: 'Turn-by-turn indoor and outdoor navigation between halls and labs.', icon: Navigation, color: 'text-emerald-400' },
    { title: 'Smart Canteen', desc: 'Browse menus, skip queues, and pre-order food with live counter status.', icon: Activity, color: 'text-amber-400' },
    { title: 'Transit Telemetry', desc: 'Live GPS campus bus tracking with ETA and seat occupancy meters.', icon: Bus, color: 'text-cyan-400' },
    { title: 'Digital Visitor Pass', desc: 'Instant QR gate pass generation for seamless security checkpoint access.', icon: Shield, color: 'text-rose-400' },
  ];

  const stats = [
    { value: '142', label: 'Smart Buildings Connected' },
    { value: '12.4K+', label: 'Active Students & Faculty' },
    { value: '99.9%', label: 'IoT System Uptime' },
    { value: '< 3s', label: 'AI Assistance Response Time' },
  ];

  return (
    <div className="min-h-screen bg-[#0B0F19] text-gray-100 selection:bg-blue-500/30">
      {/* Public Navbar */}
      <header className="sticky top-0 z-40 bg-gray-900/80 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate(ROUTES.PUBLIC.LANDING)}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-base font-black text-white tracking-wider">BIFROST</span>
            <span className="text-[10px] text-blue-400 block font-mono -mt-1">SMART CAMPUS OS</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <Button
              variant="primary"
              icon={ArrowRight}
              iconPosition="right"
              onClick={() => navigate(getDashboardRoute(user.role))}
            >
              Go to {user.role.toUpperCase()} Dashboard
            </Button>
          ) : (
            <>
              <Link to={ROUTES.PUBLIC.LOGIN} className="text-xs font-semibold text-gray-300 hover:text-white px-3 py-2">
                Sign In
              </Link>
              <Button
                variant="primary"
                onClick={() => navigate(ROUTES.PUBLIC.REGISTER)}
              >
                Create Account
              </Button>
            </>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-6 py-20 md:py-28 max-w-6xl mx-auto text-center space-y-8">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

        <Badge variant="blue" className="px-4 py-1">
          ✨ Next-Generation Digital Twin Operating System
        </Badge>

        <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight max-w-4xl mx-auto">
          Every Campus Service in One Intelligent Platform
        </h1>

        <p className="text-sm md:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">
          BIFROST unifies smart building IoT sensors, turn-by-turn wayfinding, live transit telemetry, canteen pre-orders, and omnipresent AI assistant into an enterprise digital twin.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          {user ? (
            <Button
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
              onClick={() => navigate(getDashboardRoute(user.role))}
            >
              Enter Campus Dashboard
            </Button>
          ) : (
            <Button
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
              onClick={() => navigate(ROUTES.PUBLIC.LOGIN)}
            >
              Explore Campus Portal
            </Button>
          )}
        </div>
      </section>

      {/* Stats Banner */}
      <section className="px-6 py-10 border-y border-white/10 bg-gray-900/50">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s, i) => (
            <div key={i} className="space-y-1">
              <span className="text-3xl font-extrabold text-white font-mono">{s.value}</span>
              <p className="text-xs text-gray-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-6 py-20 max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight">Smart Campus Capabilities</h2>
          <p className="text-xs text-gray-400">Integrated suite designed for Students, Faculty, Guests, and Administrators</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <Card key={i} className="p-6 space-y-3 hover:border-white/20 transition-all">
                <div className={`p-3 rounded-2xl bg-gray-900 border border-white/10 w-fit ${f.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-white">{f.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{f.desc}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 text-center text-xs text-gray-500">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>BIFROST © 2026 • AI-Powered Smart Campus Digital Twin</span>
          <div className="flex gap-4">
            <Link to={ROUTES.PUBLIC.LOGIN} className="hover:text-gray-300">Login</Link>
            <Link to={ROUTES.PUBLIC.REGISTER} className="hover:text-gray-300">Register</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
