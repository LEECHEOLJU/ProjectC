import { MenuItem } from './types';

export const KOREAN_LUNCH_MENUS: MenuItem[] = [
  // 한식
  { id: '1', name: '김치찌개', category: '한식', emoji: '🥘', price: 'low', distance: 'near', delivery: true, season: 'all', weather: 'cold' },
  { id: '2', name: '된장찌개', category: '한식', emoji: '🍲', price: 'low', distance: 'near', delivery: true, season: 'all', weather: 'cold' },
  { id: '3', name: '순두부찌개', category: '한식', emoji: '🍲', price: 'low', distance: 'near', delivery: true, season: 'all', weather: 'cold' },
  { id: '4', name: '비빔밥', category: '한식', emoji: '🍚', price: 'medium', distance: 'near', delivery: true, season: 'all', weather: 'all' },
  { id: '5', name: '돌솥비빔밥', category: '한식', emoji: '🍚', price: 'medium', distance: 'near', delivery: false, season: 'all', weather: 'all' },
  { id: '6', name: '불고기', category: '한식', emoji: '🥩', price: 'high', distance: 'medium', delivery: true, season: 'all', weather: 'all' },
  { id: '7', name: '제육볶음', category: '한식', emoji: '🥓', price: 'medium', distance: 'near', delivery: true, season: 'all', weather: 'all' },
  { id: '8', name: '삼겹살', category: '한식', emoji: '🥓', price: 'high', distance: 'near', delivery: false, season: 'all', weather: 'all' },
  { id: '9', name: '갈비탕', category: '한식', emoji: '🍖', price: 'high', distance: 'medium', delivery: true, season: 'winter', weather: 'cold' },
  { id: '10', name: '설렁탕', category: '한식', emoji: '🍜', price: 'medium', distance: 'near', delivery: true, season: 'winter', weather: 'cold' },
  { id: '11', name: '삼계탕', category: '한식', emoji: '🍗', price: 'high', distance: 'medium', delivery: true, season: 'summer', weather: 'hot' },
  { id: '12', name: '냉면', category: '한식', emoji: '🍜', price: 'medium', distance: 'near', delivery: true, season: 'summer', weather: 'hot' },
  { id: '13', name: '칼국수', category: '한식', emoji: '🍜', price: 'low', distance: 'near', delivery: true, season: 'all', weather: 'cold' },
  { id: '14', name: '김밥', category: '한식', emoji: '🍱', price: 'low', distance: 'near', delivery: true, season: 'all', weather: 'all' },
  { id: '15', name: '떡볶이', category: '한식', emoji: '🍢', price: 'low', distance: 'near', delivery: true, season: 'all', weather: 'rainy' },
  { id: '16', name: '순대', category: '한식', emoji: '🌭', price: 'low', distance: 'near', delivery: true, season: 'all', weather: 'cold' },
  { id: '17', name: '보쌈', category: '한식', emoji: '🥓', price: 'high', distance: 'medium', delivery: true, season: 'all', weather: 'all' },
  { id: '18', name: '족발', category: '한식', emoji: '🦶', price: 'high', distance: 'medium', delivery: true, season: 'all', weather: 'all' },
  { id: '19', name: '해물탕', category: '한식', emoji: '🦞', price: 'high', distance: 'medium', delivery: false, season: 'all', weather: 'cold' },
  { id: '20', name: '감자탕', category: '한식', emoji: '🥘', price: 'medium', distance: 'near', delivery: true, season: 'winter', weather: 'cold' },

  // 중식
  { id: '21', name: '짜장면', category: '중식', emoji: '🍝', price: 'low', distance: 'near', delivery: true, season: 'all', weather: 'rainy' },
  { id: '22', name: '짬뽕', category: '중식', emoji: '🍜', price: 'medium', distance: 'near', delivery: true, season: 'all', weather: 'rainy' },
  { id: '23', name: '탕수육', category: '중식', emoji: '🍖', price: 'medium', distance: 'near', delivery: true, season: 'all', weather: 'all' },
  { id: '24', name: '깐풍기', category: '중식', emoji: '🍗', price: 'medium', distance: 'near', delivery: true, season: 'all', weather: 'all' },
  { id: '25', name: '유산슬', category: '중식', emoji: '🥘', price: 'medium', distance: 'medium', delivery: true, season: 'all', weather: 'all' },
  { id: '26', name: '마파두부', category: '중식', emoji: '🍲', price: 'medium', distance: 'medium', delivery: true, season: 'all', weather: 'cold' },
  { id: '27', name: '볶음밥', category: '중식', emoji: '🍚', price: 'low', distance: 'near', delivery: true, season: 'all', weather: 'all' },
  { id: '28', name: '고추잡채', category: '중식', emoji: '🌶️', price: 'medium', distance: 'medium', delivery: true, season: 'all', weather: 'all' },
  { id: '29', name: '양장피', category: '중식', emoji: '🥗', price: 'high', distance: 'medium', delivery: false, season: 'summer', weather: 'all' },
  { id: '30', name: '팔보채', category: '중식', emoji: '🥘', price: 'high', distance: 'medium', delivery: true, season: 'all', weather: 'all' },

  // 일식
  { id: '31', name: '초밥', category: '일식', emoji: '🍣', price: 'high', distance: 'medium', delivery: false, season: 'all', weather: 'all' },
  { id: '32', name: '돈까스', category: '일식', emoji: '🍛', price: 'medium', distance: 'near', delivery: false, season: 'all', weather: 'all' },
  { id: '33', name: '라멘', category: '일식', emoji: '🍜', price: 'medium', distance: 'near', delivery: true, season: 'winter', weather: 'cold' },
  { id: '34', name: '우동', category: '일식', emoji: '🍜', price: 'medium', distance: 'near', delivery: true, season: 'all', weather: 'all' },
  { id: '35', name: '소바', category: '일식', emoji: '🍜', price: 'medium', distance: 'medium', delivery: false, season: 'summer', weather: 'all' },
  { id: '36', name: '규동', category: '일식', emoji: '🍚', price: 'medium', distance: 'near', delivery: true, season: 'all', weather: 'all' },
  { id: '37', name: '오야코동', category: '일식', emoji: '🍚', price: 'medium', distance: 'near', delivery: true, season: 'all', weather: 'all' },
  { id: '38', name: '카레', category: '일식', emoji: '🍛', price: 'low', distance: 'near', delivery: true, season: 'all', weather: 'cold' },
  { id: '39', name: '덮밥', category: '일식', emoji: '🍱', price: 'medium', distance: 'near', delivery: true, season: 'all', weather: 'all' },
  { id: '40', name: '회덮밥', category: '일식', emoji: '🍱', price: 'high', distance: 'medium', delivery: false, season: 'summer', weather: 'hot' },

  // 양식
  { id: '41', name: '파스타', category: '양식', emoji: '🍝', price: 'high', distance: 'medium', delivery: false, season: 'all', weather: 'all' },
  { id: '42', name: '피자', category: '양식', emoji: '🍕', price: 'medium', distance: 'near', delivery: true, season: 'all', weather: 'all' },
  { id: '43', name: '스테이크', category: '양식', emoji: '🥩', price: 'high', distance: 'far', delivery: false, season: 'all', weather: 'all' },
  { id: '44', name: '리조또', category: '양식', emoji: '🍚', price: 'high', distance: 'medium', delivery: false, season: 'all', weather: 'all' },
  { id: '45', name: '햄버거', category: '양식', emoji: '🍔', price: 'medium', distance: 'near', delivery: true, season: 'all', weather: 'all' },
  { id: '46', name: '샌드위치', category: '양식', emoji: '🥪', price: 'low', distance: 'near', delivery: true, season: 'all', weather: 'all' },
  { id: '47', name: '샐러드', category: '양식', emoji: '🥗', price: 'medium', distance: 'near', delivery: true, season: 'summer', weather: 'hot' },
  { id: '48', name: '그라탕', category: '양식', emoji: '🧀', price: 'high', distance: 'medium', delivery: false, season: 'winter', weather: 'cold' },
  { id: '49', name: '오믈렛', category: '양식', emoji: '🍳', price: 'medium', distance: 'near', delivery: false, season: 'all', weather: 'all' },
  { id: '50', name: '수프', category: '양식', emoji: '🍲', price: 'medium', distance: 'near', delivery: false, season: 'winter', weather: 'cold' },

  // 분식/간편식
  { id: '51', name: '라면', category: '분식', emoji: '🍜', price: 'low', distance: 'near', delivery: true, season: 'all', weather: 'rainy' },
  { id: '52', name: '컵밥', category: '분식', emoji: '🍱', price: 'low', distance: 'near', delivery: true, season: 'all', weather: 'all' },
  { id: '53', name: '도시락', category: '분식', emoji: '🍱', price: 'low', distance: 'near', delivery: true, season: 'all', weather: 'all' },
  { id: '54', name: '주먹밥', category: '분식', emoji: '🍙', price: 'low', distance: 'near', delivery: true, season: 'all', weather: 'all' },
  { id: '55', name: '치킨', category: '분식', emoji: '🍗', price: 'medium', distance: 'near', delivery: true, season: 'all', weather: 'all' },
  { id: '56', name: '피자', category: '분식', emoji: '🍕', price: 'medium', distance: 'near', delivery: true, season: 'all', weather: 'all' },

  // 기타
  { id: '57', name: '쌀국수', category: '아시안', emoji: '🍜', price: 'medium', distance: 'near', delivery: true, season: 'summer', weather: 'hot' },
  { id: '58', name: '월남쌈', category: '아시안', emoji: '🌯', price: 'medium', distance: 'medium', delivery: false, season: 'summer', weather: 'all' },
  { id: '59', name: '팟타이', category: '아시안', emoji: '🍝', price: 'medium', distance: 'medium', delivery: true, season: 'all', weather: 'all' },
  { id: '60', name: '카레', category: '아시안', emoji: '🍛', price: 'low', distance: 'near', delivery: true, season: 'all', weather: 'all' },
];

export const MENU_CATEGORIES = [
  { id: 'all', name: '전체', emoji: '🍽️' },
  { id: 'korean', name: '한식', emoji: '🇰🇷' },
  { id: 'chinese', name: '중식', emoji: '🇨🇳' },
  { id: 'japanese', name: '일식', emoji: '🇯🇵' },
  { id: 'western', name: '양식', emoji: '🇺🇸' },
  { id: 'snack', name: '분식', emoji: '🍜' },
  { id: 'asian', name: '아시안', emoji: '🌏' },
];

export const ANIMATION_DURATION = {
  SHORT: 1000,
  MEDIUM: 2000,
  LONG: 3000,
  SUSPENSE: 5000,
};

export const MAX_PARTICIPANTS = 20;
export const MIN_PARTICIPANTS = 2;
export const MAX_MENUS = 50;
export const MIN_MENUS = 2;
