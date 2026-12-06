# Weather App

A small, responsive weather app built with plain HTML, CSS and JavaScript. Search for a city and see its current temperature, country, coordinates and local time. The interface uses a glassmorphism design.

Weather data comes from [Open-Meteo](https://open-meteo.com/), which is free and needs no API key.

## Features

- Search any city by name
- Current temperature with a one-click °C / °F toggle
- Country, latitude/longitude and the city's local time
- Press Enter or click Search
- Friendly messages for empty input, unknown cities and network errors
- Two responsive layouts:
  - **Desktop and laptop (1024px and up):** search column, temperature card and location card side by side
  - **Mobile and tablet (below 1024px):** search on top, then a single card with everything stacked
- Glassmorphism styling: frosted panels, blurred backgrounds and soft borders over a gradient

## Project structure

```
weather-app/
├── index.html   # page structure
├── style.css    # glassmorphism styling and responsive layouts
├── script.js    # API requests and UI updates
└── README.md
```

## Getting started

No build step or dependencies are required.

1. Download or clone the project.
2. Open `index.html` in a browser.
3. Type a city name and click **Search**.

An internet connection is needed to reach the Open-Meteo APIs.

## How it works

Each search makes two requests:

1. **Geocoding:** `geocoding-api.open-meteo.com/v1/search` turns the city name into coordinates, country and name.
2. **Forecast:** `api.open-meteo.com/v1/forecast` returns the current temperature (`temperature_2m`) for those coordinates. The `timezone=auto` option makes the returned time the city's local time.

The temperature is stored in Celsius. The convert button calculates Fahrenheit locally (`C × 9/5 + 32`), so toggling needs no extra request.

### Main functions in `script.js`

| Function | Purpose |
| --- | --- |
| `GetData()` | Runs when you search: validates input, then calls the steps below in order |
| `getCoordinates(city)` | Looks up the city and returns the best match |
| `getWeather(location)` | Fetches the current temperature and local time |
| `displayWeather(location, weather)` | Fills the cards with the results |
| `ConvertTemp()` | Toggles between °C and °F |
| `setStatus(message)` | Resets the cards and shows a message such as "City not found" |

## Customizing

All colors and glass settings are CSS variables at the top of `style.css`:

```css
:root {
    --background-color: #0B132B;
    --Primary: #3A86FF;
    --Accent: #4CC9F0;
    --glass-bg: rgba(255, 255, 255, 0.08);
    --glass-border: rgba(255, 255, 255, 0.2);
}
```

- **Frostier or clearer glass:** change the `blur()` values on `backdrop-filter`, or the alpha values of the `--glass-*` variables.
- **Layout breakpoint:** the desktop layout starts at `min-width: 1024px`. Change that value in `style.css` to switch layouts earlier or later.
- **Default unit:** to start in Fahrenheit, add `&temperature_unit=fahrenheit` to the forecast URL and adjust `renderTemp()`.

## Browser support

Works in current versions of Chrome, Edge, Firefox and Safari. The glass effect uses `backdrop-filter`, and the `-webkit-` prefixed version is included for Safari. In browsers without support, the panels still display, just without the blur.

## Credits

- Weather and geocoding data: [Open-Meteo](https://open-meteo.com/)
