import React, { useState } from 'react';
import { AlertOctagon, PhoneCall, Shield, HeartPulse, Flame, Copy, Check, Info, ShieldAlert, Car, Building2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { emergencyService } from '../../services/emergencyService';
import { useToast } from '../../components/feedback/Toast';

export const EmergencyPage = () => {
  const [sosActive, setSosActive] = useState(false);
  const [sosResult, setSosResult] = useState(null);
  const [copiedPhone, setCopiedPhone] = useState(null);
  const { addToast } = useToast();

  const emergencyContacts = [
    { title: 'Campus Security HQ', phone: '+91 98765-43210', category: 'Security', icon: Shield, desc: '24/7 Gate & Patrol Control' },
    { title: 'Medical Emergency Center', phone: '+91 98765-43211', category: 'Medical', icon: HeartPulse, desc: 'Ambulance & Campus Clinic' },
    { title: 'Campus Fire & Safety Unit', phone: '+91 98765-43212', category: 'Fire', icon: Flame, desc: 'Fire Suppression & Evacuation' },
    { title: 'Local Police Precinct Dispatch', phone: '+91 98765-43213', category: 'Police', icon: ShieldAlert, desc: 'External Law Enforcement' },
    { title: 'Women’s Campus Safety Desk', phone: '+91 98765-43214', category: 'Helpdesk', icon: PhoneCall, desc: 'Safe Escort & Anti-Harassment' },
    { title: 'Traffic & Vehicle Assistance', phone: '+91 98765-43215', category: 'Accident', icon: Car, desc: 'Accident & Parking Helpline' },
  ];

  const safetyGuide = [
    { title: 'Medical Emergencies', instructions: '1. Press SOS or call Clinic (+91 98765-43211).\n2. Keep victim still and comfortable.\n3. Send someone to meet responders at the building entrance.' },
    { title: 'Fire Outbreaks', instructions: '1. Pull the nearest manual fire alarm lever.\n2. Evacuate via emergency stairs (do not use elevators).\n3. Assemble at the Main Lawn Quad.' },
    { title: 'Structural / Power Failure', instructions: '1. Remain in safe lit zones.\n2. Contact Infrastructure Desk.\n3. Follow emergency exit signs.' },
  ];

  const handleSOS = async () => {
    setSosActive(true);
    const result = await emergencyService.triggerSOS('Building 7, Science Wing, Floor 2');
    setSosResult(result);
    addToast('EMERGENCY SOS DISPATCHED TO CAMPUS SECURITY & MEDICAL UNITS!', 'error');
  };

  const handleCopyPhone = (phone) => {
    navigator.clipboard.writeText(phone);
    setCopiedPhone(phone);
    addToast(`Copied ${phone} to clipboard`, 'info');
    setTimeout(() => setCopiedPhone(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* SOS Giant Button Hero */}
      <Card className="bg-gradient-to-r from-rose-950/60 via-red-950/40 to-gray-900/60 border-rose-500/40 p-8 text-center space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-rose-400">EMERGENCY RESPONSE SYSTEM</span>
          <h1 className="text-3xl font-black text-white mt-1">Campus Distress & Safety Dispatch</h1>
          <p className="text-xs text-gray-300 max-w-xl mx-auto mt-1">
            Pressing the SOS button instantly broadcasts your exact GPS coordinates to Campus Security, Medical Responders, and Emergency HQ.
          </p>
        </div>

        {/* SOS Button */}
        <div className="flex flex-col items-center justify-center pt-2">
          <button
            onClick={handleSOS}
            className={`w-40 h-40 rounded-full font-black text-2xl text-white shadow-2xl flex flex-col items-center justify-center gap-1 border-4 transition-all duration-300 transform active:scale-95 ${
              sosActive
                ? 'bg-rose-600 border-white animate-pulse shadow-rose-600/50'
                : 'bg-gradient-to-b from-rose-500 to-red-700 border-rose-400 hover:scale-105 shadow-rose-600/40'
            }`}
          >
            <AlertOctagon className="w-10 h-10" />
            <span>SOS</span>
            <span className="text-[10px] font-normal uppercase tracking-wider">Press to Alert</span>
          </button>
        </div>

        {sosResult && (
          <div className="p-4 rounded-2xl bg-rose-500/20 border border-rose-500/40 max-w-md mx-auto text-xs space-y-1">
            <h4 className="font-bold text-white flex items-center justify-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-400" /> DISPATCH CONFIRMED (#{sosResult.sosId})
            </h4>
            <p className="text-rose-200">Dispatched: {sosResult.dispatchedUnits.join(', ')}</p>
            <p className="text-emerald-400 font-bold">Estimated Arrival: ~{sosResult.eta}</p>
          </div>
        )}
      </Card>

      {/* Emergency Phone Directory */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <PhoneCall className="w-4 h-4 text-rose-400" /> 24/7 Campus Emergency Contacts
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {emergencyContacts.map((c, i) => {
            const Icon = c.icon;
            const isCopied = copiedPhone === c.phone;
            return (
              <Card key={i} className="flex flex-col justify-between space-y-3">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-2xl bg-rose-500/10 text-rose-400 border border-rose-500/20 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <Badge variant="danger" className="mb-1">{c.category}</Badge>
                    <h4 className="text-xs font-bold text-white leading-tight">{c.title}</h4>
                    <p className="text-[11px] text-gray-400 mt-0.5">{c.desc}</p>
                    <span className="text-xs font-mono text-rose-400 font-bold block mt-1">{c.phone}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                  <Button size="sm" variant="danger" onClick={() => addToast(`Calling ${c.title} at ${c.phone}...`, 'info')} className="flex-1 py-1.5">
                    Call Now
                  </Button>
                  <button
                    onClick={() => handleCopyPhone(c.phone)}
                    className="p-2 rounded-xl bg-gray-900 border border-white/10 hover:bg-white/10 text-gray-300"
                    title="Copy Phone Number"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Safety Instructions & Emergency Guides */}
      <Card space-y-4>
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Info className="w-4 h-4 text-blue-400" /> Campus Safety Instructions & Protocols
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {safetyGuide.map((g, i) => (
            <div key={i} className="p-4 rounded-2xl bg-gray-900/80 border border-white/10 space-y-2">
              <h4 className="text-xs font-bold text-rose-300">{g.title}</h4>
              <p className="text-xs text-gray-300 whitespace-pre-line leading-relaxed">{g.instructions}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default EmergencyPage;
