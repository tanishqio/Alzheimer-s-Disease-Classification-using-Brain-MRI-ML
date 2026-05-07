"""
OASIS Pipeline: Train SVM classifier on 2D axial slice images.

Binary classification: Cognitively Impaired (CI) vs. Cognitively Normal (CN).
Uses grayscale images resized to 128x128 and flattened as feature vectors.
"""

import os
import cv2
import numpy as np
import pandas as pd
import joblib
from sklearn.svm import SVC
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report

IMG_SIZE = 128
CI_PATH = "../data/OASIS/CI"
CN_PATH = "../data/OASIS/CN"
OUTPUT_DIR = "../models"


def load_images(folder, label):
    """Load grayscale images from a folder and flatten them."""
    images, labels = [], []
    if not os.path.exists(folder):
        print(f"⚠️ Directory not found: {folder}")
        return pd.DataFrame(), []

    for f in os.listdir(folder):
        if not f.lower().endswith((".png", ".jpg", ".jpeg")):
            continue
        img = cv2.imread(os.path.join(folder, f), cv2.IMREAD_GRAYSCALE)
        if img is not None:
            img_resized = cv2.resize(img, (IMG_SIZE, IMG_SIZE))
            images.append(img_resized.flatten())
            labels.append(label)
    return pd.DataFrame(images), labels


def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)

    # Load data
    df_ci, labels_ci = load_images(CI_PATH, label=1)
    df_cn, labels_cn = load_images(CN_PATH, label=0)

    df = pd.concat([df_ci, df_cn], ignore_index=True)
    df["label"] = labels_ci + labels_cn

    X = df.drop(columns=["label"]).values
    y = df["label"].values

    # Scale & split
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    X_train, X_test, y_train, y_test = train_test_split(
        X_scaled, y, test_size=0.2, random_state=42)

    # Train SVM
    clf = SVC(kernel="rbf", gamma="scale", C=1.0)
    clf.fit(X_train, y_train)

    # Evaluate
    y_pred = clf.predict(X_test)
    print(f"✅ Test Accuracy: {accuracy_score(y_test, y_pred):.4f}")
    print(classification_report(y_test, y_pred,
          target_names=["Not Converted", "Converted to AD"]))

    # Save
    joblib.dump(clf, os.path.join(OUTPUT_DIR, "svm_model_oasis.joblib"))
    joblib.dump(scaler, os.path.join(OUTPUT_DIR, "scaler_oasis.joblib"))
    print("✅ Model saved.")


if __name__ == "__main__":
    main()
