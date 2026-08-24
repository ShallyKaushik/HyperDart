# 🌍 Tourism Explorer Component

> **Surfaces top-rated tourist attractions, iconic landmarks, museums, and points of interest for any city worldwide with live Geoapify Places API integration, interactive maps, category filters, and curated travel guides.**

---

## ✨ Features

- 🏛️ **Comprehensive Attraction Discovery**: Automatically surfaces monuments, historic sites, fine arts museums, viewpoints, and scenic parklands.
- 🎯 **Natural Language Query Understanding**: Detects user intent and requested categories (e.g. *Landmarks in Rome*, *Museums in Paris*, *Things to do in Kyoto*).
- 📍 **Smart Geographic Resolution**: Resolves target cities to exact latitude and longitude coordinates with multi-tiered worldwide geocoding.
- ⚡ **Radius & Scope Filtering**: Dynamic proximity filter (2 km, 5 km, 10 km, 25 km) with real-time distance calculations from city center.
- 🎴 **Rich Visual Design**: High-resolution curated travel photography with category-specific deterministic image matching.
- 🗺️ **Interactive Multi-View Modes**:
  - **🎴 Discover Cards**: Detailed cards with ratings, review counts, must-visit badges, and opening details.
  - **🗺️ Interactive Map**: Pinpointed locations and coordinates with direct Google Maps direction shortcuts.
  - **🗓️ Day Itinerary Planner**: Interactive saved trip planner allowing users to curate custom day trips.
- 🛡️ **Intelligent Fallbacks & Anti-Blank State**: Robust fallback hierarchy with verified high-quality datasets for major global and Indian travel destinations.
- 🚫 **Noise Filtering**: Automatically excludes commercial lodging, restaurants, cafes, and non-tourism businesses.

---

## 🚀 Supported Queries & Triggers

### Example Queries
- `Tourist attractions in NYC`
- `Things to do in Paris`
- `Places to visit in Kyoto`
- `Landmarks in Rome`
- `Sights near Tokyo`
- `Points of interest in London`
- `Tourist attractions in Delhi`
- `Places to visit in Jaipur`

### Trigger Keywords
`'tourist attraction'`, `'tourist attractions'`, `'things to do'`, `'places to visit'`, `'landmarks'`, `'sights'`, `'points of interest'`

---

## 🛠️ Technology Stack & API

- **API**: [Geoapify Places API v2](https://api.geoapify.com/v2/places)
- **Primary Categories**: `tourism.attraction`, `tourism.sights`, `building.historic`, `heritage`, `entertainment.museum`, `leisure.park`
- **Framework**: React 19, HyperDart UI Sandbox, CSS Glassmorphism
- **Proximity Filter**: `circle:{lon},{lat},{radius}` with `limit=20`

---

## 📦 Integration

```jsx
import TourismExplorer from "./NewComponent";

export default function App() {
  return <TourismExplorer searchData={searchData} />;
}
```
