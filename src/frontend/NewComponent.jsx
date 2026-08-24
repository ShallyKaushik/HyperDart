import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";

// =========================================================================
// 1. COMPREHENSIVE WORLDWIDE CITY DIRECTORY & GEOLOCATIONS (50+ Cities)
// =========================================================================
const WORLD_CITIES_GEO = {
  // India
  "kolkata": { name: "Kolkata", country: "India", lat: 22.5726, lon: 88.3639, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "calcutta": { name: "Kolkata", country: "India", lat: 22.5726, lon: 88.3639, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "delhi": { name: "Delhi", country: "India", lat: 28.6139, lon: 77.2090, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "new delhi": { name: "Delhi", country: "India", lat: 28.6139, lon: 77.2090, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "mumbai": { name: "Mumbai", country: "India", lat: 19.0760, lon: 72.8777, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "bombay": { name: "Mumbai", country: "India", lat: 19.0760, lon: 72.8777, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "bengaluru": { name: "Bengaluru", country: "India", lat: 12.9716, lon: 77.5946, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "bangalore": { name: "Bengaluru", country: "India", lat: 12.9716, lon: 77.5946, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "jaipur": { name: "Jaipur", country: "India", lat: 26.9124, lon: 75.7873, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "agra": { name: "Agra", country: "India", lat: 27.1767, lon: 78.0081, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "chennai": { name: "Chennai", country: "India", lat: 13.0827, lon: 80.2707, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "hyderabad": { name: "Hyderabad", country: "India", lat: 17.3850, lon: 78.4867, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "ahmedabad": { name: "Ahmedabad", country: "India", lat: 23.0225, lon: 72.5714, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "pune": { name: "Pune", country: "India", lat: 18.5204, lon: 73.8567, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "varanasi": { name: "Varanasi", country: "India", lat: 25.3176, lon: 82.9739, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "goa": { name: "Goa", country: "India", lat: 15.2993, lon: 74.1240, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "kochi": { name: "Kochi", country: "India", lat: 9.9312, lon: 76.2673, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "amritsar": { name: "Amritsar", country: "India", lat: 31.6340, lon: 74.8723, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "lucknow": { name: "Lucknow", country: "India", lat: 26.8467, lon: 80.9462, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "udaipur": { name: "Udaipur", country: "India", lat: 24.5854, lon: 73.7125, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "ajmer": { name: "Ajmer", country: "India", lat: 26.4499, lon: 74.6399, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "ajmer sharif": { name: "Ajmer", country: "India", lat: 26.4499, lon: 74.6399, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "pushkar": { name: "Pushkar", country: "India", lat: 26.4900, lon: 74.5509, tz: "Asia/Kolkata", flag: "🇮🇳" },

  "rome": { name: "Rome", country: "Italy", lat: 41.9028, lon: 12.4964, tz: "Europe/Rome", flag: "🇮🇹" },
  "paris": { name: "Paris", country: "France", lat: 48.8566, lon: 2.3522, tz: "Europe/Paris", flag: "🇫🇷" },
  "london": { name: "London", country: "United Kingdom", lat: 51.5074, lon: -0.1278, tz: "Europe/London", flag: "🇬🇧" },
  "tokyo": { name: "Tokyo", country: "Japan", lat: 35.6762, lon: 139.6503, tz: "Asia/Tokyo", flag: "🇯🇵" },
  "kyoto": { name: "Kyoto", country: "Japan", lat: 35.0116, lon: 135.7681, tz: "Asia/Tokyo", flag: "🇯🇵" },
  "new york city": { name: "New York City", country: "United States", lat: 40.71427, lon: -74.00597, tz: "America/New_York", flag: "🇺🇸" },
  "new york": { name: "New York City", country: "United States", lat: 40.71427, lon: -74.00597, tz: "America/New_York", flag: "🇺🇸" },
  "nyc": { name: "New York City", country: "United States", lat: 40.71427, lon: -74.00597, tz: "America/New_York", flag: "🇺🇸" },
  "dubai": { name: "Dubai", country: "United Arab Emirates", lat: 25.2048, lon: 55.2708, tz: "Asia/Dubai", flag: "🇦🇪" },
  "singapore": { name: "Singapore", country: "Singapore", lat: 1.3521, lon: 103.8198, tz: "Asia/Singapore", flag: "🇸🇬" },
  "sydney": { name: "Sydney", country: "Australia", lat: -33.8688, lon: 151.2093, tz: "Australia/Sydney", flag: "🇦🇺" },
  "berlin": { name: "Berlin", country: "Germany", lat: 52.5200, lon: 13.4050, tz: "Europe/Berlin", flag: "🇩🇪" },
  "barcelona": { name: "Barcelona", country: "Spain", lat: 41.3851, lon: 2.1734, tz: "Europe/Madrid", flag: "🇪🇸" },
  "amsterdam": { name: "Amsterdam", country: "Netherlands", lat: 52.3676, lon: 4.9041, tz: "Europe/Amsterdam", flag: "🇳🇱" },
  "venice": { name: "Venice", country: "Italy", lat: 45.4408, lon: 12.3155, tz: "Europe/Rome", flag: "🇮🇹" },
  "florence": { name: "Florence", country: "Italy", lat: 43.7696, lon: 11.2558, tz: "Europe/Rome", flag: "🇮🇹" },
  "vienna": { name: "Vienna", country: "Austria", lat: 48.2082, lon: 16.3738, tz: "Europe/Vienna", flag: "🇦🇹" },
  "prague": { name: "Prague", country: "Czech Republic", lat: 50.0755, lon: 14.4378, tz: "Europe/Prague", flag: "🇨🇿" },
  "cairo": { name: "Cairo", country: "Egypt", lat: 30.0444, lon: 31.2357, tz: "Africa/Cairo", flag: "🇪🇬" },
  "bangkok": { name: "Bangkok", country: "Thailand", lat: 13.7563, lon: 100.5018, tz: "Asia/Bangkok", flag: "🇹🇭" },
  "san francisco": { name: "San Francisco", country: "United States", lat: 37.7749, lon: -122.4194, tz: "America/Los_Angeles", flag: "🇺🇸" },
  "los angeles": { name: "Los Angeles", country: "United States", lat: 34.0522, lon: -118.2437, tz: "America/Los_Angeles", flag: "🇺🇸" },
  "chicago": { name: "Chicago", country: "United States", lat: 41.8781, lon: -87.6298, tz: "America/Chicago", flag: "🇺🇸" },
  "toronto": { name: "Toronto", country: "Canada", lat: 43.6532, lon: -79.3832, tz: "America/Toronto", flag: "🇨🇦" }
};

const CITY_IMAGE_HEROES = {
  "Rome": "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80",
  "Kolkata": "https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=1200&q=80",
  "Delhi": "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80",
  "New York City": "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80",
  "Paris": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
  "London": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80",
  "Tokyo": "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80",
  "Kyoto": "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
  "Mumbai": "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80",
  "Jaipur": "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
  "Agra": "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80",
  "Varanasi": "https://images.unsplash.com/photo-1561361058-c24e01c84f16?auto=format&fit=crop&w=1200&q=80",
  "Dubai": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
  "Singapore": "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80",
  "Barcelona": "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?auto=format&fit=crop&w=1200&q=80",
  "default": "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80"
};

// Large pools of unique images per category — each place gets a different photo via name hash
const CATEGORY_IMAGE_POOLS = {
  museum: [
    "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1531572753322-ad063cecc140?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1561714200-871f8eddb4c2?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1460574283810-2aab119d8511?auto=format&fit=crop&w=600&q=80"
  ],
  landmark: [
    "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1525874684015-58379d421a52?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80"
  ],
  historic: [
    "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1542820229-081e0c12af0b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1598324789736-4861f89564a0?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1569152811536-fb47aced8409?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1562979314-bee7453e911c?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1608037521244-f1c6a72b4b5b?auto=format&fit=crop&w=600&q=80"
  ],
  park: [
    "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1504276048855-f3d60e69632f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?auto=format&fit=crop&w=600&q=80"
  ],
  viewpoint: [
    "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1561714200-871f8eddb4c2?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1445510861639-5651173bc5d5?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=600&q=80"
  ],
  default: [
    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1530521954074-e64f4810b5d0?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1500835556837-99ac94a94552?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1504150558240-0b4fd8946624?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1534008757030-27299c4371b6?auto=format&fit=crop&w=600&q=80"
  ]
};

// Specific iconic landmark & attraction image dictionary
const SPECIFIC_ATTRACTION_IMAGES = {
  "eiffel": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80",
  "louvre": "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=600&q=80",
  "notre": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80",
  "arc de triomphe": "https://images.unsplash.com/photo-1509299349698-dd22323b5963?auto=format&fit=crop&w=600&q=80",
  "sacre coeur": "https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=600&q=80",
  "versailles": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
  "statue of liberty": "https://images.unsplash.com/photo-1605130284535-11dd9eedc58a?auto=format&fit=crop&w=600&q=80",
  "empire state": "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=600&q=80",
  "central park": "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80",
  "times square": "https://images.unsplash.com/photo-1508997449629-303059a039c0?auto=format&fit=crop&w=600&q=80",
  "brooklyn bridge": "https://images.unsplash.com/photo-1518235506717-e1ed3306a89b?auto=format&fit=crop&w=600&q=80",
  "metropolitan museum": "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80",
  "high line": "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=600&q=80",
  "one world trade": "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=600&q=80",
  "colosseum": "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80",
  "trevi": "https://images.unsplash.com/photo-1525874684015-58379d421a52?auto=format&fit=crop&w=600&q=80",
  "pantheon": "https://images.unsplash.com/photo-1542820229-081e0c12af0b?auto=format&fit=crop&w=600&q=80",
  "vatican": "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80",
  "sistine": "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80",
  "roman forum": "https://images.unsplash.com/photo-1531572753322-ad063cecc140?auto=format&fit=crop&w=600&q=80",
  "fushimi": "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
  "kinkaku": "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
  "golden pavilion": "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
  "kiyomizu": "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
  "arashiyama": "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80",
  "bamboo": "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80",
  "gion": "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
  "nijo": "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80",
  "senso-ji": "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
  "skytree": "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
  "shibuya": "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
  "meiji": "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80",
  "big ben": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80",
  "tower bridge": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80",
  "buckingham": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80",
  "westminster": "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80",
  "taj mahal": "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80",
  "hawa mahal": "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80",
  "amber fort": "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80",
  "amer fort": "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80",
  "city palace": "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80",
  "gateway of india": "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=80",
  "india gate": "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=80",
  "qutub minar": "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80",
  "red fort": "https://images.unsplash.com/photo-1598324789736-4861f89564a0?auto=format&fit=crop&w=600&q=80",
  "victoria memorial": "https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=600&q=80",
  "dargah": "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80",
  "burj khalifa": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80",
  "marina bay": "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=600&q=80",
  "sagrada": "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?auto=format&fit=crop&w=600&q=80"
};

// Simple string hash — converts place name into a stable number for deterministic image picking
function strHash(str = "") {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

// Curated Fallbacks for Major Global Cities with Strict Category Tags
const VERIFIED_CITY_DATA = {
  "Rome": [
    {
      type: "Feature",
      properties: {
        name: "Colosseum (Flavian Amphitheatre)",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Rome",
        formatted: "Piazza del Colosseo, 1, 00184 Roma",
        description: "Monumental ancient Roman amphitheater completed in 80 AD, the greatest surviving architectural marvel of the classical Roman Empire.",
        lon: 12.4922,
        lat: 41.8902,
        rating: 4.9,
        reviews: "188k",
        tag: "Ancient World Wonder",
        categoryType: "landmark",
        mustSee: true,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [12.4922, 41.8902] }
    },
    {
      type: "Feature",
      properties: {
        name: "Trevi Fountain (Fontana di Trevi)",
        categories: ["tourism.sights", "heritage", "tourism.attraction"],
        city: "Rome",
        formatted: "Piazza di Trevi, 00187 Roma",
        description: "World-famous 18th-century Baroque fountain where legend holds that tossing a coin ensures your return to the Eternal City.",
        lon: 12.4833,
        lat: 41.9009,
        rating: 4.8,
        reviews: "142k",
        tag: "Baroque Masterpiece",
        categoryType: "landmark",
        mustSee: true,
        duration: "30–60 min",
        image: "https://images.unsplash.com/photo-1525874684015-58379d421a52?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [12.4833, 41.9009] }
    },
    {
      type: "Feature",
      properties: {
        name: "Pantheon",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Rome",
        formatted: "Piazza della Rotonda, 00186 Roma",
        description: "Remarkably preserved ancient Roman temple with the world's largest unreinforced concrete dome and central open oculus.",
        lon: 12.4769,
        lat: 41.8986,
        rating: 4.9,
        reviews: "116k",
        tag: "Ancient Roman Temple",
        categoryType: "historic",
        mustSee: true,
        duration: "1–1.5 hrs",
        image: "https://images.unsplash.com/photo-1542820229-081e0c12af0b?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [12.4769, 41.8986] }
    },
    {
      type: "Feature",
      properties: {
        name: "Vatican Museums & Sistine Chapel",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Rome",
        formatted: "Viale Vaticano, 00165 Roma",
        description: "Immense papacy art collections featuring classical Roman sculptures and Michelangelo's legendary ceiling in the Sistine Chapel.",
        lon: 12.4534,
        lat: 41.9067,
        rating: 4.9,
        reviews: "152k",
        tag: "Fine Arts Museum",
        categoryType: "museum",
        mustSee: true,
        duration: "3–4 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [12.4534, 41.9067] }
    },
    {
      type: "Feature",
      properties: {
        name: "Capitoline Museums",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Rome",
        formatted: "Piazza del Campidoglio, 1, 00186 Roma",
        description: "World's oldest public museum complex containing exquisite collections of ancient Roman bronze statues, mosaics, and Renaissance paintings.",
        lon: 12.4828,
        lat: 41.8931,
        rating: 4.8,
        reviews: "38k",
        tag: "Ancient Art Museum",
        categoryType: "museum",
        mustSee: false,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [12.4828, 41.8931] }
    },
    {
      type: "Feature",
      properties: {
        name: "Roman Forum & Palatine Hill",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Rome",
        formatted: "Via della Salara Vecchia, 5/6, 00186 Roma",
        description: "Sprawling archaeological heart of ancient Rome, featuring ruins of ancient temples, triumphal arches, and imperial basilicas.",
        lon: 12.4853,
        lat: 41.8925,
        rating: 4.8,
        reviews: "86k",
        tag: "Imperial Archaeological Ruins",
        categoryType: "historic",
        mustSee: true,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1531572753322-ad063cecc140?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [12.4853, 41.8925] }
    },
    {
      type: "Feature",
      properties: {
        name: "Villa Borghese Gardens",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Rome",
        formatted: "Piazzale Napoleone I, 00197 Roma",
        description: "Lush 197-acre English-style landscaped park with serene lakes, shaded promenades, and the scenic Pincio Terrace overlooking Rome.",
        lon: 12.4863,
        lat: 41.9134,
        rating: 4.7,
        reviews: "64k",
        tag: "Scenic Landscape Parkland",
        categoryType: "viewpoint",
        mustSee: false,
        duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [12.4863, 41.9134] }
    }
  ],

  "Kolkata": [
    {
      type: "Feature",
      properties: {
        name: "Victoria Memorial",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Kolkata",
        formatted: "Victoria Memorial Hall, 1, Queens Way, Maidan, Kolkata, West Bengal 700071",
        description: "Opulent white Makrana marble palace and museum built between 1906 and 1921, surrounded by 64 acres of lush landscaped gardens.",
        lon: 88.3426,
        lat: 22.5448,
        rating: 4.8,
        reviews: "92k",
        tag: "Grand White Marble Palace",
        categoryType: "landmark",
        mustSee: true,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [88.3426, 22.5448] }
    },
    {
      type: "Feature",
      properties: {
        name: "Howrah Bridge (Rabindra Setu)",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Kolkata",
        formatted: "Howrah Bridge, Kolkata, West Bengal 700001",
        description: "Iconic 1943 balanced cantilever suspension bridge over the Hooghly River, one of the busiest engineering marvels in the world.",
        lon: 88.3468,
        lat: 22.5851,
        rating: 4.8,
        reviews: "78k",
        tag: "Iconic Cantilever Bridge",
        categoryType: "landmark",
        mustSee: true,
        duration: "1 hr",
        image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [88.3468, 22.5851] }
    },
    {
      type: "Feature",
      properties: {
        name: "Indian Museum",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Kolkata",
        formatted: "27, Jawaharlal Nehru Rd, Park Street area, Kolkata, West Bengal 700016",
        description: "The ninth oldest museum in the world and largest museum in India, housing rare collections of antiques, armors, fossils, and Egyptian mummies.",
        lon: 88.3512,
        lat: 22.5579,
        rating: 4.7,
        reviews: "46k",
        tag: "National Heritage Museum",
        categoryType: "museum",
        mustSee: true,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [88.3512, 22.5579] }
    },
    {
      type: "Feature",
      properties: {
        name: "Dakshineswar Kali Temple",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Kolkata",
        formatted: "Dakshineswar, Kolkata, West Bengal 700076",
        description: "Historic 1855 Navaratna Hindu temple located along the Hooghly River, closely associated with the mystic saint Ramakrishna Paramahamsa.",
        lon: 88.3576,
        lat: 22.6548,
        rating: 4.9,
        reviews: "84k",
        tag: "Historic River Temple",
        categoryType: "historic",
        mustSee: true,
        duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [88.3576, 22.6548] }
    },
    {
      type: "Feature",
      properties: {
        name: "Marble Palace Kolkata",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Kolkata",
        formatted: "46, Muktaram Babu St, Jorasanko, Kolkata, West Bengal 700007",
        description: "Exquisite 1835 neoclassical mansion featuring grand Italian marble walls, Western sculptures, and paintings by Rubens and Sir Joshua Reynolds.",
        lon: 88.3592,
        lat: 22.5824,
        rating: 4.6,
        reviews: "18k",
        tag: "Neoclassical Art Mansion",
        categoryType: "museum",
        mustSee: false,
        duration: "1.5 hrs",
        image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [88.3592, 22.5824] }
    },
    {
      type: "Feature",
      properties: {
        name: "Princep Ghat",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Kolkata",
        formatted: "Strand Rd, Vidyasagar Setu, Kolkata, West Bengal 700021",
        description: "Romantic 1841 Greek and Gothic Palladian porch along the riverbank offering scenic wooden boat rides beneath the Vidyasagar Setu.",
        lon: 88.3323,
        lat: 22.5542,
        rating: 4.7,
        reviews: "52k",
        tag: "Riverside Heritage Promenade",
        categoryType: "viewpoint",
        mustSee: false,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [88.3323, 22.5542] }
    },
    {
      type: "Feature",
      properties: {
        name: "Eco Park (Prakriti Tirtha)",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Kolkata",
        formatted: "Major Arterial Road, Action Area II, New Town, Kolkata, West Bengal 700156",
        description: "India's largest urban park covering 480 acres, featuring a 104-acre water body, 7 Wonders of the World replicas, and butterfly gardens.",
        lon: 88.4654,
        lat: 22.6025,
        rating: 4.8,
        reviews: "68k",
        tag: "Grand Eco Parkland",
        categoryType: "viewpoint",
        mustSee: false,
        duration: "3–4 hrs",
        image: "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [88.4654, 22.6025] }
    }
  ],

  "Delhi": [
    {
      type: "Feature",
      properties: {
        name: "India Gate",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Delhi",
        formatted: "Rajpath, India Gate, New Delhi, Delhi 110001",
        description: "Prominent 42-meter-tall war memorial archway standing on the Rajpath ceremonial boulevard, surrounded by lush lawns and fountains.",
        lon: 77.2295,
        lat: 28.6129,
        rating: 4.8,
        reviews: "142k",
        tag: "War Memorial Arch",
        categoryType: "landmark",
        mustSee: true,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [77.2295, 28.6129] }
    },
    {
      type: "Feature",
      properties: {
        name: "National Museum, New Delhi",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Delhi",
        formatted: "Janpath, Connaught Place, New Delhi, Delhi 110001",
        description: "India's premier museum holding over 200,000 works of art spanning Harappan civilization relics, bronze statues, and ancient manuscripts.",
        lon: 77.2193,
        lat: 28.6118,
        rating: 4.8,
        reviews: "26k",
        tag: "Fine Arts Museum",
        categoryType: "museum",
        mustSee: true,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [77.2193, 28.6118] }
    },
    {
      type: "Feature",
      properties: {
        name: "National Gallery of Modern Art (NGMA)",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Delhi",
        formatted: "Jaipur House, Shershah Rd, Near India Gate, New Delhi, Delhi 110003",
        description: "Premier art gallery housed in the former palace of the Maharaja of Jaipur, featuring masterpieces of modern Indian art.",
        lon: 77.2346,
        lat: 28.6105,
        rating: 4.7,
        reviews: "18k",
        tag: "Modern Art Museum",
        categoryType: "museum",
        mustSee: false,
        duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [77.2346, 28.6105] }
    },
    {
      type: "Feature",
      properties: {
        name: "Qutub Minar Complex",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Delhi",
        formatted: "Seth Sarai, Mehrauli, New Delhi, Delhi 110030",
        description: "Towering 72.5-meter UNESCO World Heritage minaret built of red sandstone in 1192, featuring intricate Qur'anic carvings.",
        lon: 77.1855,
        lat: 28.5244,
        rating: 4.9,
        reviews: "98k",
        tag: "UNESCO World Heritage",
        categoryType: "historic",
        mustSee: true,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [77.1855, 28.5244] }
    },
    {
      type: "Feature",
      properties: {
        name: "Red Fort (Lal Qila)",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Delhi",
        formatted: "Netaji Subhash Marg, Lal Qila, Chandni Chowk, New Delhi, Delhi 110006",
        description: "Historic 17th-century Mughal red sandstone fortress and seat of the Mughal Emperors, home to magnificent royal halls and museums.",
        lon: 77.2410,
        lat: 28.6562,
        rating: 4.8,
        reviews: "115k",
        tag: "Mughal Fortress",
        categoryType: "historic",
        mustSee: true,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1598324789736-4861f89564a0?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [77.2410, 28.6562] }
    },
    {
      type: "Feature",
      properties: {
        name: "Humayun's Tomb",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Delhi",
        formatted: "Mathura Road, Nizamuddin East, New Delhi, Delhi 110013",
        description: "Magnificent UNESCO World Heritage 16th-century Persian garden tomb of Mughal Emperor Humayun, architectural precursor to the Taj Mahal.",
        lon: 77.2507,
        lat: 28.5933,
        rating: 4.9,
        reviews: "68k",
        tag: "UNESCO Heritage Tomb",
        categoryType: "historic",
        mustSee: true,
        duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1585136917192-e4235e985856?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [77.2507, 28.5933] }
    },
    {
      type: "Feature",
      properties: {
        name: "Lotus Temple (Bahá'í House of Worship)",
        categories: ["tourism.sights", "tourism.attraction"],
        city: "Delhi",
        formatted: "Lotus Temple Rd, Bahapur, Kalkaji, New Delhi, Delhi 110019",
        description: "Breathtaking lotus petal-shaped white marble Bahá'í temple renowned for its striking modern architecture and tranquil ambiance.",
        lon: 77.2588,
        lat: 28.5535,
        rating: 4.7,
        reviews: "82k",
        tag: "Modern Architectural Marvel",
        categoryType: "landmark",
        mustSee: false,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1592635196078-9fdc757f27f4?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [77.2588, 28.5535] }
    },
    {
      type: "Feature",
      properties: {
        name: "Lodhi Garden",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Delhi",
        formatted: "Lodhi Rd, Lodhi Gardens, Lodhi Estate, New Delhi, Delhi 110003",
        description: "Serene 90-acre heritage city park containing 15th-century Sayyid and Lodi dynasty tombs surrounded by landscaped lawns.",
        lon: 77.2197,
        lat: 28.5931,
        rating: 4.8,
        reviews: "45k",
        tag: "Heritage Botanical Garden",
        categoryType: "viewpoint",
        mustSee: false,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [77.2197, 28.5931] }
    }
  ],

  "New York City": [
    {
      type: "Feature",
      properties: {
        name: "Empire State Building",
        categories: ["tourism.sights", "building.historic", "heritage"],
        city: "New York",
        formatted: "350 5th Ave, New York, NY 10118",
        description: "Iconic 102-story Art Deco skyscraper in Midtown Manhattan offering open-air 360° observatory views across NYC.",
        lon: -73.9857,
        lat: 40.7484,
        rating: 4.8,
        reviews: "32.4k",
        tag: "Iconic Skyscraper",
        categoryType: "landmark",
        mustSee: true,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-73.9857, 40.7484] }
    },
    {
      type: "Feature",
      properties: {
        name: "Statue of Liberty & Ellis Island",
        categories: ["tourism.sights", "heritage", "tourism.attraction"],
        city: "New York",
        formatted: "New York Harbor, New York, NY 10004",
        description: "Colossal neoclassical sculpture on Liberty Island gifted by France in 1886, a universal symbol of freedom and democracy.",
        lon: -74.0445,
        lat: 40.6892,
        rating: 4.9,
        reviews: "88.5k",
        tag: "National Monument",
        categoryType: "landmark",
        mustSee: true,
        duration: "3–4 hrs",
        image: "https://images.unsplash.com/photo-1605130284535-11dd9eedc58a?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-74.0445, 40.6892] }
    },
    {
      type: "Feature",
      properties: {
        name: "The Metropolitan Museum of Art",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "New York",
        formatted: "1000 5th Ave, New York, NY 10028",
        description: "One of the world's premier art institutions, showcasing over two million works spanning 5,000 years of human culture.",
        lon: -73.9632,
        lat: 40.7794,
        rating: 4.9,
        reviews: "54.2k",
        tag: "Fine Arts Museum",
        categoryType: "museum",
        mustSee: true,
        duration: "3–5 hrs",
        image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-73.9632, 40.7794] }
    },
    {
      type: "Feature",
      properties: {
        name: "Brooklyn Bridge",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "New York",
        formatted: "Brooklyn Bridge, New York, NY 10038",
        description: "Historic 1883 hybrid cable-stayed suspension bridge connecting Manhattan and Brooklyn with iconic neo-Gothic stone towers.",
        lon: -73.9969,
        lat: 40.7061,
        rating: 4.8,
        reviews: "94.1k",
        tag: "Historic Suspension Bridge",
        categoryType: "landmark",
        mustSee: true,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1518235506717-e1ed3306a89b?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-73.9969, 40.7061] }
    },
    {
      type: "Feature",
      properties: {
        name: "Central Park Belvedere Castle",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "New York",
        formatted: "Central Park, New York, NY 10024",
        description: "Charming 1869 Gothic stone folly situated atop Vista Rock, offering sweeping views of the Turtle Pond and Great Lawn.",
        lon: -73.9696,
        lat: 40.7796,
        rating: 4.7,
        reviews: "18.9k",
        tag: "Scenic Parkland",
        categoryType: "viewpoint",
        mustSee: false,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-73.9696, 40.7796] }
    },
    {
      type: "Feature",
      properties: {
        name: "Times Square & Broadway",
        categories: ["tourism.sights", "tourism.attraction"],
        city: "New York",
        formatted: "Manhattan, NY 10036",
        description: "Major commercial intersection, tourist destination, and entertainment center known for bright digital billboards and Broadway theaters.",
        lon: -73.9855,
        lat: 40.7580,
        rating: 4.8,
        reviews: "112k",
        tag: "Entertainment District",
        categoryType: "landmark",
        mustSee: true,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1508997449629-303059a039c0?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-73.9855, 40.7580] }
    }
  ],

  "Paris": [
    {
      type: "Feature",
      properties: {
        name: "Eiffel Tower",
        categories: ["tourism.sights", "heritage", "tourism.attraction"],
        city: "Paris",
        formatted: "Champ de Mars, 5 Av. Anatole France, 75007 Paris",
        description: "World-famous 330-meter wrought-iron lattice tower built for the 1889 Exposition Universelle, offering sweeping views over Paris.",
        lon: 2.2945, lat: 48.8584, rating: 4.9, reviews: "128k",
        tag: "World Wonder", categoryType: "landmark", mustSee: true, duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [2.2945, 48.8584] }
    },
    {
      type: "Feature",
      properties: {
        name: "Louvre Museum",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Paris",
        formatted: "Rue de Rivoli, 75001 Paris",
        description: "World's largest and most visited museum, housing over 35,000 works including the Mona Lisa, Venus de Milo, and Winged Victory.",
        lon: 2.3376, lat: 48.8606, rating: 4.9, reviews: "96.5k",
        tag: "Fine Arts Museum", categoryType: "museum", mustSee: true, duration: "4–6 hrs",
        image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [2.3376, 48.8606] }
    },
    {
      type: "Feature",
      properties: {
        name: "Notre-Dame Cathedral",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Paris",
        formatted: "6 Parvis Notre-Dame - Pl. Jean-Paul II, 75004 Paris",
        description: "Magnificent 12th-century French Gothic cathedral on Île de la Cité, famous for its flying buttresses, rose windows, and gargoyles.",
        lon: 2.3499, lat: 48.8530, rating: 4.8, reviews: "108k",
        tag: "Gothic Cathedral", categoryType: "historic", mustSee: true, duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [2.3499, 48.8530] }
    },
    {
      type: "Feature",
      properties: {
        name: "Musée d'Orsay",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Paris",
        formatted: "1 Rue de la Légion d'Honneur, 75007 Paris",
        description: "Stunning museum inside a converted Beaux-Arts railway station featuring the world's largest Impressionist collection with Monet, Renoir, and Van Gogh.",
        lon: 2.3265, lat: 48.8600, rating: 4.9, reviews: "62k",
        tag: "Impressionist Museum", categoryType: "museum", mustSee: true, duration: "3–4 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [2.3265, 48.8600] }
    },
    {
      type: "Feature",
      properties: {
        name: "Sacré-Cœur Basilica & Montmartre",
        categories: ["tourism.sights", "heritage", "tourism.attraction"],
        city: "Paris",
        formatted: "35 Rue du Chevalier de la Barre, 75018 Paris",
        description: "Gleaming white Romano-Byzantine basilica atop the 130m Montmartre hill, offering panoramic views over all of Paris and the Seine.",
        lon: 2.3431, lat: 48.8867, rating: 4.8, reviews: "74k",
        tag: "Hilltop Basilica", categoryType: "landmark", mustSee: true, duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [2.3431, 48.8867] }
    },
    {
      type: "Feature",
      properties: {
        name: "Palace of Versailles",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Paris",
        formatted: "Place d'Armes, 78000 Versailles",
        description: "Opulent UNESCO World Heritage baroque royal palace of King Louis XIV, surrounded by 800 hectares of formal gardens with grand fountains.",
        lon: 2.1204, lat: 48.8049, rating: 4.9, reviews: "115k",
        tag: "Royal Palace", categoryType: "historic", mustSee: true, duration: "4–6 hrs",
        image: "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [2.1204, 48.8049] }
    }
  ],

  "London": [
    {
      type: "Feature",
      properties: {
        name: "Tower of London",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "London",
        formatted: "St Katharine's & Wapping, London EC3N 4AB",
        description: "Historic 11th-century royal fortress and UNESCO World Heritage site on the Thames, home to the Crown Jewels and iconic Yeoman Warders.",
        lon: -0.0759, lat: 51.5081, rating: 4.9, reviews: "86k",
        tag: "Medieval Fortress", categoryType: "historic", mustSee: true, duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-0.0759, 51.5081] }
    },
    {
      type: "Feature",
      properties: {
        name: "British Museum",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "London",
        formatted: "Great Russell St, London WC1B 3DG",
        description: "World-renowned free museum housing 8 million historical works including the Rosetta Stone, Elgin Marbles, and Egyptian mummies.",
        lon: -0.1269, lat: 51.5194, rating: 4.9, reviews: "118k",
        tag: "World Heritage Museum", categoryType: "museum", mustSee: true, duration: "3–5 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-0.1269, 51.5194] }
    },
    {
      type: "Feature",
      properties: {
        name: "Westminster Abbey",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "London",
        formatted: "20 Deans Yd, London SW1P 3PA",
        description: "Magnificent Gothic church and UNESCO World Heritage site where British monarchs have been crowned and buried for over 1,000 years.",
        lon: -0.1275, lat: 51.4994, rating: 4.8, reviews: "68k",
        tag: "Royal Abbey", categoryType: "historic", mustSee: true, duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-0.1275, 51.4994] }
    },
    {
      type: "Feature",
      properties: {
        name: "Buckingham Palace",
        categories: ["tourism.sights", "heritage", "tourism.attraction"],
        city: "London",
        formatted: "Westminster, London SW1A 1AA",
        description: "Official London residence of the British monarch since 1837, famous for its grand facade, ceremonial Changing of the Guard, and State Rooms.",
        lon: -0.1419, lat: 51.5014, rating: 4.7, reviews: "74k",
        tag: "Royal Palace", categoryType: "landmark", mustSee: true, duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-0.1419, 51.5014] }
    },
    {
      type: "Feature",
      properties: {
        name: "National Gallery",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "London",
        formatted: "Trafalgar Square, London WC2N 5DN",
        description: "Free world-class art museum in Trafalgar Square featuring over 2,300 Western European paintings from 1250–1900 including Van Gogh and da Vinci.",
        lon: -0.1281, lat: 51.5089, rating: 4.8, reviews: "54k",
        tag: "Fine Arts Museum", categoryType: "museum", mustSee: true, duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-0.1281, 51.5089] }
    },
    {
      type: "Feature",
      properties: {
        name: "Hyde Park",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "London",
        formatted: "Hyde Park, London W2 2UH",
        description: "350-acre Royal Park in the heart of London featuring the Serpentine lake, Diana Memorial Fountain, and Speaker's Corner since 1637.",
        lon: -0.1657, lat: 51.5073, rating: 4.7, reviews: "62k",
        tag: "Royal Parkland", categoryType: "viewpoint", mustSee: false, duration: "1–3 hrs",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-0.1657, 51.5073] }
    },
    {
      type: "Feature",
      properties: {
        name: "St. Paul's Cathedral",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "London",
        formatted: "St. Paul's Churchyard, London EC4M 8AD",
        description: "Sir Christopher Wren's 17th-century baroque cathedral with a 365-step climb to the iconic dome, whispering gallery, and panoramic city views.",
        lon: -0.0983, lat: 51.5138, rating: 4.8, reviews: "58k",
        tag: "Baroque Cathedral", categoryType: "landmark", mustSee: true, duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-0.0983, 51.5138] }
    }
  ],

  "Tokyo": [
    {
      type: "Feature",
      properties: {
        name: "Senso-ji Temple (Asakusa)",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Tokyo",
        formatted: "2-3-1 Asakusa, Taito City, Tokyo 111-0032",
        description: "Tokyo's oldest and most significant Buddhist temple founded in 645 AD, approached via the magnificent Nakamise shopping street beneath the Thunder Gate.",
        lon: 139.7967, lat: 35.7148, rating: 4.9, reviews: "148k",
        tag: "Ancient Temple", categoryType: "historic", mustSee: true, duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [139.7967, 35.7148] }
    },
    {
      type: "Feature",
      properties: {
        name: "Tokyo National Museum",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Tokyo",
        formatted: "13-9 Uenokoen, Taito City, Tokyo 110-8712",
        description: "Japan's oldest and largest museum in Ueno Park featuring the world's foremost collection of Japanese art, samurai armor, and ancient ceramics.",
        lon: 139.7761, lat: 35.7189, rating: 4.8, reviews: "42k",
        tag: "National Museum", categoryType: "museum", mustSee: true, duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [139.7761, 35.7189] }
    },
    {
      type: "Feature",
      properties: {
        name: "Meiji Jingu Shrine",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Tokyo",
        formatted: "1-1 Yoyogikamizonocho, Shibuya City, Tokyo 151-8557",
        description: "Serene Shinto shrine built in 1920 and dedicated to Emperor Meiji, surrounded by a lush 70-hectare evergreen forest of over 100,000 trees.",
        lon: 139.6993, lat: 35.6763, rating: 4.8, reviews: "96k",
        tag: "Shinto Shrine", categoryType: "historic", mustSee: true, duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [139.6993, 35.6763] }
    },
    {
      type: "Feature",
      properties: {
        name: "Tokyo Skytree",
        categories: ["tourism.sights", "heritage", "tourism.attraction"],
        city: "Tokyo",
        formatted: "1 Chome-1-2 Oshiage, Sumida City, Tokyo 131-8634",
        description: "World's tallest free-standing broadcasting tower at 634 meters, offering breathtaking 360° views of Tokyo and Mount Fuji on clear days.",
        lon: 139.8107, lat: 35.7101, rating: 4.8, reviews: "88k",
        tag: "Iconic Tower", categoryType: "landmark", mustSee: true, duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [139.8107, 35.7101] }
    },
    {
      type: "Feature",
      properties: {
        name: "Ueno Park",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Tokyo",
        formatted: "Uenokoen, Taito City, Tokyo 110-0007",
        description: "Historic 133-acre public park famous for spring cherry blossoms, hosting seven major museums, a zoo, and Ueno Toshogu Shrine.",
        lon: 139.7731, lat: 35.7154, rating: 4.7, reviews: "64k",
        tag: "Cultural Parkland", categoryType: "viewpoint", mustSee: false, duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [139.7731, 35.7154] }
    },
    {
      type: "Feature",
      properties: {
        name: "Shibuya Crossing & Scramble Square",
        categories: ["tourism.sights", "tourism.attraction"],
        city: "Tokyo",
        formatted: "2-24-12 Shibuya, Shibuya City, Tokyo 150-0002",
        description: "World's busiest pedestrian intersection crossing over 3,000 people per light cycle, with the 47th floor Scramble Square observatory overhead.",
        lon: 139.7006, lat: 35.6595, rating: 4.8, reviews: "112k",
        tag: "Urban Icon", categoryType: "landmark", mustSee: true, duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [139.7006, 35.6595] }
    },
    {
      type: "Feature",
      properties: {
        name: "Edo-Tokyo Museum",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Tokyo",
        formatted: "1-4-1 Yokoami, Sumida City, Tokyo 130-0015",
        description: "Remarkable museum dedicated to the 400-year history of Edo (old Tokyo), featuring life-size replicas of Edo-era townscapes and kabuki theaters.",
        lon: 139.7955, lat: 35.6966, rating: 4.7, reviews: "36k",
        tag: "Edo Period Museum", categoryType: "museum", mustSee: false, duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [139.7955, 35.6966] }
    }
  ],

  "Kyoto": [
    {
      type: "Feature",
      properties: {
        name: "Fushimi Inari-taisha Shrine",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Kyoto",
        formatted: "68 Fukakusa Yabunouchicho, Fushimi Ward, Kyoto, 612-0882",
        description: "Iconic Shinto shrine famous for its thousands of vermillion torii gates winding up the wooded Mount Inari, dating back to 711 AD.",
        lon: 135.7727, lat: 34.9671, rating: 4.9, reviews: "152k",
        tag: "Iconic Torii Gates", categoryType: "historic", mustSee: true, duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [135.7727, 34.9671] }
    },
    {
      type: "Feature",
      properties: {
        name: "Kinkaku-ji (Golden Pavilion)",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Kyoto",
        formatted: "1 Kinkakujicho, Kita Ward, Kyoto, 603-8361",
        description: "Breathtaking Zen Buddhist temple whose top two floors are completely covered in gold leaf, perfectly reflected in the Mirror Pond below.",
        lon: 135.7292, lat: 35.0394, rating: 4.9, reviews: "136k",
        tag: "Golden Temple", categoryType: "landmark", mustSee: true, duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [135.7292, 35.0394] }
    },
    {
      type: "Feature",
      properties: {
        name: "Arashiyama Bamboo Grove",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Kyoto",
        formatted: "Sagaogurayama Tabuchiyamacho, Ukyo Ward, Kyoto, 616-8394",
        description: "Otherworldly natural walkway through towering dense bamboo stalks, adjacent to Tenryu-ji UNESCO garden and tranquil Oi River.",
        lon: 135.6720, lat: 35.0170, rating: 4.8, reviews: "88k",
        tag: "Natural Bamboo Forest", categoryType: "viewpoint", mustSee: true, duration: "1.5 hrs",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [135.6720, 35.0170] }
    },
    {
      type: "Feature",
      properties: {
        name: "Nijo Castle",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Kyoto",
        formatted: "541 Nijojocho, Nakagyo Ward, Kyoto, 604-8301",
        description: "UNESCO World Heritage flat castle built in 1603 as Tokugawa shogunate's Kyoto residence, with famous 'nightingale floors' that squeak when walked upon.",
        lon: 135.7481, lat: 35.0142, rating: 4.8, reviews: "64k",
        tag: "Shogunate Castle", categoryType: "historic", mustSee: true, duration: "2 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [135.7481, 35.0142] }
    },
    {
      type: "Feature",
      properties: {
        name: "Gion District (Hanamikoji Street)",
        categories: ["tourism.sights", "heritage", "tourism.attraction"],
        city: "Kyoto",
        formatted: "Gionmachi Minamigawa, Higashiyama Ward, Kyoto, 605-0074",
        description: "Historic geisha entertainment district with traditional machiya townhouses, lantern-lit stone-paved alleys, and atmospheric teahouses.",
        lon: 135.7745, lat: 35.0037, rating: 4.8, reviews: "78k",
        tag: "Historic Geisha District", categoryType: "landmark", mustSee: true, duration: "2 hrs",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [135.7745, 35.0037] }
    }
  ],

  "Dubai": [
    {
      type: "Feature",
      properties: {
        name: "Burj Khalifa",
        categories: ["tourism.sights", "heritage", "tourism.attraction"],
        city: "Dubai",
        formatted: "1 Sheikh Mohammed bin Rashid Blvd, Downtown Dubai",
        description: "World's tallest building at 828 meters with observation decks on floors 124 and 148, offering jaw-dropping panoramic views over the Arabian Desert and Gulf.",
        lon: 55.2744, lat: 25.1972, rating: 4.9, reviews: "142k",
        tag: "World's Tallest Tower", categoryType: "landmark", mustSee: true, duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [55.2744, 25.1972] }
    },
    {
      type: "Feature",
      properties: {
        name: "Dubai Museum",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Dubai",
        formatted: "Al Fahidi St, Al Fahidi, Dubai",
        description: "Dubai's oldest building (1787) housing archaeological finds and exhibits on traditional Emirati life, Bedouin culture, and pearl-diving heritage.",
        lon: 55.2972, lat: 25.2635, rating: 4.6, reviews: "26k",
        tag: "Heritage Museum", categoryType: "museum", mustSee: false, duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [55.2972, 25.2635] }
    },
    {
      type: "Feature",
      properties: {
        name: "Al Fahidi Historical Neighbourhood",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Dubai",
        formatted: "Al Fahidi, Dubai",
        description: "Beautifully preserved 19th-century merchant quarter featuring traditional wind-tower architecture, narrow alleys, art galleries, and the XVA Art Hotel.",
        lon: 55.2964, lat: 25.2638, rating: 4.7, reviews: "34k",
        tag: "Heritage Quarter", categoryType: "historic", mustSee: true, duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [55.2964, 25.2638] }
    },
    {
      type: "Feature",
      properties: {
        name: "Dubai Frame",
        categories: ["tourism.sights", "tourism.attraction"],
        city: "Dubai",
        formatted: "Za'abeel Park, Dubai",
        description: "The world's largest picture frame at 150m tall, offering spectacular views of old and new Dubai through glass floor walkways and twin towers.",
        lon: 55.3003, lat: 25.2349, rating: 4.7, reviews: "48k",
        tag: "Modern Landmark", categoryType: "landmark", mustSee: false, duration: "1.5 hrs",
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [55.3003, 25.2349] }
    }
  ],

  "Singapore": [
    {
      type: "Feature",
      properties: {
        name: "Gardens by the Bay",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Singapore",
        formatted: "18 Marina Gardens Dr, Singapore 018953",
        description: "Futuristic nature park with iconic 16-story Supertrees and the stunning climate-controlled Cloud Forest and Flower Dome conservatories.",
        lon: 103.8636, lat: 1.2816, rating: 4.9, reviews: "124k",
        tag: "Futuristic Park", categoryType: "viewpoint", mustSee: true, duration: "3–4 hrs",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [103.8636, 1.2816] }
    },
    {
      type: "Feature",
      properties: {
        name: "Marina Bay Sands SkyPark",
        categories: ["tourism.sights", "tourism.attraction"],
        city: "Singapore",
        formatted: "10 Bayfront Ave, Singapore 018956",
        description: "Sky-high rooftop terrace atop three towers connected by a 340m infinity pool, offering iconic 360° views of the Singapore skyline.",
        lon: 103.8611, lat: 1.2834, rating: 4.8, reviews: "98k",
        tag: "Iconic Rooftop", categoryType: "landmark", mustSee: true, duration: "2 hrs",
        image: "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [103.8611, 1.2834] }
    },
    {
      type: "Feature",
      properties: {
        name: "National Museum of Singapore",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Singapore",
        formatted: "93 Stamford Rd, Singapore 178897",
        description: "Singapore's oldest and largest museum inside a grand 19th-century neoclassical building, tracing the island's 700-year transformation from fishing village.",
        lon: 103.8487, lat: 1.2966, rating: 4.7, reviews: "28k",
        tag: "National Museum", categoryType: "museum", mustSee: false, duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [103.8487, 1.2966] }
    }
  ],

  "Barcelona": [
    {
      type: "Feature",
      properties: {
        name: "Sagrada Família",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Barcelona",
        formatted: "C/ de Mallorca, 401, 08013 Barcelona",
        description: "Antoni Gaudí's extraordinary UNESCO World Heritage basilica under construction since 1882, featuring extraordinary organic facades and kaleidoscopic stained glass.",
        lon: 2.1743, lat: 41.4036, rating: 4.9, reviews: "182k",
        tag: "Gaudí Masterpiece", categoryType: "landmark", mustSee: true, duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [2.1743, 41.4036] }
    },
    {
      type: "Feature",
      properties: {
        name: "Park Güell",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Barcelona",
        formatted: "08024 Barcelona",
        description: "UNESCO World Heritage garden complex designed by Antoni Gaudí featuring mosaic-tiled terraces, the famous dragon staircase, and hilltop views of Barcelona.",
        lon: 2.1527, lat: 41.4145, rating: 4.7, reviews: "116k",
        tag: "Gaudí Garden Park", categoryType: "viewpoint", mustSee: true, duration: "2 hrs",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [2.1527, 41.4145] }
    },
    {
      type: "Feature",
      properties: {
        name: "Picasso Museum Barcelona",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Barcelona",
        formatted: "Carrer Montcada, 15-23, 08003 Barcelona",
        description: "One of the most important collections of Pablo Picasso's artwork housed in five adjoining 15th-century medieval palaces in the El Born quarter.",
        lon: 2.1810, lat: 41.3851, rating: 4.7, reviews: "62k",
        tag: "Picasso Collection", categoryType: "museum", mustSee: true, duration: "2 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [2.1810, 41.3851] }
    }
  ],

  "Ajmer": [
    {
      type: "Feature",
      properties: {
        name: "Ajmer Sharif Dargah",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Ajmer",
        formatted: "Dargah Bazar, Ajmer, Rajasthan 305001",
        description: "One of India's most revered Sufi shrines — the dargah of 13th-century saint Moinuddin Chishti draws millions of pilgrims of all faiths, featuring magnificent gates, a marble courtyard, and two large cauldrons used to cook langar.",
        lon: 74.6254, lat: 26.4558, rating: 4.9, reviews: "98k",
        tag: "Sacred Sufi Shrine", categoryType: "historic", mustSee: true, duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [74.6254, 26.4558] }
    },
    {
      type: "Feature",
      properties: {
        name: "Ana Sagar Lake",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Ajmer",
        formatted: "Ana Sagar, Ajmer, Rajasthan 305001",
        description: "Scenic 12th-century artificial lake built by Anaji Chauhan, surrounded by beautiful marble baradaris (pavilions) commissioned by Shah Jahan, offering serene sunsets and evening boat rides.",
        lon: 74.6341, lat: 26.4658, rating: 4.6, reviews: "42k",
        tag: "Historic Lake", categoryType: "viewpoint", mustSee: true, duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [74.6341, 26.4658] }
    },
    {
      type: "Feature",
      properties: {
        name: "Taragarh Fort (Star Fort)",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Ajmer",
        formatted: "Taragarh Hill, Ajmer, Rajasthan 305001",
        description: "Ancient hilltop fortress built in 1354 AD by Ajaypal Chauhan, offering commanding panoramic views over Ajmer city and the surrounding Aravalli hills. One of the oldest hill forts in India.",
        lon: 74.6219, lat: 26.4614, rating: 4.5, reviews: "18k",
        tag: "Ancient Hill Fort", categoryType: "landmark", mustSee: true, duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1598324789736-4861f89564a0?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [74.6219, 26.4614] }
    },
    {
      type: "Feature",
      properties: {
        name: "Adhai Din Ka Jhonpra",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Ajmer",
        formatted: "Adhai-din-ka-Jhonpra Rd, Ajmer, Rajasthan 305001",
        description: "Magnificent 12th-century mosque with intricately carved calligraphic arched screen — one of the oldest mosques in India, built in just 2.5 days according to legend.",
        lon: 74.6240, lat: 26.4548, rating: 4.5, reviews: "14k",
        tag: "12th Century Mosque", categoryType: "historic", mustSee: false, duration: "1 hr",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [74.6240, 26.4548] }
    },
    {
      type: "Feature",
      properties: {
        name: "Government Museum Ajmer (Akbari Fort)",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Ajmer",
        formatted: "Daulat Bagh, Ajmer, Rajasthan 305001",
        description: "Museum inside Akbar's red sandstone imperial palace displaying Mughal armory, ancient sculptures, coins, inscriptions, and Rajasthani folk art collections.",
        lon: 74.6383, lat: 26.4624, rating: 4.3, reviews: "10k",
        tag: "Mughal Palace Museum", categoryType: "museum", mustSee: false, duration: "1.5 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [74.6383, 26.4624] }
    }
  ],

  "Pushkar": [
    {
      type: "Feature",
      properties: {
        name: "Brahma Temple Pushkar",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Pushkar",
        formatted: "Panch Kund Rd, Pushkar, Rajasthan 305022",
        description: "One of very few temples in India dedicated to Lord Brahma, creator of the universe — featuring a distinctive red shikhara, marble floor with embedded coins, and swan and Hamsa carvings.",
        lon: 74.5505, lat: 26.4900, rating: 4.7, reviews: "54k",
        tag: "Sacred Brahma Temple", categoryType: "landmark", mustSee: true, duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [74.5505, 26.4900] }
    },
    {
      type: "Feature",
      properties: {
        name: "Pushkar Lake & Sacred Ghats",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Pushkar",
        formatted: "Pushkar, Rajasthan 305022",
        description: "Sacred lake with 52 bathing ghats surrounded by over 400 temples, considered one of the five sacred dhams in Hinduism. Famous for the world's largest camel fair held annually in November.",
        lon: 74.5509, lat: 26.4907, rating: 4.8, reviews: "68k",
        tag: "Sacred Holy Lake", categoryType: "viewpoint", mustSee: true, duration: "2 hrs",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [74.5509, 26.4907] }
    }
  ],

  "Agra": [
    {
      type: "Feature",
      properties: {
        name: "Taj Mahal",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Agra",
        formatted: "Dharmapuri, Forest Colony, Tajganj, Agra, Uttar Pradesh 282001",
        description: "UNESCO World Heritage ivory-white marble mausoleum built between 1631–1648 by Mughal Emperor Shah Jahan for his beloved wife Mumtaz, considered the world's greatest monument to love.",
        lon: 78.0421, lat: 27.1751, rating: 4.9, reviews: "184k",
        tag: "UNESCO World Wonder", categoryType: "landmark", mustSee: true, duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [78.0421, 27.1751] }
    },
    {
      type: "Feature",
      properties: {
        name: "Agra Fort",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Agra",
        formatted: "Rakabganj, Agra, Uttar Pradesh 282003",
        description: "UNESCO World Heritage massive 16th-century red sandstone Mughal fortress that served as the main residence of the Mughal Empire until 1638, containing palaces, mosques, and audience halls.",
        lon: 78.0211, lat: 27.1795, rating: 4.8, reviews: "98k",
        tag: "Mughal Fortress", categoryType: "historic", mustSee: true, duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1598324789736-4861f89564a0?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [78.0211, 27.1795] }
    },
    {
      type: "Feature",
      properties: {
        name: "Itimad-ud-Daulah (Baby Taj)",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Agra",
        formatted: "Moti Bagh Colony, Agra, Uttar Pradesh 282006",
        description: "Exquisite 17th-century Mughal mausoleum considered the first building in India entirely made from white marble with intricate pietra dura inlay work.",
        lon: 78.0343, lat: 27.1958, rating: 4.7, reviews: "28k",
        tag: "Baby Taj", categoryType: "historic", mustSee: true, duration: "1–1.5 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [78.0343, 27.1958] }
    },
    {
      type: "Feature",
      properties: {
        name: "Mehtab Bagh (Moonlight Garden)",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Agra",
        formatted: "Dharmapuri, Agra, Uttar Pradesh 282001",
        description: "Historic Mughal garden directly north of the Taj Mahal across the Yamuna River, offering the most spectacular sunset views of the Taj Mahal silhouette.",
        lon: 78.0404, lat: 27.1840, rating: 4.7, reviews: "22k",
        tag: "Moonlight Garden", categoryType: "viewpoint", mustSee: true, duration: "1 hr",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [78.0404, 27.1840] }
    },
    {
      type: "Feature",
      properties: {
        name: "Agra Archaeological Museum",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Agra",
        formatted: "Agra Fort, Agra, Uttar Pradesh 282003",
        description: "Museum housed inside Agra Fort displaying Mughal artifacts including weapons, coins, paintings, and decorative art from the imperial Mughal period.",
        lon: 78.0220, lat: 27.1800, rating: 4.4, reviews: "8k",
        tag: "Mughal Museum", categoryType: "museum", mustSee: false, duration: "1 hr",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [78.0220, 27.1800] }
    }
  ],

  "Jaipur": [
    {
      type: "Feature",
      properties: {
        name: "Hawa Mahal (Palace of Winds)",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Jaipur",
        formatted: "Hawa Mahal Rd, Badi Choupad, J.D.A. Market, Pink City, Jaipur, Rajasthan 302002",
        description: "Iconic 5-storey pink sandstone palace with 953 small windows built in 1799 by Maharaja Sawai Pratap Singh, designed so royal women could observe street life unseen.",
        lon: 75.8267, lat: 26.9239, rating: 4.8, reviews: "86k",
        tag: "Pink City Icon", categoryType: "landmark", mustSee: true, duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [75.8267, 26.9239] }
    },
    {
      type: "Feature",
      properties: {
        name: "Amber Fort (Amer Fort)",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Jaipur",
        formatted: "Devisinghpura, Amer, Jaipur, Rajasthan 302001",
        description: "UNESCO World Heritage majestic hilltop fort built from pale yellow and pink sandstone and white marble, featuring the dazzling Sheesh Mahal mirror palace.",
        lon: 75.8513, lat: 26.9855, rating: 4.9, reviews: "118k",
        tag: "UNESCO Hilltop Fort", categoryType: "historic", mustSee: true, duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1598324789736-4861f89564a0?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [75.8513, 26.9855] }
    },
    {
      type: "Feature",
      properties: {
        name: "City Palace Jaipur",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Jaipur",
        formatted: "Tulsi Marg, Gangori Bazaar, J.D.A. Market, Pink City, Jaipur, Rajasthan 302002",
        description: "Magnificent palace complex still partially occupied by the Jaipur royal family, featuring stunning Mughal and Rajput architecture and the world's largest silver vessels.",
        lon: 75.8236, lat: 26.9258, rating: 4.7, reviews: "52k",
        tag: "Royal Palace", categoryType: "historic", mustSee: true, duration: "2–2.5 hrs",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [75.8236, 26.9258] }
    },
    {
      type: "Feature",
      properties: {
        name: "Jantar Mantar Jaipur",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Jaipur",
        formatted: "Gangori Bazaar, J.D.A. Market, Pink City, Jaipur, Rajasthan 302002",
        description: "UNESCO World Heritage astronomical observatory built in 1734 featuring the world's largest stone sundial accurate to two seconds, among 19 astronomical instruments.",
        lon: 75.8244, lat: 26.9246, rating: 4.6, reviews: "38k",
        tag: "UNESCO Observatory", categoryType: "historic", mustSee: false, duration: "1–1.5 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [75.8244, 26.9246] }
    },
    {
      type: "Feature",
      properties: {
        name: "Albert Hall Museum",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Jaipur",
        formatted: "Museum Rd, Ram Niwas Garden, Jaipur, Rajasthan 302004",
        description: "Rajasthan's oldest museum in an Indo-Saracenic building housing royal Rajput weapons, miniature paintings, carpets, and an Egyptian mummy.",
        lon: 75.8179, lat: 26.9057, rating: 4.5, reviews: "24k",
        tag: "State Heritage Museum", categoryType: "museum", mustSee: false, duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [75.8179, 26.9057] }
    }
  ],

  "Mumbai": [
    {
      type: "Feature",
      properties: {
        name: "Gateway of India",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Mumbai",
        formatted: "Apollo Bandar, Colaba, Mumbai, Maharashtra 400001",
        description: "Iconic 26-meter basalt arch monument built in 1924 overlooking Mumbai Harbour, the last structure seen by departing British colonial rulers in 1948.",
        lon: 72.8347, lat: 18.9220, rating: 4.7, reviews: "124k",
        tag: "Colonial Arch Monument", categoryType: "landmark", mustSee: true, duration: "1–1.5 hrs",
        image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [72.8347, 18.9220] }
    },
    {
      type: "Feature",
      properties: {
        name: "Chhatrapati Shivaji Maharaj Vastu Sangrahalaya",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Mumbai",
        formatted: "159-161, Mahatma Gandhi Rd, Kala Ghoda, Fort, Mumbai 400023",
        description: "Premier art museum with over 50,000 objects in an Indo-Saracenic dome building, including ancient Indian sculptures, Mughal miniatures, and European artifacts.",
        lon: 72.8329, lat: 18.9268, rating: 4.7, reviews: "32k",
        tag: "Fine Arts Museum", categoryType: "museum", mustSee: true, duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [72.8329, 18.9268] }
    },
    {
      type: "Feature",
      properties: {
        name: "Elephanta Caves",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Mumbai",
        formatted: "Elephanta Island, Mumbai Harbour, Maharashtra 400094",
        description: "UNESCO World Heritage cave temples carved into Elephanta Island featuring monumental rock-cut sculptures of Hindu deities, notably the 6-meter Trimurti of Shiva.",
        lon: 72.9315, lat: 18.9633, rating: 4.6, reviews: "44k",
        tag: "UNESCO Cave Temple", categoryType: "historic", mustSee: true, duration: "3–4 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [72.9315, 18.9633] }
    },
    {
      type: "Feature",
      properties: {
        name: "Malabar Hill & Hanging Gardens",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Mumbai",
        formatted: "Hanging Gardens Rd, Malabar Hill, Mumbai, Maharashtra 400006",
        description: "Terraced hilltop gardens on Malabar Hill with manicured hedgerows, floral topiaries, and panoramic views across the Queen's Necklace bay and Marine Drive.",
        lon: 72.8080, lat: 18.9576, rating: 4.5, reviews: "26k",
        tag: "Hilltop Terraced Garden", categoryType: "viewpoint", mustSee: false, duration: "1 hr",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [72.8080, 18.9576] }
    }
  ],

  "Varanasi": [
    {
      type: "Feature",
      properties: {
        name: "Dashashwamedh Ghat",
        categories: ["tourism.sights", "heritage", "tourism.attraction"],
        city: "Varanasi",
        formatted: "Dashashwamedh Ghat Rd, Godowlia, Varanasi, Uttar Pradesh 221001",
        description: "The most spectacular and sacred ghat on the Ganges, famous for the nightly Ganga Aarti fire ceremony where dozens of priests perform synchronized rituals with brass lamps.",
        lon: 83.0107, lat: 25.3067, rating: 4.9, reviews: "68k",
        tag: "Sacred Ganga Ghat", categoryType: "landmark", mustSee: true, duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1561361058-c24e01c84f16?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [83.0107, 25.3067] }
    },
    {
      type: "Feature",
      properties: {
        name: "Kashi Vishwanath Temple",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Varanasi",
        formatted: "Lahori Tola, Varanasi, Uttar Pradesh 221001",
        description: "One of the twelve Jyotirlinga shrines of Shiva and the most sacred Hindu temple in Varanasi, with a golden spire visible across the holy city.",
        lon: 83.0107, lat: 25.3109, rating: 4.9, reviews: "88k",
        tag: "Sacred Hindu Temple", categoryType: "historic", mustSee: true, duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [83.0107, 25.3109] }
    },
    {
      type: "Feature",
      properties: {
        name: "Sarnath",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Varanasi",
        formatted: "Sarnath, Varanasi, Uttar Pradesh 221007",
        description: "Deer Park where Gautama Buddha delivered his first sermon after attaining enlightenment, featuring Dhamek Stupa, Ashoka Pillar ruins, and ancient monastery remains.",
        lon: 83.0241, lat: 25.3786, rating: 4.8, reviews: "42k",
        tag: "Buddhist Heritage Site", categoryType: "historic", mustSee: true, duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [83.0241, 25.3786] }
    },
    {
      type: "Feature",
      properties: {
        name: "Ramnagar Fort & Museum",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Varanasi",
        formatted: "Ramnagar, Varanasi, Uttar Pradesh 221008",
        description: "18th-century sandstone Mughal-style fort of the Maharaja of Benares on the eastern bank of the Ganges, now a museum with vintage cars, royal palanquins, and arms.",
        lon: 83.0278, lat: 25.2771, rating: 4.4, reviews: "18k",
        tag: "Royal Fort Museum", categoryType: "museum", mustSee: false, duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [83.0278, 25.2771] }
    }
  ]
};

const POPULAR_CITIES = [
  { name: "Rome", short: "Rome", flag: "🇮🇹", lat: 41.9028, lon: 12.4964, tz: "Europe/Rome", country: "Italy" },
  { name: "Kolkata", short: "Kolkata", flag: "🇮🇳", lat: 22.5726, lon: 88.3639, tz: "Asia/Kolkata", country: "India" },
  { name: "Delhi", short: "Delhi", flag: "🇮🇳", lat: 28.6139, lon: 77.2090, tz: "Asia/Kolkata", country: "India" },
  { name: "New York City", short: "NYC", flag: "🇺🇸", lat: 40.71427, lon: -74.00597, tz: "America/New_York", country: "United States" },
  { name: "Paris", short: "Paris", flag: "🇫🇷", lat: 48.8566, lon: 2.3522, tz: "Europe/Paris", country: "France" },
  { name: "London", short: "London", flag: "🇬🇧", lat: 51.5074, lon: -0.1278, tz: "Europe/London", country: "United Kingdom" },
  { name: "Tokyo", short: "Tokyo", flag: "🇯🇵", lat: 35.6762, lon: 139.6503, tz: "Asia/Tokyo", country: "Japan" },
  { name: "Agra", short: "Agra", flag: "🇮🇳", lat: 27.1767, lon: 78.0081, tz: "Asia/Kolkata", country: "India" },
  { name: "Jaipur", short: "Jaipur", flag: "🇮🇳", lat: 26.9124, lon: 75.7873, tz: "Asia/Kolkata", country: "India" },
  { name: "Mumbai", short: "Mumbai", flag: "🇮🇳", lat: 19.0760, lon: 72.8777, tz: "Asia/Kolkata", country: "India" }
];

const RADIUS_OPTIONS = [
  { value: 2000, label: "2 km (City Center)" },
  { value: 5000, label: "5 km (Standard Scope)" },
  { value: 10000, label: "10 km (Wider Area)" },
  { value: 25000, label: "25 km (Greater Region)" }
];

const DEFAULT_GEOAPIFY_KEY = "dc57eff7cab147078ac5197b4eae829d";

// =========================================================================
// 2. HELPER UTILITIES
// =========================================================================
function calculateDistance(lat1, lon1, lat2, lon2) {
  if (lat1 === undefined || lon1 === undefined || lat2 === undefined || lon2 === undefined) return null;
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function detectCategoryFromQuery(queryText = "") {
  const q = queryText.toLowerCase();
  if (q.includes("landmark") || q.includes("monument")) {
    return {
      geoapifyParam: "tourism.attraction,tourism.sights,building.historic,heritage",
      label: "Landmarks",
      icon: "🗽",
      id: "landmarks"
    };
  }
  if (q.includes("museum") || q.includes("gallery") || q.includes("art")) {
    return {
      geoapifyParam: "entertainment.museum,tourism.attraction,tourism.sights",
      label: "Museums & Art",
      icon: "🏛️",
      id: "museums"
    };
  }
  if (q.includes("historic") || q.includes("history") || q.includes("heritage") || q.includes("castle") || q.includes("temple") || q.includes("fort")) {
    return {
      geoapifyParam: "heritage,building.historic,tourism.attraction,tourism.sights",
      label: "Historic Sites",
      icon: "🏰",
      id: "history"
    };
  }
  if (q.includes("view") || q.includes("viewpoint") || q.includes("scenic") || q.includes("nature") || q.includes("park") || q.includes("garden")) {
    return {
      geoapifyParam: "tourism.attraction,tourism.sights,leisure.park",
      label: "Parks & Views",
      icon: "🔭",
      id: "viewpoints"
    };
  }
  return {
    geoapifyParam: "tourism.attraction,tourism.sights,heritage,entertainment.museum",
    label: "All Highlights",
    icon: "✨",
    id: "all"
  };
}

function getCardImage(place) {
  // 1. Use explicit image from verified data first
  if (place.properties?.image) return place.properties.image;

  const name = place.properties?.name || "";
  const nameLower = name.toLowerCase();

  // 2. Direct keyword match against iconic landmark images
  for (const [kw, imgUrl] of Object.entries(SPECIFIC_ATTRACTION_IMAGES)) {
    if (nameLower.includes(kw)) {
      return imgUrl;
    }
  }

  const categories = place.properties?.categories || [];
  const catStr = categories.join(",").toLowerCase();

  // 3. Pick pool by category type
  let pool;
  if (catStr.includes("museum") || catStr.includes("gallery")) pool = CATEGORY_IMAGE_POOLS.museum;
  else if (catStr.includes("landmark") || catStr.includes("monument")) pool = CATEGORY_IMAGE_POOLS.landmark;
  else if (catStr.includes("historic") || catStr.includes("heritage")) pool = CATEGORY_IMAGE_POOLS.historic;
  else if (catStr.includes("park") || catStr.includes("nature") || catStr.includes("garden")) pool = CATEGORY_IMAGE_POOLS.park;
  else if (catStr.includes("viewpoint") || catStr.includes("attraction")) pool = CATEGORY_IMAGE_POOLS.viewpoint;
  else pool = CATEGORY_IMAGE_POOLS.default;

  // 4. Use place name hash to deterministically pick a UNIQUE image from the pool
  const idx = strHash(name) % pool.length;
  return pool[idx];
}

function isDisallowedPlace(place) {
  const categories = place?.properties?.categories || [];
  const catStr = categories.join(",").toLowerCase();
  if (
    catStr.includes("catering") ||
    catStr.includes("restaurant") ||
    catStr.includes("fast_food") ||
    catStr.includes("cafe") ||
    catStr.includes("bar") ||
    catStr.includes("pub")
  ) {
    return true;
  }
  if (
    catStr.includes("accommodation") ||
    catStr.includes("hotel") ||
    catStr.includes("motel") ||
    catStr.includes("hostel") ||
    catStr.includes("guest_house")
  ) {
    return true;
  }
  if (catStr.includes("commercial.supermarket") || catStr.includes("commercial.clothing")) {
    return true;
  }
  return false;
}

// =========================================================================
// 3. MAIN COMPONENT
// =========================================================================
export default function TourismExplorer(props) {
  // Normalize searchData
  const rawSearchData = useMemo(() => {
    if (Array.isArray(props?.searchData)) return props.searchData[0] || {};
    if (props?.searchData && typeof props.searchData === "object") return props.searchData;
    if (Array.isArray(props)) return props[0] || {};
    return props || {};
  }, [props]);

  // Initial extracted entity — reads city from searchData, defaults to Rome
  const initialEntity = useMemo(() => {
    const queryStr = (rawSearchData?.query || rawSearchData?.queryTerm || "").trim();
    const queryLower = queryStr.toLowerCase();

    const entities = rawSearchData?.entities || [];
    const locationEntity = entities.find(
      (e) => e.collectionType === "HD_LOCATION" || e.wgName === "CITIES" || e.entityType === "LOCATION"
    ) || entities[0];

    const geo = locationEntity?.entityInfo?.geo || {};

    // Priority 1: direct geo coordinates + city name from searchData entity
    let cityName = geo.city || "";
    let country = geo.country || "";
    let lat = geo.lat !== undefined ? Number(geo.lat) : null;
    let lon = geo.long !== undefined ? Number(geo.long) : (geo.lon !== undefined ? Number(geo.lon) : null);
    let timezone = geo.tz || "UTC";

    // Priority 2: match city name from query text against WORLD_CITIES_GEO
    if (!cityName) {
      for (const [key, val] of Object.entries(WORLD_CITIES_GEO)) {
        if (queryLower.includes(key)) {
          cityName = val.name;
          country = val.country;
          lat = val.lat;
          lon = val.lon;
          timezone = val.tz;
          break;
        }
      }
    }

    // Priority 3: if city name exists but no coords, look it up in WORLD_CITIES_GEO
    if (cityName && (!Number.isFinite(lat) || !Number.isFinite(lon))) {
      const matchedKey = Object.keys(WORLD_CITIES_GEO).find(
        (k) => cityName.toLowerCase() === k || cityName.toLowerCase().includes(k) || k.includes(cityName.toLowerCase())
      );
      if (matchedKey) {
        const mc = WORLD_CITIES_GEO[matchedKey];
        lat = mc.lat;
        lon = mc.lon;
        timezone = mc.tz;
        country = country || mc.country;
        cityName = mc.name;
      }
    }

    // Priority 4: use word from entity if still no city
    if (!cityName) {
      cityName = locationEntity?.word || "";
    }

    // Default to Rome when nothing is resolvable
    if (!cityName || !Number.isFinite(lat) || !Number.isFinite(lon)) {
      return {
        cityName: "Rome",
        country: "Italy",
        state: "",
        lat: 41.9028,
        lon: 12.4964,
        timezone: "Europe/Rome",
        query: queryStr || "Top attractions in Rome"
      };
    }

    return {
      cityName,
      country,
      state: geo.state || geo.stateAbb || "",
      lat,
      lon,
      timezone,
      query: queryStr || `Top attractions in ${cityName}`
    };
  }, [rawSearchData]);

  // Active City State
  const [selectedCity, setSelectedCity] = useState(initialEntity);

  useEffect(() => {
    setSelectedCity(initialEntity);
  }, [initialEntity]);

  // Resolve API key with multiple fallbacks (Props -> Environment -> LocalStorage -> Default)
  const resolvedInitialKey = useMemo(() => {
    return (
      props?.apiKey ||
      rawSearchData?.apiKey ||
      (typeof import.meta !== "undefined" && import.meta.env?.VITE_GEOAPIFY_API_KEY) ||
      localStorage.getItem("GEOAPIFY_KEY") ||
      DEFAULT_GEOAPIFY_KEY
    );
  }, [props?.apiKey, rawSearchData?.apiKey]);

  const [apiKey, setApiKey] = useState(resolvedInitialKey);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [tempApiKey, setTempApiKey] = useState(resolvedInitialKey);

  useEffect(() => {
    if (resolvedInitialKey) {
      setApiKey(resolvedInitialKey);
      setTempApiKey(resolvedInitialKey);
    }
  }, [resolvedInitialKey]);

  const [activeCategory, setActiveCategory] = useState(() => detectCategoryFromQuery(selectedCity.query));
  const [searchRadius, setSearchRadius] = useState(5000);
  const [radiusDropdownOpen, setRadiusDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const [filterText, setFilterText] = useState("");
  const [activeTab, setActiveTab] = useState("cards");
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [resolvingCity, setResolvingCity] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [itinerary, setItinerary] = useState([]);
  const [copiedCoords, setCopiedCoords] = useState(null);

  const [citySearchInput, setCitySearchInput] = useState("");

  // Close radius dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setRadiusDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Sync category on query update
  useEffect(() => {
    setActiveCategory(detectCategoryFromQuery(selectedCity.query));
  }, [selectedCity.query]);

  // Get Verified Data Helper (Case-insensitive)
  const getCityVerifiedData = useCallback((cityName) => {
    const key = Object.keys(VERIFIED_CITY_DATA).find(
      (k) => k.toLowerCase() === cityName.toLowerCase() || cityName.toLowerCase().includes(k.toLowerCase()) || k.toLowerCase().includes(cityName.toLowerCase())
    );
    return key ? VERIFIED_CITY_DATA[key] : null;
  }, []);

  // Fetch Places — prefers verified data for known cities, falls back to live Geoapify API
  const fetchPlaces = useCallback(async () => {
    setLoading(true);
    setPlaces([]);
    const { lat, lon, cityName } = selectedCity;

    // Validate coordinates
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
      console.warn("Invalid coordinates for", cityName);
      const verified = getCityVerifiedData(cityName);
      setPlaces(verified || []);
      setLoading(false);
      return;
    }

    // Prefer curated verified data for known cities (OSM data is low quality for tourist spots)
    const verifiedFirst = getCityVerifiedData(cityName);
    if (verifiedFirst && verifiedFirst.length >= 3) {
      console.log(`[Tourism Explorer] Using verified data for ${cityName} (${verifiedFirst.length} places)`);
      setPlaces(verifiedFirst);
      setLoading(false);
      props?.messageHandlers?.componentLoaded?.();
      return;
    }

    // Live API fetch for unknown cities
    const catParam = activeCategory.geoapifyParam || "tourism.attraction,tourism.sights,heritage,entertainment.museum";
    const effectiveRadius = Math.max(searchRadius, 5000);

    const isLowQuality = (item) => {
      if (!item?.properties?.name) return true;
      const name = item.properties.name.trim();
      if (name.length < 3) return true; // e.g. unnamed
      const cats = (item.properties?.categories || []).join(",").toLowerCase();
      // Skip minor memorials — small plaques, stones, markers with no real tourist value
      if (cats.includes("memorial") && !cats.includes("monument") && !cats.includes("castle") && !cats.includes("attraction")) return true;
      return false;
    };

    const tryFetch = async (radius) => {
      const url = `https://api.geoapify.com/v2/places?categories=${encodeURIComponent(
        catParam
      )}&filter=circle:${lon},${lat},${radius}&limit=20&sort=popularity&apiKey=${apiKey}`;
      console.log(`[Tourism Explorer] Fetching ${cityName} @ ${radius}m`);
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Geoapify API ${response.status}: ${response.statusText}`);
      const data = await response.json();
      const rawFeatures = data.features || [];
      return rawFeatures.filter((item) => {
        if (isLowQuality(item)) return false;
        if (isDisallowedPlace(item)) return false;
        return true;
      });
    };

    try {
      let validPlaces = await tryFetch(effectiveRadius);

      if (validPlaces.length === 0 && effectiveRadius < 10000) {
        console.log(`[Tourism Explorer] 0 quality results at ${effectiveRadius}m — retrying 10 km`);
        validPlaces = await tryFetch(10000);
      }

      if (validPlaces.length === 0) {
        console.log(`[Tourism Explorer] 0 quality results at 10 km — retrying 25 km`);
        validPlaces = await tryFetch(25000);
      }

      if (validPlaces.length > 0) {
        console.log(`[Tourism Explorer] Got ${validPlaces.length} live places for ${cityName}`);
        setPlaces(validPlaces);
      } else {
        // Last resort: verified fallback (even if less than 3)
        const verified = getCityVerifiedData(cityName);
        setPlaces(verified || []);
      }
    } catch (err) {
      console.warn(`[Tourism Explorer] API fetch failed for ${cityName}:`, err.message);
      const verified = getCityVerifiedData(cityName);
      setPlaces(verified || []);
    } finally {
      setLoading(false);
      props?.messageHandlers?.componentLoaded?.();
    }
  }, [selectedCity, activeCategory, searchRadius, apiKey, getCityVerifiedData, props?.messageHandlers]);

  useEffect(() => {
    fetchPlaces();
  }, [fetchPlaces]);

  // Switch City from Shortcut Button
  const handleCitySelect = (cityObj) => {
    setSelectedCity({
      cityName: cityObj.name,
      state: "",
      country: cityObj.country,
      lat: cityObj.lat,
      lon: cityObj.lon,
      timezone: cityObj.tz,
      query: `Top attractions in ${cityObj.name}`
    });
    setFilterText("");
  };

  // Search Any Custom City Worldwide with Live Geocoding
  const handleCustomCitySearch = async (e) => {
    e.preventDefault();
    const query = citySearchInput.trim();
    if (!query) return;

    const queryLower = query.toLowerCase();
    const matchedKey = Object.keys(WORLD_CITIES_GEO).find(
      (k) => queryLower === k || queryLower.includes(k) || k.includes(queryLower)
    );

    if (matchedKey) {
      const c = WORLD_CITIES_GEO[matchedKey];
      handleCitySelect(c);
      setCitySearchInput("");
      return;
    }

    // Dynamic Worldwide Live Geocoding
    setResolvingCity(true);
    try {
      // 1. Try Geoapify Geocoding API
      const geoUrl = `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(query)}&apiKey=${apiKey}`;
      const res = await fetch(geoUrl);
      if (res.ok) {
        const data = await res.json();
        if (data.features && data.features.length > 0) {
          const feat = data.features[0];
          const props = feat.properties || {};
          const lat = props.lat ?? feat.geometry?.coordinates?.[1];
          const lon = props.lon ?? feat.geometry?.coordinates?.[0];
          const resolvedCity = props.city || props.name || query;
          const country = props.country || "";
          const timezone = props.timezone?.name || "UTC";

          setSelectedCity({
            cityName: resolvedCity.charAt(0).toUpperCase() + resolvedCity.slice(1),
            state: props.state || "",
            country: country,
            lat: Number(lat),
            lon: Number(lon),
            timezone: timezone,
            query: `Things to do in ${resolvedCity}`
          });
          setCitySearchInput("");
          setFilterText("");
          return;
        }
      }

      // 2. Fallback to OpenStreetMap Geocoder
      const osmUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1`;
      const osmRes = await fetch(osmUrl);
      if (osmRes.ok) {
        const osmData = await osmRes.json();
        if (osmData && osmData.length > 0) {
          const item = osmData[0];
          setSelectedCity({
            cityName: query.charAt(0).toUpperCase() + query.slice(1),
            state: "",
            country: item.display_name.split(",").pop().trim(),
            lat: parseFloat(item.lat),
            lon: parseFloat(item.lon),
            timezone: "Local Time",
            query: `Things to do in ${query}`
          });
          setCitySearchInput("");
          setFilterText("");
          return;
        }
      }
    } catch (err) {
      console.warn("Geocoding failed:", err);
    } finally {
      setResolvingCity(false);
    }
  };

  const toggleItinerary = (place) => {
    const name = place?.properties?.name;
    if (itinerary.some((item) => item?.properties?.name === name)) {
      setItinerary(itinerary.filter((item) => item?.properties?.name !== name));
    } else {
      setItinerary([...itinerary, place]);
    }
  };

  const handleCopyCoords = (lat, lon, e) => {
    if (e) e.stopPropagation();
    const str = `${lat.toFixed(5)}, ${lon.toFixed(5)}`;
    navigator.clipboard.writeText(str);
    setCopiedCoords(str);
    setTimeout(() => setCopiedCoords(null), 2000);
  };

  // Filtered & Sorted Places based on Search text, Category Pill, and Radius
  const processedPlaces = useMemo(() => {
    let list = [...places];

    // 1. Filter by Active Category Pill
    if (activeCategory && activeCategory.id !== "all") {
      const catId = activeCategory.id;
      list = list.filter((p) => {
        const categories = p.properties?.categories || [];
        const catStr = categories.join(",").toLowerCase();
        const catType = (p.properties?.categoryType || "").toLowerCase();
        const tag = (p.properties?.tag || "").toLowerCase();
        const name = (p.properties?.name || "").toLowerCase();
        const desc = (p.properties?.description || "").toLowerCase();

        if (catId === "museums") {
          return (
            catType === "museum" ||
            catStr.includes("museum") ||
            tag.includes("museum") ||
            tag.includes("art") ||
            name.includes("museum") ||
            name.includes("gallery") ||
            desc.includes("museum") ||
            desc.includes("art")
          );
        }
        if (catId === "landmarks") {
          return (
            catType === "landmark" ||
            catStr.includes("landmark") ||
            catStr.includes("monument") ||
            tag.includes("landmark") ||
            tag.includes("monument") ||
            tag.includes("arch") ||
            tag.includes("temple") ||
            tag.includes("bridge") ||
            tag.includes("wonder") ||
            tag.includes("fountain") ||
            tag.includes("marvel") ||
            name.includes("gate") ||
            name.includes("tower") ||
            name.includes("statue") ||
            name.includes("bridge") ||
            name.includes("temple") ||
            name.includes("fountain") ||
            name.includes("colosseum")
          );
        }
        if (catId === "history") {
          return (
            catType === "historic" ||
            catStr.includes("historic") ||
            catStr.includes("heritage") ||
            tag.includes("historic") ||
            tag.includes("heritage") ||
            tag.includes("unesco") ||
            tag.includes("fort") ||
            tag.includes("tomb") ||
            tag.includes("minar") ||
            tag.includes("temple") ||
            tag.includes("ruins") ||
            tag.includes("pantheon") ||
            tag.includes("forum") ||
            name.includes("fort") ||
            name.includes("tomb") ||
            name.includes("qila") ||
            name.includes("minar") ||
            name.includes("palace") ||
            name.includes("pantheon") ||
            name.includes("forum") ||
            name.includes("temple")
          );
        }
        if (catId === "viewpoints") {
          return (
            catType === "viewpoint" ||
            catStr.includes("viewpoint") ||
            catStr.includes("park") ||
            catStr.includes("nature") ||
            catStr.includes("garden") ||
            tag.includes("park") ||
            tag.includes("garden") ||
            tag.includes("greenway") ||
            tag.includes("botanical") ||
            tag.includes("promenade") ||
            tag.includes("ghat") ||
            name.includes("park") ||
            name.includes("garden") ||
            name.includes("nursery") ||
            name.includes("villa") ||
            name.includes("ghat") ||
            name.includes("observatory") ||
            name.includes("deck")
          );
        }
        return true;
      });
    }

    // 2. Filter by search input text
    if (filterText.trim()) {
      const q = filterText.toLowerCase();
      list = list.filter((p) => {
        const name = (p.properties?.name || "").toLowerCase();
        const desc = (p.properties?.description || "").toLowerCase();
        const formatted = (p.properties?.formatted || "").toLowerCase();
        const tag = (p.properties?.tag || "").toLowerCase();
        return name.includes(q) || desc.includes(q) || formatted.includes(q) || tag.includes(q);
      });
    }

    // 3. Compute Distance
    list = list.map((p) => {
      const pLat = p.properties?.lat ?? p.geometry?.coordinates?.[1];
      const pLon = p.properties?.lon ?? p.geometry?.coordinates?.[0];
      const dist = calculateDistance(selectedCity.lat, selectedCity.lon, pLat, pLon);
      return { ...p, _distance: dist };
    });

    // 4. Filter by Search Radius (in km)
    if (searchRadius) {
      const maxRadiusKm = searchRadius / 1000;
      list = list.filter((p) => {
        if (p._distance === null || p._distance === undefined) return true;
        return p._distance <= maxRadiusKm;
      });
    }

    list.sort((a, b) => (a._distance || 0) - (b._distance || 0));
    return list;
  }, [places, filterText, selectedCity, activeCategory, searchRadius]);

  const categoriesList = [
    { id: "all", label: "All Highlights", icon: "✨", geoapifyParam: "tourism.attraction,tourism.sights,heritage,entertainment.museum" },
    { id: "landmarks", label: "Landmarks", icon: "🗽", geoapifyParam: "tourism.attraction,tourism.sights,building.historic,heritage" },
    { id: "museums", label: "Museums & Art", icon: "🏛️", geoapifyParam: "entertainment.museum,tourism.attraction,tourism.sights" },
    { id: "history", label: "Historic Sites", icon: "🏰", geoapifyParam: "heritage,building.historic,tourism.attraction,tourism.sights" },
    { id: "viewpoints", label: "Parks & Views", icon: "🔭", geoapifyParam: "tourism.attraction,tourism.sights,leisure.park" }
  ];

  const currentRadiusLabel = RADIUS_OPTIONS.find((r) => r.value === searchRadius)?.label || `${searchRadius / 1000} km`;
  const heroImage = CITY_IMAGE_HEROES[selectedCity.cityName] || CITY_IMAGE_HEROES["default"];

  return (
    <div style={ui.wrapper}>
      {/* CSS Reset for smooth scrollbars & custom select dropdowns */}
      <style>{`
        .custom-no-scrollbar::-webkit-scrollbar { display: none; }
        .custom-no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .attraction-card-hover:hover { transform: translateY(-4px); box-shadow: 0 12px 30px rgba(0,0,0,0.45); border-color: rgba(255,255,255,0.18) !important; }
        .city-tab-hover:hover { background: rgba(255,255,255,0.15) !important; color: #fff !important; }
        .dropdown-item-hover:hover { background-color: rgba(59, 130, 246, 0.25) !important; color: #ffffff !important; }
      `}</style>

      {/* ========================================================================= */}
      {/* 1. LUSH TRAVEL DESTINATION HERO                                           */}
      {/* ========================================================================= */}
      <div style={{ ...ui.heroContainer, backgroundImage: `linear-gradient(180deg, rgba(11, 15, 25, 0.45) 0%, rgba(11, 15, 25, 0.92) 100%), url(${heroImage})` }}>
        <div style={ui.heroHeaderNav}>
          {/* Popular City Quick Navigation */}
          <div className="custom-no-scrollbar" style={ui.cityPillsRow}>
            {POPULAR_CITIES.map((c) => {
              const isCurrent = selectedCity.cityName.toLowerCase() === c.name.toLowerCase() || selectedCity.cityName.toLowerCase().includes(c.short.toLowerCase());
              return (
                <button
                  key={c.name}
                  className="city-tab-hover"
                  style={{
                    ...ui.cityPillBtn,
                    ...(isCurrent ? ui.cityPillBtnActive : {})
                  }}
                  onClick={() => handleCitySelect(c)}
                >
                  <span style={{ marginRight: "4px" }}>{c.flag}</span>
                  {c.name}
                </button>
              );
            })}
          </div>

          <button
            style={ui.gearIconBtn}
            onClick={() => {
              setTempApiKey(apiKey);
              setShowKeyModal(true);
            }}
            title="API & Location Settings"
          >
            ⚙️
          </button>
        </div>

        {/* Hero Title & Destination Info */}
        <div style={ui.heroMainContent}>
          <div style={ui.heroTagRow}>
            <span style={ui.exploreBadge}>DISCOVER DESTINATION</span>
            <span style={ui.heroTimeBadge}>🕒 {selectedCity.timezone.replace("_", " ")}</span>
          </div>

          <h1 style={ui.heroTitle}>
            Explore {selectedCity.cityName}
            {selectedCity.country && <span style={ui.heroCountry}>, {selectedCity.country}</span>}
          </h1>
          <p style={ui.heroSubtitle}>
            Top-rated sights, landmarks, and culture within {(searchRadius / 1000).toFixed(0)} km of city center
          </p>

          {/* Direct City Search Input inside Hero */}
          <form onSubmit={handleCustomCitySearch} style={ui.heroSearchForm}>
            <input
              type="text"
              placeholder="Search any city worldwide (e.g. Rome, Kolkata, Paris, Tokyo, London, Sydney)..."
              value={citySearchInput}
              onChange={(e) => setCitySearchInput(e.target.value)}
              style={ui.heroSearchInput}
            />
            <button type="submit" style={ui.heroSearchBtn} disabled={resolvingCity}>
              {resolvingCity ? "Locating... ✈️" : "Explore City 🚀"}
            </button>
          </form>
        </div>

        {/* Quick View Mode Switcher Inside Hero */}
        <div style={ui.viewTabBar}>
          <button
            style={{
              ...ui.viewTabBtn,
              ...(activeTab === "cards" ? ui.viewTabBtnActive : {})
            }}
            onClick={() => setActiveTab("cards")}
          >
            🎴 Discover ({processedPlaces.length})
          </button>
          <button
            style={{
              ...ui.viewTabBtn,
              ...(activeTab === "map" ? ui.viewTabBtnActive : {})
            }}
            onClick={() => setActiveTab("map")}
          >
            🗺️ Interactive Map
          </button>
          <button
            style={{
              ...ui.viewTabBtn,
              ...(activeTab === "itinerary" ? ui.viewTabBtnActive : {})
            }}
            onClick={() => setActiveTab("itinerary")}
          >
            🗓️ Day Itinerary {itinerary.length > 0 && <span style={ui.itineraryBadge}>{itinerary.length}</span>}
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. FILTER & DISCOVERY TOOLBAR                                             */}
      {/* ========================================================================= */}
      <div style={ui.toolbar}>
        {/* Category Pills */}
        <div className="custom-no-scrollbar" style={ui.categoryPillsContainer}>
          {categoriesList.map((cat) => {
            const isSelected = activeCategory.id === cat.id;
            return (
              <button
                key={cat.id}
                style={{
                  ...ui.categoryBtn,
                  ...(isSelected ? ui.categoryBtnActive : {})
                }}
                onClick={() => setActiveCategory(cat)}
              >
                <span style={{ marginRight: "6px" }}>{cat.icon}</span>
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Filter Input & Custom Radius Dropdown */}
        <div style={ui.filterControlsRow}>
          <div style={ui.searchBox}>
            <span style={{ marginRight: "8px", opacity: 0.6 }}>🔍</span>
            <input
              type="text"
              placeholder={`Filter in ${selectedCity.cityName}...`}
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              style={ui.searchBarInput}
            />
            {filterText && (
              <button style={ui.clearSearchBtn} onClick={() => setFilterText("")}>
                ✕
              </button>
            )}
          </div>

          {/* Fully Custom Styled Radius Dropdown */}
          <div ref={dropdownRef} style={ui.customDropdownWrapper}>
            <button
              style={ui.customDropdownBtn}
              onClick={() => setRadiusDropdownOpen(!radiusDropdownOpen)}
            >
              <span style={{ fontSize: "11px", color: "#94a3b8", marginRight: "4px" }}>Radius:</span>
              <span style={{ fontWeight: "700", color: "#ffffff" }}>{currentRadiusLabel}</span>
              <span style={{ marginLeft: "6px", fontSize: "10px", color: "#94a3b8" }}>
                {radiusDropdownOpen ? "▲" : "▼"}
              </span>
            </button>

            {radiusDropdownOpen && (
              <div style={ui.customDropdownMenu}>
                {RADIUS_OPTIONS.map((opt) => {
                  const isSelected = opt.value === searchRadius;
                  return (
                    <div
                      key={opt.value}
                      className="dropdown-item-hover"
                      style={{
                        ...ui.customDropdownItem,
                        ...(isSelected ? ui.customDropdownItemActive : {})
                      }}
                      onClick={() => {
                        setSearchRadius(opt.value);
                        setRadiusDropdownOpen(false);
                      }}
                    >
                      <span>{opt.label}</span>
                      {isSelected && <span style={{ color: "#3b82f6", fontWeight: "bold" }}>✓</span>}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. MAIN VIEWS (CARDS, MAP, ITINERARY)                                    */}
      {/* ========================================================================= */}
      {loading ? (
        <div style={ui.cardsGrid}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} style={ui.skeletonCard}>
              <div style={ui.skeletonImg} />
              <div style={{ padding: "16px" }}>
                <div style={ui.skeletonLineTitle} />
                <div style={ui.skeletonLineSub} />
                <div style={ui.skeletonLineSubSmall} />
              </div>
            </div>
          ))}
        </div>
      ) : processedPlaces.length === 0 ? (
        <div style={ui.emptyState}>
          <div style={{ fontSize: "48px", marginBottom: "12px" }}>🏛️</div>
          <h3 style={{ color: "#fff", margin: "0 0 6px" }}>No {activeCategory.label} Found</h3>
          <p style={{ color: "#94a3b8", fontSize: "14px", margin: "0 0 20px", maxWidth: "400px" }}>
            No attractions matched "{activeCategory.label}" within {(searchRadius / 1000).toFixed(0)} km of {selectedCity.cityName}.
          </p>
          <button
            style={ui.primaryActionButton}
            onClick={() => {
              setFilterText("");
              setActiveCategory(categoriesList[0]);
              setSearchRadius(10000);
            }}
          >
            Show All Highlights (10 km)
          </button>
        </div>
      ) : (
        <>
          {/* TAB 1: BEAUTIFUL CARD GRID */}
          {activeTab === "cards" && (
            <div style={ui.cardsGrid}>
              {processedPlaces.map((place, idx) => {
                const p = place.properties || {};
                const name = p.name || "Tourist Attraction";
                const pLat = p.lat ?? place.geometry?.coordinates?.[1];
                const pLon = p.lon ?? place.geometry?.coordinates?.[0];
                const dist = place._distance;
                const imgUrl = getCardImage(place);
                const isSaved = itinerary.some((item) => item?.properties?.name === name);
                const rating = p.rating || 4.8;
                const reviews = p.reviews || "12.4k";
                const tag = p.tag || "Must Visit";

                const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  name + " " + selectedCity.cityName
                )}`;

                return (
                  <div
                    key={name + idx}
                    className="attraction-card-hover"
                    style={ui.attractionCard}
                    onClick={() => setSelectedPlace(place)}
                  >
                    {/* Visual Card Image Header */}
                    <div style={{ ...ui.cardImageWrapper, backgroundImage: `url(${imgUrl})` }}>
                      <div style={ui.cardImageGradient} />

                      {/* Top Badges */}
                      <div style={ui.cardImageTopRow}>
                        <span style={ui.cardTagBadge}>{tag}</span>
                        <button
                          style={{
                            ...ui.cardHeartBtn,
                            ...(isSaved ? ui.cardHeartBtnActive : {})
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleItinerary(place);
                          }}
                          title={isSaved ? "Saved to Trip" : "Add to Trip Itinerary"}
                        >
                          {isSaved ? "❤️ Saved" : "🤍 + Trip"}
                        </button>
                      </div>

                      {/* Bottom Image Info */}
                      <div style={ui.cardImageBottomRow}>
                        <div style={ui.ratingPill}>
                          ⭐ {rating} <span style={{ opacity: 0.7, fontSize: "11px" }}>({reviews})</span>
                        </div>
                        {dist !== null && (
                          <div style={ui.distanceTag}>
                            🚶 {dist < 1 ? `${(dist * 1000).toFixed(0)} m from center` : `${dist.toFixed(1)} km from center`}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Card Body */}
                    <div style={ui.cardBody}>
                      <h3 style={ui.cardTitle}>{name}</h3>

                      {p.description ? (
                        <p style={ui.cardDescription}>{p.description}</p>
                      ) : (
                        <p style={ui.cardDescriptionMuted}>
                          Popular cultural point of interest in {selectedCity.cityName}. Click to view location and travel details.
                        </p>
                      )}

                      {p.formatted && (
                        <div style={ui.addressRow}>
                          <span style={{ marginRight: "6px", fontSize: "12px" }}>📍</span>
                          <span style={ui.addressText}>{p.formatted}</span>
                        </div>
                      )}

                      {/* Card Footer Actions */}
                      <div style={ui.cardFooter}>
                        <div
                          style={ui.coordsButton}
                          onClick={(e) => handleCopyCoords(pLat, pLon, e)}
                          title="Copy Latitude & Longitude"
                        >
                          <span>🌐 {pLat?.toFixed(4)}, {pLon?.toFixed(4)}</span>
                        </div>

                        <div style={{ display: "flex", gap: "8px" }}>
                          <a
                            href={gmapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={ui.directionLink}
                            onClick={(e) => e.stopPropagation()}
                          >
                            🗺️ Directions
                          </a>
                          <button
                            style={ui.detailsButton}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedPlace(place);
                            }}
                          >
                            Guide →
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 2: INTERACTIVE RADAR & MAP VIEW */}
          {activeTab === "map" && (
            <div style={ui.mapViewContainer}>
              <div style={ui.mapSidebar}>
                <div style={ui.mapSidebarHeader}>
                  <h4 style={{ margin: 0, color: "#fff", fontSize: "15px" }}>
                    {activeCategory.label} ({processedPlaces.length})
                  </h4>
                  <span style={{ fontSize: "12px", color: "#94a3b8" }}>
                    Scope: {(searchRadius / 1000).toFixed(0)} km
                  </span>
                </div>

                <div className="custom-no-scrollbar" style={ui.mapSidebarScroll}>
                  {processedPlaces.map((place, idx) => {
                    const name = place.properties?.name || `Place ${idx + 1}`;
                    const isSelected = selectedPlace?.properties?.name === name;
                    return (
                      <div
                        key={name + idx}
                        style={{
                          ...ui.mapSidebarItem,
                          ...(isSelected ? ui.mapSidebarItemActive : {})
                        }}
                        onClick={() => setSelectedPlace(place)}
                      >
                        <div style={ui.mapPinNumber}>{idx + 1}</div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={ui.mapSidebarItemName}>{name}</div>
                          <div style={ui.mapSidebarItemDist}>
                            {place._distance ? `${place._distance.toFixed(1)} km from center` : "Nearby"}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Map Canvas */}
              <div style={ui.mapCanvas}>
                {/* Center Hub */}
                <div style={ui.mapCenterHub}>
                  <div style={ui.mapCenterPulse} />
                  <div style={ui.mapCenterBadge}>📍 {selectedCity.cityName} Center</div>
                </div>

                {/* Plotted Attraction Pins */}
                {processedPlaces.map((place, idx) => {
                  const pLat = place.properties?.lat ?? place.geometry?.coordinates?.[1];
                  const pLon = place.properties?.lon ?? place.geometry?.coordinates?.[0];
                  const deltaLat = pLat - selectedCity.lat;
                  const deltaLon = pLon - selectedCity.lon;
                  const scale = (searchRadius / 5000) * 0.04;
                  const leftPercent = Math.min(Math.max(50 + (deltaLon / scale) * 40, 10), 90);
                  const topPercent = Math.min(Math.max(50 - (deltaLat / scale) * 40, 10), 90);
                  const isSelected = selectedPlace?.properties?.name === place.properties?.name;

                  return (
                    <div
                      key={idx}
                      style={{
                        ...ui.mapPinPoint,
                        left: `${leftPercent}%`,
                        top: `${topPercent}%`
                      }}
                      onClick={() => setSelectedPlace(place)}
                    >
                      <div
                        style={{
                          ...ui.mapPinBubble,
                          ...(isSelected ? ui.mapPinBubbleSelected : {})
                        }}
                      >
                        {idx + 1}
                      </div>
                      <div style={ui.mapPinLabel}>
                        {place.properties?.name}
                      </div>
                    </div>
                  );
                })}

                <div style={ui.mapBottomBar}>
                  <span style={ui.mapTagInfo}>
                    Center: {selectedCity.lat.toFixed(4)}°, {selectedCity.lon.toFixed(4)}°
                  </span>
                  <a
                    href={`https://www.google.com/maps/search/tourist+attractions/@${selectedCity.lat},${selectedCity.lon},14z`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={ui.openFullMapsBtn}
                  >
                    Open in Google Maps ↗
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CUSTOM DAY TRIP ITINERARY */}
          {activeTab === "itinerary" && (
            <div style={ui.itineraryContainer}>
              <div style={ui.itineraryHeader}>
                <div>
                  <h3 style={{ margin: "0 0 4px", color: "#fff", fontSize: "18px" }}>
                    🗓️ Perfect Day in {selectedCity.cityName}
                  </h3>
                  <p style={{ margin: 0, color: "#94a3b8", fontSize: "13px" }}>
                    Your customized walking & sightseeing itinerary ({itinerary.length} destinations)
                  </p>
                </div>

                {itinerary.length > 0 && (
                  <button style={ui.clearItineraryBtn} onClick={() => setItinerary([])}>
                    Reset Stops
                  </button>
                )}
              </div>

              {itinerary.length === 0 ? (
                <div style={ui.emptyItinerary}>
                  <div style={{ fontSize: "40px", marginBottom: "10px" }}>🎒</div>
                  <h4 style={{ color: "#fff", margin: "0 0 6px" }}>Your Itinerary is Empty</h4>
                  <p style={{ color: "#94a3b8", fontSize: "13px", margin: "0 0 16px" }}>
                    Click "+ Trip" or ❤️ on any attraction card to add stops to your day itinerary.
                  </p>
                  <button style={ui.primaryActionButton} onClick={() => setActiveTab("cards")}>
                    Browse Top Sights
                  </button>
                </div>
              ) : (
                <div style={ui.timelineList}>
                  {itinerary.map((item, idx) => {
                    const name = item.properties?.name;
                    const pLat = item.properties?.lat ?? item.geometry?.coordinates?.[1];
                    const pLon = item.properties?.lon ?? item.geometry?.coordinates?.[0];
                    const img = getCardImage(item);
                    const slotTimes = ["Morning (09:30 AM)", "Midday (12:00 PM)", "Afternoon (02:30 PM)", "Late Afternoon (04:30 PM)", "Evening (07:00 PM)"];
                    const timeSlot = slotTimes[idx] || `Stop ${idx + 1}`;

                    return (
                      <div key={name + idx} style={ui.timelineItem}>
                        <div style={ui.timelineTimeCol}>
                          <span style={ui.timelineTimeText}>{timeSlot}</span>
                          <div style={ui.timelineNumberBadge}>{idx + 1}</div>
                        </div>

                        <div style={ui.timelineCard}>
                          <div style={{ ...ui.timelineThumb, backgroundImage: `url(${img})` }} />
                          <div style={{ flex: 1 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                              <h4 style={ui.timelineTitle}>{name}</h4>
                              <button
                                style={ui.timelineDeleteBtn}
                                onClick={() => toggleItinerary(item)}
                                title="Remove from Itinerary"
                              >
                                ✕
                              </button>
                            </div>

                            {item.properties?.description && (
                              <p style={ui.timelineDesc}>{item.properties.description}</p>
                            )}

                            <div style={ui.timelineActionsRow}>
                              <span style={{ fontSize: "12px", color: "#60a5fa" }}>
                                🌐 {pLat?.toFixed(4)}, {pLon?.toFixed(4)}
                              </span>
                              <a
                                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                                  name + " " + selectedCity.cityName
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={ui.walkRouteBtn}
                              >
                                🚶 Walking Route ↗
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* ========================================================================= */}
      {/* 4. ATTRACTION DETAIL MODAL / DRAWER                                       */}
      {/* ========================================================================= */}
      {selectedPlace && (
        <div style={ui.modalOverlay} onClick={() => setSelectedPlace(null)}>
          <div style={ui.modalCard} onClick={(e) => e.stopPropagation()}>
            {/* Modal Hero Image */}
            <div style={{ ...ui.modalHeroImage, backgroundImage: `url(${getCardImage(selectedPlace)})` }}>
              <div style={ui.modalImageGradient} />
              <button style={ui.modalCloseCircle} onClick={() => setSelectedPlace(null)}>
                ✕
              </button>
              <div style={ui.modalHeroInfo}>
                <span style={ui.modalCategoryBadge}>
                  {selectedPlace.properties?.tag || "Featured Attraction"}
                </span>
                <h2 style={ui.modalHeroTitle}>{selectedPlace.properties?.name}</h2>
              </div>
            </div>

            {/* Modal Content */}
            <div style={ui.modalBody}>
              {selectedPlace.properties?.description && (
                <div style={ui.modalSection}>
                  <h4 style={ui.modalSectionTitle}>📖 About this Place</h4>
                  <p style={ui.modalDescriptionText}>{selectedPlace.properties.description}</p>
                </div>
              )}

              <div style={ui.modalSection}>
                <h4 style={ui.modalSectionTitle}>📍 Exact Coordinates & Location</h4>
                <div style={ui.modalCoordsRow}>
                  <div>
                    <strong>Latitude:</strong>{" "}
                    {(selectedPlace.properties?.lat ?? selectedPlace.geometry?.coordinates?.[1])?.toFixed(6)}
                    <br />
                    <strong>Longitude:</strong>{" "}
                    {(selectedPlace.properties?.lon ?? selectedPlace.geometry?.coordinates?.[0])?.toFixed(6)}
                  </div>
                  <button
                    style={ui.copyModalBtn}
                    onClick={(e) =>
                      handleCopyCoords(
                        selectedPlace.properties?.lat ?? selectedPlace.geometry?.coordinates?.[1],
                        selectedPlace.properties?.lon ?? selectedPlace.geometry?.coordinates?.[0],
                        e
                      )
                    }
                  >
                    {copiedCoords ? "✓ Copied!" : "📋 Copy Coordinates"}
                  </button>
                </div>
              </div>

              {selectedPlace.properties?.formatted && (
                <div style={ui.modalSection}>
                  <h4 style={ui.modalSectionTitle}>📮 Formatted Address</h4>
                  <p style={{ margin: 0, fontSize: "14px", color: "#cbd5e1" }}>
                    {selectedPlace.properties.formatted}
                  </p>
                </div>
              )}
            </div>

            {/* Modal Bottom Actions */}
            <div style={ui.modalFooter}>
              <button
                style={{
                  ...ui.modalTripToggleBtn,
                  ...(itinerary.some((i) => i.properties?.name === selectedPlace.properties?.name)
                    ? ui.modalTripToggleBtnActive
                    : {})
                }}
                onClick={() => toggleItinerary(selectedPlace)}
              >
                {itinerary.some((i) => i.properties?.name === selectedPlace.properties?.name)
                  ? "❤️ In Your Day Trip"
                  : "+ Add to Day Trip"}
              </button>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  selectedPlace.properties?.name + " " + selectedCity.cityName
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                style={ui.modalNavigateBtn}
              >
                🗺️ Navigate with Google Maps
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. SETTINGS & API KEY MODAL                                              */}
      {/* ========================================================================= */}
      {showKeyModal && (
        <div style={ui.modalOverlay} onClick={() => setShowKeyModal(false)}>
          <div style={{ ...ui.modalCard, maxWidth: "500px" }} onClick={(e) => e.stopPropagation()}>
            <div style={{ padding: "20px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ margin: 0, color: "#fff", fontSize: "17px" }}>⚙️ Geoapify API Settings</h3>
              <button style={ui.modalCloseCircle} onClick={() => setShowKeyModal(false)}>✕</button>
            </div>

            <div style={{ padding: "20px" }}>
              <p style={{ color: "#94a3b8", fontSize: "13px", lineHeight: 1.5, margin: "0 0 14px" }}>
                Places are retrieved live using the <strong>Geoapify Places API v2</strong>. You can enter your personal project API key from{" "}
                <a href="https://www.geoapify.com/" target="_blank" rel="noopener noreferrer" style={{ color: "#60a5fa" }}>
                  geoapify.com
                </a>.
              </p>

              <label style={{ display: "block", fontSize: "12px", color: "#cbd5e1", marginBottom: "6px", fontWeight: "600" }}>
                Geoapify API Key:
              </label>
              <input
                type="text"
                value={tempApiKey}
                onChange={(e) => setTempApiKey(e.target.value)}
                placeholder="Enter API key..."
                style={ui.apiKeyInput}
              />
            </div>

            <div style={ui.modalFooter}>
              <button
                style={ui.resetKeyBtn}
                onClick={() => setTempApiKey(DEFAULT_GEOAPIFY_KEY)}
              >
                Reset Default Key
              </button>
              <button
                style={ui.primaryActionButton}
                onClick={() => {
                  setApiKey(tempApiKey.trim());
                  localStorage.setItem("GEOAPIFY_KEY", tempApiKey.trim());
                  setShowKeyModal(false);
                  fetchPlaces();
                }}
              >
                Save & Refresh
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// 4. LUXURY TRAVEL DESIGN SYSTEM (Sleek, User-First, Consumer Aesthetics)
// =========================================================================
const ui = {
  wrapper: {
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    color: "#f1f5f9",
    backgroundColor: "#0b0f19",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)",
    maxWidth: "1100px",
    margin: "0 auto",
    boxSizing: "border-box"
  },

  // HERO COVER
  heroContainer: {
    backgroundSize: "cover",
    backgroundPosition: "center",
    padding: "24px 24px 16px 24px",
    borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
    position: "relative"
  },
  heroHeaderNav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "18px",
    gap: "10px"
  },
  cityPillsRow: {
    display: "flex",
    gap: "8px",
    overflowX: "auto",
    paddingBottom: "2px"
  },
  cityPillBtn: {
    backgroundColor: "rgba(15, 23, 42, 0.75)",
    backdropFilter: "blur(8px)",
    border: "1px solid rgba(255, 255, 255, 0.14)",
    color: "#cbd5e1",
    padding: "6px 14px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer",
    whiteSpace: "nowrap",
    transition: "all 0.2s ease"
  },
  cityPillBtnActive: {
    backgroundColor: "#2563eb",
    borderColor: "#3b82f6",
    color: "#ffffff",
    boxShadow: "0 0 14px rgba(37, 99, 235, 0.5)"
  },
  gearIconBtn: {
    backgroundColor: "rgba(15, 23, 42, 0.75)",
    border: "1px solid rgba(255, 255, 255, 0.12)",
    color: "#cbd5e1",
    width: "34px",
    height: "34px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    fontSize: "14px"
  },
  heroMainContent: {
    marginBottom: "20px"
  },
  heroTagRow: {
    display: "flex",
    gap: "8px",
    alignItems: "center",
    marginBottom: "8px"
  },
  exploreBadge: {
    backgroundColor: "rgba(59, 130, 246, 0.25)",
    border: "1px solid rgba(59, 130, 246, 0.45)",
    color: "#93c5fd",
    fontSize: "10px",
    fontWeight: "800",
    letterSpacing: "0.8px",
    padding: "3px 8px",
    borderRadius: "6px"
  },
  heroTimeBadge: {
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    color: "#cbd5e1",
    fontSize: "11px",
    padding: "3px 8px",
    borderRadius: "6px"
  },
  heroTitle: {
    fontSize: "28px",
    fontWeight: "800",
    margin: "0 0 6px 0",
    color: "#ffffff",
    letterSpacing: "-0.5px",
    textShadow: "0 2px 8px rgba(0,0,0,0.5)"
  },
  heroCountry: {
    fontWeight: "400",
    color: "#94a3b8",
    fontSize: "22px"
  },
  heroSubtitle: {
    margin: "0 0 14px 0",
    fontSize: "13px",
    color: "#cbd5e1",
    textShadow: "0 1px 4px rgba(0,0,0,0.5)"
  },
  heroSearchForm: {
    display: "flex",
    gap: "8px",
    maxWidth: "560px",
    backgroundColor: "rgba(15, 23, 42, 0.8)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255, 255, 255, 0.16)",
    borderRadius: "12px",
    padding: "4px"
  },
  heroSearchInput: {
    flex: 1,
    backgroundColor: "transparent",
    border: "none",
    padding: "8px 12px",
    color: "#ffffff",
    fontSize: "13px",
    outline: "none"
  },
  heroSearchBtn: {
    backgroundColor: "#2563eb",
    color: "#ffffff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: "700",
    cursor: "pointer"
  },
  viewTabBar: {
    display: "flex",
    backgroundColor: "rgba(15, 23, 42, 0.8)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255, 255, 255, 0.12)",
    borderRadius: "12px",
    padding: "4px",
    gap: "4px",
    maxWidth: "480px"
  },
  viewTabBtn: {
    flex: 1,
    backgroundColor: "transparent",
    border: "none",
    color: "#94a3b8",
    padding: "8px 12px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    transition: "all 0.2s ease"
  },
  viewTabBtnActive: {
    backgroundColor: "rgba(255, 255, 255, 0.14)",
    color: "#ffffff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.3)"
  },
  itineraryBadge: {
    backgroundColor: "#ef4444",
    color: "#fff",
    fontSize: "10px",
    fontWeight: "800",
    padding: "1px 6px",
    borderRadius: "10px"
  },

  // TOOLBAR
  toolbar: {
    padding: "16px 20px",
    borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  categoryPillsContainer: {
    display: "flex",
    gap: "8px",
    overflowX: "auto",
    paddingBottom: "2px"
  },
  categoryBtn: {
    backgroundColor: "rgba(30, 41, 59, 0.6)",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    color: "#94a3b8",
    padding: "7px 14px",
    borderRadius: "18px",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer",
    whiteSpace: "nowrap",
    transition: "all 0.2s ease"
  },
  categoryBtnActive: {
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    borderColor: "#3b82f6",
    color: "#93c5fd"
  },
  filterControlsRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "10px"
  },
  searchBox: {
    display: "flex",
    alignItems: "center",
    backgroundColor: "rgba(15, 23, 42, 0.7)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "8px",
    padding: "6px 12px",
    flex: "1 1 240px",
    maxWidth: "360px"
  },
  searchBarInput: {
    backgroundColor: "transparent",
    border: "none",
    color: "#f1f5f9",
    fontSize: "12px",
    outline: "none",
    width: "100%"
  },
  clearSearchBtn: {
    backgroundColor: "transparent",
    border: "none",
    color: "#94a3b8",
    cursor: "pointer",
    fontSize: "11px"
  },

  // CUSTOM RADIUS DROPDOWN (No OS select glitches!)
  customDropdownWrapper: {
    position: "relative",
    display: "inline-block"
  },
  customDropdownBtn: {
    backgroundColor: "#111827",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    color: "#f8fafc",
    padding: "8px 14px",
    borderRadius: "8px",
    fontSize: "12px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "4px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.3)"
  },
  customDropdownMenu: {
    position: "absolute",
    right: 0,
    top: "calc(100% + 6px)",
    backgroundColor: "#0f172a",
    border: "1px solid rgba(255, 255, 255, 0.18)",
    borderRadius: "10px",
    padding: "4px",
    minWidth: "190px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.7)",
    zIndex: 9999
  },
  customDropdownItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "8px 12px",
    fontSize: "12px",
    color: "#cbd5e1",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "all 0.15s ease"
  },
  customDropdownItemActive: {
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    color: "#ffffff",
    fontWeight: "700"
  },

  // CARD GRID
  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))",
    gap: "16px",
    padding: "20px"
  },
  attractionCard: {
    backgroundColor: "#111827",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    borderRadius: "14px",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    cursor: "pointer",
    transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)"
  },
  cardImageWrapper: {
    height: "140px",
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "10px 12px"
  },
  cardImageGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%)",
    zIndex: 1
  },
  cardImageTopRow: {
    position: "relative",
    zIndex: 2,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  cardTagBadge: {
    backgroundColor: "rgba(0, 0, 0, 0.65)",
    backdropFilter: "blur(6px)",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    color: "#f8fafc",
    fontSize: "10px",
    fontWeight: "700",
    padding: "3px 8px",
    borderRadius: "6px",
    textTransform: "uppercase",
    letterSpacing: "0.5px"
  },
  cardHeartBtn: {
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    backdropFilter: "blur(6px)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    color: "#f8fafc",
    borderRadius: "16px",
    padding: "3px 9px",
    fontSize: "11px",
    fontWeight: "600",
    cursor: "pointer"
  },
  cardHeartBtnActive: {
    backgroundColor: "#ef4444",
    borderColor: "#ef4444",
    color: "#ffffff"
  },
  cardImageBottomRow: {
    position: "relative",
    zIndex: 2,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  ratingPill: {
    backgroundColor: "rgba(15, 23, 42, 0.8)",
    color: "#fef08a",
    fontSize: "11px",
    fontWeight: "700",
    padding: "3px 7px",
    borderRadius: "6px"
  },
  distanceTag: {
    backgroundColor: "rgba(15, 23, 42, 0.8)",
    color: "#93c5fd",
    fontSize: "11px",
    fontWeight: "600",
    padding: "3px 7px",
    borderRadius: "6px"
  },
  cardBody: {
    padding: "14px 16px",
    display: "flex",
    flexDirection: "column",
    flex: 1
  },
  cardTitle: {
    fontSize: "16px",
    fontWeight: "700",
    color: "#ffffff",
    margin: "0 0 6px 0",
    lineHeight: "1.3"
  },
  cardDescription: {
    fontSize: "12px",
    color: "#94a3b8",
    lineHeight: "1.5",
    margin: "0 0 10px 0",
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden"
  },
  cardDescriptionMuted: {
    fontSize: "12px",
    color: "#64748b",
    fontStyle: "italic",
    margin: "0 0 10px 0"
  },
  addressRow: {
    display: "flex",
    alignItems: "center",
    fontSize: "11px",
    color: "#64748b",
    marginBottom: "12px"
  },
  addressText: {
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  },
  cardFooter: {
    marginTop: "auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderTop: "1px solid rgba(255, 255, 255, 0.06)",
    paddingTop: "10px"
  },
  coordsButton: {
    fontSize: "10px",
    color: "#60a5fa",
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    padding: "3px 6px",
    borderRadius: "4px",
    cursor: "pointer"
  },
  directionLink: {
    color: "#94a3b8",
    textDecoration: "none",
    fontSize: "11px",
    padding: "4px 8px",
    borderRadius: "6px",
    backgroundColor: "rgba(255, 255, 255, 0.05)"
  },
  detailsButton: {
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    border: "1px solid rgba(59, 130, 246, 0.3)",
    color: "#93c5fd",
    fontSize: "11px",
    fontWeight: "600",
    padding: "4px 9px",
    borderRadius: "6px",
    cursor: "pointer"
  },

  // MAP VIEW
  mapViewContainer: {
    display: "flex",
    height: "460px",
    margin: "16px 20px",
    backgroundColor: "#111827",
    borderRadius: "14px",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    overflow: "hidden"
  },
  mapSidebar: {
    width: "260px",
    borderRight: "1px solid rgba(255, 255, 255, 0.08)",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#0b0f19"
  },
  mapSidebarHeader: {
    padding: "14px",
    borderBottom: "1px solid rgba(255, 255, 255, 0.06)"
  },
  mapSidebarScroll: {
    flex: 1,
    overflowY: "auto"
  },
  mapSidebarItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 14px",
    borderBottom: "1px solid rgba(255, 255, 255, 0.04)",
    cursor: "pointer",
    transition: "background 0.2s ease"
  },
  mapSidebarItemActive: {
    backgroundColor: "rgba(59, 130, 246, 0.15)"
  },
  mapPinNumber: {
    width: "20px",
    height: "20px",
    borderRadius: "50%",
    backgroundColor: "#2563eb",
    color: "#fff",
    fontSize: "10px",
    fontWeight: "700",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0
  },
  mapSidebarItemName: {
    fontSize: "12px",
    fontWeight: "600",
    color: "#f1f5f9",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  },
  mapSidebarItemDist: {
    fontSize: "10px",
    color: "#64748b"
  },
  mapCanvas: {
    flex: 1,
    position: "relative",
    background: "radial-gradient(circle at center, #1e293b 0%, #0f172a 60%, #020617 100%)",
    overflow: "hidden"
  },
  mapCenterHub: {
    position: "absolute",
    left: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    zIndex: 2
  },
  mapCenterPulse: {
    position: "absolute",
    width: "160px",
    height: "160px",
    borderRadius: "50%",
    border: "1px dashed rgba(59, 130, 246, 0.4)",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)"
  },
  mapCenterBadge: {
    backgroundColor: "#ef4444",
    color: "#ffffff",
    fontSize: "11px",
    fontWeight: "700",
    padding: "3px 8px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(239, 68, 68, 0.7)"
  },
  mapPinPoint: {
    position: "absolute",
    transform: "translate(-50%, -50%)",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    zIndex: 3
  },
  mapPinBubble: {
    backgroundColor: "#2563eb",
    color: "#fff",
    fontSize: "10px",
    fontWeight: "700",
    width: "22px",
    height: "22px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "2px solid #ffffff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.5)"
  },
  mapPinBubbleSelected: {
    backgroundColor: "#eab308",
    transform: "scale(1.3)",
    boxShadow: "0 0 12px #eab308"
  },
  mapPinLabel: {
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    color: "#fff",
    fontSize: "10px",
    padding: "2px 6px",
    borderRadius: "4px",
    marginTop: "4px",
    whiteSpace: "nowrap",
    maxWidth: "120px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    pointerEvents: "none"
  },
  mapBottomBar: {
    position: "absolute",
    bottom: "12px",
    right: "12px",
    display: "flex",
    gap: "8px",
    alignItems: "center"
  },
  mapTagInfo: {
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    fontSize: "10px",
    color: "#94a3b8",
    padding: "3px 8px",
    borderRadius: "6px"
  },
  openFullMapsBtn: {
    backgroundColor: "#2563eb",
    color: "#fff",
    textDecoration: "none",
    fontSize: "11px",
    fontWeight: "600",
    padding: "5px 10px",
    borderRadius: "6px"
  },

  // ITINERARY
  itineraryContainer: {
    padding: "20px",
    margin: "16px 20px",
    backgroundColor: "#111827",
    borderRadius: "14px",
    border: "1px solid rgba(255, 255, 255, 0.08)"
  },
  itineraryHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
    paddingBottom: "12px",
    borderBottom: "1px solid rgba(255, 255, 255, 0.08)"
  },
  clearItineraryBtn: {
    backgroundColor: "transparent",
    border: "1px solid rgba(239, 68, 68, 0.4)",
    color: "#f87171",
    fontSize: "11px",
    padding: "4px 10px",
    borderRadius: "6px",
    cursor: "pointer"
  },
  emptyItinerary: {
    textAlign: "center",
    padding: "40px 20px"
  },
  timelineList: {
    display: "flex",
    flexDirection: "column",
    gap: "14px"
  },
  timelineItem: {
    display: "flex",
    gap: "14px",
    alignItems: "flex-start"
  },
  timelineTimeCol: {
    width: "120px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "4px"
  },
  timelineTimeText: {
    fontSize: "11px",
    fontWeight: "700",
    color: "#93c5fd"
  },
  timelineNumberBadge: {
    backgroundColor: "#2563eb",
    color: "#fff",
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "11px",
    fontWeight: "800"
  },
  timelineCard: {
    flex: 1,
    backgroundColor: "#0b0f19",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    borderRadius: "10px",
    padding: "12px",
    display: "flex",
    gap: "12px"
  },
  timelineThumb: {
    width: "60px",
    height: "60px",
    borderRadius: "8px",
    backgroundSize: "cover",
    backgroundPosition: "center",
    flexShrink: 0
  },
  timelineTitle: {
    margin: "0",
    fontSize: "14px",
    color: "#ffffff"
  },
  timelineDeleteBtn: {
    background: "none",
    border: "none",
    color: "#64748b",
    cursor: "pointer",
    fontSize: "12px"
  },
  timelineDesc: {
    fontSize: "12px",
    color: "#94a3b8",
    margin: "4px 0 8px",
    lineHeight: "1.4"
  },
  timelineActionsRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderTop: "1px solid rgba(255, 255, 255, 0.04)",
    paddingTop: "6px"
  },
  walkRouteBtn: {
    color: "#34d399",
    textDecoration: "none",
    fontSize: "11px",
    fontWeight: "600"
  },

  // MODAL / DRAWER
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    backdropFilter: "blur(6px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 99999,
    padding: "16px"
  },
  modalCard: {
    backgroundColor: "#111827",
    border: "1px solid rgba(255, 255, 255, 0.12)",
    borderRadius: "16px",
    width: "100%",
    maxWidth: "520px",
    maxHeight: "90vh",
    overflowY: "auto",
    boxShadow: "0 25px 50px rgba(0, 0, 0, 0.6)"
  },
  modalHeroImage: {
    height: "180px",
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "16px"
  },
  modalImageGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(17, 24, 39, 1) 100%)",
    zIndex: 1
  },
  modalCloseCircle: {
    position: "relative",
    zIndex: 2,
    alignSelf: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    color: "#fff",
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    fontSize: "12px"
  },
  modalHeroInfo: {
    position: "relative",
    zIndex: 2
  },
  modalCategoryBadge: {
    backgroundColor: "rgba(59, 130, 246, 0.3)",
    border: "1px solid rgba(59, 130, 246, 0.5)",
    color: "#93c5fd",
    fontSize: "10px",
    fontWeight: "700",
    padding: "3px 8px",
    borderRadius: "4px",
    textTransform: "uppercase"
  },
  modalHeroTitle: {
    fontSize: "22px",
    fontWeight: "800",
    color: "#fff",
    margin: "6px 0 0"
  },
  modalBody: {
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  },
  modalSection: {
    display: "flex",
    flexDirection: "column",
    gap: "4px"
  },
  modalSectionTitle: {
    margin: 0,
    fontSize: "12px",
    color: "#93c5fd",
    textTransform: "uppercase",
    letterSpacing: "0.5px"
  },
  modalDescriptionText: {
    margin: 0,
    fontSize: "13px",
    lineHeight: "1.6",
    color: "#cbd5e1"
  },
  modalCoordsRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#0b0f19",
    padding: "10px 12px",
    borderRadius: "8px",
    fontSize: "12px",
    color: "#cbd5e1"
  },
  copyModalBtn: {
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    border: "1px solid rgba(59, 130, 246, 0.4)",
    color: "#93c5fd",
    padding: "5px 10px",
    borderRadius: "6px",
    fontSize: "11px",
    cursor: "pointer"
  },
  modalFooter: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    padding: "14px 20px",
    borderTop: "1px solid rgba(255, 255, 255, 0.08)",
    backgroundColor: "#0b0f19"
  },
  modalTripToggleBtn: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    color: "#f1f5f9",
    padding: "8px 14px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer"
  },
  modalTripToggleBtnActive: {
    backgroundColor: "#ef4444",
    borderColor: "#ef4444",
    color: "#ffffff"
  },
  modalNavigateBtn: {
    backgroundColor: "#2563eb",
    color: "#fff",
    textDecoration: "none",
    padding: "8px 14px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: "600"
  },
  apiKeyInput: {
    width: "100%",
    backgroundColor: "#0b0f19",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    color: "#fff",
    padding: "9px 12px",
    borderRadius: "8px",
    fontSize: "12px",
    boxSizing: "border-box",
    outline: "none"
  },
  resetKeyBtn: {
    backgroundColor: "transparent",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    color: "#94a3b8",
    padding: "7px 12px",
    borderRadius: "8px",
    fontSize: "12px",
    cursor: "pointer"
  },
  primaryActionButton: {
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer"
  },
  skeletonCard: {
    backgroundColor: "#111827",
    borderRadius: "14px",
    overflow: "hidden"
  },
  skeletonImg: {
    height: "140px",
    backgroundColor: "rgba(255, 255, 255, 0.04)"
  },
  skeletonLineTitle: {
    height: "18px",
    width: "70%",
    backgroundColor: "rgba(255, 255, 255, 0.06)",
    borderRadius: "4px",
    marginBottom: "8px"
  },
  skeletonLineSub: {
    height: "12px",
    width: "90%",
    backgroundColor: "rgba(255, 255, 255, 0.04)",
    borderRadius: "4px",
    marginBottom: "6px"
  },
  skeletonLineSubSmall: {
    height: "12px",
    width: "50%",
    backgroundColor: "rgba(255, 255, 255, 0.04)",
    borderRadius: "4px"
  },
  emptyState: {
    textAlign: "center",
    padding: "50px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  }
};