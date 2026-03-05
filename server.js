const express = require("express");
const cors = require("cors");

const scrapeAds = require("./adsScraper");
const analyzeAds = require("./adAnalyzer");
const generateAd = require("./adGenerator");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/generate-ad", async (req, res) => {
  const { product, audience, platform } = req.body;

  const ads = await scrapeAds(product);
  const insights = analyzeAds(ads);
  const ad = generateAd(product, audience, platform, insights);

  res.json({
    ads,
    insights,
    ad
  });
});

app.get("/", (req,res)=>{
  res.send("AI Ad Studio Backend Running");
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});