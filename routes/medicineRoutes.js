const express = require("express");
const router = express.Router();
const Medicine = require("../models/Medicine");
const analyzeCombination = require("../services/logicEngine");

router.post("/analyze", async (req, res) => {
    try {
        const { medicines } = req.body;

        const foundMeds = await Medicine.find({
            name: { $in: medicines }
        });

        if (foundMeds.length === 0) {
            return res.json({ message: "No medicines found in database." });
        }

        const analysis = analyzeCombination(foundMeds);

        res.json({
            individualAnalysis: foundMeds,
            ...analysis
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
