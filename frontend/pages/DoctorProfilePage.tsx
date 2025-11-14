import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Doctor, Review } from '../types';
import { doctorService } from '../services/doctorService';
import AvailabilityDisplay from '../components/AvailabilityDisplay';

// const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
//     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
//         <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
//     </svg>
// );

const LoadingSpinner: React.FC = () => (
    <div className="flex justify-center items-center py-40">
        <div className="animate-spin rounded-full h-20 w-20 border-b-2 border-primary"></div>
    </div>
);

const ReviewCard: React.FC<{ review: Review }> = ({ review }) => {
    return (
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div className="flex items-center mb-2">
                <div className="flex">
                    {/* {[...Array(5)].map((_, i) => (
                        <StarIcon key={i} className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`} />
                    ))} */}
                </div>
                <p className="ml-auto text-sm text-gray-500">{new Date(review.date).toLocaleDateString()}</p>
            </div>
            <p className="text-gray-600 italic">"{review.comment}"</p>
            <p className="text-right text-sm font-medium text-gray-800 mt-2">- {review.patientName}</p>
        </div>
    );
};

const DoctorProfilePage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [doctor, setDoctor] = useState<Doctor | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchDoctor = async () => {
            if (!id) {
                setError("No doctor ID provided.");
                setIsLoading(false);
                return;
            }

            try {
                setIsLoading(true);
                const fetchedDoctor = await doctorService.getDoctorDetail(parseInt(id, 10));
                if (fetchedDoctor) {
                    setDoctor(fetchedDoctor);
                } else {
                    setError("Doctor not found.");
                }
            } catch (err) {
                setError("Failed to fetch doctor details.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchDoctor();
    }, [id]);

    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (error || !doctor) {
        return (
            <div className="text-center py-40">
                <h2 className="text-2xl font-bold text-red-600 mb-4">{error || 'Could not find doctor.'}</h2>
                <Link to="/doctors" className="text-primary hover:underline">
                    &larr; Back to all doctors
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Profile Header */}
                <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-12">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        <div className="flex-shrink-0">
                            <img className="h-40 w-40 rounded-full object-cover ring-4 ring-primary-light" src={doctor.profileImageUrl} alt={`Profile of ${doctor.name}`} />
                        </div>
                        <div className="flex-grow text-center md:text-left">
                            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{doctor.name}</h1>
                            <p className="text-xl text-primary font-semibold mt-1">{doctor.specialty.name}</p>
                            <div className="flex items-center justify-center md:justify-start mt-2">
                                {/* <StarIcon className="w-6 h-6 text-yellow-400" /> */}
                                <span className="ml-1 text-gray-700 font-bold text-lg">{doctor.rating.toFixed(1)}</span>
                                <span className="ml-2 text-gray-500">({doctor.reviewCount} reviews)</span>
                            </div>
                        </div>
                        <div className="flex-shrink-0 w-full md:w-auto">
                            <Link to={`/doctors/${doctor.id}/book`} className="block text-center w-full bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-primary-dark transition duration-300 shadow-md text-lg">
                                Book an Appointment
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Main Content: Bio and Availability */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
                    <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg">
                        <h3 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">About Dr. {doctor.name.split(' ').pop()}</h3>
                        <p className="text-gray-600 leading-relaxed whitespace-pre-line">{doctor.bio}</p>
                    </div>
                    <div className="lg:col-span-1">
                        <AvailabilityDisplay availability={doctor.availability} />
                    </div>
                </div>

                {/* Reviews Section */}
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Patient Reviews</h2>
                    {doctor.reviews && doctor.reviews.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* {doctor.reviews.map(review => (
                                <ReviewCard key={review.id} review={review} />
                            ))} */}
                        </div>
                    ) : (
                        <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                            <p className="text-gray-600">No reviews yet for {doctor.name}.</p>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default DoctorProfilePage;