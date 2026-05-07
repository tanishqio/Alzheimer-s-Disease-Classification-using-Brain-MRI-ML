"""
ADNI Pipeline: Train classifiers with LASSO + RFE feature selection.

Uses Recursive Feature Elimination (RFE) followed by LASSO regularization
to reduce feature dimensionality before training SVM, RF, and XGBoost.
"""

import os
import numpy as np
import pandas as pd
import nibabel as nib
import cv2
import joblib
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.svm import SVC
from sklearn.ensemble import RandomForestClassifier
from xgboost import XGBClassifier
from sklearn.linear_model import Lasso, LogisticRegression
from sklearn.feature_selection import SelectFromModel, RFE
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

BASE_PATH = "../data/ADNI3/train"
OUTPUT_DIR = "../models"
CLASSES = ["AD", "MCI", "CN"]
NUM_SLICES = 10
IMG_SIZE = (128, 128)
RFE_N_FEATURES = 500
LASSO_ALPHA = 0.001

def load_nifti_images(base_path, classes):
    data_map = {cls: [] for cls in classes}
    for cls in classes:
        folder = os.path.join(base_path, cls)
        if not os.path.exists(folder): continue
        for f in os.listdir(folder):
            if f.endswith((".nii", ".nii.gz")):
                path = os.path.join(folder, f)
                try:
                    img = nib.load(path).get_fdata()
                    data_map[cls].append({"class": cls, "file_name": f, "image_array": img})
                    print(f"✅ Loaded: {path}")
                except Exception as e:
                    print(f"❌ Failed: {path}: {e}")
    return {cls: pd.DataFrame(d) for cls, d in data_map.items()}

def slice_middle_axial(img, num_slices=10):
    mid = img.shape[2] // 2
    half = num_slices // 2
    return [img[:, :, mid - i] for i in range(-half, half)]

def extract_features(dfs, classes):
    X, y = [], []
    for cls in classes:
        for _, row in dfs[cls].iterrows():
            for slc in slice_middle_axial(row["image_array"]):
                resized = cv2.resize(slc, IMG_SIZE, interpolation=cv2.INTER_AREA)
                X.append(resized.flatten())
                y.append(cls)
    return np.array(X), np.array(y)

def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    dfs = load_nifti_images(BASE_PATH, CLASSES)
    X, y = extract_features(dfs, CLASSES)
    le = LabelEncoder()
    y_enc = le.fit_transform(y)
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    X_train, X_test, y_train, y_test = train_test_split(
        X_scaled, y_enc, test_size=0.2, stratify=y_enc, random_state=42)

    # RFE
    print("Applying RFE...")
    rfe = RFE(LogisticRegression(max_iter=2000, solver="liblinear"),
              n_features_to_select=RFE_N_FEATURES, step=50)
    X_train_rfe = rfe.fit_transform(X_train, y_train)
    X_test_rfe = rfe.transform(X_test)
    print(f"After RFE: {X_train_rfe.shape[1]} features")

    # LASSO
    print("Applying LASSO...")
    lasso_sel = SelectFromModel(
        Lasso(alpha=LASSO_ALPHA, max_iter=5000, random_state=42), threshold="mean")
    lasso_sel.fit(X_train_rfe, y_train)
    X_train_final = lasso_sel.transform(X_train_rfe)
    X_test_final = lasso_sel.transform(X_test_rfe)
    print(f"After LASSO: {X_train_final.shape[1]} features")

    # Train & evaluate
    for name, model in [
        ("SVM", SVC(probability=True)),
        ("Random Forest", RandomForestClassifier()),
        ("XGBoost", XGBClassifier(eval_metric="mlogloss"))
    ]:
        model.fit(X_train_final, y_train)
        y_pred = model.predict(X_test_final)
        print(f"\n📊 {name}: Accuracy={accuracy_score(y_test, y_pred):.4f}")
        print(classification_report(y_test, y_pred, target_names=le.classes_))
        joblib.dump(model, os.path.join(OUTPUT_DIR, f"{name.lower().replace(' ','_')}_lasso_rfe.pkl"))

    # Save preprocessors
    joblib.dump(scaler, os.path.join(OUTPUT_DIR, "scaler_lasso_rfe.pkl"))
    joblib.dump(le, os.path.join(OUTPUT_DIR, "label_encoder_lasso_rfe.pkl"))
    joblib.dump(rfe, os.path.join(OUTPUT_DIR, "rfe_selector.pkl"))
    joblib.dump(lasso_sel, os.path.join(OUTPUT_DIR, "lasso_selector.pkl"))
    print("✅ All models saved.")

if __name__ == "__main__":
    main()
