const request = require('request')

const api_key1 = '6fc77c9fc3f94387a1f020d046f4d688'


const forecast = (latitude, longitude, callback)=>{
const url = `https://api.weatherstack.com/current?access_key=5aad079e244e754d0160a7faa68d8c95&query=${latitude},${longitude}&units=m`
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
