"""
OASIS Pipeline: Predict on unlabeled 2D axial slice images.

Loads a saved SVM model and predicts CI vs. CN for a folder of images.
"""

import os
import cv2
import pandas as pd
import joblib

IMG_SIZE = 128
MODEL_DIR = "../models"


def predict_folder(folder, model, scaler):
    """Predict all images in a folder."""
    results = []
    for f in os.listdir(folder):
        if not f.lower().endswith((".png", ".jpg", ".jpeg")):
            continue
        img = cv2.imread(os.path.join(folder, f), cv2.IMREAD_GRAYSCALE)
        if img is None:
            continue
        img_flat = cv2.resize(img, (IMG_SIZE, IMG_SIZE)).flatten().reshape(1, -1)
        pred = model.predict(scaler.transform(img_flat))[0]
        label = "Converted to AD" if pred == 1 else "Not Converted"
        results.append({"image": f, "prediction": label})
        print(f"🧠 {f} → {label}")
    return pd.DataFrame(results)


def main():
    import argparse
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", required=True, help="Folder of images")
    parser.add_argument("--output", default="predictions.csv")
    args = parser.parse_args()

    model = joblib.load(os.path.join(MODEL_DIR, "svm_model_oasis.joblib"))
    scaler = joblib.load(os.path.join(MODEL_DIR, "scaler_oasis.joblib"))

    df = predict_folder(args.input, model, scaler)
    df.to_csv(args.output, index=False)
    print(f"📄 Saved to {args.output}")


if __name__ == "__main__":
    main()
