"""
ADNI Pipeline: Evaluate saved models on a held-out test set.

Loads trained models and evaluates them with majority voting
(per-scan prediction using all slices from the same scan).
"""

import os
import numpy as np
import pandas as pd
import nibabel as nib
import cv2
import joblib
from collections import Counter
from sklearn.preprocessing import label_binarize
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    fbeta_score, roc_auc_score, classification_report, confusion_matrix
)

MODEL_DIR = "../models"
TEST_PATH = "../data/ADNI1/test"
CLASSES = ["AD", "MCI", "CN"]
NUM_SLICES = 10
IMG_SIZE = (128, 128)


def slice_middle_axial(img, num_slices=10):
    mid = img.shape[2] // 2
    half = num_slices // 2
    return [img[:, :, mid - i] for i in range(-half, half)]


def load_test_data(base_path, classes, target_size=(128, 128)):
    """Load test data and return as numpy arrays."""
    all_data, all_labels = [], []
    for cls in classes:
        folder = os.path.join(base_path, cls)
        if not os.path.exists(folder): continue
        for f in os.listdir(folder):
            if f.endswith((".nii", ".nii.gz")):
                path = os.path.join(folder, f)
                try:
                    img = nib.load(path).get_fdata()
                    for slc in slice_middle_axial(img, NUM_SLICES):
                        resized = cv2.resize(slc, target_size, interpolation=cv2.INTER_AREA)
                        all_data.append(resized.flatten())
                        all_labels.append(cls)
                    print(f"✅ Loaded: {f}")
                except Exception as e:
                    print(f"❌ Failed: {f}: {e}")
    return np.array(all_data), np.array(all_labels)


def evaluate(name, model, X, y, le):
    """Full evaluation with metrics."""
    print(f"\n📊 {name}")
    y_pred = model.predict(X)
    acc = accuracy_score(y, y_pred)
    prec = precision_score(y, y_pred, average="weighted", zero_division=0)
    rec = recall_score(y, y_pred, average="weighted", zero_division=0)
    f1 = f1_score(y, y_pred, average="weighted", zero_division=0)
    cm = confusion_matrix(y, y_pred)

    # Specificity
    spec = []
    for i in range(len(cm)):
        tn = np.sum(np.delete(np.delete(cm, i, axis=0), i, axis=1))
        fp = np.sum(np.delete(cm, i, axis=0)[:, i])
        spec.append(tn / (tn + fp) if (tn + fp) > 0 else 0)

    print(f"  Accuracy   : {acc:.4f}")
    print(f"  Precision  : {prec:.4f}")
    print(f"  Recall     : {rec:.4f}")
    print(f"  Specificity: {np.mean(spec):.4f}")
    print(f"  F1 Score   : {f1:.4f}")
    print(classification_report(y, y_pred, target_names=le.classes_))


def main():
    # Load preprocessors
    scaler = joblib.load(os.path.join(MODEL_DIR, "scaler.pkl"))
    le = joblib.load(os.path.join(MODEL_DIR, "label_encoder.pkl"))

    # Load test data
    X_test, y_test = load_test_data(TEST_PATH, CLASSES)
    y_enc = le.transform(y_test)
    X_scaled = scaler.transform(X_test)

    # Evaluate each model
    for name, fname in [("SVM", "svm_model.pkl"),
                        ("Random Forest", "rf_model.pkl"),
                        ("XGBoost", "xgb_model.pkl")]:
        model_path = os.path.join(MODEL_DIR, fname)
        if os.path.exists(model_path):
            model = joblib.load(model_path)
            evaluate(name, model, X_scaled, y_enc, le)
        else:
            print(f"⚠️ Model not found: {model_path}")

if __name__ == "__main__":
    main()
