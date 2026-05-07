"""
ADNI Pipeline: Train with PCA dimensionality reduction.

Applies PCA (95% variance) to reduce 16,384 features before training.
"""

import os
import numpy as np
import pandas as pd
import nibabel as nib
import joblib
from scipy.ndimage import zoom
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.decomposition import PCA
from sklearn.svm import SVC
from sklearn.ensemble import RandomForestClassifier
from xgboost import XGBClassifier
from sklearn.metrics import accuracy_score, classification_report

BASE_PATH = "../data/ADNI3/train"
OUTPUT_DIR = "../models"
CLASSES = ["AD", "MCI", "CN"]

def resize_slice(s, shape=(128, 128)):
    return zoom(s, (shape[0]/s.shape[0], shape[1]/s.shape[1]), order=1).astype(np.float32)

def load_and_extract(base_path, classes):
    X, y = [], []
    for cls in classes:
        folder = os.path.join(base_path, cls)
        if not os.path.exists(folder): continue
        for f in os.listdir(folder):
            if not f.endswith((".nii", ".nii.gz")): continue
            try:
                img = nib.load(os.path.join(folder, f)).get_fdata()
                mid = img.shape[2] // 2
                for i in range(-5, 5):
                    slc = resize_slice(img[:, :, mid - i])
                    X.append(slc.flatten())
                    y.append(cls)
                print(f"✅ {f}")
            except Exception as e:
                print(f"❌ {f}: {e}")
    return np.array(X, dtype=np.float32), np.array(y)

def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    X, y = load_and_extract(BASE_PATH, CLASSES)
    le = LabelEncoder()
    y_enc = le.fit_transform(y)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y_enc, test_size=0.2, stratify=y_enc, random_state=42)

    pca = PCA(n_components=0.95, svd_solver="full")
    X_train_pca = pca.fit_transform(X_train)
    X_test_pca = pca.transform(X_test)
    print(f"PCA: {X_train.shape[1]} → {X_train_pca.shape[1]} features")

    scaler = StandardScaler()
    X_tr = scaler.fit_transform(X_train_pca)
    X_te = scaler.transform(X_test_pca)

    for name, mdl in [
        ("SVM", SVC(probability=True, class_weight="balanced", random_state=42)),
        ("RF", RandomForestClassifier(class_weight="balanced", random_state=42)),
        ("XGB", XGBClassifier(eval_metric="mlogloss", random_state=42))]:
        mdl.fit(X_tr, y_train)
        pred = mdl.predict(X_te)
        print(f"\n{name}: {accuracy_score(y_test, pred):.4f}")
        print(classification_report(y_test, pred, target_names=le.classes_))
        joblib.dump(mdl, os.path.join(OUTPUT_DIR, f"{name.lower()}_pca.pkl"))

    joblib.dump(pca, os.path.join(OUTPUT_DIR, "pca_model.pkl"))
    joblib.dump(scaler, os.path.join(OUTPUT_DIR, "scaler_pca.pkl"))
    joblib.dump(le, os.path.join(OUTPUT_DIR, "le_pca.pkl"))
    print("✅ Saved.")

if __name__ == "__main__":
    main()
