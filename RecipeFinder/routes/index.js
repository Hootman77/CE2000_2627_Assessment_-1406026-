var express = require('express');
var router = express.Router();


const request = require('request');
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

router.get('/meal/:id', (req, res, next) => {
  const recipeId = req.params.id;
  const recipeUrl = `${apiBaseUrl}/lookup.php?i=${recipeId}`;
  request.get(recipeUrl, (error, response, body) => {
    const parsedData = JSON.parse(body)
    res.render('single-recipe', {
      parsedData: parsedData
    })
  })
})

module.exports = router;
