const express = require("express");
const router = express.Router();
const { getDB } = require("../db"); // ✅ correct import


// ✅ TEST ROUTE
router.get("/test", (req, res) => {
  res.json({ message: "API working perfectly 🚀" });
});


// ✅ CREATE NEW AD
router.post("/", async (req, res) => {
  try {
    const db = getDB();
    const adsCollection = db.collection("ads");

    const ad = {
      title: req.body.title,
      imageUrl: req.body.imageUrl,
      targetUrl: req.body.targetUrl,
      advertiserId: req.body.advertiserId,

      // VERY IMPORTANT for ad networks 👇
      impressions: 0,
      clicks: 0,
      ctr: 0,

      createdAt: new Date()
    };

    const result = await adsCollection.insertOne(ad);

    res.status(201).json({
      success: true,
      message: "Ad created successfully ✅",
      insertedId: result.insertedId
    });

  } catch (err) {
    console.error("Create Ad Error:", err);
    res.status(500).json({ error: err.message });
  }
});


// ✅ GET ALL ADS
router.get("/", async (req, res) => {
  try {
    const db = getDB();
    const ads = await db.collection("ads")
      .find()
      .sort({ createdAt: -1 })
      .toArray();

    res.json(ads);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ✅ RECORD IMPRESSION
router.post("/:id/impression", async (req, res) => {
  try {
    const db = getDB();
    const { ObjectId } = require("mongodb");

    const ad = await db.collection("ads").findOneAndUpdate(
      { _id: new ObjectId(req.params.id) },
      { $inc: { impressions: 1 } },
      { returnDocument: "after" }
    );

    // Update CTR
    const clicks = ad.clicks || 0;
    const impressions = ad.impressions || 1;
    const ctr = ((clicks / impressions) * 100).toFixed(2);

    await db.collection("ads").updateOne(
      { _id: ad._id },
      { $set: { ctr } }
    );

    res.json({ success: true });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ✅ RECORD CLICK
router.post("/:id/click", async (req, res) => {
  try {
    const db = getDB();
    const { ObjectId } = require("mongodb");

    const ad = await db.collection("ads").findOneAndUpdate(
      { _id: new ObjectId(req.params.id) },
      { $inc: { clicks: 1 } },
      { returnDocument: "after" }
    );

    // Update CTR
    const clicks = ad.clicks || 1;
    const impressions = ad.impressions || 1;
    const ctr = ((clicks / impressions) * 100).toFixed(2);

    await db.collection("ads").updateOne(
      { _id: ad._id },
      { $set: { ctr } }
    );

    res.json({ success: true });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;
