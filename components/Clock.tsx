
import React from 'react';

interface ClockProps {
    time: Date;
}

const formatTimeUnit = (unit: number): string => unit.toString().padStart(2, '0');

const Clock: React.FC<ClockProps> = ({ time }) => {
    const hours = time.getHours();
    const minutes = time.getMinutes();
    const seconds = time.getSeconds();
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = formatTimeUnit(hours % 12 === 0 ? 12 : hours % 12);
    const displayMinutes = formatTimeUnit(minutes);
    const displaySeconds = formatTimeUnit(seconds);

    return (
        <div className="text-center bg-slate-900/50 p-6 rounded-lg border border-slate-700">
            <h1 className="text-5xl md:text-7xl font-mono font-bold tracking-widest text-cyan-400">
                <span>{displayHours}</span>
                <span className="animate-pulse">:</span>
                <span>{displayMinutes}</span>
                <span className="animate-pulse">:</span>
                <span>{displaySeconds}</span>
                <span className="text-2xl md:text-4xl ml-4 align-baseline">{period}</span>
            </h1>
        </div>
    );
};

export default Clock;
