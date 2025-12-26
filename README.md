# DiaPredict - Diabetes Prediction System

A modern web application for diabetes risk assessment using machine learning. Built with Flask backend and a responsive HTML/CSS/JavaScript frontend.

## Features

- 🎯 **High Accuracy**: Machine learning model trained on comprehensive diabetes datasets
- ⚡ **Instant Results**: Real-time predictions with risk probability
- 🔒 **Secure & Private**: All processing done locally, no data stored
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- 🎨 **Modern UI**: Clean, intuitive interface with smooth animations

## Project Structure

```
DiaPredict/
├── app.py                  # Flask backend server
├── model.py               # Original ML model training script
├── requirements.txt       # Python dependencies
├── templates/
│   └── index.html        # Main HTML page
├── static/
│   ├── style.css         # CSS styling
│   └── script.js         # JavaScript functionality
└── README.md             # This file
```

## Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd DiaPredict
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

## Usage

1. **Start the Flask server**
   ```bash
   python app.py
   ```

2. **Open your browser**
   Navigate to: `http://localhost:5000`

3. **Enter health metrics**
   - Fill in all required fields with patient data
   - Or click "Use Sample Data" for a quick test
   - Click "Predict Risk" to get results

## API Endpoints

### GET `/`
- Returns the main HTML page

### POST `/predict`
- Accepts JSON with patient health metrics
- Returns prediction result with probability

**Request Body:**
```json
{
  "pregnancies": 1,
  "glucose": 85,
  "bloodPressure": 66,
  "skinThickness": 29,
  "insulin": 0,
  "bmi": 26.6,
  "diabetesPedigree": 0.351,
  "age": 31
}
```

**Response:**
```json
{
  "prediction": "Non-Diabetic",
  "probability": 14.52,
  "risk_level": "Low"
}
```

### GET `/model-info`
- Returns information about the ML model

## Health Metrics Guide

- **Pregnancies**: Number of times pregnant
- **Glucose**: Plasma glucose concentration (mg/dL)
- **Blood Pressure**: Diastolic blood pressure (mm Hg)
- **Skin Thickness**: Triceps skin fold thickness (mm)
- **Insulin**: 2-Hour serum insulin (µU/mL)
- **BMI**: Body mass index (weight in kg/(height in m)²)
- **Diabetes Pedigree Function**: Genetic diabetes likelihood
- **Age**: Age in years

## Technology Stack

- **Backend**: Flask (Python)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **ML Library**: scikit-learn
- **Data Processing**: pandas, numpy

## Model Details

- **Algorithm**: Logistic Regression
- **Training Data**: Diabetes dataset from Plotly datasets
- **Features**: 8 health metrics
- **Output**: Binary classification (Diabetic/Non-Diabetic) with probability

## Important Notice

⚠️ **This tool is for educational and informational purposes only.** It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare professionals for medical concerns.

## Keyboard Shortcuts

- **Ctrl+K** (or **Cmd+K** on Mac): Fill form with sample data

## License

This project is open source and available for educational purposes.

## Author

Created as part of the DiaPredict Machine Learning project.
