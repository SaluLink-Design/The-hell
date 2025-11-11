# Quick Start Guide

Get the SaluLink Clinical Analysis System up and running in 5 minutes!

## 🚀 Quick Setup

### Step 1: Install Dependencies

**Frontend:**
```bash
npm install
```

**Backend:**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cd ..
```

### Step 2: Start the Application

**Option A: Using the Start Script (Recommended for Mac/Linux)**
```bash
./start-dev.sh
```

**Option B: Using the Start Script (Windows)**
```bash
start-dev.bat
```

**Option C: Manual Start (Two Terminals)**

Terminal 1 - Backend:
```bash
cd backend
source venv/bin/activate  # Windows: venv\Scripts\activate
python app.py
```

Terminal 2 - Frontend:
```bash
npm run dev
```

### Step 3: Open the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## 📝 Try It Out

1. Click **"Load Sample Note"** to populate a clinical note
2. Click **"Analyze Note"** to process it
3. View the identified condition, ICD codes, medicines, and treatments!

## 🎯 Sample Clinical Notes

### Diabetes Type 2
```
Patient presents with shortness of breath, chest pain, and elevated blood pressure.
History of diabetes type 2 and hypertension.
Currently on Metformin and Losartan.
Echocardiogram showed mild left ventricular hypertrophy.
Recent blood tests indicate HbA1c of 7.5% and LDL cholesterol of 150 mg/dL.
```

### Cardiac Failure
```
Patient admitted with symptoms of cardiac failure including dyspnea, 
peripheral edema, and fatigue. Ejection fraction reduced to 35%.
History of coronary artery disease. Currently on ACE inhibitors.
```

### Hypertension
```
Patient presents with persistent high blood pressure readings (160/95 mmHg).
History of hypertension, currently not well controlled.
No other significant comorbidities noted.
```

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 or 5000 is already in use:

**Frontend:**
```bash
npm run dev -- -p 3001
```

**Backend:**
Edit `backend/app.py` and change the port in the last line:
```python
app.run(host='0.0.0.0', port=5001, debug=True)
```

### Backend Model Loading Issues
If the ClinicalBERT model fails to load:
- Ensure you have a stable internet connection (first run downloads the model)
- Check that you have at least 2GB of free disk space
- Verify Python version is 3.8 or higher: `python --version`

### CSV Files Not Found
Ensure the CSV files are in both:
1. Root directory (for backend)
2. `public/` directory (for frontend)

If missing, copy them:
```bash
cp "Cardiovascular and Endocrine Conditions.csv" public/
cp "Cardiovascular and Endocrine Medicine.csv" public/
cp "Cardiovascular and Endocrine Treatments.csv" public/
```

## 📚 Next Steps

- Read the full [README.md](README.md) for detailed information
- Explore the code in the `components/` directory
- Customize the UI in `app/globals.css`
- Add new conditions in `lib/dataLoader.ts`

## 🎉 You're All Set!

Happy analyzing! 🏥✨

