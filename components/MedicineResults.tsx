'use client';

import { Pill } from 'lucide-react';
import type { Medicine } from '@/lib/dataLoader';

interface MedicineResultsProps {
  medicines: Medicine[];
  condition: string;
}

export const MedicineResults = ({ medicines, condition }: MedicineResultsProps) => {
  if (condition === 'Unknown Condition') {
    return null;
  }

  // Group medicines by class
  const medicinesByClass = medicines.reduce((acc, med) => {
    const className = med.medicineClass || 'Other';
    if (!acc[className]) {
      acc[className] = [];
    }
    acc[className].push(med);
    return acc;
  }, {} as Record<string, Medicine[]>);

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-purple-100 rounded-lg">
          <Pill className="w-6 h-6 text-purple-600" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900">Recommended Medicines</h3>
          <p className="text-gray-600">Available medications for {condition}</p>
        </div>
      </div>

      {medicines.length === 0 ? (
        <p className="text-gray-600">No medicine data available for this condition.</p>
      ) : (
        <div className="space-y-6 max-h-96 overflow-y-auto">
          {Object.entries(medicinesByClass).map(([className, meds]) => (
            <div key={className} className="border-l-4 border-purple-400 pl-4">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">{className}</h4>
              <div className="space-y-3">
                {meds.slice(0, 10).map((med, index) => (
                  <div
                    key={index}
                    className="p-4 bg-purple-50 rounded-lg border border-purple-200"
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="badge badge-purple">{med.activeIngredient}</span>
                        {med.cdaCore && (
                          <span className="text-xs text-gray-600">Core/Priority: {med.cdaCore}</span>
                        )}
                        {med.cdaExecutive && (
                          <span className="text-xs text-gray-600">Executive: {med.cdaExecutive}</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-800 font-medium">{med.medicineName}</p>
                    </div>
                  </div>
                ))}
                {meds.length > 10 && (
                  <p className="text-sm text-gray-500 italic">
                    ... and {meds.length - 10} more in this class
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 p-4 bg-purple-50 rounded-lg border border-purple-200">
        <p className="text-sm text-purple-800">
          <strong>Total Medicines:</strong> {medicines.length} | <strong>Classes:</strong>{' '}
          {Object.keys(medicinesByClass).length}
        </p>
      </div>
    </div>
  );
};

