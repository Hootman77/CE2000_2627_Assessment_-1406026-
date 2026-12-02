var express = require('express');
var router = express.Router();


const request = require('request');
const apiBaseUrl = 'https://www.themealdb.com/api/json/v1/1';



/* GET home page. */

router.use((req, res, next) => {
  res.locals.search = '';
  next();
});

router.get('/', (req, res) => {
  const search = req.query.search || 'chicken';
  const url = `${apiBaseUrl}/search.php?s=${encodeURIComponent(search)}`;

  request.get(url, (error, response, body) => {
    const parsed = JSON.parse(body);
    res.render('index', {
      parsedData: parsed.meals || [],
      search
    });
  });
});

router.get('/meal/:id', (req, res, next) => {
  const recipeId = req.params.id;
  const recipeUrl = `${apiBaseUrl}/lookup.php?i=${encodeURIComponent(recipeId)}`;

  request.get(recipeUrl, (error, response, body) => {
    const parsed = JSON.parse(body);
    res.render('single-recipe', {
      parsedData: parsed.meals ? parsed.meals[0] : null
    });
  });
});

module.exports = router;
