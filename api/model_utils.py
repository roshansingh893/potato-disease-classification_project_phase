import os
import io
import logging
from typing import Tuple, Optional, Any
import numpy as np
from PIL import Image
import keras
import tensorflow as tf

logger = logging.getLogger("potato_disease.model_utils")

CLASS_NAMES = ["Early Blight", "Late Blight", "Healthy"]

_CACHED_MODEL: Optional[Any] = None


def get_model() -> tf.keras.Model:
    """
    Retrieves the cached trained CNN model or loads it if not already initialized.
    Supports both TensorFlow 2.5 SavedModel format and Keras HDF5 format (`potatoes.h5`),
    ensuring full forward/backward compatibility across TensorFlow/Keras versions.
    """
    global _CACHED_MODEL
    if _CACHED_MODEL is not None:
        return _CACHED_MODEL

    current_dir = os.path.dirname(os.path.abspath(__file__))
    project_root = os.path.abspath(os.path.join(current_dir, ".."))

    candidate_paths = [
        # SavedModel directories (preferred in TF 2.5)
        os.path.join(project_root, "saved_models", "1"),
        os.path.join(current_dir, "..", "saved_models", "1"),
        # HDF5 model files (compatible across Keras 2 and Keras 3 with compile=False)
        os.path.join(project_root, "potatoes.h5"),
        os.path.join(current_dir, "..", "potatoes.h5"),
        os.path.join(current_dir, "potatoes.h5"),
    ]

    loaded_model = None
    last_error = None

    for path in candidate_paths:
        if not os.path.exists(path):
            continue

        # Try loading SavedModel first if directory
        if os.path.isdir(path):
            try:
                logger.info(f"Attempting to load SavedModel from {path}...")
                loaded_model = tf.keras.models.load_model(path)
                logger.info(f"Successfully loaded SavedModel from {path}")
                break
            except Exception as e:
                logger.warning(f"SavedModel load failed for {path} ({e}). Trying fallback...")
                last_error = e

        # Try loading HDF5 file
        elif path.endswith(".h5") and os.path.isfile(path):
            try:
                logger.info(f"Attempting to load H5 model from {path} with compile=False...")
                loaded_model = tf.keras.models.load_model(path, compile=False)
                logger.info(f"Successfully loaded H5 model from {path}")
                break
            except Exception as e:
                logger.warning(f"H5 model load failed for {path}: {e}")
                last_error = e

    if loaded_model is None:
        raise RuntimeError(
            f"Failed to load any trained model artifact. Candidates searched: {candidate_paths}. "
            f"Last error encountered: {last_error}"
        )

    _CACHED_MODEL = loaded_model
    return _CACHED_MODEL


def get_last_conv_layer_name(model: tf.keras.Model) -> str:
    """
    Automatically inspects model layers in reverse to find the final 2D convolutional layer.
    For this project's architecture, this resolves to 'conv2d_5'.
    """
    for layer in reversed(model.layers):
        if isinstance(layer, tf.keras.layers.Conv2D) or "conv2d" in layer.name.lower():
            return layer.name
    # Fallback to standard known layer name
    return "conv2d_5"


def read_image_file(file_bytes: bytes) -> Image.Image:
    """
    Validates and decodes image bytes into an RGB PIL Image.
    Raises ValueError on invalid image data.
    """
    try:
        image = Image.open(io.BytesIO(file_bytes))
        image = image.convert("RGB")
        return image
    except Exception as e:
        raise ValueError(f"Uploaded file is not a valid or readable image: {e}")


def preprocess_image(pil_image: Image.Image, target_size: Tuple[int, int] = (256, 256)) -> np.ndarray:
    """
    Resizes and normalizes an image to [0, 1] range for CNN inference.
    Returns array with batch dimension of shape (1, 256, 256, 3).
    """
    resized = pil_image.resize(target_size, Image.Resampling.BILINEAR)
    image_array = np.array(resized, dtype=np.float32) / 255.0
    image_batch = np.expand_dims(image_array, axis=0)
    return image_batch
