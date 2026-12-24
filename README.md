# Computer Vision Experiments

Ten labs from my *Introduction to Computer Vision* course, from edge filters to vision
transformers, mostly on medical images.

<strong>Full write-up with figures and results: <a href="https://alinoor4.github.io/computer-vision/" target="_blank" rel="noopener noreferrer">alinoor4.github.io/computer-vision</a></strong>

| Lab | Topic | Result |
|---|---|---|
| [01](lab01) | 8 pretrained CNNs on skin lesions | EfficientNet-B0 is best: 57.6% accuracy |
| [02](lab02) | 5 image filters × 3 CNNs | Sobel costs 12–16 points of macro-F1; the others are mixed |
| [03](lab03) | Edge maps as classifier input | About 25 points worse than raw photos |
| [04](lab04) | Lesion outlines with Canny | Closed on 5 of 5 hand-picked images |
| [05](lab05) | Steel defects with HOG | 88% on 6 defect types |
| [06](lab06) | Landmark matching with SIFT | 30 of 30 test photos right, but 1 of 4 harder ones |
| [07](lab07) | Genetic feature selection on X-rays | +1.8 points on validation, 0 on test |
| [12](lab12) | Inside a convolution layer | Hand-counted parameters match PyTorch |
| [13](lab13) | Vision transformer vs CNN | Tied, until the image is shuffled |
| [14](lab14) | Ulcer detection | YOLO11s 0.600 mAP, but misses almost half |

To run a lab, open its notebook in Colab with a T4 GPU (Lab 14 needs Kaggle). The website is
in [`docs/`](docs). Licensed under [GPL-3.0](LICENSE).
