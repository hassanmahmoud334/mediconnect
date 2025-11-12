import React, { useState, useEffect } from 'react';
import { doctorService } from '../../services/doctorService';
import { Specialty, UpdateDoctorProfilePayload } from '../../types';

const LoadingSpinner: React.FC = () => (
    <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary"></div>
    </div>
);

const DoctorProfileEditPage: React.FC = () => {
    const [bio, setBio] = useState('');
    const [specialtyId, setSpecialtyId] = useState<number | ''>('');
    const [specialties, setSpecialties] = useState<Specialty[]>([]);
    
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const [profileData, specialtiesData] = await Promise.all([
                    doctorService.getMyProfile(),
                    doctorService.getSpecialties(),
                ]);
                setBio(profileData.bio);
                setSpecialtyId(profileData.specialty?.id || '');
                setSpecialties(specialtiesData);
            } catch (err) {
                setError("Failed to load profile data. Please try again later.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        setError(null);
        setSuccessMessage(null);

        const payload: UpdateDoctorProfilePayload = {
            bio,
            specialty: specialtyId ? Number(specialtyId) : undefined,
        };

        try {
            await doctorService.updateMyProfile(payload);
            setSuccessMessage("Profile updated successfully!");
        } catch (err) {
            setError("Failed to save profile. Please try again.");
        } finally {
            setIsSaving(false);
        }
    };
    
    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Edit My Profile</h1>

            <div className="max-w-2xl bg-white p-8 rounded-lg shadow-md">
                {error && <p className="mb-4 text-center text-red-600 bg-red-100 p-3 rounded-md">{error}</p>}
                {successMessage && <p className="mb-4 text-center text-green-700 bg-green-100 p-3 rounded-md">{successMessage}</p>}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="specialty" className="block text-sm font-medium text-gray-700">
                            Specialty
                        </label>
                        <select
                            id="specialty"
                            value={specialtyId}
                            onChange={(e) => setSpecialtyId(e.target.value ? Number(e.target.value) : '')}
                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
                        >
                            <option value="">Select a specialty</option>
                            {specialties.map(spec => (
                                <option key={spec.id} value={spec.id}>
                                    {spec.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label htmlFor="bio" className="block text-sm font-medium text-gray-700">
                            Biography
                        </label>
                        <textarea
                            id="bio"
                            rows={6}
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                            className="mt-1 shadow-sm focus:ring-primary focus:border-primary block w-full sm:text-sm border border-gray-300 rounded-md"
                            placeholder="Tell patients about yourself..."
                        />
                    </div>
                    
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={isSaving}
                            className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-dark disabled:bg-gray-400"
                        >
                            {isSaving ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DoctorProfileEditPage;