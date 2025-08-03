from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle

app = Flask(__name__)
CORS(app)  # Enable CORS for all origins

# Load the model (make sure you have the model saved as model.sav)
model = pickle.load(open('model.sav', 'rb'))

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    text = data['text']
    
    # Get the model prediction
    prediction = model.predict([text])

    # Just return the raw prediction result (prediction[0])
    return jsonify({'prediction': prediction[0]})

if __name__ == '__main__':
    app.run(debug=True)
