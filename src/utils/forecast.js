const request = require('request')
require('dotenv').config()

const accessKey =process.env.WEATHER_API_KEY
const forecast = (latitude, longitude, callback)=>{
const url = `https://api.weatherstack.com/current?access_key=${accessKey}&query=${latitude},${longitude}&units=m`
    request({url,json:true}, (error, {body})=>{


if(error){
 callback('Unable to connect to weather service!', undefined)
}else if(body.error){
callback('Unable to find location!', undefined)
}else{
   

     const forecast = body.current
     const {temperature,feelslike} = forecast
   
    const weatherDescription = forecast.weather_descriptions[0]
    callback(undefined,`${weatherDescription}. It is currently ${temperature} degrees out. It feels like ${feelslike} degrees out.`)
}

   
  
   
})
}


module.exports = forecast
