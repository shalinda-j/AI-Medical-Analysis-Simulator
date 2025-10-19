
import React from 'react';
import type { PatientProfile } from '../types';

interface PatientInfoFormProps {
  profile: PatientProfile;
  setProfile: React.Dispatch<React.SetStateAction<PatientProfile>>;
}

const InfoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const PatientInfoForm: React.FC<PatientInfoFormProps> = ({ profile, setProfile }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile(prevProfile => ({ ...prevProfile, [name]: value }));
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-700 mb-3 flex items-center gap-2">
        <InfoIcon />
        Patient Profile
      </h2>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="age" className="block text-sm font-medium text-gray-600">Age</label>
            <input type="text" name="age" id="age" value={profile.age} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="e.g., 60" />
          </div>
          <div>
            <label htmlFor="gender" className="block text-sm font-medium text-gray-600">Gender</label>
            <input type="text" name="gender" id="gender" value={profile.gender} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="e.g., Female" />
          </div>
        </div>
        <div>
          <label htmlFor="symptoms" className="block text-sm font-medium text-gray-600">Symptoms / Query</label>
          <textarea name="symptoms" id="symptoms" rows={3} value={profile.symptoms} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="Describe current symptoms..."></textarea>
        </div>
        <div>
          <label htmlFor="history" className="block text-sm font-medium text-gray-600">Relevant History</label>
          <textarea name="history" id="history" rows={3} value={profile.history} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="Allergies, chronic conditions..."></textarea>
        </div>
      </div>
    </div>
  );
};
