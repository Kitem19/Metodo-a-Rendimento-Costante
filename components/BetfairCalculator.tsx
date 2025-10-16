import React, { useState, useMemo } from 'react';

const BetfairCalculator: React.FC = () => {
    const [commission, setCommission] = useState(5);
    const [backOdds, setBackOdds] = useState(2.0);
    const [layOdds, setLayOdds] = useState(2.1);

    const netBackOdds = useMemo(() => (backOdds > 1 ? (backOdds - 1) * (1 - commission / 100) + 1 : 1), [backOdds, commission]);
    const inverseLayOdds = useMemo(() => (layOdds > 1 ? layOdds / (layOdds - 1) : Infinity), [layOdds]);

    return (
        <div className="bg-slate-800/70 backdrop-blur-sm border border-slate-700 p-4 rounded-lg shadow-lg">
            <h3 className="text-lg font-bold text-cyan-300 mb-4 flex items-center border-b border-cyan-800 pb-2">
                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                Betfair Calculator
            </h3>
            <div className="space-y-4">
                <CalcInput label="Commissione (%)" value={commission} onChange={e => setCommission(parseFloat(e.target.value) || 0)} />
                <hr className="border-slate-700" />
                <div>
                    <h4 className="font-semibold text-gray-300 text-sm mb-2">Quota BACK Netta</h4>
                    <CalcInput label="Quota da giocare in BACK" value={backOdds} onChange={e => setBackOdds(parseFloat(e.target.value) || 0)} />
                    <p className="text-sm mt-2">Quota al netto delle commissioni: <span className="font-bold text-yellow-300 text-base">{netBackOdds.toFixed(2)}</span></p>
                </div>
                <hr className="border-slate-700" />
                <div>
                    <h4 className="font-semibold text-gray-300 text-sm mb-2">Inversione Quota LAY</h4>
                     <CalcInput label="Quota da giocare in LAY" value={layOdds} onChange={e => setLayOdds(parseFloat(e.target.value) || 0)} />
                    <p className="text-sm mt-2">Quota inversa BACK: <span className="font-bold text-yellow-300 text-base">{isFinite(inverseLayOdds) ? inverseLayOdds.toFixed(2) : 'N/A'}</span></p>
                </div>
            </div>
        </div>
    );
};

const CalcInput: React.FC<{label: string; value: number; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;}> = ({label, value, onChange}) => (
    <div>
        <label className="block text-xs font-medium text-gray-400 mb-1">{label}</label>
        <input 
            type="number" 
            step="0.01" 
            value={value} 
            onChange={onChange} 
            className="w-full bg-slate-900 border border-slate-600 text-yellow-300 rounded-md shadow-sm focus:ring-cyan-500 focus:border-cyan-500 px-3 py-2 text-center" 
        />
    </div>
);

export default BetfairCalculator;
