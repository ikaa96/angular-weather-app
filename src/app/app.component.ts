import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from './weather.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule], // FormsModule enables ngModel for two-way binding
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Weather Forecast';
  
  // Search term for filtering cities
  searchTerm: string = '';
  
  // Temperature unit: 'C' for Celsius, 'F' for Fahrenheit
  temperatureUnit: 'C' | 'F' = 'C';
  
  // Array to store favorite city names
  favoriteCities: string[] = [];
  
  // Filter to show only favorite cities
  showFavoritesOnly: boolean = false;
  
  // Object to store notes for each city (cityName -> note)
  cityNotes: { [key: string]: string } = {};
  
  // Object to track which cities are in edit mode
  editingNotes: { [key: string]: boolean } = {};
  
  // Weather data for Novi Sad
  noviSad = {
    city: 'Novi Sad',
    temperature: 0,
    description: 'Loading...',
    isLoading: true,
    forecast: [] as any[] // Array to store 10-day forecast
  };

  // Weather data for Belgrade
  belgrade = {
    city: 'Belgrade',
    temperature: 0,
    description: 'Loading...',
    isLoading: true,
    forecast: [] as any[] // Array to store 10-day forecast
  };

  // Weather data for Nis
  nis = {
    city: 'Nis',
    temperature: 0,
    description: 'Loading...',
    isLoading: true,
    forecast: [] as any[] // Array to store 10-day forecast
  };

  // Inject the WeatherService into this component
  constructor(private weatherService: WeatherService) {}

  // This method runs when the component is loaded
  ngOnInit() {
    this.loadFavorites(); // Load favorites from localStorage
    this.loadNotes(); // Load notes from localStorage
    this.loadWeather();
  }

  // Load favorites from localStorage
  loadFavorites() {
    const saved = localStorage.getItem('favoriteCities');
    if (saved) {
      this.favoriteCities = JSON.parse(saved);
    }
  }

  // Save favorites to localStorage
  saveFavorites() {
    localStorage.setItem('favoriteCities', JSON.stringify(this.favoriteCities));
  }

  // Toggle favorite status for a city
  toggleFavorite(cityName: string) {
    const index = this.favoriteCities.indexOf(cityName);
    if (index > -1) {
      // Remove from favorites
      this.favoriteCities.splice(index, 1);
    } else {
      // Add to favorites
      this.favoriteCities.push(cityName);
    }
    this.saveFavorites(); // Save to localStorage
  }

  // Check if a city is favorited
  isFavorite(cityName: string): boolean {
    return this.favoriteCities.includes(cityName);
  }

  // Load notes from localStorage
  loadNotes() {
    const saved = localStorage.getItem('cityNotes');
    if (saved) {
      this.cityNotes = JSON.parse(saved);
    }
  }

  // Save notes to localStorage
  saveNotes() {
    localStorage.setItem('cityNotes', JSON.stringify(this.cityNotes));
  }

  // Get note for a city
  getNote(cityName: string): string {
    return this.cityNotes[cityName] || '';
  }

  // Save note for a city
  saveNote(cityName: string, note: string) {
    if (note.trim()) {
      this.cityNotes[cityName] = note.trim();
    } else {
      // Remove note if empty
      delete this.cityNotes[cityName];
    }
    this.saveNotes();
    this.editingNotes[cityName] = false;
  }

  // Delete note for a city
  deleteNote(cityName: string) {
    delete this.cityNotes[cityName];
    this.saveNotes();
    this.editingNotes[cityName] = false;
  }

  // Toggle edit mode for notes
  toggleEditNote(cityName: string) {
    this.editingNotes[cityName] = !this.editingNotes[cityName];
  }

  // Check if note is being edited
  isEditingNote(cityName: string): boolean {
    return this.editingNotes[cityName] || false;
  }

  // Check if city has a note
  hasNote(cityName: string): boolean {
    return !!this.cityNotes[cityName];
  }

  // Method to refresh weather data for all cities
  refreshWeather() {
    // Reset loading states for all cities
    this.noviSad.isLoading = true;
    this.belgrade.isLoading = true;
    this.nis.isLoading = true;
    
    // Reload weather data
    this.loadWeather();
  }

  // Method to fetch weather data for both cities
  loadWeather() {
    // Fetch Novi Sad weather
    this.weatherService.getNoviSadWeather().subscribe({
      next: (data: any) => {
        this.noviSad.temperature = Math.round(data.current_weather.temperature);
        this.noviSad.description = this.getWeatherDescription(data.current_weather.weathercode);
        // Process 10-day forecast
        this.noviSad.forecast = this.processForecastData(data);
        this.noviSad.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading Novi Sad weather:', error);
        this.noviSad.description = 'Error loading data';
        this.noviSad.isLoading = false;
      }
    });

    // Fetch Belgrade weather
    this.weatherService.getBelgradeWeather().subscribe({
      next: (data: any) => {
        this.belgrade.temperature = Math.round(data.current_weather.temperature);
        this.belgrade.description = this.getWeatherDescription(data.current_weather.weathercode);
        // Process 10-day forecast
        this.belgrade.forecast = this.processForecastData(data);
        this.belgrade.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading Belgrade weather:', error);
        this.belgrade.description = 'Error loading data';
        this.belgrade.isLoading = false;
      }
    });

    // Fetch Nis weather
    this.weatherService.getNisWeather().subscribe({
      next: (data: any) => {
        this.nis.temperature = Math.round(data.current_weather.temperature);
        this.nis.description = this.getWeatherDescription(data.current_weather.weathercode);
        // Process 10-day forecast
        this.nis.forecast = this.processForecastData(data);
        this.nis.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading Nis weather:', error);
        this.nis.description = 'Error loading data';
        this.nis.isLoading = false;
      }
    });
  }

  // Process forecast data from API response
  private processForecastData(data: any): any[] {
    const forecast: any[] = [];
    const daily = data.daily;
    
    // Loop through each day (up to 10 days)
    for (let i = 0; i < daily.time.length && i < 10; i++) {
      forecast.push({
        date: daily.time[i],
        dateFormatted: this.formatDate(daily.time[i]),
        maxTemp: Math.round(daily.temperature_2m_max[i]),
        minTemp: Math.round(daily.temperature_2m_min[i]),
        description: this.getWeatherDescription(daily.weathercode[i]),
        weatherCode: daily.weathercode[i]
      });
    }
    
    return forecast;
  }

  // Format date to readable format (e.g., "Mon, Nov 4")
  private formatDate(dateString: string): string {
    const date = new Date(dateString);
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    const day = days[date.getDay()];
    const month = months[date.getMonth()];
    const dayNum = date.getDate();
    
    return `${day}, ${month} ${dayNum}`;
  }

  // Helper method to convert weather code to description
  private getWeatherDescription(code: number): string {
    const descriptions: { [key: number]: string } = {
      0: 'Clear sky',
      1: 'Mainly clear',
      2: 'Partly cloudy',
      3: 'Overcast',
      45: 'Foggy',
      48: 'Depositing rime fog',
      51: 'Light drizzle',
      53: 'Moderate drizzle',
      55: 'Dense drizzle',
      56: 'Light freezing drizzle',
      57: 'Dense freezing drizzle',
      61: 'Slight rain',
      63: 'Moderate rain',
      65: 'Heavy rain',
      71: 'Slight snow',
      73: 'Moderate snow',
      75: 'Heavy snow',
      80: 'Slight rain showers',
      81: 'Moderate rain showers',
      82: 'Violent rain showers',
      85: 'Slight snow showers',
      86: 'Heavy snow showers',
      95: 'Thunderstorm',
      96: 'Thunderstorm with slight hail',
      99: 'Thunderstorm with heavy hail'
    };
    return descriptions[code] || 'Unknown';
  }

  // Method to check if a city should be displayed based on search filter
  shouldShowCity(cityName: string): boolean {
    // First check favorites filter
    if (this.showFavoritesOnly && !this.isFavorite(cityName)) {
      return false;
    }
    
    // Then check search filter
    // If search is empty, show all cities (respecting favorites filter)
    if (!this.searchTerm.trim()) {
      return true;
    }
    // Check if city name (case-insensitive) contains the search term
    return cityName.toLowerCase().includes(this.searchTerm.toLowerCase());
  }

  // Toggle favorites filter
  toggleFavoritesFilter() {
    this.showFavoritesOnly = !this.showFavoritesOnly;
  }

  // Toggle between Celsius and Fahrenheit
  toggleTemperatureUnit() {
    this.temperatureUnit = this.temperatureUnit === 'C' ? 'F' : 'C';
  }

  // Convert Celsius to Fahrenheit
  celsiusToFahrenheit(celsius: number): number {
    return Math.round((celsius * 9/5) + 32);
  }

  // Convert Fahrenheit to Celsius
  fahrenheitToCelsius(fahrenheit: number): number {
    return Math.round((fahrenheit - 32) * 5/9);
  }

  // Get temperature display based on current unit
  getTemperature(celsius: number): string {
    if (this.temperatureUnit === 'F') {
      return `${this.celsiusToFahrenheit(celsius)}°F`;
    }
    return `${celsius}°C`;
  }

  // Get temperature without unit symbol (for forecast items)
  getTemperatureValue(celsius: number): number {
    if (this.temperatureUnit === 'F') {
      return this.celsiusToFahrenheit(celsius);
    }
    return celsius;
  }
}

