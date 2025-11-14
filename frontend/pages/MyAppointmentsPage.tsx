import React from 'react';
import { Link } from 'react-router-dom';
import { useAppointments } from '../context/AppointmentContext';
import { Appointment, AppointmentStatus } from '../types';

const StatusBadge: React.FC<{ status: AppointmentStatus }> = ({ status }) => {
    const statusStyles = {
        [AppointmentStatus.CONFIRMED]: 'bg-green-100 text-green-800',
        [AppointmentStatus.COMPLETED]: 'bg-blue-100 text-blue-800',
        [AppointmentStatus.CANCELLED]: 'bg-red-100 text-red-800',
        [AppointmentStatus.PENDING]: 'bg-yellow-100 text-yellow-800',
    };

    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium capitalize w-full justify-center sm:w-auto ${statusStyles[status] || 'bg-gray-100 text-gray-800'}`}>
            {status}
        </span>
    );
};

const AppointmentCard: React.FC<{ appointment: Appointment; onCancel: (id: number) => void }> = ({ appointment, onCancel }) => {
    const dateTime = new Date(appointment.dateTime);
    const isUpcoming = dateTime >= new Date() && appointment.status === AppointmentStatus.CONFIRMED;
    
    return (
        <div className="bg-white p-6 rounded-xl shadow-md flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="flex-shrink-0 text-center sm:text-left bg-primary-light text-primary p-4 rounded-lg">
                <p className="text-sm font-bold uppercase tracking-wide">{dateTime.toLocaleString('default', { month: 'short' })}</p>
                <p className="text-3xl font-extrabold">{dateTime.getDate()}</p>
                <p className="text-sm">{dateTime.getFullYear()}</p>
            </div>
            <div className="flex-grow">
                <p className="text-sm font-semibold text-primary">{appointment.doctor.doctorProfile?.specialty?.name || 'General'}</p>
                <h3 className="text-xl font-bold text-gray-900">Dr. {appointment.doctor.first_name} {appointment.doctor.last_name}</h3>
                <p className="text-gray-600 mt-1">
                    {dateTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
            </div>
            <div className="w-full sm:w-auto flex flex-col items-center gap-2">
                <StatusBadge status={appointment.status} />
                {isUpcoming && (
                    <button 
                        onClick={() => onCancel(appointment.id)}
                        className="mt-2 text-sm text-red-600 hover:text-red-800 font-semibold transition-colors"
                    >
                        Cancel Appointment
                    </button>
                )}
            </div>
        </div>
    );
};


const MyAppointmentsPage: React.FC = () => {
    const { appointments, isLoading, error, updateAppointmentStatus } = useAppointments();

    const handleCancelAppointment = (id: number) => {
        if (window.confirm("Are you sure you want to cancel this appointment?")) {
            updateAppointmentStatus(id, AppointmentStatus.CANCELLED);
        }
    };

    const upcomingAppointments = appointments
        .filter(a => new Date(a.dateTime) >= new Date() && (a.status === AppointmentStatus.CONFIRMED || a.status === AppointmentStatus.PENDING))
        .sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime());

    const pastAppointments = appointments
        .filter(a => new Date(a.dateTime) < new Date() && a.status === AppointmentStatus.COMPLETED)
        .sort((a, b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime());

    const cancelledAppointments = appointments
        .filter(a => a.status === AppointmentStatus.CANCELLED)
        .sort((a, b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime());

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-8">My Appointments</h1>

                {isLoading && <p>Loading appointments...</p>}
                {error && <p className="text-red-500 bg-red-100 p-4 rounded-md">{error}</p>}
                
                {!isLoading && !error && appointments.length === 0 && (
                    <div className="text-center bg-white p-12 rounded-xl shadow-md">
                        <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <h2 className="mt-4 text-xl font-semibold text-gray-800">No Appointments Yet</h2>
                        <p className="mt-2 text-gray-500">You haven't booked any appointments. Let's find a doctor for you.</p>
                        <Link to="/doctors" className="mt-6 inline-block bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-primary-dark transition duration-300">
                            Find a Doctor
                        </Link>
                    </div>
                )}
                
                {!isLoading && !error && appointments.length > 0 && (
                    <div className="space-y-12">
                        {upcomingAppointments.length > 0 && (
                            <div>
                                <h2 className="text-2xl font-bold text-gray-800 mb-4">Upcoming</h2>
                                <div className="space-y-6">
                                    {upcomingAppointments.map(app => <AppointmentCard key={app.id} appointment={app} onCancel={handleCancelAppointment} />)}
                                </div>
                            </div>
                        )}

                        {pastAppointments.length > 0 && (
                             <div>
                                <h2 className="text-2xl font-bold text-gray-800 mb-4">Past & Completed</h2>
                                <div className="space-y-6 opacity-80">
                                    {pastAppointments.map(app => <AppointmentCard key={app.id} appointment={app} onCancel={handleCancelAppointment} />)}
                                </div>
                            </div>
                        )}

                        {cancelledAppointments.length > 0 && (
                             <div>
                                <h2 className="text-2xl font-bold text-gray-800 mb-4">Cancelled</h2>
                                <div className="space-y-6 opacity-60">
                                    {cancelledAppointments.map(app => <AppointmentCard key={app.id} appointment={app} onCancel={handleCancelAppointment} />)}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyAppointmentsPage;