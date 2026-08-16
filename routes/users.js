var express = require('express');
var router = express.Router();

var mongoose = require("mongoose");
var movieModel = require("../models/movies.js");

/* GET users listing. */
router.get('/', function(req, res, next) {
  movieModel.find().then(function(movies) {

   res.json(movies);
   });
  
  
});

module.exports = router;
