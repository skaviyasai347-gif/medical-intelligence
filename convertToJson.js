const csv = require("csvtojson");
const fs = require("fs");

csv()
  .fromFile("indian_medicine_data")   // your uploaded file name
  .then((jsonArray) => {
    fs.writeFileSync("raw_medicines.json", JSON.stringify(jsonArray, null, 2));
    console.log("CSV converted to raw_medicines.json successfully!");
  });
