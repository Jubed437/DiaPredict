from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
import pickle
import os

app = Flask(__name__)
CORS(app)

# Global variables for model and scaler
model = None
scaler = None
feature_columns = None

def train_model():
    """Train the diabetes prediction model"""
    global model, scaler, feature_columns
    
    # Load data
    url = "https://raw.githubusercontent.com/plotly/datasets/master/diabetes.csv"
    data = pd.read_csv(url)
    
    # Handle zero values
    zero_columns = ["Glucose", "BloodPressure", "SkinThickness", "Insulin", "BMI"]
    for col in zero_columns:
        data[col] = data[col].replace(0, data[col].median())
    
    # Prepare data
    X = data.drop("Outcome", axis=1)
    y = data["Outcome"]
    feature_columns = X.columns.tolist()
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=42
    )
    
    # Scale features
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    
    # Train model
    model = LogisticRegression()
    model.fit(X_train_scaled, y_train)
    
    print("Model trained successfully!")
    return model, scaler

# Train model on startup
train_model()

@app.route('/')
def home():
    """Render the home page"""
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    """Handle prediction requests"""
    try:
        # Get JSON data from request
        data = request.get_json()
        
        # Extract features
        features = [
            float(data['pregnancies']),
            float(data['glucose']),
            float(data['bloodPressure']),
            float(data['skinThickness']),
            float(data['insulin']),
            float(data['bmi']),
            float(data['diabetesPedigree']),
            float(data['age'])
        ]
        
        # Create DataFrame
        user_df = pd.DataFrame([features], columns=feature_columns)
        
        # Scale features
        user_scaled = scaler.transform(user_df)
        
        # Make prediction
        prediction = model.predict(user_scaled)[0]
        probability = model.predict_proba(user_scaled)[0][1]
        
        # Prepare response
        result = {
            'prediction': 'Diabetic' if prediction == 1 else 'Non-Diabetic',
            'probability': round(probability * 100, 2),
            'risk_level': get_risk_level(probability)
        }
        
        return jsonify(result)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 400

def get_risk_level(probability):
    """Determine risk level based on probability"""
    if probability < 0.3:
        return 'Low'
    elif probability < 0.6:
        return 'Moderate'
    else:
        return 'High'

@app.route('/model-info', methods=['GET'])
def model_info():
    """Get information about the model"""
    return jsonify({
        'model_type': 'Logistic Regression',
        'features': feature_columns,
        'description': 'Machine learning model for diabetes prediction based on health metrics'
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
