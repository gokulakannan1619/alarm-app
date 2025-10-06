
import React from 'react';

interface AlarmDisplayProps {
    alarmTime: string | null;
    onClearAlarm: () => void;
}

const AlarmDisplay: React.FC<AlarmDisplayProps> = ({ alarmTime, onClearAlarm }) => {
    if (!alarmTime) {
        return null;
    }

    return (
        <div className="flex items-center justify-between bg-slate-700/50 p-4 rounded-lg">
            <div className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                    <span className="text-slate-400 text-sm">Alarm set for</span>
                    <p className="font-mono text-xl font-semibold">{alarmTime.replace(/:/g, ' : ')}</p>
                </div>
            </div>
            <button 
                onClick={onClearAlarm} 
                className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-slate-400"
            >
                Clear
            </button>
        </div>
    );
};

export default AlarmDisplay;
