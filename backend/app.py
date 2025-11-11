from flask import Flask, request, jsonify
from flask_cors import CORS
from transformers import AutoTokenizer, AutoModel
import torch
import pandas as pd
import os

app = Flask(__name__)
CORS(app)

# Global variables for model and data
tokenizer = None
model = None
df_conditions = None
df_medicine = None
df_treatments = None

def load_model():
    """Load the ClinicalBERT model and tokenizer"""
    global tokenizer, model
    print("Loading ClinicalBERT model...")
    tokenizer = AutoTokenizer.from_pretrained("emilyalsentzer/Bio_ClinicalBERT")
    model = AutoModel.from_pretrained("emilyalsentzer/Bio_ClinicalBERT", torch_dtype="auto")
    print("Model loaded successfully!")

def load_datasets():
    """Load the CSV datasets"""
    global df_conditions, df_medicine, df_treatments
    print("Loading datasets...")
    
    base_path = os.path.dirname(os.path.dirname(__file__))
    
    df_conditions = pd.read_csv(os.path.join(base_path, 'Cardiovascular and Endocrine Conditions.csv'))
    df_medicine = pd.read_csv(os.path.join(base_path, 'Cardiovascular and Endocrine Medicine.csv'))
    df_treatments = pd.read_csv(os.path.join(base_path, 'Cardiovascular and Endocrine Treatments.csv'))
    
    print("Datasets loaded successfully!")

def determine_condition_from_note(note):
    """Determine the condition from a clinical note using keyword matching"""
    note_lower = note.lower()

    # Prioritize specific diabetes types
    if "diabetes mellitus type 1" in note_lower or "diabetes type 1" in note_lower:
        return "Diabetes Mellitus Type 1"
    elif "diabetes mellitus type 2" in note_lower or "diabetes type 2" in note_lower:
        return "Diabetes Mellitus Type 2"
    elif "diabetes insipidus" in note_lower:
        return "Diabetes Insipidus"

    # Check for cardiovascular conditions
    if "cardiac failure" in note_lower or "heart failure" in note_lower:
        return "Cardiac Failure"
    elif "hypertension" in note_lower or "elevated blood pressure" in note_lower or "high blood pressure" in note_lower:
        return "Hypertension"

    # General diabetes check if specific types not found
    if "diabetes" in note_lower:
        return "Diabetes Mellitus Type 2"

    return "Unknown Condition"

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "model_loaded": model is not None,
        "data_loaded": df_conditions is not None
    })

@app.route('/analyze', methods=['POST'])
def analyze_note():
    """Analyze a clinical note and return condition, ICD codes, medicines, and treatments"""
    try:
        data = request.json
        clinical_note = data.get('note', '')
        
        if not clinical_note:
            return jsonify({"error": "No clinical note provided"}), 400
        
        # Determine condition
        condition = determine_condition_from_note(clinical_note)
        
        # Get ICD codes
        icd_codes = []
        if condition != "Unknown Condition":
            condition_data = df_conditions[df_conditions['CHRONIC CONDITIONS'].str.lower() == condition.lower()]
            icd_codes = condition_data[['ICD-C0DE', 'ICD-CODE DESCRIPTION']].to_dict('records')
        
        # Get medicines
        medicines = []
        if condition != "Unknown Condition":
            medicine_data = df_medicine[df_medicine['CHRONIC DISEASE LIST CONDITION'].str.lower() == condition.lower()]
            medicines = medicine_data.head(50).to_dict('records')  # Limit to 50 for performance
        
        # Get treatments
        treatments = []
        if condition != "Unknown Condition":
            treatment_data = df_treatments[df_treatments['CONDITION'].str.lower() == condition.lower()]
            treatments = treatment_data.to_dict('records')
        
        return jsonify({
            "condition": condition,
            "icd_codes": icd_codes,
            "medicines": medicines,
            "treatments": treatments
        })
    
    except Exception as e:
        print(f"Error: {str(e)}")
        return jsonify({"error": str(e)}), 500

@app.route('/conditions', methods=['GET'])
def get_conditions():
    """Get all available conditions"""
    try:
        conditions = df_conditions['CHRONIC CONDITIONS'].unique().tolist()
        return jsonify({"conditions": conditions})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    # Initialize model and data
    load_model()
    load_datasets()
    
    # Run the Flask app
    print("Starting Flask server on http://localhost:5000")
    app.run(host='0.0.0.0', port=5000, debug=True)

