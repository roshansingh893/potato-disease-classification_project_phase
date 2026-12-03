# Explainable AI (Grad-CAM) Implementation in Potato Disease Classification

This document provides a comprehensive technical guide to the Explainable AI (XAI) feature implemented using **Gradient-weighted Class Activation Mapping (Grad-CAM)** in this project.

---

## 1. Executive Summary & Problem Context

In deep learning for agriculture, a Convolutional Neural Network (CNN) can achieve high statistical accuracy (>98%) on test sets, yet act as a complete **black box**. Without explainability:
* Agronomists cannot verify whether the CNN made a diagnosis based on genuine pathogen lesions (e.g., *Alternaria solani* concentric rings or *Phytophthora infestans* water-soaked decay) or spurious correlations (e.g., leaf stems, background soil, sunlight glare, camera artifacts).
* Farmers may lack trust in an automated system that offers a probability percentage without showing evidence.

By integrating **Grad-CAM**, our platform highlights the exact spatial sub-regions of the leaf that directed the CNN toward its decision, bridging the gap between raw prediction scores and visual scientific verification.

---

## 2. What is Explainable AI (XAI) & Grad-CAM?

* **Explainable AI (XAI):** A suite of machine learning techniques designed to make the internal decision-making processes of AI models transparent, interpretable, and auditable by humans.
* **Grad-CAM (Gradient-weighted Class Activation Mapping):** Introduced by Selvaraju et al. (2017), Grad-CAM uses the gradients of any target class score flowing into the final convolutional layer of a CNN to produce a coarse 2D localization map highlighting the salient image regions used for categorization.

---

## 3. Mathematical Foundations of Grad-CAM

### The Core Formula

$$L_{\text{Grad-CAM}}^c = \text{ReLU}\left(\sum_{k} \alpha_k^c A^k\right)$$

Where:
* $c$: The target class being explained (e.g., `"Early Blight"` or `"Late Blight"`).
* $A^k$: The $k$-th feature map (channel) activation slice output by the final convolutional layer (`conv2d_5`). In our architecture, each $A^k$ is a $4 \times 4$ spatial grid.
* $k$: Channel index running from $1$ to $64$ (since `conv2d_5` has 64 filters).
* $\alpha_k^c$: The neuron importance weight for channel $k$ with respect to target class $c$.
* $\text{ReLU}$: Rectified Linear Activation function ($\max(0, x)$). It filters out negative gradients, ensuring we only visualize features that have a **positive** contribution toward increasing the score of class $c$.
* $L_{\text{Grad-CAM}}^c$: The resulting 2D class activation heatmap.

---

### Step-by-Step Derivation & Intuition

#### Step 1: Channel Importance Weights ($\alpha_k^c$)
To determine how important feature map $A^k$ is to class $c$, we compute the gradient of the class score $y^c$ (before or after softmax) with respect to every spatial activation $A_{i,j}^k$:

$$\alpha_k^c = \frac{1}{Z} \sum_{i=1}^{u} \sum_{j=1}^{v} \frac{\partial y^c}{\partial A_{i,j}^k}$$

* $u, v$: Height and width of the feature map (here $4 \times 4$).
* $Z = u \times v$: Total number of pixels in the feature map (16 pixels).
* $\frac{1}{Z}\sum_i\sum_j$: **Global Average Pooling (GAP)** over spatial dimensions.
* **Intuition:** If increasing the activations in channel $k$ causes the target class score $y^c$ to increase sharply across the leaf, the gradients will be large and positive, resulting in a large positive weight $\alpha_k^c$.

#### Step 2: Linear Combination of Channels
We compute a weighted sum of all 64 feature maps using their respective importance weights:

$$\sum_{k=1}^{64} \alpha_k^c A^k$$

This collapses the 3D tensor $(4, 4, 64)$ into a single 2D spatial map $(4, 4)$.

#### Step 3: ReLU Rectification
Pixels that negatively influenced or opposed class $c$ are thresholded to zero:

$$\text{ReLU}(x) = \max(0, x)$$

Pixels that are zero after ReLU did not contribute positively to the decision.

#### Step 4: Normalization & Visual Colormap Mapping
1. **Safe Normalization:**
   $$\text{Heatmap}_{\text{norm}} = \frac{L_{\text{Grad-CAM}}^c}{\max(L_{\text{Grad-CAM}}^c) + \epsilon}$$
   If all values are zero (an edge case where no positive gradients exist), the map defaults safely to zeros.
2. **Bilinear Upsampling:**
   The $4 \times 4$ heatmap is resized back to the original image dimensions (e.g. $800 \times 539$ or $256 \times 256$) using bilinear interpolation.
3. **Color Mapping:**
   The normalized scalar map $[0.0, 1.0]$ is colorized using the **JET** colormap:
   * **Red / Yellow:** High activation (primary regions influencing prediction).
   * **Cyan / Blue:** Low to zero activation (unimportant or background regions).
4. **Alpha Blending:**
   $$\text{Overlay} = \alpha \times \text{Heatmap}_{\text{RGB}} + (1 - \alpha) \times \text{Original}_{\text{RGB}}$$
   With $\alpha = 0.4$, providing a translucent heat overlay over leaf tissue.

---

## 4. Architectural Integration

```mermaid
flowchart TD
    subgraph Client["React 17 Client (home.js)"]
        UserImg["User Uploads Leaf Image"]
        Preview["Object URL Preview"]
        Results["Classification Table"]
        XAISection["AI Explanation Section\n(Original, Heatmap, Overlay)"]
    end

    subgraph API["FastAPI Backend (main.py)"]
        PredictEndpoint["POST /predict"]
        ThreadPool["Threadpool Execution\n(Non-blocking Event Loop)"]
    end

    subgraph CoreEngine["Grad-CAM Engine (gradcam.py & model_utils.py)"]
        ModelLoader["Unified Model Loader\n(potatoes.h5 / saved_models/1)"]
        TargetDiscovery["Auto-detect Last Conv Layer\n(conv2d_5)"]
        ForwardPass["Layer Traversal &\nGradientTape Recording"]
        GAP["Global Average Pooling\n(alpha_k weights)"]
        HeatmapGen["ReLU & Jet Colormap"]
        Base64Encode["Base64 PNG Serialization"]
    end

    UserImg --> Preview
    UserImg -->|"Multipart Form Upload"| PredictEndpoint
    PredictEndpoint --> ThreadPool
    ThreadPool --> ModelLoader
    ModelLoader --> TargetDiscovery
    TargetDiscovery --> ForwardPass
    ForwardPass --> GAP
    GAP --> HeatmapGen
    HeatmapGen --> Base64Encode
    Base64Encode -->|"JSON: class, confidence, explanation"| Results
    Results --> XAISection
```

### Module Responsibilities

1. **[api/model_utils.py](file:///c:/Users/Roshan/potato-disease-classification/api/model_utils.py):**
   * **Multi-Version Model Loading:** Automatically searches candidates and loads `saved_models/1` or `potatoes.h5` with `compile=False`.
   * **Target Layer Discovery:** Automatically identifies the last `Conv2D` layer in the model (`conv2d_5`).
   * **Image Decoding & Preprocessing:** Validates byte integrity and generates preprocessed tensors normalized to $[0, 1]$.
2. **[api/gradcam.py](file:///c:/Users/Roshan/potato-disease-classification/api/gradcam.py):**
   * Computes gradients via `tf.GradientTape` during forward pass.
   * Calculates Global Average Pooling across spatial dimensions.
   * Performs ReLU and safe division normalization.
   * Generates upsampled JET colormaps and blends with original image.
   * Encodes assets into standard `data:image/png;base64,...` data URIs.
3. **[api/main.py](file:///c:/Users/Roshan/potato-disease-classification/api/main.py):**
   * Exposes asynchronous `POST /predict`.
   * Dispatches model and Grad-CAM execution to a background worker thread (`run_in_threadpool`), preventing blocking of the asynchronous event loop.
   * Preserves backward-compatible top-level keys (`class`, `confidence`).
4. **[frontend/src/home.js](file:///c:/Users/Roshan/potato-disease-classification/frontend/src/home.js):**
   * Renders a responsive 3-column desktop / 1-column mobile card view.
   * Displays Original Leaf, Activation Heatmap, and Explainability Overlay.
   * Renders educational disclaimer text.

---

## 5. API Response Schema

### `POST /predict`
* **Content-Type:** `multipart/form-data`
* **Form Field:** `file` (Binary Image)

#### Response Example (`application/json`):
```json
{
  "prediction": "Early Blight",
  "confidence": 0.9990070462226868,
  "class": "Early Blight",
  "explanation": {
    "method": "Grad-CAM",
    "target_class": "Early Blight",
    "target_class_idx": 0,
    "target_layer": "conv2d_5",
    "heatmap": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...",
    "overlay": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."
  }
}
```

---

## 6. How to Run and Test

### 1. Running the Automated Test Suite
From the project root:
```bash
python -m unittest api/test_gradcam.py
```
**Test Coverage:**
1. Model loading & architecture verification.
2. Grad-CAM generation & Base64 decoding on Early Blight.
3. Grad-CAM generation & Base64 decoding on Late Blight.
4. FastAPI `/predict` end-to-end integration test with multipart payload.
5. Invalid file upload error handling (HTTP 400).

### 2. Running Backend Locally
```bash
cd api
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```
* API Ping: `http://localhost:8000/ping`
* Interactive Documentation: `http://localhost:8000/docs`

### 3. Running Frontend Web App
```bash
cd frontend
npm start
```
* Visit `http://localhost:3000`
* Drag and drop `test_images_from_internet/early_blight_1.jpg` to see live predictions and Grad-CAM visualizations.

---

## 7. Known Limitations & Best Practices

1. **Coarse Spatial Resolution:**
   * Because `conv2d_5` outputs a $4 \times 4$ spatial grid after 5 pooling layers, the upsampled heatmap is smooth and coarse. It accurately pinpoints general lesion areas, but does not provide pixel-perfect biological boundaries (for which semantic segmentation such as U-Net would be needed).
2. **Background Glare Sensitivity:**
   * If a leaf photo contains significant dirt, human fingers holding the stem, or extreme glare, the model may partially activate on those non-disease regions. Grad-CAM makes this human-detectable so the user knows to retake the photo.
3. **Medical / Agricultural Disclaimer:**
   * Grad-CAM demonstrates what features the CNN correlated with its prediction; it does not replace laboratory culture or expert agronomist diagnosis.
