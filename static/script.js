// Sample data for quick testing
const sampleData = {
    pregnancies: 1,
    glucose: 85,
    bloodPressure: 66,
    skinThickness: 29,
    insulin: 0,
    bmi: 26.6,
    diabetesPedigree: 0.351,
    age: 31
};

// Fill form with sample data
function fillSampleData() {
    Object.keys(sampleData).forEach(key => {
        const input = document.getElementById(key);
        if (input) {
            input.value = sampleData[key];
        }
    });
}

// Handle form submission
document.getElementById('predictionForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = {
        pregnancies: document.getElementById('pregnancies').value,
        glucose: document.getElementById('glucose').value,
        bloodPressure: document.getElementById('bloodPressure').value,
        skinThickness: document.getElementById('skinThickness').value,
        insulin: document.getElementById('insulin').value,
        bmi: document.getElementById('bmi').value,
        diabetesPedigree: document.getElementById('diabetesPedigree').value,
        age: document.getElementById('age').value
    };
    
    // Show loading state
    const submitBtn = document.querySelector('.btn-primary');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline';
    submitBtn.disabled = true;
    
    try {
        // Make API request
        const response = await fetch('/predict', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        
        if (response.ok) {
            displayResult(result);
        } else {
            throw new Error(result.error || 'Prediction failed');
        }
    } catch (error) {
        alert('Error: ' + error.message);
        console.error('Prediction error:', error);
    } finally {
        // Reset button state
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
        submitBtn.disabled = false;
    }
});

// Display prediction result
function displayResult(result) {
    const resultSection = document.getElementById('resultSection');
    const predictionBadge = document.getElementById('predictionBadge');
    const predictionText = document.getElementById('predictionText');
    const probabilityValue = document.getElementById('probabilityValue');
    const progressFill = document.getElementById('progressFill');
    const riskLevel = document.getElementById('riskLevel');
    
    // Update prediction badge
    predictionText.textContent = result.prediction;
    predictionBadge.className = 'prediction-badge ' + 
        (result.prediction === 'Diabetic' ? 'diabetic' : 'non-diabetic');
    
    // Update probability
    probabilityValue.textContent = result.probability + '%';
    
    // Animate progress bar
    setTimeout(() => {
        progressFill.style.width = result.probability + '%';
    }, 100);
    
    // Update risk level
    riskLevel.textContent = result.risk_level;
    riskLevel.className = 'risk-value ' + result.risk_level.toLowerCase();
    
    // Show result section with smooth scroll
    resultSection.style.display = 'block';
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Reset form and hide results
function resetForm() {
    const form = document.getElementById('predictionForm');
    const resultSection = document.getElementById('resultSection');
    const progressFill = document.getElementById('progressFill');
    
    form.reset();
    progressFill.style.width = '0%';
    resultSection.style.display = 'none';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Add input validation feedback
document.querySelectorAll('input[type="number"]').forEach(input => {
    input.addEventListener('input', function() {
        if (this.validity.valid) {
            this.style.borderColor = '#E5E7EB';
        } else {
            this.style.borderColor = '#EF4444';
        }
    });
});

// Add keyboard shortcut for sample data (Ctrl/Cmd + K)
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        fillSampleData();
    }
});

// Console message
console.log('%cDiaPredict', 'font-size: 20px; font-weight: bold; color: #4F46E5;');
console.log('Diabetes Prediction System powered by Machine Learning');
console.log('Press Ctrl+K (or Cmd+K) to fill sample data');
