export const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;

export const geocodeMapbox = async (query) => {
    if (!query || query.length < 2) return [];
    try {
        // Biased to Da Nang / Hoi An area
        const bbox = '108.0,15.7,108.5,16.2'; // roughly covers Da Nang + Hoi An bounds
        const res = await fetch(`https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json?access_token=${MAPBOX_TOKEN}&types=poi,place&limit=5&bbox=${bbox}`);
        const data = await res.json();
        return data.features || [];
    } catch (e) {
        console.error("Geocoding error", e);
        return [];
    }
}

// Haversine formula
const getDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
};

export const checkIsAllowedArea = (lat, lng) => {
    // Da Nang: 16.0544, 108.2022, radius: 25 km
    const daNangDist = getDistance(16.0544, 108.2022, lat, lng);
    // Hoi An: 15.8801, 108.3380, radius: 10 km
    const hoiAnDist = getDistance(15.8801, 108.3380, lat, lng);

    return daNangDist <= 25 || hoiAnDist <= 10;
};
