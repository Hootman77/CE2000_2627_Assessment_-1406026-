var express = require('express');
var router = express.Router();


const request = require('request');
const APIkey = '1fb720b97cc13e580c2c35e1138f90f8';
const apiBaseUrl = 'https://www.themealdb.com/api/json/v1/1';
const imageBaseUrl = 'http://image.tmdb.org/t/p/w300'

router.use((req, res, next) => {
  res.locals.imageBaseUrl = imageBaseUrl;
  next();
})

/* GET home page. */
router.get('/', function(req, res, next) {
  const url = `${apiBaseUrl}/search.php?s=chicken`;

  request.get(url, (error, response, body) => {
    const parsedData = JSON.parse(body);
    res.render('index', {
      meals: parsedData.meals
    });
  });
});

module.exports = router;
