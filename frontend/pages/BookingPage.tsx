import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Doctor } from '../types';
import { doctorService } from '../services/doctorService';
import { useAppointments } from '../context/AppointmentContext';
import { generateTimeSlots } from '../utils/timeUtils';

const LoadingSpinner: React.FC = () => (
    <div className="flex justify-center items-center py-40">
        <div className="animate-spin rounded-full h-20 w-20 border-b-2 border-primary"></div>
    </div>
);

const BookingPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { addAppointment } = useAppointments();
    
    const [doctor, setDoctor] = useState<Doctor | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isBooking, setIsBooking] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [bookingError, setBookingError] = useState<string | null>(null);

    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [isConfirmed, setIsConfirmed] = useState<boolean>(false);

    useEffect(() => {
        const fetchDoctor = async () => {
            if (!id) {
                setError("No doctor ID provided.");
                setIsLoading(false);
                return;
            }
            try {
                setIsLoading(true);
                const fetchedDoctor = await doctorService.getDoctorById(parseInt(id, 10));
                if (fetchedDoctor) setDoctor(fetchedDoctor);
                else setError("Doctor not found.");
            } catch (err) {
                setError("Failed to fetch doctor details.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchDoctor();
    }, [id]);

    const availableSlots = useMemo(() => {
        if (!doctor) return [];
        return generateTimeSlots(doctor.availability, selectedDate);
    }, [doctor, selectedDate]);

    const handleDateChange = (date: Date) => {
        setSelectedDate(date);
        setSelectedTime(null);
    }

    const handleConfirmBooking = async () => {
        if (doctor && selectedTime) {
            setBookingError(null);
            setIsBooking(true);
            const [time, period] = selectedTime.split(' ');
            let [hours, minutes] = time.split(':').map(Number);
            if (period === 'PM' && hours !== 12) hours += 12;
            if (period === 'AM' && hours === 12) hours = 0;

            const bookingDateTime = new Date(selectedDate);
            bookingDateTime.setHours(hours, minutes, 0, 0);

            try {
                await addAppointment({
                    doctorId: doctor.id,
                    dateTime: bookingDateTime.toISOString(), // Send as ISO string
                });
                setIsConfirmed(true);
            } catch (err: any) {
                setBookingError(err.message || "An unexpected error occurred.");
            } finally {
                setIsBooking(false);
            }
        }
    };
    
    if (isLoading) return <LoadingSpinner />;

    if (error || !doctor) {
        return (
            <div className="text-center py-40">
                <h2 className="text-2xl font-bold text-red-600 mb-4">{error || 'Could not find doctor.'}</h2>
                <Link to="/doctors" className="text-primary hover:underline">&larr; Back to all doctors</Link>
            </div>
        );
    }

    if (isConfirmed) {
        return (
            <div className="max-w-2xl mx-auto text-center py-20 px-4">
                <svg className="mx-auto h-24 w-24 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h2 className="mt-4 text-3xl font-extrabold text-gray-900">Appointment Confirmed!</h2>
                <p className="mt-2 text-lg text-gray-600">Your booking with {doctor.name} on {selectedDate.toLocaleDateString()} at {selectedTime} is complete.</p>
                <div className="mt-8 flex justify-center gap-4">
                    <button onClick={() => navigate('/my-appointments')} className="bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-primary-dark transition duration-300">View My Appointments</button>
                    <button onClick={() => navigate('/doctors')} className="bg-gray-200 text-gray-800 font-bold py-3 px-6 rounded-lg hover:bg-gray-300 transition duration-300">Find Another Doctor</button>
                </div>
            </div>
        )
    }

    // Basic Calendar component for demonstration
    const Calendar = () => {
        const today = new Date();
        const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
        const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
        const startingDay = firstDayOfMonth.getDay();
        
        return (
            <div className="bg-white p-4 rounded-lg shadow">
                 <div className="text-center font-bold mb-2">{today.toLocaleString('default', { month: 'long', year: 'numeric' })}</div>
                 <div className="grid grid-cols-7 gap-1 text-center text-sm">
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => <div key={day} className="font-semibold text-gray-500">{day}</div>)}
                    {Array.from({ length: startingDay }).map((_, i) => <div key={`empty-${i}`}></div>)}
                    {Array.from({ length: daysInMonth }).map((_, day) => {
                        const dateNumber = day + 1;
                        const fullDate = new Date(today.getFullYear(), today.getMonth(), dateNumber);
                        const isSelected = selectedDate.toDateString() === fullDate.toDateString();
                        const isPast = fullDate < new Date(today.toDateString());
                        return (
                            <button 
                                key={dateNumber}
                                disabled={isPast}
                                onClick={() => handleDateChange(fullDate)}
                                className={`h-8 w-8 rounded-full transition-colors ${isPast ? 'text-gray-300 cursor-not-allowed' : 'hover:bg-primary-light'} ${isSelected ? 'bg-primary text-white' : 'text-gray-700'}`}
                            >
                                {dateNumber}
                            </button>
                        );
                    })}
                 </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Book an Appointment</h1>
                <p className="text-lg text-gray-600 mb-8">with <span className="font-bold text-primary">{doctor.name}</span></p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-8">
                        <div>
                            <h2 className="text-xl font-semibold text-gray-800 mb-4">1. Select a Date</h2>
                            <Calendar />
                        </div>
                        <div>
                            <h2 className="text-xl font-semibold text-gray-800 mb-4">2. Select a Time Slot</h2>
                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                {availableSlots.length > 0 ? availableSlots.map(slot => (
                                    <button 
                                        key={slot}
                                        onClick={() => setSelectedTime(slot)}
                                        className={`p-3 rounded-lg border-2 transition-colors ${selectedTime === slot ? 'bg-primary text-white border-primary-dark' : 'bg-white border-gray-200 hover:border-primary'}`}
                                    >
                                        {slot}
                                    </button>
                                )) : <p className="col-span-full text-gray-500">No available slots for this day. Please select another date.</p>}
                            </div>
                        </div>
                    </div>
                    <div className="md:col-span-1">
                        <div className="bg-white p-6 rounded-xl shadow-lg sticky top-24">
                            <h3 className="text-xl font-bold text-gray-900 border-b pb-3 mb-4">Booking Summary</h3>
                            <div className="space-y-3 text-gray-700">
                                <p><span className="font-semibold">Doctor:</span> {doctor.name}</p>
                                <p><span className="font-semibold">Specialty:</span> {doctor.specialty.name}</p>
                                <p><span className="font-semibold">Date:</span> {selectedDate.toLocaleDateString()}</p>
                                <p><span className="font-semibold">Time:</span> {selectedTime || 'Not selected'}</p>
                            </div>
                            {bookingError && <p className="text-sm text-red-600 mt-4">{bookingError}</p>}
                            <button 
                                onClick={handleConfirmBooking}
                                disabled={!selectedTime || isBooking}
                                className="w-full mt-6 bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-primary-dark transition duration-300 disabled:bg-gray-300 disabled:cursor-not-allowed">
                                {isBooking ? 'Confirming...' : 'Confirm Booking'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingPage;