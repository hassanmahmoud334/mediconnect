import React from 'react';
import { Link } from 'react-router-dom';
import { Doctor } from '../types';

interface DoctorCardProps {
  doctor: Doctor;
}

const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
    </svg>
);


const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
      <div className="md:flex">
        <div className="md:flex-shrink-0">
          <img className="h-48 w-full object-cover md:h-full md:w-48" src={doctor.profileImageUrl} alt={`Profile of ${doctor.name}`} />
        </div>
        <div className="p-6 flex flex-col justify-between">
          <div>
            <div className="uppercase tracking-wide text-sm text-primary font-semibold">
              {doctor.specialty?.name || 'General Practice'}
            </div>
            <Link to={`/doctors/${doctor.id}`} className="block mt-1 text-lg leading-tight font-bold text-black hover:underline">{doctor.name}</Link>
            <p className="mt-2 text-gray-500 text-sm line-clamp-3">{doctor.bio}</p>
          </div>
          <div className="mt-4">
            <div className="flex items-center">
              <StarIcon className="w-5 h-5 text-yellow-400" />
              <span className="ml-1 text-gray-600 font-bold">{doctor.rating.toFixed(1)}</span>
              <span className="ml-2 text-gray-500 text-sm">({doctor.reviewCount} reviews)</span>
            </div>
             <Link to={`/doctors/${doctor.id}`} className="mt-4 block text-center w-full bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition duration-300">
                View Profile & Book
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;