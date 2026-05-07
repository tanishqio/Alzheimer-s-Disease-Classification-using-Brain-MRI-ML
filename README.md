# 🧠 Alzheimer's Disease Classification Using 3D MRI Brain Scans

> **A machine learning pipeline for automated classification of Alzheimer's Disease (AD), Mild Cognitive Impairment (MCI), and Cognitively Normal (CN) subjects using structural MRI data from the ADNI dataset.**

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Dataset](#dataset)
- [Methodology](#methodology)
  - [3D MRI to 2D Slice Pipeline](#3d-mri-to-2d-slice-pipeline)
  - [Feature Extraction](#feature-extraction)
  - [Feature Selection](#feature-selection)
  - [Classification Models](#classification-models)
- [Project Structure](#project-structure)
- [Model Performance](#model-performance)
- [Installation & Setup](#installation--setup)
- [Usage](#usage)
- [Dependencies](#dependencies)
- [Future Work](#future-work)
- [Acknowledgements](#acknowledgements)

---

## 🔬 Project Overview

Alzheimer's Disease (AD) is a progressive neurodegenerative disorder that affects millions worldwide. Early and accurate diagnosis is critical for patient care and treatment planning. This project leverages **structural MRI brain scans** from the **Alzheimer's Disease Neuroimaging Initiative (ADNI)** to build machine learning classifiers capable of distinguishing between three cognitive states:

| Class | Description |
|-------|-------------|
| **AD** | Alzheimer's Disease — patients with diagnosed Alzheimer's |
| **MCI** | Mild Cognitive Impairment — an intermediate stage between normal aging and dementia |
| **CN** | Cognitively Normal — healthy control subjects |

The project explores **two distinct approaches**:

1. **ADNI Pipeline (3D NIfTI MRI)** — Uses 3D brain MRI scans in NIfTI format (`.nii`), extracts axial slices from the hippocampal region, and trains SVM, Random Forest, and XGBoost classifiers.
2. **OASIS Pipeline (2D Image-Based)** — Uses pre-extracted 2D axial slice images and trains an SVM classifier for binary classification (Converted to AD vs. Not Converted).

---

## 📊 Dataset

### ADNI (Alzheimer's Disease Neuroimaging Initiative)

- **Format:** 3D NIfTI structural MRI scans (`.nii` / `.nii.gz`)
- **Source:** [ADNI Database](https://adni.loni.usc.edu/)
- **Preprocessing Applied:** N3 bias correction, gradient warping correction, B1 correction, and brain scaling
- **Classes:** AD, MCI, CN

| Experiment | AD Scans | MCI Scans | CN Scans | Total |
|------------|----------|-----------|----------|-------|
| **ADNI1 (Small)** | 39 | 70 | 58 | 167 |
| **ADNI3 (Large, Balanced)** | 50 | 50 | 50 | 150 |

### OASIS (Open Access Series of Imaging Studies)

- **Format:** 2D axial slice images (`.png` / `.jpg`)
- **Classes:** CI (Cognitively Impaired) and CN (Cognitively Normal)

> ⚠️ **Note:** Raw MRI image data is **not included** in this repository due to size constraints and ADNI data usage agreements. You must obtain the data independently from the respective sources.

---

## 🔧 Methodology

### 3D MRI to 2D Slice Pipeline

The core innovation of this project is converting volumetric 3D MRI brain scans into meaningful 2D representations for traditional ML classifiers.

```
┌─────────────────┐     ┌──────────────────┐     ┌──────────────────┐
│  Load 3D NIfTI  │ ──► │  Extract Middle   │ ──► │  Resize Each     │
│  MRI Scan       │     │  Axial Slices     │     │  Slice to 128×128│
│  using nibabel  │     │  (10 slices from  │     │                  │
│                 │     │   hippocampus)    │     │                  │
└─────────────────┘     └──────────────────┘     └──────────────────┘
                                                         │
                                                         ▼
┌─────────────────┐     ┌──────────────────┐     ┌──────────────────┐
│  Train ML       │ ◄── │  StandardScaler   │ ◄── │  Flatten to 1D   │
│  Classifiers    │     │  Normalization    │     │  Feature Vector  │
│                 │     │                  │     │  (16,384 features)│
└─────────────────┘     └──────────────────┘     └──────────────────┘
```

**Why Axial Slices?**
- The **hippocampus**, located in the medial temporal lobe, is one of the first brain regions affected by Alzheimer's Disease
- Axial slices through the middle of the brain capture the hippocampal region effectively
- We extract **10 middle axial slices** (`num_slices=10`) centered around the midpoint of the z-axis

### Feature Extraction

Each 2D axial slice is processed as follows:

1. **Slice Extraction:** Extract 10 axial slices centered around `z_mid = shape[2] // 2`
2. **Resize:** Each slice is resized to `128 × 128` pixels using bilinear interpolation (`cv2.INTER_AREA`)
3. **Flatten:** Each resized slice is flattened into a 1D vector of **16,384 features**
4. **Normalization:** `StandardScaler` is applied to zero-mean and unit-variance normalize all features

### Feature Selection

Two advanced feature selection approaches are explored:

| Method | Description | Implementation |
|--------|-------------|----------------|
| **PCA** | Principal Component Analysis retaining 95% variance | `sklearn.decomposition.PCA(n_components=0.95)` |
| **RFE + LASSO** | Recursive Feature Elimination (down to 200–500 features) followed by LASSO regularization | `sklearn.feature_selection.RFE` + `sklearn.linear_model.Lasso` |

### Classification Models

| Model | Library | Key Parameters |
|-------|---------|----------------|
| **Support Vector Machine (SVM)** | `sklearn.svm.SVC` | `kernel='rbf'`, `probability=True`, `class_weight='balanced'` |
| **Random Forest** | `sklearn.ensemble.RandomForestClassifier` | `class_weight='balanced'`, default trees |
| **XGBoost** | `xgboost.XGBClassifier` | `eval_metric='mlogloss'`, sample-weighted |

**Prediction Strategy:** For test-time evaluation, each 3D scan is sliced into 10 axial images. Each slice is classified independently, and a **majority voting** mechanism determines the final prediction for the scan.

---

## 📁 Project Structure

```
Alzheimer-MRI-Classification/
│
├── README.md                          # This file
├── requirements.txt                   # Python dependencies
├── .gitignore                         # Git ignore rules
│
├── src/                               # Source code (clean Python scripts)
│   ├── adni_pipeline/
│   │   ├── train_model.py             # ADNI1: Train SVM, RF, XGBoost
│   │   ├── train_model_pca.py         # ADNI3: Train with PCA dimensionality reduction
│   │   ├── train_model_lasso_rfe.py   # ADNI3: Train with LASSO + RFE feature selection
│   │   ├── test_model.py              # Evaluate models on held-out test set
│   │   └── predict.py                 # Predict on new unseen MRI scans
│   │
│   └── oasis_pipeline/
│       ├── train_svm.py               # OASIS: Train SVM on 2D slice images
│       └── predict.py                 # OASIS: Predict on unlabeled images
│
├── notebooks/                         # Jupyter notebooks (exploratory analysis)
│   ├── ADNI_analysis.ipynb            # ADNI data exploration & subject grouping
│   ├── ADNI1_training.ipynb           # ADNI1 model training notebook
│   ├── ADNI1_accuracy.ipynb           # ADNI1 model evaluation on test set
│   ├── ADNI3_training.ipynb           # ADNI3 model training (PCA variant)
│   ├── ADNI3_training_lasso_rfe.ipynb # ADNI3 model training (LASSO+RFE variant)
│   ├── ADNI3_testing.ipynb            # ADNI3 model evaluation on test set
│   └── ADNI1_training_large.ipynb     # ADNI1 with larger dataset
│
├── data/                              # Data directory (not included in repo)
│   └── README.md                      # Instructions for obtaining the data
│
└── models/                            # Saved model artifacts (optional, use Git LFS)
    └── README.md                      # Description of saved model files
```

---

## 📈 Model Performance

### Experiment 1: ADNI1 — Small Dataset (167 scans, 18 test subjects)

> Majority-vote prediction on held-out test set (`Group_3_test`).

| Model | Accuracy | Precision (weighted) | Recall (weighted) | F1 Score (weighted) |
|-------|----------|---------------------|-------------------|---------------------|
| **SVM** | **0.4444** | 0.3148 | 0.4444 | 0.3683 |
| XGBoost | 0.1667 | 0.1333 | 0.1667 | 0.1439 |
| Random Forest | 0.1111 | 0.0513 | 0.1111 | 0.0702 |

**Per-Class Breakdown (SVM — Best ADNI1 Model):**

| Class | Precision | Recall | F1-Score | Support |
|-------|-----------|--------|----------|---------|
| AD | 0.50 | 0.67 | 0.57 | 6 |
| MCI | 0.44 | 0.67 | 0.53 | 6 |
| CN | 0.00 | 0.00 | 0.00 | 6 |

---

### Experiment 2: ADNI3 — Larger Balanced Dataset (150 train, 60 test subjects)

> Slice-level evaluation on held-out test set (`ADNI3_TESTDATA`), 600 slices total.

| Model | Accuracy | Precision | Recall | F1 Score | Specificity | ROC-AUC |
|-------|----------|-----------|--------|----------|-------------|---------|
| **Random Forest** | **0.4050** | 0.4121 | 0.4050 | 0.3988 | 0.7025 | 0.5776 |
| XGBoost | 0.3650 | 0.3614 | 0.3650 | 0.3620 | 0.6825 | 0.5620 |
| SVM | 0.3233 | 0.3117 | 0.3233 | 0.3031 | 0.6617 | 0.4319 |

**Per-Class Breakdown (Random Forest — Best ADNI3 Model):**

| Class | Precision | Recall | F1-Score | Support |
|-------|-----------|--------|----------|---------|
| AD | 0.38 | 0.55 | 0.45 | 200 |
| CN | 0.41 | 0.29 | 0.34 | 200 |
| MCI | 0.45 | 0.37 | 0.40 | 200 |

---

### Experiment 3: OASIS — Binary Classification (2D Slices)

| Model | Task | Key Details |
|-------|------|-------------|
| **SVM (RBF kernel)** | Binary: CI vs. CN | Trained on 128×128 grayscale axial slices |

---

### ⚠️ Performance Notes

- The current test accuracies are modest (32–44%), which is expected given:
  - **Small dataset sizes** (limited ADNI access)
  - **High-dimensional features** (16,384 per slice) with limited samples
  - **3-class classification** is inherently harder than binary classification
  - **MCI is clinically ambiguous** — even human experts disagree on MCI diagnoses
- The models demonstrate the **feasibility of the pipeline**. Performance can be significantly improved with:
  - Larger training datasets
  - Deep learning approaches (CNNs, 3D-CNNs, Vision Transformers)
  - Advanced preprocessing (brain atlas registration, cortical thickness features)
  - Cross-validation instead of single train/test splits

---

## 🛠 Installation & Setup

### Prerequisites

- Python 3.8+
- pip package manager

### Steps

```bash
# Clone the repository
git clone https://github.com/<your-username>/Alzheimer-MRI-Classification.git
cd Alzheimer-MRI-Classification

# Create a virtual environment (recommended)
python -m venv venv
source venv/bin/activate        # Linux/Mac
# venv\Scripts\activate         # Windows

# Install dependencies
pip install -r requirements.txt
```

### Data Setup

1. **ADNI Data:** Request access at [adni.loni.usc.edu](https://adni.loni.usc.edu/)
2. Download NIfTI-formatted MRI scans
3. Organize into the following structure:

```
data/
├── ADNI1/
│   ├── train/
│   │   ├── AD/        # .nii files for Alzheimer's Disease
│   │   ├── MCI/       # .nii files for Mild Cognitive Impairment
│   │   └── CN/        # .nii files for Cognitively Normal
│   └── test/
│       ├── AD/
│       ├── MCI/
│       └── CN/
└── OASIS/
    ├── CI/            # 2D axial slice images (Cognitively Impaired)
    └── CN/            # 2D axial slice images (Cognitively Normal)
```

---

## 🚀 Usage

### Training Models

```bash
# Train ADNI pipeline (SVM, Random Forest, XGBoost)
python src/adni_pipeline/train_model.py

# Train with PCA dimensionality reduction
python src/adni_pipeline/train_model_pca.py

# Train with LASSO + RFE feature selection
python src/adni_pipeline/train_model_lasso_rfe.py

# Train OASIS pipeline (binary SVM)
python src/oasis_pipeline/train_svm.py
```

### Evaluating Models

```bash
# Evaluate on test set
python src/adni_pipeline/test_model.py
```

### Predicting on New Scans

```bash
# Predict using saved models
python src/adni_pipeline/predict.py --input path/to/scan.nii
```

---

## 📦 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `numpy` | ≥1.24 | Numerical computing |
| `pandas` | ≥2.0 | Data manipulation |
| `scikit-learn` | ≥1.3 | ML models, preprocessing, metrics |
| `xgboost` | ≥1.7 | Gradient boosting classifier |
| `nibabel` | ≥5.0 | Loading NIfTI MRI files |
| `opencv-python` | ≥4.8 | Image resizing and processing |
| `joblib` | ≥1.3 | Model serialization |
| `scipy` | ≥1.11 | Scientific computing (zoom for resizing) |
| `matplotlib` | ≥3.7 | Plotting (optional) |

---

## 🔮 Future Work

- [ ] Implement **Convolutional Neural Networks (CNNs)** for automated feature learning
- [ ] Explore **3D-CNNs** to leverage full volumetric MRI information
- [ ] Add **data augmentation** (rotation, flipping, intensity jittering) to expand training set
- [ ] Implement **cross-validation** for more robust performance estimation
- [ ] Integrate **brain atlas registration** for anatomically standardized features
- [ ] Add **Grad-CAM visualizations** to interpret model decisions
- [ ] Expand to **longitudinal analysis** tracking disease progression over time

---

## 🏥 Acknowledgements

- **Data:** Data used in preparation of this project were obtained from the [Alzheimer's Disease Neuroimaging Initiative (ADNI)](https://adni.loni.usc.edu/) database. ADNI investigators contributed to the design and implementation of ADNI but did not participate in analysis or writing of this project.
- **OASIS:** Open Access Series of Imaging Studies (OASIS) project.

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 📬 Contact

For questions or collaboration opportunities, feel free to reach out via GitHub Issues.
