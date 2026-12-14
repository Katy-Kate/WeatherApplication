const express = require('express');
const hbs = require("hbs");
const fs = require('fs');

let app = express();
app.set('view engine', 'hbs');

app.use(express.static('public'));

hbs.registerPartials(__dirname + '/views/partials');
hbs.registerHelper('ifEq', function (arg1, arg2, options) {
  return (arg1 === arg2) ? options.fn(this) : options.inverse(this);
});

app.get('/',(req,res)=>{
    res.render('index.hbs');
});


app.get('/weather{/:city}',(req,res)=>{
  const citiesRawData = fs.readFileSync(__dirname +  '/views/data/cities.json', 'utf-8');
  const cities= JSON.parse(citiesRawData);
  const activeCityName = req.params.city || req.query.city || cities[0].slug;

  const activeCityData = cities.find(city => 
    city.slug === activeCityName
);


    res.render('weather.hbs',{
        cities,
        activeCity: activeCityData 
    });
});


app.get('/login',(req,res)=>{
    res.send('There is a Login page');
});

app.listen(3000, ()=>{
    console.log('App 1 listening on port 300')
});
