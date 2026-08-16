var mongoose = require("mongoose");

var movieScheme = new mongoose.Schema({
name: String,
director: String,
release: String,
runtime: String
},
{
collection: "tester"
});

module.exports = mongoose.model("BilModel", movieScheme);