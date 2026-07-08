export default async function handler(req, res) {
  const { city } = req.query;

  if (!city) {
    return res.status(400).json({ message: "City is required" });
  }

  const API_KEY = process.env.OPENWEATHER_API_KEY;
  const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";
  const url = `${BASE_URL}?q=${encodeURIComponent( city )}&appid=${API_KEY}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      return res
        .status(response.status)
        .json({ message: data.message || "City not found" });
    }

    return res.status(200).json(data);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Server error fetching weather data" });
  }
}
