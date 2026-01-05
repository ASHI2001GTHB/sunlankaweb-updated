const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "10mb" }));

// Serve static files from the React build
app.use(express.static(path.join(__dirname, "build")));

// Serve backend uploads
app.use("/uploads", express.static(path.join(__dirname, "backend/uploads")));

// Backend data file path
const dataFilePath = path.join(__dirname, "backend/data.json");

const loadData = () => {
  if (fs.existsSync(dataFilePath)) {
    return JSON.parse(fs.readFileSync(dataFilePath));
  } else {
    return Array(10).fill({ image: "", heading: "", caption: "" });
  }
};

const saveData = (data) => {
  fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2));
};

// Backend API endpoints
app.post("/admin/upload", (req, res) => {
  const { sectionIndex, image, heading, caption } = req.body;
  const ext = image.substring("data:image/".length, image.indexOf(";base64"));
  const base64Data = image.replace(/^data:image\/\w+;base64,/, "");

  const fileName = `section${sectionIndex}_${Date.now()}.${ext}`;
  const filePath = path.join(__dirname, "backend/uploads", fileName);

  const data = loadData();

  // Delete old image if exists
  const oldImagePath = data[sectionIndex]?.image;
  if (oldImagePath) {
    const absoluteOldPath = path.join(__dirname, "backend", oldImagePath);
    if (fs.existsSync(absoluteOldPath)) {
      fs.unlinkSync(absoluteOldPath);
    }
  }

  fs.writeFileSync(filePath, base64Data, "base64");

  data[sectionIndex] = {
    image: `uploads/${fileName}`,
    heading,
    caption,
  };

  saveData(data);

  res.status(200).json({ message: "Upload successful", section: data[sectionIndex] });
});

app.get("/newsfeed", (req, res) => {
  const data = loadData();
  res.json(data);
});

app.post("/feedback", (req, res) => {
  // Handle feedback submission
  const { answer, score } = req.body;
  console.log("Feedback received:", { answer, score });
  res.status(200).json({ message: "Feedback received successfully" });
});

// Serve React app for all other routes
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Backend API available at http://localhost:${PORT}/admin/upload`);
  console.log(`Newsfeed API available at http://localhost:${PORT}/newsfeed`);
});
