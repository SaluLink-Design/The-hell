'use client';

import { useState, useEffect } from 'react';
import { ClinicalNoteInput } from '@/components/ClinicalNoteInput';
import { ConditionResults } from '@/components/ConditionResults';
import { MedicineResults } from '@/components/MedicineResults';
import { TreatmentResults } from '@/components/TreatmentResults';
import {
  loadConditions,
  loadMedicines,
  loadTreatments,
  determineConditionFromNote,
  getConditionData,
  getMedicineData,
  getTreatmentData,
  type Condition,
  type Medicine,
  type Treatment,
} from '@/lib/dataLoader';
import { Heart, Loader2 } from 'lucide-react';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [isDataLoading, setIsDataLoading] = useState(true);
  const [identifiedCondition, setIdentifiedCondition] = useState<string>('');
  const [icdCodes, setIcdCodes] = useState<Condition[]>([]);
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [allConditions, setAllConditions] = useState<Condition[]>([]);
  const [allMedicines, setAllMedicines] = useState<Medicine[]>([]);
  const [allTreatments, setAllTreatments] = useState<Treatment[]>([]);

  // Load all CSV data on component mount
  useEffect(() => {
    const loadAllData = async () => {
      try {
        setIsDataLoading(true);
        const [conditionsData, medicinesData, treatmentsData] = await Promise.all([
          loadConditions(),
          loadMedicines(),
          loadTreatments(),
        ]);
        setAllConditions(conditionsData);
        setAllMedicines(medicinesData);
        setAllTreatments(treatmentsData);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setIsDataLoading(false);
      }
    };

    loadAllData();
  }, []);

  const handleAnalyze = async (note: string) => {
    setIsLoading(true);
    
    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    try {
      // Determine condition from clinical note
      const condition = determineConditionFromNote(note);
      setIdentifiedCondition(condition);

      // Get related data
      const conditionIcdCodes = getConditionData(condition, allConditions);
      const conditionMedicines = getMedicineData(condition, allMedicines);
      const conditionTreatments = getTreatmentData(condition, allTreatments);

      setIcdCodes(conditionIcdCodes);
      setMedicines(conditionMedicines);
      setTreatments(conditionTreatments);
    } catch (error) {
      console.error('Error analyzing note:', error);
      setIdentifiedCondition('Unknown Condition');
      setIcdCodes([]);
      setMedicines([]);
      setTreatments([]);
    } finally {
      setIsLoading(false);
    }
  };

  if (isDataLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary-600 mx-auto mb-4" />
          <p className="text-lg text-gray-700">Loading medical data...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-4 bg-white rounded-2xl shadow-lg">
              <Heart className="w-12 h-12 text-primary-600" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            SaluLink Clinical Analysis
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            AI-powered analysis for cardiovascular and endocrine conditions
          </p>
        </div>

        {/* Clinical Note Input */}
        <div className="mb-8">
          <ClinicalNoteInput onAnalyze={handleAnalyze} isLoading={isLoading} />
        </div>

        {/* Results Section */}
        {identifiedCondition && (
          <div className="space-y-8 animate-in fade-in duration-500">
            {/* Condition & ICD Codes */}
            <ConditionResults condition={identifiedCondition} icdCodes={icdCodes} />

            {/* Medicines */}
            {identifiedCondition !== 'Unknown Condition' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <MedicineResults medicines={medicines} condition={identifiedCondition} />
                <TreatmentResults treatments={treatments} condition={identifiedCondition} />
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-600">
          <p className="text-sm">
            Built with ClinicalBERT • Cardiovascular & Endocrine Conditions Database
          </p>
          <p className="text-xs mt-2">
            © 2025 SaluLink. For healthcare professional use only.
          </p>
        </footer>
      </div>
    </main>
  );
}

