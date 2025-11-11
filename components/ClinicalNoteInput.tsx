'use client';

import { useState } from 'react';
import { FileText, Loader2 } from 'lucide-react';

interface ClinicalNoteInputProps {
  onAnalyze: (note: string) => void;
  isLoading: boolean;
}

const sampleNote = `Patient presents with shortness of breath, chest pain, and elevated blood pressure.
History of diabetes type 2 and hypertension.
Currently on Metformin and Losartan.
Echocardiogram showed mild left ventricular hypertrophy.
Recent blood tests indicate HbA1c of 7.5% and LDL cholesterol of 150 mg/dL.`;

export const ClinicalNoteInput = ({ onAnalyze, isLoading }: ClinicalNoteInputProps) => {
  const [note, setNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (note.trim()) {
      onAnalyze(note);
    }
  };

  const loadSampleNote = () => {
    setNote(sampleNote);
  };

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-primary-100 rounded-lg">
          <FileText className="w-6 h-6 text-primary-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Clinical Note Analysis</h2>
          <p className="text-gray-600">Enter a clinical note to identify conditions and recommendations</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="clinicalNote" className="block text-sm font-medium text-gray-700 mb-2">
            Clinical Note
          </label>
          <textarea
            id="clinicalNote"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="input-field min-h-[200px] resize-y font-mono text-sm"
            placeholder="Enter patient clinical note here..."
            disabled={isLoading}
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={isLoading || !note.trim()}
            className="btn-primary flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              'Analyze Note'
            )}
          </button>
          
          <button
            type="button"
            onClick={loadSampleNote}
            disabled={isLoading}
            className="btn-secondary"
          >
            Load Sample Note
          </button>
        </div>
      </form>
    </div>
  );
};

