
import React, { useState } from 'react';

interface AlarmSetterProps {
  onSetAlarm: (time: string) => void;
  isAlarmSet: boolean;
}

const hours = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
const minutes = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));
const periods = ['AM', 'PM'];

const AlarmSetter: React.FC<AlarmSetterProps> = ({ onSetAlarm }) => {
    const [hour, setHour] = useState('07');
    const [minute, setMinute] = useState('30');
    const [period, setPeriod] = useState('AM');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSetAlarm(`${hour}:${minute}:${period}`);
    };

    const SelectInput: React.FC<{
      value: string;
      onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
      options: string[];
      ariaLabel: string;
    }> = ({ value, onChange, options, ariaLabel }) => (
      <select
        aria-label={ariaLabel}
        value={value}
        onChange={onChange}
        className="bg-slate-700 border border-slate-600 text-white text-lg rounded-md focus:ring-cyan-500 focus:border-cyan-500 block w-full p-3 appearance-none"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    );

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
                <SelectInput 
                  ariaLabel="Hour"
                  value={hour} 
                  onChange={(e) => setHour(e.target.value)} 
                  options={hours} 
                />
                <SelectInput 
                  ariaLabel="Minute"
                  value={minute} 
                  onChange={(e) => setMinute(e.target.value)} 
                  options={minutes}
                />
                <SelectInput 
                  ariaLabel="Period"
                  value={period} 
                  onChange={(e) => setPeriod(e.target.value)} 
                  options={periods} 
                />
            </div>
            <button
                type="submit"
                className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-opacity-50"
            >
                Set Alarm
            </button>
        </form>
    );
};

export default AlarmSetter;
