const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    drugClass: String,
    mechanism: String,
    usedFor: [String],
    therapeuticContribution: String,
    interactionTags: [String]
});

module.exports = mongoose.model("Medicine", medicineSchema);
