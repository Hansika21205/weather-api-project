const axios = require("axios");

const getWeather = async (req, res) => {
  try {
    const city = req.query.city;

    if (!city) {
      return res.status(400).json({
        success: false,
        message: "City is required. Example: /api/weather?city=Delhi"
      });
    }

    const geoResponse = await axios.get(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
    );

    if (!geoResponse.data.results) {
      return res.status(404).json({
        success: false,
        message: "City not found"
      });
    }

    const location = geoResponse.data.results[0];

    const weatherResponse = await axios.get(
      `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true`
    );

    return res.status(200).json({
      success: true,
      city: location.name,
      country: location.country,
      latitude: location.latitude,
      longitude: location.longitude,
      weather: weatherResponse.data.current_weather
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

module.exports = { getWeather };