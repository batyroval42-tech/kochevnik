import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "NomadPlaces": "NomadPlaces",
      "Search places": "Search places (Mapbox/Google fallback)...",
      "Trending Now": "🔥 Trending Now",
      "My Discoveries": "📍 My Discoveries",
      "Trending this week": "🔥 Trending this week",
      "Recent Feed": "Recent Feed",
      "Activity Feed": "Activity Feed",
      "Score": "Score",
      "Likes": "Likes",
      "Comment": "Comment",
      "Total Posts": "Total Posts",
      "Save to Collection": "Save to Collection",
      "POSTS": "POSTS",
      "PHOTOS": "PHOTOS",
      "TIPS": "TIPS",
      "EVENTS": "EVENTS",
      "Visited": "✓ Visited",
      "I was here": "I was here",
      "Add Tip": "+ Add Tip",
      "Joined": "Joined",
      "You visited": "You visited",
      "places": "places",
      "cafes": "cafes",
      "bars": "bars",
      "My Collections": "My Collections",
      "My Posts": "My Posts",
      "Posted at": "Posted at",
      "at": "at",
      "posts": "posts",
      "Add Post": "+ Create Post",
      "Add Place": "+ Add Place",
      "Locate me": "📍 Locate me",
      "Cancel": "Cancel",
      "Publish": "Publish",
      "Add to map": "Add to map",
      "Search Mapbox...": "Search Mapbox...",
      "Out of bounds error": "Currently app works only for Da Nang and Hoi An."
    }
  },
  ru: {
    translation: {
      "NomadPlaces": "Кочевники",
      "Search places": "Найти место...",
      "Trending Now": "🔥 В тренде",
      "My Discoveries": "📍 Мои открытия",
      "Trending this week": "🔥 Популярно на этой неделе",
      "Recent Feed": "Недавние посты",
      "Activity Feed": "Лента активности",
      "Score": "Очки",
      "Likes": "Лайков",
      "Comment": "Комментить",
      "Total Posts": "Всего постов",
      "Save to Collection": "Сохранить в коллекцию",
      "POSTS": "ПОСТЫ",
      "PHOTOS": "ФОТО",
      "TIPS": "СОВЕТЫ",
      "EVENTS": "СОБЫТИЯ",
      "Visited": "✓ Посещено",
      "I was here": "Я был здесь",
      "Add Tip": "+ Добавить совет",
      "Joined": "В приложении с",
      "You visited": "Вы посетили",
      "places": "мест",
      "cafes": "кафе",
      "bars": "баров",
      "My Collections": "Мои коллекции",
      "My Posts": "Мои посты",
      "Posted at": "Опубликовано в",
      "at": "в",
      "posts": "постов",
      "Add Post": "+ Создать пост",
      "Add Place": "+ Добавить место",
      "Locate me": "📍 Где я",
      "Cancel": "Отмена",
      "Publish": "Опубликовать",
      "Add to map": "Добавить на карту",
      "Search Mapbox...": "Поиск по базе Mapbox...",
      "Out of bounds error": "Сейчас приложение работает только для Da Nang и Hoi An."
    }
  },
  vi: {
    translation: {
      "NomadPlaces": "NomadPlaces",
      "Search places": "Tìm kiếm địa điểm...",
      "Trending Now": "🔥 Đang thịnh hành",
      "My Discoveries": "📍 Khám phá của tôi",
      "Trending this week": "🔥 Thịnh hành tuần này",
      "Recent Feed": "Bài viết gần đây",
      "Activity Feed": "Dòng thời gian",
      "Score": "Điểm",
      "Likes": "Thích",
      "Comment": "Bình luận",
      "Total Posts": "Tổng bài viết",
      "Save to Collection": "Lưu vào bộ sưu tập",
      "POSTS": "BÀI VIẾT",
      "PHOTOS": "ẢNH",
      "TIPS": "MẸO",
      "EVENTS": "SỰ KIỆN",
      "Visited": "✓ Đã đến",
      "I was here": "Tôi đã ở đây",
      "Add Tip": "+ Thêm mẹo",
      "Joined": "Đã tham gia",
      "You visited": "Bạn đã đến",
      "places": "địa điểm",
      "cafes": "quán cà phê",
      "bars": "quán bar",
      "My Collections": "Bộ sưu tập",
      "My Posts": "Bài viết của tôi",
      "Posted at": "Đăng tại",
      "at": "tại",
      "posts": "bài viết",
      "Add Post": "+ Tạo bài viết",
      "Add Place": "+ Thêm địa điểm",
      "Locate me": "📍 Tôi ở đâu",
      "Cancel": "Hủy",
      "Publish": "Đăng",
      "Add to map": "Thêm vào bản đồ",
      "Search Mapbox...": "Tìm Mapbox...",
      "Out of bounds error": "Hiện tại ứng dụng chỉ hoạt động ở Đà Nẵng và Hội An."
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "ru",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
