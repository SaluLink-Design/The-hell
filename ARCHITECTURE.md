# Application Architecture

## Overview

The SaluLink Clinical Analysis System is a full-stack web application built with a modern React frontend and a Python backend powered by ClinicalBERT.

## Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom React components
- **Icons**: Lucide React
- **CSV Parsing**: PapaParse

### Backend
- **Framework**: Flask
- **Language**: Python 3.8+
- **AI Model**: Bio_ClinicalBERT (Hugging Face Transformers)
- **Deep Learning**: PyTorch
- **Data Processing**: Pandas

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        User Browser                          │
│                    (http://localhost:3000)                   │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ HTTP Requests
                         │
┌────────────────────────▼────────────────────────────────────┐
│                   Next.js Frontend                           │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  app/page.tsx - Main Application Page                │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Components Layer                                     │  │
│  │  - ClinicalNoteInput.tsx                             │  │
│  │  - ConditionResults.tsx                              │  │
│  │  - MedicineResults.tsx                               │  │
│  │  - TreatmentResults.tsx                              │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Data Layer (lib/dataLoader.ts)                      │  │
│  │  - CSV Loading                                        │  │
│  │  - Data Filtering                                     │  │
│  │  - Condition Detection Logic                         │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ CSV Files (Static)
                         │
┌────────────────────────▼────────────────────────────────────┐
│                   public/ Directory                          │
│  - Cardiovascular and Endocrine Conditions.csv              │
│  - Cardiovascular and Endocrine Medicine.csv                │
│  - Cardiovascular and Endocrine Treatments.csv              │
└─────────────────────────────────────────────────────────────┘

Optional Backend (Future Enhancement):
┌─────────────────────────────────────────────────────────────┐
│                   Flask Backend API                          │
│                  (http://localhost:5000)                     │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Routes                                               │  │
│  │  - POST /analyze - Analyze clinical note             │  │
│  │  - GET /conditions - List conditions                 │  │
│  │  - GET /health - Health check                        │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  ClinicalBERT Model                                  │  │
│  │  - Bio_ClinicalBERT from Hugging Face               │  │
│  │  - NER and Classification (Future)                   │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Data Processing                                      │  │
│  │  - Pandas DataFrames                                  │  │
│  │  - CSV Loading and Filtering                         │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. User Input
```
User enters clinical note → ClinicalNoteInput component
```

### 2. Analysis
```
Clinical note → determineConditionFromNote() → Condition identified
```

### 3. Data Retrieval
```
Identified condition → Filter CSV data → Retrieve:
  - ICD codes from Conditions.csv
  - Medicines from Medicine.csv
  - Treatments from Treatments.csv
```

### 4. Results Display
```
Data → React components → Rendered UI:
  - ConditionResults (ICD codes)
  - MedicineResults (Medications)
  - TreatmentResults (Procedures)
```

## Component Architecture

### Page Components

**app/page.tsx**
- Main application entry point
- Manages application state
- Orchestrates data loading and analysis
- Renders all child components

### Feature Components

**ClinicalNoteInput**
- Text input for clinical notes
- Sample note loading
- Form submission handling

**ConditionResults**
- Displays identified condition
- Lists ICD codes with descriptions
- Handles "Unknown Condition" state

**MedicineResults**
- Groups medicines by class
- Shows pricing information
- Displays active ingredients

**TreatmentResults**
- Shows diagnostic procedures
- Shows ongoing management
- Displays procedure codes

### Utility Layer

**lib/dataLoader.ts**
- CSV parsing with PapaParse
- Data caching for performance
- Condition detection algorithm
- Data filtering functions

## Styling Architecture

### Tailwind CSS
- Utility-first approach
- Custom configuration in `tailwind.config.js`
- Custom components defined in `globals.css`

### Design System
```css
/* Custom classes */
.card - Base card styling
.btn-primary - Primary action buttons
.btn-secondary - Secondary action buttons
.input-field - Form inputs
.badge - Status badges with variants
```

### Color Palette
- Primary: Blue shades (medical/healthcare theme)
- Secondary: Purple (medicines)
- Accent: Green (treatments)
- Status: Yellow (warnings)

## State Management

### Current Implementation
- React useState hooks for local state
- Props drilling for component communication
- CSV data cached at module level

### Future Considerations
- Context API for global state
- React Query for API caching
- Redux for complex state management

## Performance Optimizations

### Frontend
1. **Data Caching**: CSV files loaded once and cached
2. **Code Splitting**: Next.js automatic code splitting
3. **Lazy Loading**: Components loaded on demand
4. **Memoization**: React hooks for expensive computations

### Backend
1. **Model Caching**: ClinicalBERT loaded once on startup
2. **Data Caching**: CSV files loaded into memory
3. **Result Limiting**: Medicine results limited to 50

## Security Considerations

### Current
- CORS enabled for local development
- No authentication (local use only)
- Client-side data processing

### Production Recommendations
- Add authentication (JWT, OAuth)
- Implement rate limiting
- Use HTTPS
- Sanitize user inputs
- Add HIPAA compliance measures
- Encrypt sensitive data

## Scalability

### Current Limitations
- Single-threaded backend
- In-memory data storage
- No database

### Scaling Strategies
1. **Database**: PostgreSQL for CSV data
2. **Caching**: Redis for frequently accessed data
3. **Load Balancing**: Multiple backend instances
4. **CDN**: For static assets
5. **Microservices**: Separate services for different features

## Error Handling

### Frontend
- Try-catch blocks for async operations
- User-friendly error messages
- Loading states for async operations

### Backend
- Exception handling in all routes
- HTTP status codes
- Detailed error logging

## Testing Strategy

### Recommended Tests
1. **Unit Tests**
   - Component rendering
   - Utility functions
   - Data processing

2. **Integration Tests**
   - API endpoints
   - Data flow
   - User workflows

3. **E2E Tests**
   - Complete user journeys
   - Cross-browser testing

### Tools
- Jest for unit tests
- React Testing Library
- Playwright/Cypress for E2E

## Deployment

### Frontend
- **Vercel** (Recommended): Zero-config Next.js hosting
- **Netlify**: Alternative static hosting
- **AWS Amplify**: AWS ecosystem integration

### Backend
- **Heroku**: Easy Python app deployment
- **AWS EC2**: More control and scalability
- **Google Cloud Run**: Containerized deployment
- **Railway**: Modern platform with good DX

### Environment Variables
```
NEXT_PUBLIC_API_URL=https://api.example.com
NODE_ENV=production
```

## Monitoring and Logging

### Recommended Tools
- **Sentry**: Error tracking
- **LogRocket**: Session replay
- **Google Analytics**: Usage analytics
- **Datadog**: Infrastructure monitoring

## Future Enhancements

### Short Term
1. Enhanced ClinicalBERT integration
2. More sophisticated condition detection
3. User preferences and settings
4. Export results to PDF

### Long Term
1. Multi-condition detection
2. Integration with EHR systems
3. Real-time collaboration
4. Mobile application
5. AI-powered recommendations
6. Clinical decision support

## Development Workflow

### Local Development
1. Run `./setup.sh` for initial setup
2. Run `./start-dev.sh` to start servers
3. Make changes and test
4. Commit to version control

### Code Structure Best Practices
- One component per file
- TypeScript for type safety
- Consistent naming conventions
- Comments for complex logic
- Modular and reusable code

## Documentation

### Code Documentation
- JSDoc comments for functions
- Type definitions for all props
- README for major features

### User Documentation
- README.md: Complete guide
- QUICKSTART.md: Quick setup
- ARCHITECTURE.md: This document

---

Last Updated: 2025-11-11
Version: 1.0.0

