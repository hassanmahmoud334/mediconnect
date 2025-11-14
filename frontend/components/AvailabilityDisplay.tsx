import React from 'react';
import { Availability } from '../types';

interface AvailabilityDisplayProps {
    availability: Availability[];
}

const AvailabilityDisplay: React.FC<AvailabilityDisplayProps> = ({ availability }) => {
    const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    
    const availabilityMap = new Map(availability.map(a => [a.day, `${a.start_time} - ${a.end_time}`]));

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Weekly Schedule</h3>
            <div className="space-y-3">
                {weekDays.map(day => (
                    <div key={day} className={`flex justify-between items-center p-3 rounded-md ${availabilityMap.has(day as Availability['day']) ? 'bg-green-50' : 'bg-gray-100'}`}>
                        <span className="font-medium text-gray-700">{day}</span>
                        <span className={`font-semibold ${availabilityMap.has(day as Availability['day']) ? 'text-green-700' : 'text-gray-500'}`}>
                            {availabilityMap.get(day as Availability['day']) || 'Unavailable'}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
};

export default AvailabilityDisplay;