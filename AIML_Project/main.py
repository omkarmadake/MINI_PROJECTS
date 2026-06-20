"""
=============================================================================
FULL AIML PIPELINE: IRIS FLOWER CLASSIFICATION (NO BIGQUERY VERSION)
=============================================================================
This script covers all 10 AIML pipeline stages using only local data.
=============================================================================
"""

# =============================================================================
# 1. IMPORTS
# =============================================================================
import pandas as pd
import numpy as np
import seaborn as sns
import matplotlib.pyplot as plt

from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report
from sklearn.ensemble import RandomForestClassifier
import joblib
import warnings
warnings.filterwarnings("ignore")

plt.style.use("seaborn-v0_8-darkgrid")


# =============================================================================
# 2. DATA COLLECTION (LOCAL)
# =============================================================================
print("📥 Loading local dataset...")

# sklearn has the iris dataset built-in
from sklearn.datasets import load_iris
iris = load_iris()

# Convert to DataFrame
df = pd.DataFrame(iris.data, columns=iris.feature_names)
df['species'] = iris.target

# Convert numeric species → text labels
label_map = {i: iris.target_names[i] for i in range(3)}
df['species'] = df['species'].map(label_map)

print("✅ Dataset Loaded!")
print(df.head())


# =============================================================================
# 3. EXPLORATORY DATA ANALYSIS (EDA)
# =============================================================================
print("\n===== BASIC INFO =====")
print(df.info())

print("\n===== STATISTICS =====")
print(df.describe())

print("\n===== MISSING VALUES =====")
print(df.isnull().sum())

# Correlation heatmap
plt.figure(figsize=(8, 6))
sns.heatmap(df.corr(numeric_only=True), annot=True, cmap='coolwarm')
plt.title("Correlation Heatmap")
plt.show()


# =============================================================================
# 4. DATA CLEANING & PREPROCESSING
# =============================================================================

# Encode target variable
le = LabelEncoder()
df['species_encoded'] = le.fit_transform(df['species'])

# Features & target
X = df.drop(['species', 'species_encoded'], axis=1)
y = df['species_encoded']

# Scaling
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)


# =============================================================================
# 5. FEATURE ENGINEERING
# =============================================================================
df['petal_ratio'] = df['petal length (cm)'] / df['petal width (cm)']
df['petal_area'] = df['petal length (cm)'] * df['petal width (cm)']

# Update X
X = df.drop(['species', 'species_encoded'], axis=1)
X_scaled = scaler.fit_transform(X)

print("\n📌 Engineered Features Added!")
print(X.columns)


# =============================================================================
# 6. MODEL SELECTION
# =============================================================================
model = RandomForestClassifier()


# =============================================================================
# 7. MODEL TRAINING
# =============================================================================
X_train, X_test, y_train, y_test = train_test_split(
    X_scaled, y, test_size=0.2, random_state=42
)

print("\n🔄 Training model...")
model.fit(X_train, y_train)
print("✅ Model trained!")


# =============================================================================
# 8. MODEL EVALUATION
# =============================================================================
y_pred = model.predict(X_test)

print("\n🎯 Accuracy:", accuracy_score(y_test, y_pred))
print("\n📋 Classification Report:")
print(classification_report(y_test, y_pred))

# Confusion matrix
cm = confusion_matrix(y_test, y_pred)
sns.heatmap(cm, annot=True, fmt='d', cmap='Blues')
plt.title("Confusion Matrix")
plt.show()


# =============================================================================
# 9. SAVE MODEL FOR DEPLOYMENT
# =============================================================================
joblib.dump(model, "iris_model.pkl")
joblib.dump(scaler, "scaler.pkl")
joblib.dump(le, "label_encoder.pkl")

print("\n💾 Model saved: iris_model.pkl")
print("💾 Scaler saved: scaler.pkl")
print("💾 Encoder saved: label_encoder.pkl")


# =============================================================================
# 10. BASIC MONITORING LOGIC
# =============================================================================
def monitor(acc):
    if acc < 0.90:
        print("⚠️ Accuracy dropped! Consider retraining.")
    else:
        print("✅ Model accuracy healthy.")


monitor(accuracy_score(y_test, y_pred))

print("\n🎉 AIML Pipeline Completed Successfully!")
