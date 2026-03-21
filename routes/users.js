var express = require('express');
var router = express.Router();

// Step 2: Create and initialize variables outside the callback
var vOne = 10;
var vTwo = 15;

/* GET users listing. */
router.get('/', function(req, res, next) {
  // Step 3: Subtract smaller from larger and update the larger variable
  if (vOne > vTwo) {
    vOne -= vTwo;
  } else {
    vTwo -= vOne;
  }

  // Step 4: Send the dynamic response with the current values
  res.send(`Values are: ${vOne} and ${vTwo}`);
});

module.exports = router;