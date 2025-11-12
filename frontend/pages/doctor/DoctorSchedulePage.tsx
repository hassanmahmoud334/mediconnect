import React, { useState, useEffect } from 'react';
import { doctorService } from '../../services/doctorService';
import { Availability } from '../../types';

interface ScheduleState {
  [key: string]: {
    isActive: boolean;
    startTime: string;
    endTime: string;
  };
}

const weekDays: Availability['dayOfWeek'][] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const generateTimeOptions = (interval: number = 30): string[] => {
    const times: string[] = [];
    for (let hour = 0; hour < 24; hour++) {
        for (let minute = 0; minute < 60; minute += interval) {
            const date = new Date(0);
            date.setUTCHours(hour, minute);
            const timeString = date.toISOString().substring(11, 16); // HH:mm
            times.push(timeString);
        }
    }
    return times;
};

const TimeSelect: React.FC<{ value: string, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void, disabled: boolean }> = ({ value, onChange, disabled }) => {
    const timeOptions = generateTimeOptions();
    return (
        <select
            value={value}
            onChange={onChange}
            disabled={disabled}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary transition disabled:bg-gray-100 disabled:cursor-not-allowed"
        >
            {timeOptions.map(time => (
                <option key={time} value={time}>
                    {new Date(`1970-01-01T${time}Z`).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })}
                </option>
            ))}
        </select>
    );
};

const DoctorSchedulePage: React.FC = () => {
    const [schedule, setSchedule] = useState<ScheduleState>({});
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    useEffect(() => {
        const fetchProfile = async () => {
            setIsLoading(true);
            try {
                const profile = await doctorService.getMyProfile();
                const initialSchedule: ScheduleState = {};
                weekDays.forEach(day => {
                    const existing = profile.availability.find(a => a.dayOfWeek === day);
                    initialSchedule[day] = {
                        isActive: !!existing,
                        startTime: existing ? existing.startTime.substring(0, 5) : '09:00',
                        endTime: existing ? existing.endTime.substring(0, 5) : '17:00',
                    };
                });
                setSchedule(initialSchedule);
            } catch (err) {
                setError("Failed to load your schedule. Please try refreshing the page.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleDayToggle = (day: string) => {
        setSchedule(prev => ({
            ...prev,
            [day]: { ...prev[day], isActive: !prev[day].isActive }
        }));
    };

    const handleTimeChange = (day: string, type: 'startTime' | 'endTime', value: string) => {
        setSchedule(prev => ({
            ...prev,
            [day]: { ...prev[day], [type]: value }
        }));
    };
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        setError(null);
        setSuccessMessage(null);

        const payload: Availability[] = weekDays
            .filter(day => schedule[day]?.isActive)
            .map(day => ({
                dayOfWeek: day,
                startTime: `${schedule[day].startTime}:00`,
                endTime: `${schedule[day].endTime}:00`,
            }));

        for (const slot of payload) {
            if (slot.startTime >= slot.endTime) {
                setError(`For ${slot.dayOfWeek}, the end time must be after the start time.`);
                setIsSaving(false);
                return;
            }
        }

        try {
            await doctorService.updateMyAvailability(payload);
            setSuccessMessage("Your schedule has been updated successfully!");
        } catch (err) {
            setError("An error occurred while saving your schedule. Please try again.");
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return <div className="text-center p-8">Loading schedule...</div>;
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Manage My Schedule</h1>

            <div className="max-w-4xl bg-white p-8 rounded-lg shadow-md">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <p className="text-gray-600">Select the days you are available and set your working hours.</p>
                    
                    {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative text-center" role="alert">{error}</div>}
                    {successMessage && <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg relative text-center" role="alert">{successMessage}</div>}
                    
                    {weekDays.map(day => (
                        <div key={day} className="grid grid-cols-1 md:grid-cols-4 items-center gap-4 p-4 border rounded-lg transition-colors bg-gray-50">
                            <div className="md:col-span-1 flex items-center">
                                <input
                                    type="checkbox"
                                    id={`checkbox-${day}`}
                                    checked={schedule[day]?.isActive || false}
                                    onChange={() => handleDayToggle(day)}
                                    className="h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary"
                                />
                                <label htmlFor={`checkbox-${day}`} className="ml-3 font-medium text-gray-800">{day}</label>
                            </div>
                            <div className="md:col-span-3 grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">Start Time</label>
                                    <TimeSelect 
                                        value={schedule[day]?.startTime || '09:00'} 
                                        onChange={e => handleTimeChange(day, 'startTime', e.target.value)} 
                                        disabled={!schedule[day]?.isActive}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">End Time</label>
                                     <TimeSelect 
                                        value={schedule[day]?.endTime || '17:00'} 
                                        onChange={e => handleTimeChange(day, 'endTime', e.target.value)} 
                                        disabled={!schedule[day]?.isActive}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                    
                    <div className="flex justify-end pt-4">
                        <button
                            type="submit"
                            disabled={isSaving}
                            className="inline-flex justify-center py-2 px-8 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-dark disabled:bg-gray-400"
                        >
                            {isSaving ? 'Saving...' : 'Save Schedule'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DoctorSchedulePage;