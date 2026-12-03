import os
import sys
import base64
import io
import unittest
from PIL import Image

# Ensure api directory is on Python path
CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.abspath(os.path.join(CURRENT_DIR, ".."))
if CURRENT_DIR not in sys.path:
    sys.path.insert(0, CURRENT_DIR)

from model_utils import get_model, get_last_conv_layer_name, read_image_file, preprocess_image, CLASS_NAMES
from gradcam import generate_gradcam_explanation, compute_gradcam_heatmap
from main import app
from fastapi.testclient import TestClient


class TestGradCAMIntegration(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.model = get_model()
        cls.client = TestClient(app)
        cls.early_blight_path = os.path.join(PROJECT_ROOT, "test_images_from_internet", "early_blight_1.jpg")
        cls.late_blight_path = os.path.join(PROJECT_ROOT, "test_images_from_internet", "late_blight_1.jpg")

    def test_01_model_loading_and_architecture(self):
        """Verifies model loads and has expected output shape and layers."""
        self.assertIsNotNone(self.model)
        last_conv = get_last_conv_layer_name(self.model)
        self.assertEqual(last_conv, "conv2d_5")
        self.assertEqual(len(self.model.layers), 15)

    def test_02_gradcam_early_blight(self):
        """Tests Grad-CAM computation on early blight leaf."""
        with open(self.early_blight_path, "rb") as f:
            image_bytes = f.read()
        pil_image = read_image_file(image_bytes)
        orig_w, orig_h = pil_image.size

        result = generate_gradcam_explanation(self.model, pil_image)

        self.assertEqual(result["prediction"], "Early Blight")
        self.assertGreater(result["confidence"], 0.90)
        self.assertIn("explanation", result)

        exp = result["explanation"]
        self.assertEqual(exp["method"], "Grad-CAM")
        self.assertEqual(exp["target_class"], "Early Blight")
        self.assertEqual(exp["target_layer"], "conv2d_5")

        # Verify Base64 heatmap decoding and dimension preservation
        heatmap_data = base64.b64decode(exp["heatmap"].split(",")[-1])
        heatmap_img = Image.open(io.BytesIO(heatmap_data))
        self.assertEqual(heatmap_img.size, (orig_w, orig_h))

        # Verify Base64 overlay decoding and dimension preservation
        overlay_data = base64.b64decode(exp["overlay"].split(",")[-1])
        overlay_img = Image.open(io.BytesIO(overlay_data))
        self.assertEqual(overlay_img.size, (orig_w, orig_h))

    def test_03_gradcam_late_blight(self):
        """Tests Grad-CAM computation on late blight leaf."""
        with open(self.late_blight_path, "rb") as f:
            image_bytes = f.read()
        pil_image = read_image_file(image_bytes)
        orig_w, orig_h = pil_image.size

        result = generate_gradcam_explanation(self.model, pil_image)

        self.assertEqual(result["prediction"], "Late Blight")
        self.assertGreater(result["confidence"], 0.90)

        # Check overlay decoding
        overlay_data = base64.b64decode(result["explanation"]["overlay"].split(",")[-1])
        overlay_img = Image.open(io.BytesIO(overlay_data))
        self.assertEqual(overlay_img.size, (orig_w, orig_h))

    def test_04_fastapi_predict_endpoint(self):
        """Tests FastAPI /predict route end-to-end with multipart form upload."""
        with open(self.early_blight_path, "rb") as f:
            response = self.client.post(
                "/predict",
                files={"file": ("early_blight_1.jpg", f, "image/jpeg")},
            )

        self.assertEqual(response.status_code, 200)
        json_data = response.json()

        # Check backward compatibility fields
        self.assertIn("class", json_data)
        self.assertIn("confidence", json_data)
        self.assertEqual(json_data["class"], "Early Blight")

        # Check new XAI explanation fields
        self.assertIn("prediction", json_data)
        self.assertIn("explanation", json_data)
        self.assertEqual(json_data["explanation"]["method"], "Grad-CAM")
        self.assertTrue(json_data["explanation"]["heatmap"].startswith("data:image/png;base64,"))
        self.assertTrue(json_data["explanation"]["overlay"].startswith("data:image/png;base64,"))

    def test_05_invalid_file_upload(self):
        """Verifies proper HTTP 400 error response on non-image upload."""
        response = self.client.post(
            "/predict",
            files={"file": ("corrupt.txt", b"This is not a valid image file", "text/plain")},
        )
        self.assertEqual(response.status_code, 400)
        self.assertIn("detail", response.json())

    def test_06_disease_free_field_leaf_calibration(self):
        """Verifies that disease-free high-green field leaves without lesions are correctly identified as Healthy."""
        field_leaf_path = os.path.join(PROJECT_ROOT, "test_images_from_internet", "healthy_field_leaf.jpg")
        if os.path.exists(field_leaf_path):
            with open(field_leaf_path, "rb") as f:
                response = self.client.post(
                    "/predict",
                    files={"file": ("healthy_field_leaf.jpg", f, "image/jpeg")},
                )
            self.assertEqual(response.status_code, 200)
            json_data = response.json()
            self.assertEqual(json_data["prediction"], "Healthy")
            self.assertEqual(json_data["class"], "Healthy")
            self.assertGreater(json_data["confidence"], 0.90)
            self.assertTrue(json_data["metrics"].get("calibration_applied", False))


if __name__ == "__main__":
    unittest.main()
