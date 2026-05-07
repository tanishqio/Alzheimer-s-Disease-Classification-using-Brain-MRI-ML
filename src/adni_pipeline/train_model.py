"""
ADNI Pipeline: Train SVM, Random Forest, and XGBoost classifiers
on 3D NIfTI MRI brain scans for Alzheimer's Disease classification.

Pipeline Steps:
1. Load 3D NIfTI MRI scans from organized class directories
2. Extract middle axial slices (hippocampal region)
3. Resize slices to 128x128 and flatten to feature vectors
4. Normalize features with StandardScaler
5. Train SVM, Random Forest, and XGBoost classifiers
6. Evaluate with accuracy, precision, recall, F1, and confusion matrix
7. Save trained models and preprocessors
"""

import os
import numpy as np
import pandas as pd
import nibabel as nib
import joblib
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder, label_binarize
from sklearn.svm import SVC
from sklearn.ensemble import RandomForestClassifier
from xgboost import XGBClassifier
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    classification_report, confusion_matrix
)

# ============================================================
# CONFIGURATION
# ============================================================
BASE_PATH = "../data/ADNI1/train"       # Path to training data
OUTPUT_DIR = "../models"                 # Path to save models
CLASSES = ["AD", "MCI", "CN"]
NUM_SLICES = 10                          # Number of axial slices per scan
IMG_SIZE = (128, 128)                    # Resize target for each slice
TEST_SPLIT = 0.2
RANDOM_STATE = 42


# ============================================================
# STEP 1: Load 3D MRI Images
# ============================================================
def load_nifti_images(base_path, classes):
    """Load NIfTI MRI scans from class-organized directories."""
    data_map = {cls: [] for cls in classes}

    for cls in classes:
        class_folder = os.path.join(base_path, cls)
        if not os.path.exists(class_folder):
            print(f"⚠️ Directory not found: {class_folder}")
            continue

        for file_name in os.listdir(class_folder):
            if file_name.endswith(".nii") or file_name.endswith(".nii.gz"):
                file_path = os.path.join(class_folder, file_name)
                try:
                    img = nib.load(file_path)
                    img_data = img.get_fdata()
                    data_map[cls].append({
                        "class": cls,
                        "file_name": file_name,
                        "file_path": file_path,
                        "image_array": img_data
                    })
                    print(f"✅ Loaded: {file_path}")
                except Exception as e:
                    print(f"❌ Failed to load {file_path}: {e}")

    return {cls: pd.DataFrame(data) for cls, data in data_map.items()}


# ============================================================
# STEP 2: Slice Extraction & Feature Engineering
# ============================================================
def slice_middle_axial_slices(image_array, num_slices=10):
    """Extract middle axial slices from a 3D MRI volume.

    Targets the hippocampal region by selecting slices around
    the midpoint of the z-axis (axial plane).
    """
    mid_z = image_array.shape[2] // 2
    half = num_slices // 2
    slices = [image_array[:, :, mid_z - i] for i in range(-half, half)]
    return slices


def extract_features(dataframes, classes, num_slices=10):
    """Extract flattened feature vectors from MRI slices."""
    all_data = []
    all_labels = []

    for cls in classes:
        df = dataframes[cls]
        for _, row in df.iterrows():
            slices = slice_middle_axial_slices(
                row["image_array"], num_slices=num_slices
            )
            for slc in slices:
                all_data.append(slc.flatten())
                all_labels.append(cls)

    return np.array(all_data), np.array(all_labels)


# ============================================================
# STEP 3: Model Evaluation
# ============================================================
def evaluate_model(name, model, X_test, y_test, label_encoder):
    """Evaluate a classifier and print detailed metrics."""
    print(f"\n📊 Evaluation for {name}")
    y_pred = model.predict(X_test)

    acc = accuracy_score(y_test, y_pred)
    prec = precision_score(y_test, y_pred, average="weighted", zero_division=0)
    rec = recall_score(y_test, y_pred, average="weighted", zero_division=0)
    f1 = f1_score(y_test, y_pred, average="weighted", zero_division=0)

    print(f"✅ Accuracy     : {acc:.4f}")
    print(f"✅ Precision    : {prec:.4f}")
    print(f"✅ Recall       : {rec:.4f}")
    print(f"✅ F1 Score     : {f1:.4f}")

    print("\nClassification Report:")
    print(classification_report(
        y_test, y_pred, target_names=label_encoder.classes_
    ))

    print("Confusion Matrix:")
    print(confusion_matrix(y_test, y_pred))

    return {"accuracy": acc, "precision": prec, "recall": rec, "f1": f1}


# ============================================================
# MAIN
# ============================================================
def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)

    # Load data
    print("=" * 60)
    print("STEP 1: Loading NIfTI MRI scans...")
    print("=" * 60)
    dataframes = load_nifti_images(BASE_PATH, CLASSES)
    for cls in CLASSES:
        print(f"  {cls}: {len(dataframes[cls])} scans loaded")

    # Extract features
    print("\n" + "=" * 60)
    print("STEP 2: Extracting axial slices & building feature matrix...")
    print("=" * 60)
    X, y = extract_features(dataframes, CLASSES, NUM_SLICES)
    print(f"✅ Feature matrix shape: {X.shape}")
    print(f"✅ Labels shape: {y.shape}")

    # Encode labels
    le = LabelEncoder()
    y_encoded = le.fit_transform(y)

    # Train-test split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y_encoded, test_size=TEST_SPLIT,
        stratify=y_encoded, random_state=RANDOM_STATE
    )

    # Normalize
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)

    # Train models
    print("\n" + "=" * 60)
    print("STEP 3: Training classifiers...")
    print("=" * 60)

    models = {
        "SVM": SVC(probability=True, class_weight="balanced", random_state=RANDOM_STATE),
        "Random Forest": RandomForestClassifier(
            class_weight="balanced", random_state=RANDOM_STATE
        ),
        "XGBoost": XGBClassifier(
            eval_metric="mlogloss", random_state=RANDOM_STATE
        ),
    }

    results = {}
    for name, model in models.items():
        print(f"\n🔄 Training {name}...")
        model.fit(X_train_scaled, y_train)
        results[name] = evaluate_model(name, model, X_test_scaled, y_test, le)

    # Save models
    print("\n" + "=" * 60)
    print("STEP 4: Saving models and preprocessors...")
    print("=" * 60)

    joblib.dump(models["SVM"], os.path.join(OUTPUT_DIR, "svm_model.pkl"))
    joblib.dump(models["Random Forest"], os.path.join(OUTPUT_DIR, "rf_model.pkl"))
    joblib.dump(models["XGBoost"], os.path.join(OUTPUT_DIR, "xgb_model.pkl"))
    joblib.dump(scaler, os.path.join(OUTPUT_DIR, "scaler.pkl"))
    joblib.dump(le, os.path.join(OUTPUT_DIR, "label_encoder.pkl"))

    print("✅ All models and preprocessors saved to:", OUTPUT_DIR)


if __name__ == "__main__":
    main()
