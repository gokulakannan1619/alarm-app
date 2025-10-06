
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useClock } from './hooks/useClock';
import Clock from './components/Clock';
import AlarmSetter from './components/AlarmSetter';
import AlarmDisplay from './components/AlarmDisplay';

// Alarm sound from a royalty-free source
const ALARM_SOUND_URL = 'https://www.soundjay.com/buttons/sounds/beep-07a.mp3';

const RingingModal: React.FC<{ onStop: () => void }> = ({ onStop }) => (
  <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 backdrop-blur-sm">
    <div className="bg-white/10 border border-slate-700 p-8 rounded-lg shadow-2xl text-center animate-pulse">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-red-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
      <h2 className="text-4xl font-bold mb-4 text-white">Wake Up!</h2>
      <p className="text-lg mb-6 text-slate-300">Your alarm is ringing.</p>
      <button 
        onClick={onStop} 
        className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
      >
        Stop Alarm
      </button>
    </div>
  </div>
);

const App: React.FC = () => {
    const currentTime = useClock();
    const [alarmTime, setAlarmTime] = useState<string | null>(null);
    const [isAlarmSet, setIsAlarmSet] = useState<boolean>(false);
    const [isRinging, setIsRinging] = useState<boolean>(false);
    const audioRef = useRef<HTMLAudioElement>(null);

    const handleClearAlarm = useCallback(() => {
        setAlarmTime(null);
        setIsAlarmSet(false);
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }
    }, []);

    const handleSetAlarm = (time: string) => {
        setAlarmTime(time);
        setIsAlarmSet(true);
    };

    const handleStopRinging = useCallback(() => {
        setIsRinging(false);
        handleClearAlarm();
    }, [handleClearAlarm]);
    
    useEffect(() => {
        if (!isAlarmSet || !alarmTime || isRinging) return;

        const hours = currentTime.getHours();
        const minutes = currentTime.getMinutes();
        const period = hours >= 12 ? 'PM' : 'AM';
        const formattedHours = (hours % 12) === 0 ? 12 : hours % 12;
        const paddedHours = String(formattedHours).padStart(2, '0');
        const paddedMinutes = String(minutes).padStart(2, '0');

        const formattedCurrentTime = `${paddedHours}:${paddedMinutes}:${period}`;
        
        // Check if the current time matches the alarm time, and if seconds are 0 to fire only once per minute
        if (alarmTime === formattedCurrentTime && currentTime.getSeconds() === 0) {
            setIsRinging(true);
            audioRef.current?.play().catch(e => console.error("Error playing audio:", e));
        }
    }, [currentTime, alarmTime, isAlarmSet, isRinging]);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 selection:bg-cyan-300 selection:text-cyan-900">
            <div className="w-full max-w-2xl mx-auto space-y-8">
                <header className="text-center">
                    <h1 className="text-4xl font-bold text-slate-200 mb-2">Digital Alarm Clock</h1>
                    <p className="text-slate-400">Built with React & Tailwind CSS</p>
                </header>
                
                <main className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-2xl p-6 md:p-10 shadow-2xl shadow-slate-900/50 space-y-8">
                    <Clock time={currentTime} />
                    
                    {!isAlarmSet ? (
                      <AlarmSetter onSetAlarm={handleSetAlarm} isAlarmSet={isAlarmSet} />
                    ) : (
                      <AlarmDisplay alarmTime={alarmTime} onClearAlarm={handleClearAlarm} />
                    )}
                </main>
            </div>
            {isRinging && <RingingModal onStop={handleStopRinging} />}
            <audio ref={audioRef} src={ALARM_SOUND_URL} loop preload="auto" />
        </div>
    );
};

export default App;
