# 🌤️ Angular Weather Forecast App

A beautiful and interactive weather forecast application built with Angular, featuring real-time weather data for multiple cities, 10-day forecasts, favorites, personal notes, and more!

## 🌟 Features

### Weather Display
- **Current Weather**: Real-time temperature and weather conditions for each city
- **10-Day Forecast**: Extended forecast with daily max/min temperatures and weather descriptions
- **Multiple Cities**: Weather data for Novi Sad, Belgrade, and Nis

### Interactive Features
- **🔍 City Search**: Filter cities by name in real-time
- **❤️ Favorites**: Mark cities as favorites with a heart icon (saved to localStorage)
- **📝 Personal Notes**: Add, edit, and delete personal notes for each city
- **🌡️ Temperature Unit Toggle**: Switch between Celsius (°C) and Fahrenheit (°F)
- **🔄 Refresh Button**: Reload weather data on demand
- **⭐ Favorites Filter**: Show only your favorite cities

### User Experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Persistent Data**: Favorites and notes are saved locally and persist across sessions
- **Smooth Animations**: Beautiful UI transitions and hover effects
- **Modern UI**: Clean, gradient-based design with intuitive controls

## 🛠️ Technologies Used

- **Angular 17** - Modern web framework
- **TypeScript** - Type-safe JavaScript
- **Open-Meteo API** - Free weather data API (no API key required)
- **RxJS** - Reactive programming for HTTP requests
- **CSS3** - Modern styling with animations and gradients
- **localStorage** - Browser storage for user preferences

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- npm (comes with Node.js)

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/angular-weather-app.git
   cd angular-weather-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   - Navigate to: `http://localhost:4200`
   - The app will automatically reload when you change source files

## 🚀 How to Use

### Viewing Weather
- The app automatically loads weather data for all cities on startup
- Each city displays current temperature, weather description, and a 10-day forecast

### Searching Cities
- Type in the search bar to filter cities by name
- Search is case-insensitive (e.g., "beo" will find "Belgrade")

### Managing Favorites
- Click the ❤️ heart icon on any city card to add/remove it from favorites
- Click the "⭐ Favorites Only" button to show only favorite cities
- Favorites are saved automatically

### Adding Notes
- Scroll down to the "Notes" section below each city's forecast
- Click "+ Add Note" to create a personal note
- Use "Edit" to modify or "Delete" to remove notes
- Notes are saved automatically and persist after page refresh

### Changing Temperature Units
- Click the "°C / °F" toggle button in the header
- All temperatures (current and forecast) will convert instantly

### Refreshing Data
- Click the "🔄 Refresh" button to reload all weather data

## 📁 Project Structure

```
DemoApp/
├── src/
│   ├── app/
│   │   ├── app.component.ts          # Main component logic
│   │   ├── app.component.html        # Template with weather display
│   │   ├── app.component.css         # Component styles
│   │   ├── app.config.ts             # App configuration
│   │   └── weather.service.ts        # Weather API service
│   ├── index.html                    # Main HTML file
│   ├── main.ts                       # Application bootstrap
│   └── styles.css                    # Global styles
├── angular.json                       # Angular configuration
├── package.json                      # Dependencies
└── README.md                         # This file
```

## 🎯 Key Angular Concepts Demonstrated

- **Components**: Standalone components with TypeScript classes
- **Services**: Injectable services for API calls
- **Data Binding**: Two-way binding with `[(ngModel)]`
- **Event Handling**: Click events, form submissions
- **Conditional Rendering**: `*ngIf` and `*ngFor` directives
- **HTTP Client**: Fetching data from external APIs
- **State Management**: Managing application state with properties
- **localStorage**: Browser storage for persistence

## 🌐 API Information

This app uses the **Open-Meteo API** - a free, open-source weather API:
- No API key required
- Free for commercial and non-commercial use
- Documentation: https://open-meteo.com/

## 📝 License

This project is open source and available for anyone to use and modify.

## 👨‍💻 Development

### Build for Production
```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Code Structure
- **Services**: `weather.service.ts` handles all API calls
- **Components**: `app.component.ts` manages UI state and user interactions
- **Templates**: `app.component.html` uses Angular directives for dynamic rendering
- **Styles**: Component-scoped CSS with responsive design

## 🤝 Contributing

Feel free to fork this project and submit pull requests with improvements!

## 📧 Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

**Built with ❤️ using Angular** | Weather data provided by [Open-Meteo](https://open-meteo.com/)
