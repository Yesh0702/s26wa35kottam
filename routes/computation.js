var express = require('express');
var router = express.Router();

/* GET computation page. */
router.get('/', function(req, res, next) {
    // Check if 'x' is provided in the query string, otherwise generate random
    let x = req.query.x ? parseFloat(req.query.x) : Math.random() * 100;
    
    // Apply Math.cbrt() based on the last digit of ID (5)
    let result = Math.cbrt(x);
    
    res.send(`Math.cbrt() applied to ${x} is ${result}`);
});

module.exports = router;