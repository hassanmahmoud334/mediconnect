import { Availability } from "../types";

const weekDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const generateTimeSlots = (
    availability: Availability[], 
    selectedDate: Date
): string[] => {
    const dayOfWeek = weekDays[selectedDate.getDay()];
    const dailySchedule = availability.find(a => a.dayOfWeek === dayOfWeek);

    if (!dailySchedule) {
        return [];
    }

    const slots: string[] = [];
    const { startTime, endTime } = dailySchedule;
    const slotDuration = 60; // in minutes

    const startDate = new Date(selectedDate);
    const [startHour, startMinute] = startTime.split(':').map(Number);
    startDate.setHours(startHour, startMinute, 0, 0);

    const endDate = new Date(selectedDate);
    const [endHour, endMinute] = endTime.split(':').map(Number);
    endDate.setHours(endHour, endMinute, 0, 0);

    let currentTime = new Date(startDate);

    while (currentTime < endDate) {
        slots.push(
            currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })
        );
        currentTime.setMinutes(currentTime.getMinutes() + slotDuration);
    }
    
    // As a mock, assume some slots are already booked
    return slots.filter((_, index) => index % 4 !== 1);
};