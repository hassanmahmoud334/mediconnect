import React, { useState, useEffect } from 'react';
import { Doctor, Specialty } from '../types';
import { doctorService } from '../services/doctorService';
import DoctorCard from '../components/DoctorCard';

const LoadingSpinner: React.FC = () => (
    <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary"></div>
    </div>
);

const DoctorsPage: React.FC = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([]);
  const [specialties, setSpecialties] = useState<Specialty[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState(''); // Stores specialty ID

  useEffect(() => {
    const fetchDoctorsAndSpecialties = async () => {
      setIsLoading(true);
      try {
        const [docs, specs] = await Promise.all([
          doctorService.getDoctors(),
          doctorService.getSpecialties(),
        ]);
        setDoctors(docs);
        setFilteredDoctors(docs);
        setSpecialties(specs);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDoctorsAndSpecialties();
  }, []);

  useEffect(() => {
    let result = doctors;

    if (searchTerm) {
      result = result.filter(doctor =>
        doctor.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedSpecialty) {
      result = result.filter(doctor => 
        doctor.specialty && doctor.specialty.id === parseInt(selectedSpecialty, 10)
      );
    }

    setFilteredDoctors(result);
  }, [searchTerm, selectedSpecialty, doctors]);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">Find Your Doctor</h1>
          <p className="mt-4 text-xl text-gray-600">Search for trusted professionals and book with confidence.</p>
        </div>

        {/* Filters */}
        <div className="sticky top-16 bg-gray-50/90 backdrop-blur-sm z-40 py-4 mb-8 rounded-lg">
          <div className="flex flex-col md:flex-row gap-4 p-4 bg-white rounded-xl shadow-md">
            <div className="flex-grow">
              <label htmlFor="search-doctor" className="sr-only">Search by name</label>
              <input
                type="text"
                id="search-doctor"
                placeholder="Search by name..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary transition"
              />
            </div>
            <div className="w-full md:w-1/3">
              <label htmlFor="specialty-select" className="sr-only">Filter by specialty</label>
              <select
                id="specialty-select"
                value={selectedSpecialty}
                onChange={e => setSelectedSpecialty(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary transition"
              >
                <option value="">All Specialties</option>
                {specialties.map(spec => (
                  <option key={spec.id} value={spec.id}>{spec.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
            {filteredDoctors.length > 0 ? (
              filteredDoctors.map(doctor => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))
            ) : (
              <div className="lg:col-span-2 text-center py-10">
                <h3 className="text-xl font-semibold text-gray-700">No Doctors Found</h3>
                <p className="text-gray-500 mt-2">Try adjusting your search or filter criteria.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorsPage;