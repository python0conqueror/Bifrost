import React, { useState } from 'react';
import { AlertOctagon, PhoneCall, Shield, HeartPulse, Flame, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { emergencyService } from '../../services/emergencyService';
import { emergencyMockData } from '../../mockData/emergencyData';
import { useToast } from '../../components/feedback/Toast';

export const EmergencyPage = () => {
  const [sosActive, setSosActive] = useState(false);
  const [sosResult, setSosResult] = useState(null);
  const { addToast } = useToast();

  const handleSOS = async () => {
    setSosActive(true);
    const result = await emergencyService.triggerSOS('Building 7, Science Wing, Floor 2');
    setSosResult(result);
    addToast('EMERGENCY SOS DISPATCHED TO CAMPUS SECURITY & MEDICAL UNITS!', 'error');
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
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> DISPATCH CONFIRMED (#{sosResult.sosId})
            </h4>
            <p className="text-rose-200">Dispatched: {sosResult.dispatchedUnits.join(', ')}</p>
            <p className="text-emerald-400 font-bold">Estimated Arrival: ~{sosResult.eta}</p>
          </div>
        )}
      </Card>

      {/* Emergency Phone Directory */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {emergencyMockData.contacts.map((c, i) => (
          <Card key={i} className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">{c.title}</h4>
                <span className="text-xs font-mono text-rose-400 font-bold block mt-0.5">{c.phone}</span>
              </div>
            </div>
            <Button size="sm" variant="danger" onClick={() => addToast(`Dialing ${c.phone}...`, 'info')}>
              Call Now
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default EmergencyPage;
