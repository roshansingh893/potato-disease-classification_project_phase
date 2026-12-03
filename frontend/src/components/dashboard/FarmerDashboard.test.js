import React from "react";
import ReactDOMServer from "react-dom/server";
import FarmerDashboard from "./FarmerDashboard";

describe("FarmerDashboard Server Rendering Tests", () => {
  test("renders Overview, Quick Actions, Guidance and Weather sections cleanly", () => {
    const html = ReactDOMServer.renderToString(
      <FarmerDashboard
        onScanClick={() => {}}
        onAIClick={() => {}}
        onMyFarmClick={() => {}}
        scanStats={{ totalScans: 0, healthyScans: 0, diseaseScans: 0, lastScanDate: null }}
        reports={[]}
      />
    );

    // Section 1: Dashboard Welcome
    expect(html).toContain("Namaste,");
    expect(html).toContain("Welcome to KisanAI");
    expect(html).toContain("Your farm health at a glance. Let&#x27;s take care of your crops.");

    // Section 2: Quick Action Cards
    expect(html).toContain("Scan Your Crop");
    expect(html).toContain("Scan Now");
    expect(html).toContain("Talk to KisanAI");
    expect(html).toContain("Start Conversation");
    expect(html).toContain("My Crop Health");
    expect(html).toContain("View My Farm");

    // Section 3: Crop Health Overview (Empty state - no fake data)
    expect(html).toContain("Crop Health Overview");
    expect(html).toContain("Selected Crop: Potato (Solanum tuberosum)");
    expect(html).toContain("No crop scans yet.");
    expect(html).toContain("Upload your first leaf image to get started.");

    // Section 4: Recent Reports (Empty state - no fake records)
    expect(html).toContain("Recent Disease Reports");
    expect(html).toContain("No diagnostic reports on record yet.");

    // Section 5: Farming Guidance
    expect(html).toContain("Farming Guidance &amp; Field Protocols");
    expect(html).toContain("Crop Monitoring Tips");
    expect(html).toContain("Disease Prevention");
    expect(html).toContain("Healthy Farming Practices");

    // Section 6: Weather Section (Layout prepared, honest notice)
    expect(html).toContain("Microclimate &amp; Weather Advisory");
    expect(html).toContain(
      "Weather information will be available after location and weather service setup."
    );
    expect(html).toContain("Field Temperature");
    expect(html).toContain("Relative Humidity");
    expect(html).toContain("Rain Probability");
    expect(html).toContain("Foliage Alert Framework:");
  });

  test("renders real statistics and reports when farmer scan history exists", () => {
    const mockReports = [
      {
        id: 101,
        prediction: "Early Blight",
        confidence: 0.985,
        imagePreview: "data:image/png;base64,sampleLeaf",
        timestamp: "30 Oct 2026, 03:00 PM",
      },
    ];

    const html = ReactDOMServer.renderToString(
      <FarmerDashboard
        onScanClick={() => {}}
        onAIClick={() => {}}
        onMyFarmClick={() => {}}
        scanStats={{
          totalScans: 1,
          healthyScans: 0,
          diseaseScans: 1,
          lastScanDate: "30 Oct 2026, 03:00 PM",
        }}
        reports={mockReports}
      />
    );

    // Displays real scan statistics
    expect(html).toContain("Total Scans");
    expect(html).toContain("Healthy Predictions");
    expect(html).toContain("Disease Detections");
    expect(html).toContain("Last Scan Date");
    expect(html).toContain("30 Oct 2026, 03:00 PM");

    // Displays actual report card
    expect(html).toContain("Early Blight");
    expect(html).toContain("98.5");
    expect(html).toContain("% Confidence");
    expect(html).toContain("View Details &amp; Grad-CAM");
  });
});
