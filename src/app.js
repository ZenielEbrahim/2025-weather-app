const path = require('path')
const geocode =require('./utils/geocode')
const forecast = require('./utils/forecast.js')


const express = require('express')
const hbs = require('hbs')

const app = express()
const port = process.env.PORT || 4000


//Define Path for express config
const publicDirectoryPath = path.join(__dirname,'../public')
const viewsPath = path.join(__dirname, '../templates/views')
const partialsPath = path.join(__dirname, '../templates/partials')

//Set up handlebars engine and views location
app.set('view engine','hbs')
app.set('views', viewsPath)
hbs.registerPartials(partialsPath)
//Setup static directory to serve
app.use(express.static(publicDirectoryPath))

app.get('', (req, res)=>{
    res.render('index',{
        title:'Weather App HBS',
        name:'Zeniel Ebrahim'
    })
})

app.get('/about', (req, res)=>{
    res.render('about',{
        title:'About Me',
        name:'Zeniel Ebrahim'
    })
})

app.get('/help', (req,res)=>{
    res.render('help',{
        title:'Help',
        message:'How can we help you?',
        name:'Zeniel Ebrahim'
    })
})
app.get('/weather', (req, res)=>{
    if(!req.query.address){
        res.setHeader('Content-Type', 'application/json');
        return res.send({
            
            error:'Please provide an address'
        })
    }
   
    geocode(req.query.address,(error,{latitude, longitude,location}={})=>{
  if(error){
    res.setHeader('Content-Type', 'application/json');
  return res.send({error:error})
  }

  
    forecast( latitude,longitude, (error, data) => {
        if(error){
            res.setHeader('Content-Type', 'application/json');
        return  res.send({error:error})
        }
    
      res.setHeader('Content-Type', 'application/json');
    res.send({location:location, forecast:data, address:req.query.address})
  console.log(location)
  console.log( data)
})
})

})



// app.get('/products', (req, res)=>{

//     if(!req.query.search){
//        return res.send({
//             error:'You must provide a search term'
//         })
//     }


//     console.log(req.query)

//     res.send({
//     products:[]
// })
// })



app.get('/help/*splat',(req, res)=>{
  
    res.render('error',{
        errorMessage:'Help article not found'
    })
})



app.get('/*splat', (req, res) => {
    res.render('error', {
        title: '404',
        name:'Your name',
        errorMessage: 'Page not found'
    })
})



app.listen(port, ()=>{
    console.log('Server is up on port '+port )
})