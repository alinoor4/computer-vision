# Introduction to Computer Vision — Lab Notebooks

Jupyter notebooks for the labs of my *Introduction to Computer Vision* course. The labs
go from CNN transfer learning on skin-lesion images, through classical filtering and
edge detection, to hand-crafted features (HOG, SIFT), genetic-algorithm feature
selection, a closer look inside a CNN (kernels, activations, pooling, parameter counts),
a CNN vs Vision Transformer comparison, and ulcer detection with classical, CNN and
Transformer detectors.

## Notebooks

| Lab | Notebook | What it does | Dataset |
|---|---|---|---|
| 01 | [`Lab01_Skin_Cancer_ISIC.ipynb`](lab01/Lab01_Skin_Cancer_ISIC.ipynb) | Transfer learning with 8 pretrained CNNs (frozen feature extractors), comparison of 7 classical classifiers on the extracted features, and a computational-efficiency comparison | [ISIC 9-class skin cancer](https://www.kaggle.com/datasets/nodoubttome/skin-cancer9-classesisic) |
| 02 | [`Lab02_Skin_Cancer_HAM10000.ipynb`](lab02/Lab02_Skin_Cancer_HAM10000.ipynb) | Effect of spatial filtering (none, average, Gaussian, median, sharpen, Sobel) on a pretrained CNN: 3 backbones × 6 conditions = 18 experiments on one lesion-grouped split | [HAM10000](https://www.kaggle.com/datasets/kmader/skin-cancer-mnist-ham10000) |
| 03 | [`Lab03_Edge_Detection_HAM10000.ipynb`](lab03/Lab03_Edge_Detection_HAM10000.ipynb) | Edge detection and its impact on classification, compared against the raw (Lab 01) and filtered (Lab 02) inputs | HAM10000 |
| 04 | [`Lab_04_Skin_Lesion_Boundary.ipynb`](lab04/Lab_04_Skin_Lesion_Boundary.ipynb) | Skin-lesion boundary detection: grayscale + Gaussian filtering, Canny edge detection at three threshold settings, selection of the best one, and lesion boundary extraction with morphology and contour detection (scored against an Otsu-threshold reference mask) | 5 dermoscopic images from the [ISIC Archive](https://www.isic-archive.com/) (downloaded automatically) |
| 05 | [`LAB_05_HOG_Defect_Detection.ipynb`](lab05/LAB_05_HOG_Defect_Detection.ipynb) | HOG features + ML classifier for industrial defect detection (binary normal/defective and multi-class) | [NEU steel surface defects](https://www.kaggle.com/datasets/sovitrath/neu-steel-surface-defect-detect-trainvalid-split) |
| 06 | [`Landmark_Recognition_SIFT.ipynb`](lab06/Landmark_Recognition_SIFT.ipynb) | Landmark recognition with SIFT matching, Lowe's ratio test and RANSAC verification, rejection of landmarks not in the database, and localisation of the match | 5 landmarks × 5 reference photos (Wikimedia Commons), supplied as `landmark_dataset.zip` |
| 07 | [`Lab_07_GA_HOG_PneumoniaMNIST.ipynb`](lab07/Lab_07_GA_HOG_PneumoniaMNIST.ipynb) | Does genetic-algorithm feature selection on HOG features beat a plain HOG + RBF-SVM baseline, with fewer features? | [PneumoniaMNIST](https://medmnist.com/) |
| 12 | [`CNN_Visualization_and_Critical_Analysis.ipynb`](lab12/CNN_Visualization_and_Critical_Analysis.ipynb) | CNN feature visualization and critical analysis: five hand-written 3×3 kernels (horizontal/vertical Sobel, sharpen, Gaussian, emboss) pushed through raw convolution → ReLU → max/average pooling on an architectural photo; a hand-counted parameter audit of two lightweight CNNs (3×3 kernels + max pooling vs 5×5 kernels + average pooling) checked against PyTorch; and written answers to the viva questions | Figure 2 from the assignment PDF (a synthetic facade image is used if the PDF is not next to the notebook) |
| 13 | [`Lab_13_ViT_vs_CNN.ipynb`](lab13/Lab_13_ViT_vs_CNN.ipynb) | Inductive bias of a Vision Transformer vs a CNN: a small CNN (23.8k params) and a Mini-ViT (29.3k params) trained from scratch with an identical setup, then tested on original and 4×4 patch-shuffled images. Both reach ~68% on clean images; shuffling costs the CNN 11.6 points but the ViT only 4.4 | 4-class [CIFAR-10](https://www.cs.toronto.edu/~kriz/cifar.html) subset (2,000 train / 500 test), downloaded by torchvision |
| 14 | [`Lab_14_Ulcer_Detection.ipynb`](lab14/Lab_14_Ulcer_Detection.ipynb) | Ulcer detection in capsule-endoscopy frames with three detectors on one split: a sliding-window HOG+LBP+colour SVM with hard-negative mining, YOLO11s and RT-DETR-L, plus a worked IoU/GIoU/NMS example, failure analysis and written answers. Test mAP@0.50: YOLO11s 0.600, RT-DETR-L 0.532, classical 0.022 | [SEE-AI capsule endoscopy](https://www.kaggle.com/datasets/capsuleyolo/kyucapsule) (CC BY 4.0), erosion/ulcer class only |

Most notebooks keep their saved outputs, so the results are visible on GitHub without
re-running anything. Labs 06 and 07 were saved without outputs and need to be run to see
their results.

## Running the notebooks

They were written for **Google Colab** and also run locally.

**Colab:** upload a notebook, choose *Runtime → Change runtime type → T4 GPU* (strongly
recommended for the CNN labs 01–03; Lab 04 uses OpenCV on the CPU), then *Runtime → Run all*.

**Locally:**

```bash
git clone https://github.com/alinoor4/computer-vision.git
cd computer-vision
pip install numpy scipy pandas matplotlib seaborn pillow scikit-learn scikit-image \
            opencv-python joblib psutil xgboost torch torchvision thop kagglehub \
            python-docx jupyterlab
jupyter lab
```

The datasets are **not** included in this repository:

- Labs 01, 02, 03, 04, 05 download their data with `kagglehub` on first run (you may be asked
  for Kaggle credentials). Each notebook also has a setting to point at a local copy.
- Lab 06 expects `landmark_dataset.zip` (or the extracted `landmark_database/` and
  `query_images/` folders) next to the notebook. It needs OpenCV ≥ 4.4 for SIFT.
- Lab 07 loads PneumoniaMNIST as an `.npz` file.
- Lab 12 is tiny (a single image and a ~700-parameter CNN) and needs no GPU. Put the
  assignment PDF next to the notebook to use the original figure; it is not included here.
- Lab 13 downloads CIFAR-10 through `torchvision` and runs on CPU (a GPU only speeds it up).
- Lab 14 needs a GPU. It downloads SEE-AI with `kagglehub`, and the saved run took about
  4 hours on a Kaggle T4.

Lab 02 and Lab 03 reuse the data settings of the earlier labs, so their results are
directly comparable.

## License

[GPL-3.0](LICENSE)
