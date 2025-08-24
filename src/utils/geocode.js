const request = require('request')

const geocode = (address, callback)=>{
     const url =`https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(address)}&key=6fc77c9fc3f94387a1f020d046f4d688&limit=1`

    request({url, json:true},(error, {body}={})=>{

        if(error){
            callback('Unable to connect to location services!', undefined)
        }else if(body.results.length === 0){
            callback('Unable to find location. Try another search',undefined)
        }else{
 const {geometry, formatted}= body.results[0]

         
             const latitude = geometry.lat 
             const longitude = geometry.lng
             const location = formatted

         callback(undefined, {
            latitude,
            longitude,
            location
         })
        }
    })
}

module.exports = geocode
