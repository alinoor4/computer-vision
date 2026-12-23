# Computer Vision Experiments

Ten notebooks from the labs of my *Introduction to Computer Vision* course, completed in
December 2026. They go from filtering and edge detection, through hand-crafted features
(HOG, SIFT), to CNNs and Transformers, mostly on medical images. The notebooks that train
a model fix their random seed and data split.

## Notebooks

| Lab | Notebook | What it does | Dataset |
|---|---|---|---|
| 01 | [`Lab01_Skin_Cancer_ISIC.ipynb`](lab01/Lab01_Skin_Cancer_ISIC.ipynb) | Transfer learning with 8 pretrained CNNs as frozen feature extractors, 7 classical classifiers on the extracted features, and a computational-efficiency comparison | [ISIC 9-class skin cancer](https://www.kaggle.com/datasets/nodoubttome/skin-cancer9-classesisic) |
| 02 | [`Lab02_Skin_Cancer_HAM10000.ipynb`](lab02/Lab02_Skin_Cancer_HAM10000.ipynb) | Effect of image filtering on a pretrained CNN: 3 backbones × 6 input conditions = 18 experiments on one lesion-grouped split | [HAM10000](https://www.kaggle.com/datasets/kmader/skin-cancer-mnist-ham10000) |
| 03 | [`Lab03_Edge_Detection_HAM10000.ipynb`](lab03/Lab03_Edge_Detection_HAM10000.ipynb) | Five edge detectors, their sensitivity to noise, and whether edge maps work as classifier input compared with raw and median-filtered images | HAM10000, same split as Lab 02 |
| 04 | [`Lab_04_Skin_Lesion_Boundary.ipynb`](lab04/Lab_04_Skin_Lesion_Boundary.ipynb) | Skin-lesion boundary detection with smoothing, Canny at three threshold settings, morphology and contours | 5 images from the [ISIC Archive](https://www.isic-archive.com/) |
| 05 | [`LAB_05_HOG_Defect_Detection.ipynb`](lab05/LAB_05_HOG_Defect_Detection.ipynb) | HOG features with SVM, Random Forest and k-NN for steel defect detection: normal vs defective, and 6 defect types | [NEU steel surface defects](https://www.kaggle.com/datasets/sovitrath/neu-steel-surface-defect-detect-trainvalid-split) |
| 06 | [`Landmark_Recognition_SIFT.ipynb`](lab06/Landmark_Recognition_SIFT.ipynb) | Landmark recognition with SIFT matching, Lowe's ratio test and RANSAC verification, including rejection of landmarks not in the database | 5 landmarks × 5 reference photos (Wikimedia Commons) |
| 07 | [`Lab_07_GA_HOG_PneumoniaMNIST.ipynb`](lab07/Lab_07_GA_HOG_PneumoniaMNIST.ipynb) | Genetic-algorithm feature selection on HOG features, compared with a plain HOG + RBF-SVM baseline | [PneumoniaMNIST](https://medmnist.com/) |
| 12 | [`CNN_Visualization_and_Critical_Analysis.ipynb`](lab12/CNN_Visualization_and_Critical_Analysis.ipynb) | What convolution, ReLU and pooling do to an image, using five hand-written 3×3 kernels, plus a hand-counted parameter audit of two small CNNs | Figure from the assignment PDF, or a synthetic image |
| 13 | [`Lab_13_ViT_vs_CNN.ipynb`](lab13/Lab_13_ViT_vs_CNN.ipynb) | Small CNN vs Mini-ViT trained from scratch with the same setup, then tested on normal and patch-shuffled images | 4-class [CIFAR-10](https://www.cs.toronto.edu/~kriz/cifar.html) subset (2,000 train / 500 test) |
| 14 | [`Lab_14_Ulcer_Detection.ipynb`](lab14/Lab_14_Ulcer_Detection.ipynb) | Final assessment: ulcer detection in capsule-endoscopy frames with a sliding-window SVM, YOLO11s and RT-DETR-L on one split, with a failure analysis | [SEE-AI capsule endoscopy](https://www.kaggle.com/datasets/capsuleyolo/kyucapsule) (CC BY 4.0), erosion/ulcer class only |

Lab 08 was the mid-term exam, and there are no notebooks here for Labs 09–11.

## Results

These numbers come from the outputs saved in the notebooks. Most are single runs with one
seed on small test sets, so gaps of a few points don't mean much.

**Lab 02: does filtering help a pretrained CNN?** Macro-F1 (%) on 525 test images, with a
frozen backbone and a trained linear head:

| Backbone | No filter | Average | Gaussian | Median | Sharpen | Sobel |
|---|---|---|---|---|---|---|
| EfficientNet-B0 | 57.4 | 55.8 | 54.7 | 57.1 | 56.4 | 43.4 |
| ResNet18 | 53.2 | 56.5 | 56.9 | 57.8 | 58.2 | 41.0 |
| ResNet50 | 55.5 | 56.7 | 54.9 | 59.9 | 54.2 | 39.3 |

Sobel costs every backbone 12 to 16 points. Each of the other filters helps some backbones
and hurts others.

**Other labs**

| Lab | Result |
|---|---|
| 01 | Best CNN: EfficientNet-B0, with 57.6% accuracy and 53.6% macro-F1 over 9 classes |
| 03 | Fine-tuned EfficientNet-B0 reaches 77.4% macro-F1 on raw images, 75.2% on median-filtered images and 52.5% on Sobel edge maps. ResNet50 follows the same order (77.3%, 73.2%, 52.6%) |
| 04 | Canny at 50–100 closed the lesion outline on all 5 images (Dice 0.92–0.97), and the higher thresholds never did. This is a best case: these are the 5 images that worked out of 30 screened, and Dice is measured against an Otsu mask, not an expert outline |
| 05 | HOG + SVM: 88.0% accuracy on the 6 defect types. Normal vs defective reaches 81.4%, where always answering "defective" would score 75.8% |
| 06, 07 | Saved without outputs, so there are no numbers here. Run the notebooks to get them |
| 12 | The hand-counted parameters match PyTorch: 710 for the 3×3 model and 1,750 for the 5×5 model |
| 13 | On normal images the CNN scores 68.6% and the Mini-ViT 68.4%. With shuffled patches the CNN drops to 57.0% and the Mini-ViT to 64.0% |
| 14 | Test mAP@0.50: YOLO11s 0.600, RT-DETR-L 0.532, sliding-window SVM 0.022. At their tuned thresholds, both deep models still miss almost half of the ulcers |

## Running the notebooks

Labs 01–13 were written for **Google Colab** and can also be run locally. Lab 14 was written
for **Kaggle**.

**Colab:** upload a notebook, choose *Runtime → Change runtime type → T4 GPU* (strongly
recommended for Labs 01–03 and 07), then *Runtime → Run all*.

**Kaggle (Lab 14):** choose the *GPU T4* accelerator, turn internet on, then *Save Version →
Save & Run All*. The saved run took about 4 hours.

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

- Labs 01, 02, 03, 05, 07 and 14 download their data with `kagglehub` on first run (you may
  be asked for Kaggle credentials).
- Lab 04 downloads its images from the ISIC Archive, and Lab 13 downloads CIFAR-10 through
  `torchvision`.
- Lab 06 needs `landmark_database/` and `query_images/` folders (or a `landmark_dataset.zip`
  containing them) next to the notebook. The photos are not in this repository, so you have
  to supply your own. It also needs OpenCV ≥ 4.4 for SIFT.
- Lab 12 uses the figure from the assignment PDF if the PDF is next to the notebook, and a
  synthetic image otherwise.

## License

[GPL-3.0](LICENSE)
