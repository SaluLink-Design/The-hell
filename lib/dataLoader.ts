import Papa from 'papaparse';

export interface Condition {
  condition: string;
  icdCode: string;
  description: string;
}

export interface Medicine {
  condition: string;
  cdaCore: string;
  cdaExecutive: string;
  medicineClass: string;
  activeIngredient: string;
  medicineName: string;
}

export interface Treatment {
  condition: string;
  diagnosticProcedure: string;
  diagnosticCode: string;
  diagnosticCount: string;
  ongoingProcedure: string;
  ongoingCode: string;
  ongoingCount: string;
  specialistCount: string;
}

let conditionsCache: Condition[] | null = null;
let medicinesCache: Medicine[] | null = null;
let treatmentsCache: Treatment[] | null = null;

const fetchCSV = async (filename: string): Promise<any[]> => {
  const response = await fetch(`/${filename}`);
  const csvText = await response.text();
  
  return new Promise((resolve, reject) => {
    Papa.parse(csvText, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => resolve(results.data),
      error: (error) => reject(error),
    });
  });
};

export const loadConditions = async (): Promise<Condition[]> => {
  if (conditionsCache) return conditionsCache;
  
  try {
    const data = await fetchCSV('Cardiovascular and Endocrine Conditions.csv');
    conditionsCache = data.map((row: any) => ({
      condition: row['CHRONIC CONDITIONS'] || '',
      icdCode: row['ICD-C0DE'] || '',
      description: row['ICD-CODE DESCRIPTION'] || '',
    }));
    return conditionsCache;
  } catch (error) {
    console.error('Error loading conditions:', error);
    return [];
  }
};

export const loadMedicines = async (): Promise<Medicine[]> => {
  if (medicinesCache) return medicinesCache;
  
  try {
    const data = await fetchCSV('Cardiovascular and Endocrine Medicine.csv');
    medicinesCache = data.map((row: any) => ({
      condition: row['CHRONIC DISEASE LIST CONDITION'] || '',
      cdaCore: row['CDA FOR CORE, PRIORITY AND SAVER PLANS'] || '',
      cdaExecutive: row['CDA FOR EXECUTIVE AND COMPREHENSIVE PLANS'] || '',
      medicineClass: row['MEDICINE CLASS'] || '',
      activeIngredient: row['ACTIVE INGREDIENT'] || '',
      medicineName: row['MEDICINE NAME AND STRENGTH'] || '',
    }));
    return medicinesCache;
  } catch (error) {
    console.error('Error loading medicines:', error);
    return [];
  }
};

export const loadTreatments = async (): Promise<Treatment[]> => {
  if (treatmentsCache) return treatmentsCache;
  
  try {
    const data = await fetchCSV('Cardiovascular and Endocrine Treatments.csv');
    treatmentsCache = data
      .filter((row: any) => row['CONDITION'])
      .map((row: any) => ({
        condition: row['CONDITION'] || '',
        diagnosticProcedure: row['DIAGNOSTIC BASKET'] || '',
        diagnosticCode: row['DIAGNOSTIC BASKET_1'] || '',
        diagnosticCount: row['DIAGNOSTIC BASKET_2'] || '',
        ongoingProcedure: row['ONGOING MANAGEMENT BASKET'] || '',
        ongoingCode: row['ONGOING MANAGEMENT BASKET_1'] || '',
        ongoingCount: row['ONGOING MANAGEMENT BASKET_2'] || '',
        specialistCount: row['ONGOING MANAGEMENT BASKET_3'] || '',
      }));
    return treatmentsCache;
  } catch (error) {
    console.error('Error loading treatments:', error);
    return [];
  }
};

export const determineConditionFromNote = (note: string): string => {
  const noteLower = note.toLowerCase();

  // Prioritize specific diabetes types
  if (noteLower.includes('diabetes mellitus type 1') || noteLower.includes('diabetes type 1')) {
    return 'Diabetes Mellitus Type 1';
  }
  if (noteLower.includes('diabetes mellitus type 2') || noteLower.includes('diabetes type 2')) {
    return 'Diabetes Mellitus Type 2';
  }
  if (noteLower.includes('diabetes insipidus')) {
    return 'Diabetes Insipidus';
  }

  // Check for cardiovascular conditions
  if (noteLower.includes('cardiac failure') || noteLower.includes('heart failure')) {
    return 'Cardiac Failure';
  }
  if (
    noteLower.includes('hypertension') ||
    noteLower.includes('elevated blood pressure') ||
    noteLower.includes('high blood pressure')
  ) {
    return 'Hypertension';
  }

  // General diabetes check if specific types not found
  if (noteLower.includes('diabetes')) {
    return 'Diabetes Mellitus Type 2';
  }

  return 'Unknown Condition';
};

export const getConditionData = (
  condition: string,
  conditions: Condition[]
): Condition[] => {
  return conditions.filter(
    (c) => c.condition.toLowerCase() === condition.toLowerCase()
  );
};

export const getMedicineData = (
  condition: string,
  medicines: Medicine[]
): Medicine[] => {
  return medicines.filter(
    (m) => m.condition.toLowerCase() === condition.toLowerCase()
  );
};

export const getTreatmentData = (
  condition: string,
  treatments: Treatment[]
): Treatment[] => {
  return treatments.filter(
    (t) => t.condition.toLowerCase() === condition.toLowerCase()
  );
};

