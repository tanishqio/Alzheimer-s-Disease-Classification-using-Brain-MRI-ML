# 🤖 Saved Models

This directory stores serialized model artifacts generated during training.

## Model Files (generated after training)

| File | Description | Size (approx.) |
|------|-------------|-----------------|
| `svm_model.pkl` | Trained SVM classifier | ~170–250 MB |
| `rf_model.pkl` | Trained Random Forest classifier | ~1–2 MB |
| `xgb_model.pkl` | Trained XGBoost classifier | ~250–460 KB |
| `scaler.pkl` | Fitted StandardScaler | ~400 KB–1.5 MB |
| `label_encoder.pkl` | Fitted LabelEncoder (AD/MCI/CN) | ~400 bytes |
| `pca_model.pkl` | Fitted PCA transformer (if using PCA) | ~86 MB |
| `rfe_selector.pkl` | Fitted RFE selector (if using RFE+LASSO) | Varies |
| `lasso_selector.pkl` | Fitted LASSO selector (if using RFE+LASSO) | ~132 KB |

## Note

- Model files are **not tracked** by Git due to their large size
- After training, models are saved here automatically
- To share models, consider using [Git LFS](https://git-lfs.github.com/) or cloud storage
