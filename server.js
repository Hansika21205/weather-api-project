const express = require("express");
const axios = require("axios");

const app = express();

app.get("/api/weather", async (req, res) => {
  try {
    const city = req.query.city;

    if (!city) {
      return res.status(400).json({
        success: false,
        message: "City is required"
      });
    }

    const geoResponse = await axios.get(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
    );

    const location = geoResponse.data.results[0];

    const weatherResponse = await axios.get(
      `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true`
    );

    res.json({
      success: true,
      city: location.name,
      country: location.country,
      latitude: location.latitude,
      longitude: location.longitude,
      weather: weatherResponse.data.current_weather
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 5000");
});