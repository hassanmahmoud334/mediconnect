import React from 'react';
import { useAppointments } from '../../context/AppointmentContext';
import { Appointment, AppointmentStatus } from '../../types';

const AppointmentStatusUpdater: React.FC<{ appointment: Appointment }> = ({ appointment }) => {
    const { updateAppointmentStatus } = useAppointments();

    const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newStatus = e.target.value as AppointmentStatus;
        updateAppointmentStatus(appointment.id, newStatus);
    };

    const statusOptions = [
        AppointmentStatus.CONFIRMED,
        AppointmentStatus.COMPLETED,
        AppointmentStatus.CANCELLED,
    ];

    return (
        <select
            value={appointment.status}
            onChange={handleStatusChange}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary transition capitalize"
        >
            {statusOptions.map(status => (
                <option key={status} value={status} className="capitalize">{status}</option>
            ))}
        </select>
    );
};


const AppointmentRow: React.FC<{ appointment: Appointment, isUpcoming: boolean }> = ({ appointment, isUpcoming }) => {
    const dateTime = new Date(appointment.dateTime);
    const statusStyles = {
        [AppointmentStatus.CONFIRMED]: 'bg-green-100 text-green-800',
        [AppointmentStatus.COMPLETED]: 'bg-blue-100 text-blue-800',
        [AppointmentStatus.CANCELLED]: 'bg-red-100 text-red-800',
        [AppointmentStatus.PENDING]: 'bg-yellow-100 text-yellow-800',
    };
    
    return (
        <tr className="border-b border-gray-200 hover:bg-gray-50">
            <td className="py-3 px-4 font-medium text-gray-800">{appointment.patient.first_name} {appointment.patient.last_name}</td>
            <td className="py-3 px-4 text-gray-600">{dateTime.toLocaleDateString()}</td>
            <td className="py-3 px-4 text-gray-600">{dateTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
            <td className="py-3 px-4">
                {isUpcoming ? (
                     <AppointmentStatusUpdater appointment={appointment} />
                ) : (
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium capitalize ${statusStyles[appointment.status] || 'bg-gray-100 text-gray-800'}`}>
                        {appointment.status}
                    </span>
                )}
            </td>
        </tr>
    );
};

const DoctorAppointmentsPage: React.FC = () => {
    const { appointments, isLoading } = useAppointments();

    const upcomingAppointments = appointments
        .filter(a => new Date(a.dateTime) >= new Date() && a.status !== AppointmentStatus.COMPLETED && a.status !== AppointmentStatus.CANCELLED)
        .sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime());

    const pastAppointments = appointments
        .filter(a => new Date(a.dateTime) < new Date() || a.status === AppointmentStatus.COMPLETED || a.status === AppointmentStatus.CANCELLED)
        .sort((a, b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime());

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-8">My Appointments</h1>

            {isLoading && <p>Loading appointments...</p>}

            {!isLoading && appointments.length === 0 ? (
                <div className="bg-white p-8 rounded-lg shadow text-center">
                    <h2 className="text-xl font-semibold text-gray-700">No appointments found.</h2>
                    <p className="text-gray-500 mt-2">Your schedule is currently empty.</p>
                </div>
            ) : (
                <div className="space-y-10">
                    {upcomingAppointments.length > 0 && (
                        <div className="bg-white p-6 rounded-lg shadow">
                            <h2 className="text-xl font-bold text-gray-700 mb-4">Upcoming Appointments</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-gray-50 border-b border-gray-200">
                                            <th className="py-2 px-4 text-sm font-semibold text-gray-600">Patient</th>
                                            <th className="py-2 px-4 text-sm font-semibold text-gray-600">Date</th>
                                            <th className="py-2 px-4 text-sm font-semibold text-gray-600">Time</th>
                                            <th className="py-2 px-4 text-sm font-semibold text-gray-600">Status / Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {upcomingAppointments.map(app => <AppointmentRow key={app.id} appointment={app} isUpcoming={true} />)}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {pastAppointments.length > 0 && (
                        <div className="bg-white p-6 rounded-lg shadow">
                            <h2 className="text-xl font-bold text-gray-700 mb-4">Past & Cancelled Appointments</h2>
                             <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-gray-50 border-b border-gray-200">
                                            <th className="py-2 px-4 text-sm font-semibold text-gray-600">Patient</th>
                                            <th className="py-2 px-4 text-sm font-semibold text-gray-600">Date</th>
                                            <th className="py-2 px-4 text-sm font-semibold text-gray-600">Time</th>
                                            <th className="py-2 px-4 text-sm font-semibold text-gray-600">Final Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {pastAppointments.map(app => <AppointmentRow key={app.id} appointment={app} isUpcoming={false} />)}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default DoctorAppointmentsPage;