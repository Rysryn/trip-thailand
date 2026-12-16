import React, { useState } from 'react';
import { useTrip } from '../../context/TripContext';
import { 
  Navigation, 
  ShieldCheck, 
  AlertTriangle, 
  Clock, 
  DollarSign, 
  Luggage, 
  CheckCircle2, 
  Star,
  ExternalLink,
  Car,
  Bike,
  Train,
  Ship,
  Info
} from 'lucide-react';

export const TransportAndScooterPlanner: React.FC = () => {
  const { 
    transports, 
    scooters, 
    luggageOptions, 
    selectedLuggageOption, 
    setSelectedLuggageOption, 
    formatDualCurrency 
  } = useTrip();

  const [activeTab, setActiveTab] = useState<'matrix' | 'scooters' | 'luggage'>('matrix');

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="pb-4 border-b border-ink-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink-900">
            Getting around
          </h2>
          <p className="text-sm text-ink-600 mt-0.5">
            BTS, coaches, private cars, songthaews and scooter rentals, with the licence rules for Indian travellers.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1.5 p-1 rounded-lg bg-chalk-100 border border-chalk-200">
          <button
            onClick={() => setActiveTab('matrix')}
            className={`px-3 py-1.5 rounded-md text-sm font-semibold transition-all ${
              activeTab === 'matrix' ? 'bg-ink-900 text-white' : 'text-ink-700 hover:bg-chalk-200'
            }`}
          >
            Transit Matrix
          </button>
          <button
            onClick={() => setActiveTab('scooters')}
            className={`px-3 py-1.5 rounded-md text-sm font-semibold transition-all ${
              activeTab === 'scooters' ? 'bg-ink-900 text-white' : 'text-ink-700 hover:bg-chalk-200'
            }`}
          >
            Scooter Rentals & Safety
          </button>
          <button
            onClick={() => setActiveTab('luggage')}
            className={`px-3 py-1.5 rounded-md text-sm font-semibold transition-all ${
              activeTab === 'luggage' ? 'bg-ink-900 text-white' : 'text-ink-700 hover:bg-chalk-200'
            }`}
          >
            Day 5 Luggage Decision
          </button>
        </div>
      </div>

      {/* SECTION 1: TRANSIT MATRIX */}
      {activeTab === 'matrix' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {transports.map((tr) => (
              <div
                key={tr.id}
                className="p-4 rounded-lg bg-white border border-ink-200 flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-gulf-100 text-ink-800 text-sm font-bold">
                      {tr.modeLabel}
                    </span>
                    {tr.isRecommended && (
                      <span className="px-2 py-0.5 rounded-full bg-saffron-100 text-saffron-800 text-sm font-bold">
                        ★ Recommended Option
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-semibold text-xl text-ink-900 mt-2 leading-snug">
                    {tr.route}
                  </h3>
                  <div className="text-sm text-ink-600 flex items-center gap-2 mt-0.5">
                    <span>{tr.from}</span>
                    <span>→</span>
                    <span>{tr.to}</span>
                  </div>

                  <p className="text-sm text-ink-600 mt-2 leading-relaxed">
                    {tr.notes}
                  </p>
                </div>

                <div className="pt-3 border-t border-chalk-200 grid grid-cols-2 gap-2 text-sm">
                  <div className="bg-chalk-50 p-2 rounded-md">
                    <span className="block text-sm text-ink-600">Cost per person</span>
                    <span className="font-bold text-ink-900">{formatDualCurrency(tr.costPerPersonTHB).thb}</span>
                  </div>
                  <div className="bg-chalk-50 p-2 rounded-md">
                    <span className="block text-sm text-ink-600">Duration</span>
                    <span className="font-bold text-ink-800">{tr.durationMinutes} min</span>
                  </div>
                  <div className="col-span-2 rounded-md bg-chalk-50 p-2">
                    <span className="block text-sm text-ink-600">Luggage space</span>
                    <span className="font-bold text-ink-800">{tr.luggageCapacity}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 2: SCOOTER RENTALS & INDIAN IDP SAFETY */}
      {activeTab === 'scooters' && (
        <div className="space-y-6">
          {/* Critical Legal Warning Banner */}
          <div className="p-5 rounded-lg bg-saffron-50 border-2 border-saffron-400 space-y-3">
            <div className="flex items-center gap-2.5 text-saffron-900 font-display font-semibold text-xl">
              <ShieldCheck className="w-5 h-5 text-ink-900" />
              Mandatory Legal & Safety Protocols for Indian Two-Wheeler Riders
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-saffron-900 leading-relaxed">
              <div className="space-y-1.5">
                <p><strong>1. Licence Requirements:</strong> Riders MUST hold a valid physical Indian Driving Licence with motorcycle endorsement AND an International Driving Permit (IDP) issued under the 1949 Geneva Convention.</p>
                <p><strong>2. Mandatory Helmets:</strong> Thai police conduct frequent checkpoints in Pattaya and Bang Saen. Fines for riding without a helmet start at ฿500–1,000, and it invalidates personal health insurance.</p>
              </div>
              <div className="space-y-1.5">
                <p><strong>3. Travel Insurance Verification:</strong> Verify that your international policy explicitly covers two-wheeler accidents and check for engine size limits (most policies require &lt; 150cc).</p>
                <p><strong>4. Handover Inspection:</strong> Always take a full 360° video of the scooter upon rental handover to document pre-existing scratches and protect your cash deposit.</p>
              </div>
            </div>
          </div>

          {/* City by City Scooter Evaluation */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {scooters.map((scoot) => (
              <div
                key={scoot.id}
                className="p-4 rounded-lg bg-white border border-ink-200 flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display font-semibold text-2xl text-ink-900">{scoot.city}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-sm font-bold ${
                      scoot.recommended ? 'bg-pine-100 text-pine-800' : 'bg-chalk-100 text-ink-600'
                    }`}>
                      {scoot.recommended ? '✓ Recommended' : 'Optional / Taxis Preferred'}
                    </span>
                  </div>

                  <p className="text-sm text-ink-700 mt-2 font-medium">
                    {scoot.model} ({scoot.engineCC}cc)
                  </p>
                  <p className="text-sm text-ink-600 mt-1 leading-relaxed">
                    {scoot.notes}
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-chalk-200 text-sm">
                  <div className="flex justify-between">
                    <span className="text-ink-600">Daily Hire Rate:</span>
                    <span className="font-bold text-ink-900">{formatDualCurrency(scoot.dailyRateTHB).thb} / day</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-600">Estimated Fuel:</span>
                    <span className="font-medium">฿{scoot.fuelEstimateTHB} / day</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-600">Refundable Deposit:</span>
                    <span className="font-medium">฿{scoot.depositTHB}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-600">Helmets Included:</span>
                    <span className="font-medium text-pine-700">✓ 2 Helmets</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Cost Comparison Matrix */}
          <div className="p-4 rounded-lg bg-chalk-100 border border-ink-200 text-sm space-y-2">
            <h4 className="font-display font-bold text-sm text-ink-900">
              Economic Comparison: Scooter vs Grab in Bang Saen
            </h4>
            <p className="text-ink-700 leading-relaxed">
              In Bang Saen, 4 separate Grab rides (Hotel → Nong Mon → Red Temp → Khao Sam Muk → Beach) cost approx <strong>฿500–600</strong> total. Renting a scooter for 24 hours costs <strong>฿250 + ฿60 fuel (฿310 total)</strong>, offering complete spontaneous freedom to explore coastal alleyways and viewpoints at half the price.
            </p>
          </div>
        </div>
      )}

      {/* SECTION 3: DAY 5 LUGGAGE DECISION MATRIX */}
      {activeTab === 'luggage' && (
        <div className="space-y-5">
          <div className="p-4 rounded-lg bg-gulf-50 border border-gulf-100 text-sm text-ink-900">
            <span className="font-bold">Context:</span> On Day 5, we check out of Bang Saen, explore Ang Sila and Si Racha, and return to Bangkok for the second stay. We have evaluated 3 distinct logistical approaches:
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {luggageOptions.map((opt) => (
              <div
                key={opt.id}
                onClick={() => setSelectedLuggageOption(opt.id)}
                className={`p-5 rounded-lg border-2 transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                  selectedLuggageOption === opt.id
                    ? 'border-saffron-500 bg-white ring-2 ring-saffron-200'
                    : 'border-ink-200 bg-chalk-50 hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display font-semibold text-xl text-ink-900">
                      {opt.title.split(':')[0]}
                    </span>
                    {opt.recommended && (
                      <span className="px-2 py-0.5 rounded-full bg-saffron-100 text-saffron-800 text-sm font-bold">
                        ★ Recommended
                      </span>
                    )}
                  </div>

                  <h4 className="font-semibold text-sm text-ink-900 mt-1">
                    {opt.title.split(':')[1]}
                  </h4>

                  <p className="text-sm text-ink-600 mt-2 leading-relaxed">
                    {opt.description}
                  </p>

                  <div className="mt-3 space-y-1">
                    <span className="text-sm font-bold text-ink-600 block">Pros:</span>
                    {opt.pros.map((p, i) => (
                      <div key={i} className="text-sm text-pine-800 flex items-center gap-1.5">
                        <span>✓</span> <span>{p}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-2 space-y-1">
                    <span className="text-sm font-bold text-ink-600 block">Cons:</span>
                    {opt.cons.map((c, i) => (
                      <div key={i} className="text-sm text-taxi-700 flex items-center gap-1.5">
                        <span>✗</span> <span>{c}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-chalk-200 flex items-center justify-between text-sm">
                  <div>
                    <span className="text-sm text-ink-600 block">Estimated Cost</span>
                    <span className="font-bold text-ink-900">{formatDualCurrency(opt.costTHB).combined}</span>
                  </div>
                  <button
                    className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-all ${
                      selectedLuggageOption === opt.id
                        ? 'bg-saffron-400 text-ink-900'
                        : 'bg-chalk-200 text-ink-700'
                    }`}
                  >
                    {selectedLuggageOption === opt.id ? 'Selected' : 'Select Plan'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
