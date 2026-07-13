if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}


const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const dbURL = process.env.ATLASDB_URL;

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(dbURL);
}
const initDB = async () => {
  await Listing.deleteMany({});

  const updatedData = initData.data.map((obj) => ({
    ...obj,
    owner: "6a55189b6ec49b00a8fe73a4",
    geometry: {
      type: "Point",
      coordinates: [77.1025, 28.7041], // dummy coords (Delhi)
    },
  }));

  await Listing.insertMany(updatedData);

  console.log("data was initialized");
};

// const initDB = async () => {
//   await Listing.deleteMany({});
//   initData.data = initData.data.map((obj) => ({...obj, owner:"668972c9080fdcffa5520e85"}));
//   await Listing.insertMany(initData.data);
//   console.log("data was initialized");
// };

initDB();
