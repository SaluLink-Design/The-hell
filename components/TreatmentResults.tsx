'use client';

import { Stethoscope } from 'lucide-react';
import type { Treatment } from '@/lib/dataLoader';

interface TreatmentResultsProps {
  treatments: Treatment[];
  condition: string;
}

export const TreatmentResults = ({ treatments, condition }: TreatmentResultsProps) => {
  if (condition === 'Unknown Condition') {
    return null;
  }

  // Filter out empty treatments
  const validTreatments = treatments.filter(
    (t) => t.diagnosticProcedure || t.ongoingProcedure
  );

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-blue-100 rounded-lg">
          <Stethoscope className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900">Treatment Procedures</h3>
          <p className="text-gray-600">Diagnostic and ongoing management for {condition}</p>
        </div>
      </div>

      {validTreatments.length === 0 ? (
        <p className="text-gray-600">No treatment data available for this condition.</p>
      ) : (
        <div className="space-y-6">
          {/* Diagnostic Basket */}
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <span className="badge badge-blue">Diagnostic Basket</span>
            </h4>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {validTreatments
                .filter((t) => t.diagnosticProcedure)
                .map((treatment, index) => (
                  <div
                    key={`diag-${index}`}
                    className="p-4 bg-blue-50 rounded-lg border border-blue-200"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <p className="text-xs text-gray-600 uppercase">Procedure</p>
                        <p className="text-sm text-gray-900 font-medium">
                          {treatment.diagnosticProcedure}
                        </p>
                      </div>
                      {treatment.diagnosticCode && (
                        <div>
                          <p className="text-xs text-gray-600 uppercase">Code</p>
                          <p className="text-sm text-gray-900 font-mono">
                            {treatment.diagnosticCode}
                          </p>
                        </div>
                      )}
                      {treatment.diagnosticCount && (
                        <div>
                          <p className="text-xs text-gray-600 uppercase">Count</p>
                          <p className="text-sm text-gray-900">{treatment.diagnosticCount}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Ongoing Management Basket */}
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <span className="badge badge-green">Ongoing Management Basket</span>
            </h4>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {validTreatments
                .filter((t) => t.ongoingProcedure)
                .map((treatment, index) => (
                  <div
                    key={`ongoing-${index}`}
                    className="p-4 bg-green-50 rounded-lg border border-green-200"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                      <div>
                        <p className="text-xs text-gray-600 uppercase">Procedure</p>
                        <p className="text-sm text-gray-900 font-medium">
                          {treatment.ongoingProcedure}
                        </p>
                      </div>
                      {treatment.ongoingCode && (
                        <div>
                          <p className="text-xs text-gray-600 uppercase">Code</p>
                          <p className="text-sm text-gray-900 font-mono">
                            {treatment.ongoingCode}
                          </p>
                        </div>
                      )}
                      {treatment.ongoingCount && (
                        <div>
                          <p className="text-xs text-gray-600 uppercase">Count</p>
                          <p className="text-sm text-gray-900">{treatment.ongoingCount}</p>
                        </div>
                      )}
                      {treatment.specialistCount && (
                        <div>
                          <p className="text-xs text-gray-600 uppercase">Specialists/Year</p>
                          <p className="text-sm text-gray-900">{treatment.specialistCount}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-sm text-blue-800">
          <strong>Total Procedures:</strong> {validTreatments.length}
        </p>
      </div>
    </div>
  );
};

