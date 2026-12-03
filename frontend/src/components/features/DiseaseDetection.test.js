import React from "react";
import ReactDOMServer from "react-dom/server";
import DiseaseDetection from "./DiseaseDetection";
import DiagnosticPipeline from "./DiagnosticPipeline";
import ProbabilityComparisonBars from "./ProbabilityComparisonBars";
import GradCamViewer from "./GradCamViewer";
import TechnicalDetailsAccordion from "./TechnicalDetailsAccordion";
import DiseaseNextSteps from "./DiseaseNextSteps";

describe("DiseaseDetection & Visual AI Pipeline Components", () => {
  test("renders initial upload interface and idle diagnostic pipeline", () => {
    const html = ReactDOMServer.renderToString(
      <DiseaseDetection onPredictionComplete={() => {}} onNavigateTab={() => {}} />
    );

    // Title & Header
    expect(html).toContain("Potato Disease Detection &amp; Explainable AI");
    expect(html).toContain("AI Visual Diagnostics");

    // Pipeline Title & Initial Stage
    expect(html).toContain("AI Diagnostic Pipeline — See How KisanAI Thinks");
    expect(html).toContain("Awaiting Leaf Submission");
    expect(html).toContain("1. Image Uploaded");
    expect(html).toContain("2. Image Preprocessing");
    expect(html).toContain("3. CNN Feature Extraction");
    expect(html).toContain("4. Disease Classification");
    expect(html).toContain("5. Grad-CAM Explainability");
    expect(html).toContain("6. Diagnostic Report");

    // Upload Interface
    expect(html).toContain("Drag &amp; Drop a Potato Leaf Image Here");
    expect(html).toContain("Browse Files");
    expect(html).toContain("Capture with Camera");
    expect(html).toContain("Supported formats: JPEG, PNG, WEBP");
  });

  test("renders DiagnosticPipeline in active and completed states with metrics", () => {
    const activeHtml = ReactDOMServer.renderToString(
      <DiagnosticPipeline status="analyzing" />
    );
    expect(activeHtml).toContain("Backend Inference In Progress");
    expect(activeHtml).toContain("Processing...");

    const metricsMock = {
      inference_time_ms: 38.5,
      gradcam_time_ms: 112.4,
      total_time_ms: 150.9,
    };
    const completedHtml = ReactDOMServer.renderToString(
      <DiagnosticPipeline status="completed" metrics={metricsMock} />
    );
    expect(completedHtml).toContain("Diagnostic Pipeline Completed");
    expect(completedHtml).toContain("38.5ms");
    expect(completedHtml).toContain("112.4ms");
    expect(completedHtml).toContain("150.9ms total");
  });

  test("renders ProbabilityComparisonBars with all three classes", () => {
    const probs = {
      "Early Blight": 0.985,
      "Late Blight": 0.012,
      "Healthy": 0.003,
    };

    const html = ReactDOMServer.renderToString(
      <ProbabilityComparisonBars probabilities={probs} predictedClass="Early Blight" />
    );

    expect(html).toContain("Class Probability Breakdown");
    expect(html).toContain("Early Blight");
    expect(html).toContain("(Predicted)");
    expect(html).toContain("Late Blight");
    expect(html).toContain("Healthy");
    expect(html).toContain("98.5%");
    expect(html).toContain("1.2%");
  });

  test("renders GradCamViewer cards, color legend, and agronomist disclaimer", () => {
    const html = ReactDOMServer.renderToString(
      <GradCamViewer
        originalImage="data:image/png;base64,mockOrig"
        heatmapImage="data:image/png;base64,mockHeatmap"
        overlayImage="data:image/png;base64,mockOverlay"
        predictedClass="Early Blight"
      />
    );

    expect(html).toContain("Why Did KisanAI Make This Prediction?");
    expect(html).toContain("1. Original Leaf Image");
    expect(html).toContain("2. Grad-CAM Heatmap");
    expect(html).toContain("3. Grad-CAM Overlay");
    expect(html).toContain("Neural Influence Scale:");
    expect(html).toContain("Agronomist Guidance &amp; Interpretability Notice:");
    expect(html).toContain("KisanAI predictions are indicative tools");
  });

  test("renders TechnicalDetailsAccordion with verified architecture metrics", () => {
    const metrics = {
      model_architecture: "Sequential CNN (15 Layers)",
      framework: "TensorFlow / Keras",
      input_dimensions: "256 × 256 × 3",
      target_layer: "conv2d_5",
      inference_time_ms: 42.1,
      gradcam_time_ms: 88.5,
      total_time_ms: 130.6,
    };

    const html = ReactDOMServer.renderToString(
      <TechnicalDetailsAccordion metrics={metrics} targetLayer="conv2d_5" />
    );

    expect(html).toContain("Behind the AI — Technical Details");
    expect(html).toContain("Sequential CNN (15 Layers)");
    expect(html).toContain("TensorFlow / Keras");
    expect(html).toContain("256 × 256 × 3");
    expect(html).toContain("conv2d_5");
    expect(html).toContain("42.1 ms");
    expect(html).toContain("88.5 ms");
  });

  test("renders DiseaseNextSteps with appropriate guidance", () => {
    const html = ReactDOMServer.renderToString(
      <DiseaseNextSteps predictedClass="Early Blight" onNavigateTab={() => {}} />
    );

    expect(html).toContain("Recommended Next Steps for Your Crop");
    expect(html).toContain("Understand This Disease");
    expect(html).toContain("Get Farming Guidance");
    expect(html).toContain("Ask KisanAI");
    expect(html).toContain("Read Agronomy Guide");
    expect(html).toContain("View Treatment");
    expect(html).toContain("Consult KisanAI");
  });
});
