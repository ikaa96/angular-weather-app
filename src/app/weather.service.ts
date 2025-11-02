import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Interface to define the structure of weather data
export interface WeatherData {
  city: string;
  temperature: number;
  description: string;
  humidity?: number;
  windSpeed?: number;
}

@Injectable({
  providedIn: 'root' // Makes this service available throughout the app
})
export class WeatherService {
  
  constructor(private http: HttpClient) { }

  // Fetch 10-day forecast for Novi Sad
  getNoviSadWeather(): Observable<any> {
    // Using Open-Meteo API (free, no API key needed)
    // forecast_days=10 gives us 10 days of forecast
    // daily=temperature_2m_max,temperature_2m_min,weathercode gives us daily data
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=45.2671&longitude=19.8335&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&forecast_days=10&timezone=Europe%2FBelgrade';
    return this.http.get(url);
  }

  // Fetch 10-day forecast for Belgrade
  getBelgradeWeather(): Observable<any> {
    // Using Open-Meteo API (free, no API key needed)
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=44.7866&longitude=20.4489&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&forecast_days=10&timezone=Europe%2FBelgrade';
    return this.http.get(url);
  }

  // Fetch 10-day forecast for Nis
  getNisWeather(): Observable<any> {
    // Using Open-Meteo API (free, no API key needed)
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=43.3209&longitude=21.8958&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&forecast_days=10&timezone=Europe%2FBelgrade';
    return this.http.get(url);
  }
}

