import sys
import json
import pickle
import os

def classify(description):
    try:
        # Get path of the current script to find pickle files
        base_dir = os.path.dirname(os.path.abspath(__file__))
        model_path = os.path.join(base_dir, 'model.pkl')
        vectorizer_path = os.path.join(base_dir, 'vectorizer.pkl')

        if not os.path.exists(model_path) or not os.path.exists(vectorizer_path):
            return {"error": "Model files not found. Please run training first."}

        with open(model_path, 'rb') as f:
            model = pickle.load(f)
        with open(vectorizer_path, 'rb') as f:
            vectorizer = pickle.load(f)

        X = vectorizer.transform([description])
        prediction = model.predict(X)[0]
        
        # Simple criticality logic based on keywords for priority (if not in model)
        critical_keywords = ["emergency", "fire", "accident", "death", "violence", "robbery"]
        priority = "Critical" if any(word in description.lower() for word in critical_keywords) else "Normal"

        return {
            "category": prediction,
            "priority": priority
        }
    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No description provided"}))
    else:
        description = sys.argv[1]
        result = classify(description)
        print(json.dumps(result))
