import React, { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { useAppContext } from '../context/AppContext';
import { getTrendingPlaces, getVisits, getPostsByPlace, getCurrentUser } from '../data/mockDb';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const categoryEmoji = {
  cafe: '☕',
  bar: '🍸',
  restaurant: '🍜',
  event: '🎉',
  place: '🌴',
  default: '📍'
};

const MapContainer = ({ trendingMode, personalMode }) => {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);
  const { db } = useAppContext();
  const nav = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    mapRef.current = new maplibregl.Map({
      container: mapContainerRef.current,
      style: 'https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json', // Free, no-token Vector map with 3D buildings support
      center: [108.2022, 16.0544], // Da Nang
      zoom: 13,
      pitch: 60,
      bearing: -17,
      antialias: true // For smooth 3D edges
    });

    const geolocate = new maplibregl.GeolocateControl({
        positionOptions: { enableHighAccuracy: true },
        trackUserLocation: true,
        showUserHeading: true
    });
    mapRef.current.addControl(geolocate, 'bottom-right');

    mapRef.current.on('style.load', () => {
      const layers = mapRef.current.getStyle().layers;
      const labelLayerId = layers.find(l => l.type === 'symbol' && l.layout['text-field'])?.id;
      
      mapRef.current.addLayer({
        'id': '3d-buildings',
        'source': 'carto', // typical source name for Carto vector tiles
        'source-layer': 'building',
        'type': 'fill-extrusion',
        'minzoom': 15,
        'paint': {
          'fill-extrusion-color': '#e8e8e8',
          // Use OpenMapTiles render_height standard or fallback to 10
          'fill-extrusion-height': ['any', ['get', 'render_height'], ['get', 'height'], 15],
          'fill-extrusion-base': ['any', ['get', 'render_min_height'], ['get', 'min_height'], 0],
          'fill-extrusion-opacity': 0.8
        }
      }, labelLayerId);
    });

    return () => mapRef.current.remove();
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;

    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    const user = getCurrentUser();
    let placesToShow = db.PLACES;

    if (trendingMode) {
      const trending = getTrendingPlaces();
      placesToShow = db.PLACES.filter(p => trending.find(t => t.id === p.id));
    } else if (personalMode) {
      const visits = getVisits(user.id);
      placesToShow = db.PLACES.filter(p => visits.find(v => v.place_id === p.id));
    }

    placesToShow.forEach(place => {
      const postsCount = getPostsByPlace(place.id).length;
      const emoji = categoryEmoji[place.category] || categoryEmoji.default;
      
      const el = document.createElement('div');
      el.className = `map-marker ${trendingMode ? 'trending' : ''}`;
      el.innerHTML = `
        <span>${emoji} ${place.name}</span>
        <span style="opacity:0.7; font-size: 12px; margin-left: 4px;">• ${postsCount} ${t('posts')}</span>
      `;
      
      el.addEventListener('click', () => {
        nav(`/place/${place.id}`);
        mapRef.current.flyTo({ center: [place.lng, place.lat], zoom: 16 });
      });

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([place.lng, place.lat])
        .addTo(mapRef.current);
      
      markersRef.current.push(marker);
    });

  }, [db.PLACES, db.VISITS, db.POSTS, trendingMode, personalMode, t]);

  return (
    <div 
      ref={mapContainerRef} 
      style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
    />
  );
};

export default MapContainer;
