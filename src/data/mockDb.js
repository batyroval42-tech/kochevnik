import { v4 as uuidv4 } from 'uuid';

// Initial Seed Data
const MOCK_DATA = {
  USERS: [
    { id: 'u1', name: 'Alex Nomad', email: 'alex@example.com', avatar: 'https://i.pravatar.cc/150?u=u1', created_at: new Date().toISOString() }
  ],
  PLACES: [
    { id: 'p1', name: 'Surf Coffee Da Nang', lat: 16.0544, lng: 108.2022, category: 'cafe', city: 'Da Nang', mapbox_id: 'm1', created_at: new Date().toISOString() },
    { id: 'p2', name: 'Soul Kitchen', lat: 15.8801, lng: 108.3380, category: 'restaurant', city: 'Hoi An', mapbox_id: 'm2', created_at: new Date().toISOString() },
    { id: 'p3', name: 'Old Mans Bali', lat: -8.653, lng: 115.127, category: 'bar', city: 'Bali', mapbox_id: 'm3', created_at: new Date().toISOString() } // deliberately outside
  ],
  POSTS: [
    { id: 'po1', user_id: 'u1', place_id: 'p1', image_url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80', description: 'Best morning coffee ever!', created_at: new Date(Date.now() - 86400000).toISOString() },
    { id: 'po2', user_id: 'u1', place_id: 'p2', image_url: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=800&q=80', description: 'Sunset cocktails.', created_at: new Date(Date.now() - 172800000).toISOString() }
  ],
  COMMENTS: [],
  LIKES: [
    { id: 'l1', post_id: 'po1', user_id: 'u1' }
  ],
  VISITS: [
    { id: 'v1', user_id: 'u1', place_id: 'p1', visited_at: new Date().toISOString() }
  ],
  EVENTS: [
    { id: 'e1', title: 'Coffee Tasting Meetup', description: 'Try new roasts with local experts.', location_name: 'Surf Coffee Da Nang', lat: 16.0544, lng: 108.2022, date: new Date(Date.now() + 86400000).toISOString(), image_url: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80', source: 'meetup', created_at: new Date().toISOString() }
  ],
  TIPS: [
    { id: 't1', place_id: 'p1', user_id: 'u1', text: 'Come before 10 AM, it gets busy!', created_at: new Date().toISOString() }
  ],
  COLLECTIONS: [
    { id: 'c1', user_id: 'u1', title: 'Best Coffee Spots', created_at: new Date().toISOString() }
  ],
  COLLECTION_PLACES: [
    { id: 'cp1', collection_id: 'c1', place_id: 'p1' }
  ]
};

// Initialize DB
export const initDb = () => {
  if (!localStorage.getItem('nomadPlacesDb_v3')) {
    localStorage.setItem('nomadPlacesDb_v3', JSON.stringify(MOCK_DATA));
  }
};

export const getDb = () => JSON.parse(localStorage.getItem('nomadPlacesDb_v3'));
export const saveDb = (db) => localStorage.setItem('nomadPlacesDb_v3', JSON.stringify(db));

// DB Helpers
export const getCurrentUser = () => getDb().USERS[0]; // always return first user for this demo

export const getPlaces = () => getDb().PLACES;
export const getPlaceById = (id) => getDb().PLACES.find(p => p.id === id);

export const getPosts = () => getDb().POSTS.sort((a,b) => new Date(b.created_at) - new Date(a.created_at));
export const getPostsByPlace = (placeId) => getDb().POSTS.filter(p => p.place_id === placeId);
export const getPostsByUser = (userId) => getDb().POSTS.filter(p => p.user_id === userId);

export const getEvents = () => getDb().EVENTS;

export const createPost = (placeId, imageUrl, description) => {
  const db = getDb();
  const user = getCurrentUser();
  const newPost = { id: uuidv4(), user_id: user.id, place_id: placeId, image_url: imageUrl, description, created_at: new Date().toISOString() };
  db.POSTS.push(newPost);
  saveDb(db);
  return newPost;
};

export const createPlace = (placeData) => {
  const db = getDb();
  let existing = db.PLACES.find(p => p.mapbox_id === placeData.mapbox_id || p.google_place_id === placeData.google_place_id);
  if (existing) return existing;
  const newPlace = { id: uuidv4(), ...placeData, created_at: new Date().toISOString() };
  db.PLACES.push(newPlace);
  saveDb(db);
  return newPlace;
};

export const createPlaceFromMapbox = (f) => {
  const db = getDb();
  let existing = db.PLACES.find(p => p.mapbox_id === f.id);
  if (existing) return existing;

  const cityContext = f.context?.find(c => c.id.includes('place'))?.text;
  const categoryRaw = f.properties?.category || f.properties?.maki || 'place';
  let cat = 'place';
  const cLow = categoryRaw.toLowerCase();
  
  if (cLow.includes('coffee') || cLow.includes('cafe')) cat = 'cafe';
  else if (cLow.includes('bar') || cLow.includes('pub') || cLow.includes('club')) cat = 'bar';
  else if (cLow.includes('restaurant') || cLow.includes('food')) cat = 'restaurant';
  else if (cLow.includes('park') || cLow.includes('nature')) cat = 'place';
  
  const newPlace = {
      id: uuidv4(),
      name: f.text,
      lat: f.geometry.coordinates[1],
      lng: f.geometry.coordinates[0],
      category: cat,
      city: cityContext || 'Unknown',
      mapbox_id: f.id,
      created_at: new Date().toISOString()
  };
  db.PLACES.push(newPlace);
  saveDb(db);
  return newPlace;
};

export const markVisit = (placeId) => {
  const db = getDb();
  const user = getCurrentUser();
  if (db.VISITS.find(v => v.user_id === user.id && v.place_id === placeId)) return;
  db.VISITS.push({ id: uuidv4(), user_id: user.id, place_id: placeId, visited_at: new Date().toISOString() });
  saveDb(db);
};

export const getVisits = (userId) => getDb().VISITS.filter(v => v.user_id === userId);

export const toggleLike = (postId) => {
  const db = getDb();
  const user = getCurrentUser();
  const existing = db.LIKES.find(l => l.post_id === postId && l.user_id === user.id);
  if (existing) {
    db.LIKES = db.LIKES.filter(l => l.id !== existing.id);
  } else {
    db.LIKES.push({ id: uuidv4(), post_id: postId, user_id: user.id });
  }
  saveDb(db);
};

export const getTrendingPlaces = () => {
    const db = getDb();
    const scores = {};
    db.PLACES.forEach(p => scores[p.id] = 0);
    db.POSTS.forEach(p => scores[p.place_id] = (scores[p.place_id] || 0) + 1);
    db.VISITS.forEach(v => scores[v.place_id] = (scores[v.place_id] || 0) + 1);
    Object.keys(scores).forEach(placeId => {
        db.POSTS.filter(p => p.place_id === placeId).forEach(post => {
            scores[placeId] += db.LIKES.filter(l => l.post_id === post.id).length;
        });
    });
    
    return db.PLACES.map(p => ({...p, score: scores[p.id] || 0}))
                     .sort((a,b) => b.score - a.score)
                     .slice(0, 5); // top 5
};

export const searchEntities = (query) => {
    if (!query) return { places: [], users: [], events: [] };
    const db = getDb();
    const q = query.toLowerCase();
    return {
        places: db.PLACES.filter(p => p.name.toLowerCase().includes(q)),
        events: db.EVENTS.filter(e => e.title.toLowerCase().includes(q)),
        users: db.USERS.filter(u => u.name.toLowerCase().includes(q))
    };
};

export const createEvent = (eventData) => {
  const db = getDb();
  const newEvent = { id: uuidv4(), ...eventData, created_at: new Date().toISOString() };
  db.EVENTS.push(newEvent);
  saveDb(db);
  return newEvent;
};

