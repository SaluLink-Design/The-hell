'use client';

import { Activity, AlertCircle } from 'lucide-react';
import type { Condition } from '@/lib/dataLoader';

interface ConditionResultsProps {
  condition: string;
  icdCodes: Condition[];
}

export const ConditionResults = ({ condition, icdCodes }: ConditionResultsProps) => {
  if (condition === 'Unknown Condition') {
    return (
      <div className="card bg-yellow-50 border-yellow-200">
        <div className="flex items-center gap-3">
          <AlertCircle className="w-6 h-6 text-yellow-600" />
          <div>
            <h3 className="text-lg font-semibold text-yellow-900">No Condition Identified</h3>
            <p className="text-yellow-700">
              Unable to identify a cardiovascular or endocrine condition from the clinical note.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-green-100 rounded-lg">
          <Activity className="w-6 h-6 text-green-600" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900">Identified Condition</h3>
          <p className="text-xl text-green-600 font-semibold mt-1">{condition}</p>
        </div>
      </div>

      <div className="mt-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">ICD Codes & Descriptions</h4>
        
        {icdCodes.length === 0 ? (
          <p className="text-gray-600">No ICD codes found for this condition.</p>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {icdCodes.map((code, index) => (
              <div
                key={index}
                className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary-300 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <span className="badge badge-blue shrink-0">{code.icdCode}</span>
                  <p className="text-gray-700 text-sm flex-1">{code.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-sm text-blue-800">
          <strong>Total ICD Codes:</strong> {icdCodes.length}
        </p>
      </div>
    </div>
  );
};

