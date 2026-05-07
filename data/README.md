# 📂 Data Directory

This directory is intentionally left empty. MRI image data is **not included** in this repository due to:

1. **File size constraints** — NIfTI MRI scans are typically 10–50 MB each
2. **Data usage agreements** — ADNI data requires an approved application

## How to Obtain the Data

### ADNI Data
1. Visit [adni.loni.usc.edu](https://adni.loni.usc.edu/)
2. Apply for data access (free for researchers)
3. Download **MPR/MPRAGE** structural MRI scans in **NIfTI** format
4. Select preprocessing: **N3 bias corrected, scaled**

### Expected Directory Structure

```
data/
├── ADNI1/
│   ├── train/
│   │   ├── AD/     # Place AD .nii files here
│   │   ├── MCI/    # Place MCI .nii files here
│   │   └── CN/     # Place CN .nii files here
│   └── test/
│       ├── AD/
│       ├── MCI/
│       └── CN/
│
├── ADNI3/
│   ├── train/
│   │   ├── AD/     # 50 scans
│   │   ├── MCI/    # 50 scans
│   │   └── CN/     # 50 scans
│   └── test/
│       ├── AD/
│       ├── MCI/
│       └── CN/
│
└── OASIS/
    ├── CI/          # Cognitively Impaired axial slices (.png/.jpg)
    └── CN/          # Cognitively Normal axial slices (.png/.jpg)
```

### Subject Grouping Strategy

Subjects were grouped based on clinical diagnosis codes from the ADNI DXSUM file:
- **AD:** Diagnosis codes indicating Alzheimer's Disease
- **MCI:** Diagnosis codes indicating Mild Cognitive Impairment (LMCI + EMCI)
- **CN:** Diagnosis codes indicating Cognitively Normal
