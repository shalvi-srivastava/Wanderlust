const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const mongo_url = "mongodb://127.0.0.1:27017/wanderlust";
// const port = 3000;

main()
  .then(() => {
    console.log("connection success !");
  })
  .catch((err) => {
    console.log(err);
  });
async function main() {
  await mongoose.connect(mongo_url);
}

const initDb = async () => {
  await Listing.deleteMany({});
  initData.data = initData.data.map((ob) => ({
    ...ob,
    owner: "68e5ad6797bbb9833d676f52",
  }));
  await Listing.insertMany(initData.data);
  console.log("data initialized ");
};

initDb();
