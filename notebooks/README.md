# 📓 Notebooks

This directory contains Jupyter notebooks for exploratory analysis and experimentation.

## Notebooks

| Notebook | Description |
|----------|-------------|
| `ADNI_analysis.ipynb` | ADNI data exploration, subject grouping, and diagnosis analysis |
| `ADNI1_training.ipynb` | ADNI1 model training (SVM, RF, XGBoost) |
| `ADNI1_accuracy.ipynb` | ADNI1 model evaluation with majority voting on test set |
| `ADNI1_training_large.ipynb` | ADNI1 training with larger dataset (167 scans) |
| `ADNI3_training.ipynb` | ADNI3 model training with PCA dimensionality reduction |
| `ADNI3_training_lasso_rfe.ipynb` | ADNI3 training with LASSO + RFE feature selection |
| `ADNI3_testing.ipynb` | ADNI3 model evaluation on held-out test set |

## Note

Copy the original `.ipynb` files from the source project into this directory.
The clean Python scripts in `src/` are the recommended way to run the pipeline.
