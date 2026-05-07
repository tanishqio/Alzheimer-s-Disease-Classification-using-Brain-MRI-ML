"""
ADNI Pipeline: Predict on new unseen MRI scans using majority voting.

Loads a saved model and predicts the class (AD/MCI/CN) for new NIfTI scans.
Uses majority voting across all axial slices from each scan.
"""

import os
import argparse
import numpy as np
import nibabel as nib
import joblib
from collections import Counter

MODEL_DIR = "../models"
NUM_SLICES = 10


def slice_middle_axial(img, num_slices=10):
    mid = img.shape[2] // 2
    half = num_slices // 2
    return [img[:, :, mid - i] for i in range(-half, half)]


def predict_scan(scan_path, model, scaler, le):
    """Predict class for a single NIfTI scan using majority voting."""
    img = nib.load(scan_path).get_fdata()
    slices = slice_middle_axial(img, NUM_SLICES)
    flat = np.array([slc.flatten() for slc in slices])
    scaled = scaler.transform(flat)
    preds = model.predict(scaled)
    vote = Counter(preds).most_common(1)[0][0]
    label = le.inverse_transform([vote])[0]
    return label, preds


def main():
    parser = argparse.ArgumentParser(description="Predict Alzheimer's class from MRI scan")
    parser.add_argument("--input", required=True, help="Path to NIfTI file (.nii/.nii.gz)")
    parser.add_argument("--model", default="svm_model.pkl", help="Model filename")
    args = parser.parse_args()

    model = joblib.load(os.path.join(MODEL_DIR, args.model))
    scaler = joblib.load(os.path.join(MODEL_DIR, "scaler.pkl"))
    le = joblib.load(os.path.join(MODEL_DIR, "label_encoder.pkl"))

    label, slice_preds = predict_scan(args.input, model, scaler, le)
    print(f"🧠 Prediction: {label}")
    print(f"   Slice votes: {dict(Counter(slice_preds))}")

if __name__ == "__main__":
    main()
