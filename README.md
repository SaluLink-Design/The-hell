# SaluLink Clinical Analysis System

An AI-powered clinical note analysis application for cardiovascular and endocrine conditions, built with Next.js, React, and ClinicalBERT.

## Features

- 🤖 **AI-Powered Analysis**: Uses Bio_ClinicalBERT to analyze clinical notes
- 🏥 **Condition Identification**: Automatically identifies cardiovascular and endocrine conditions
- 📋 **ICD Code Mapping**: Retrieves relevant ICD codes and descriptions
- 💊 **Medicine Recommendations**: Shows available medications for identified conditions
- 🩺 **Treatment Procedures**: Displays diagnostic and ongoing management procedures
- 🎨 **Modern UI**: Beautiful, responsive interface built with Tailwind CSS

## Supported Conditions

- Cardiac Failure
- Hypertension
- Diabetes Mellitus Type 1
- Diabetes Mellitus Type 2
- Diabetes Insipidus

## Prerequisites

- Node.js 18+ and npm/yarn
- Python 3.8+
- pip (Python package manager)

## Installation

### 1. Clone the Repository

```bash
cd "The hell"
```

### 2. Install Frontend Dependencies

```bash
npm install
# or
yarn install
```

### 3. Install Backend Dependencies

```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cd ..
```

## Running the Application

You need to run both the frontend and backend servers.

### Option 1: Run Both Servers Separately

**Terminal 1 - Frontend (Next.js):**

```bash
npm run dev
```

The frontend will be available at <http://localhost:3000>

**Terminal 2 - Backend (Flask):**

```bash
cd backend
source venv/bin/activate  # On Windows: venv\Scripts\activate
python app.py
```

The backend API will be available at <http://localhost:5000>

### Option 2: Development Mode

For development, you can run both servers in separate terminals as shown above.

## Usage

1. **Open the Application**: Navigate to <http://localhost:3000> in your browser

2. **Enter Clinical Note**: Type or paste a clinical note in the text area, or click "Load Sample Note" to use a pre-filled example

3. **Analyze**: Click the "Analyze Note" button to process the clinical note

4. **View Results**: The application will display:
   - Identified condition
   - Relevant ICD codes and descriptions
   - Recommended medicines grouped by class
   - Diagnostic and ongoing management procedures

## Project Structure

```
The hell/
├── app/
│   ├── globals.css          # Global styles with Tailwind
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main page component
├── components/
│   ├── ClinicalNoteInput.tsx    # Clinical note input form
│   ├── ConditionResults.tsx     # Condition and ICD code display
│   ├── MedicineResults.tsx      # Medicine recommendations display
│   └── TreatmentResults.tsx     # Treatment procedures display
├── lib/
│   └── dataLoader.ts        # CSV data loading utilities
├── backend/
│   ├── app.py               # Flask API server
│   └── requirements.txt     # Python dependencies
├── public/                  # Static assets (CSV files go here)
├── package.json             # Node.js dependencies
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── next.config.js          # Next.js configuration
```

## Data Files

The application uses three CSV files that should be in the root directory:

1. **Cardiovascular and Endocrine Conditions.csv**
   - Contains chronic conditions, ICD codes, and descriptions

2. **Cardiovascular and Endocrine Medicine.csv**
   - Contains medicine information including classes, ingredients, and pricing

3. **Cardiovascular and Endocrine Treatments.csv**
   - Contains diagnostic and ongoing management procedures

## API Endpoints

### Backend API (<http://localhost:5000>)

- **GET /health**: Health check endpoint
- **POST /analyze**: Analyze a clinical note

  ```json
  {
    "note": "Patient presents with..."
  }
  ```

- **GET /conditions**: Get all available conditions

## Technologies Used

### Frontend

- **Next.js 14**: React framework for production
- **React 18**: UI library
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **PapaParse**: CSV parsing library

### Backend

- **Flask**: Python web framework
- **Transformers**: Hugging Face library for ClinicalBERT
- **PyTorch**: Deep learning framework
- **Pandas**: Data manipulation library

## Development

### Adding New Conditions

To add support for new conditions, update the `determineConditionFromNote` function in:

- `lib/dataLoader.ts` (frontend)
- `backend/app.py` (backend)

### Styling

The application uses Tailwind CSS. Custom styles can be added in:

- `app/globals.css` for global styles
- Component files using Tailwind classes

## Performance Notes

- CSV files are loaded once on application startup
- Frontend caches CSV data to avoid repeated parsing
- Medicine results are limited to prevent performance issues
- The ClinicalBERT model uses keyword matching for efficiency (full NLP can be added)

## Future Enhancements

- [ ] Full ClinicalBERT NER (Named Entity Recognition) integration
- [ ] User authentication and session management
- [ ] Save and export analysis results
- [ ] Support for additional medical conditions
- [ ] Advanced filtering and search capabilities
- [ ] Integration with EHR systems
- [ ] Multi-language support

## License

This project is for healthcare professional use only.

## Support

For issues or questions, please contact the development team.

---

Built with ❤️ using Next.js, React, and ClinicalBERT
