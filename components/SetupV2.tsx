'use client';

import React, { useState, useEffect } from 'react';
import { MenuItem, GameSettings } from '@/lib/types';
import { KOREAN_LUNCH_MENUS, MAX_PARTICIPANTS, MIN_PARTICIPANTS } from '@/lib/constants';
import { generateId, filterMenus, getCurrentSeason } from '@/lib/utils';

interface SetupV2Props {
  onStart: (participants: number, menus: MenuItem[], gameMode: 'normal' | 'tournament', settings: GameSettings) => void;
  history: any[];
}

export default function SetupV2({ onStart, history }: SetupV2Props) {
  const [participants, setParticipants] = useState<number>(4);
  const [selectedMenus, setSelectedMenus] = useState<MenuItem[]>([]);
  const [customMenu, setCustomMenu] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showPresets, setShowPresets] = useState<boolean>(false);
  const [gameMode, setGameMode] = useState<'normal' | 'tournament'>('normal');

  // 고급 설정
  const [settings, setSettings] = useState<GameSettings>({
    blacklistDays: 0,
    priceFilter: 'all',
    distanceFilter: 'all',
    deliveryOnly: false,
    seasonTheme: false,
    weatherTheme: false,
    luckyNumber: false,
  });
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);

  const categories = [
    { id: 'all', name: '전체' },
    { id: '한식', name: '한식' },
    { id: '중식', name: '중식' },
    { id: '일식', name: '일식' },
    { id: '양식', name: '양식' },
    { id: '분식', name: '분식' },
    { id: '아시안', name: '아시안' },
  ];

  const filteredPresets = selectedCategory === 'all'
    ? KOREAN_LUNCH_MENUS
    : KOREAN_LUNCH_MENUS.filter(m => m.category === selectedCategory);

  const handleAddCustomMenu = () => {
    if (customMenu.trim()) {
      const newMenu: MenuItem = {
        id: generateId(),
        name: customMenu.trim(),
        emoji: '🍽️',
        price: 'medium',
        distance: 'near',
        delivery: true,
        season: 'all',
        weather: 'all',
      };
      setSelectedMenus([...selectedMenus, newMenu]);
      setCustomMenu('');
    }
  };

  const handleTogglePresetMenu = (menu: MenuItem) => {
    const exists = selectedMenus.find(m => m.id === menu.id);
    if (exists) {
      setSelectedMenus(selectedMenus.filter(m => m.id !== menu.id));
    } else {
      setSelectedMenus([...selectedMenus, menu]);
    }
  };

  const handleRemoveMenu = (id: string) => {
    setSelectedMenus(selectedMenus.filter(m => m.id !== id));
  };

  const handleStart = () => {
    if (selectedMenus.length >= 2) {
      // 필터 적용
      const filtered = filterMenus(selectedMenus, settings, history);

      if (filtered.length < 2) {
        alert('필터 조건에 맞는 메뉴가 너무 적습니다. 필터를 조정해주세요.');
        return;
      }

      onStart(participants, filtered, gameMode, settings);
    }
  };

  const handleQuickStart = () => {
    const randomMenus = [...KOREAN_LUNCH_MENUS]
      .sort(() => Math.random() - 0.5)
      .slice(0, 8);
    const filtered = filterMenus(randomMenus, settings, history);
    onStart(participants, filtered, gameMode, settings);
  };

  const currentSeason = getCurrentSeason();
  const seasonEmoji = {
    spring: '🌸',
    summer: '☀️',
    fall: '🍂',
    winter: '❄️',
  };

  const getFilteredCount = () => {
    return filterMenus(selectedMenus, settings, history).length;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 animate-slide-in">
          <h1 className="text-5xl md:text-6xl font-bold text-orange-600 mb-2">
            🍽️ 점심 메뉴 추천 게임
          </h1>
          <p className="text-gray-600 text-lg">
            오늘 점심은 뭐 먹을까? 재미있게 선택해보세요!
          </p>
          <div className="mt-2 text-sm text-gray-500">
            현재 계절: {seasonEmoji[currentSeason]} {
              currentSeason === 'spring' ? '봄' :
              currentSeason === 'summer' ? '여름' :
              currentSeason === 'fall' ? '가을' : '겨울'
            }
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* 왼쪽: 기본 설정 */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl p-6 animate-pop-in">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">⚙️ 게임 설정</h2>

            {/* 게임 모드 선택 */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-3">
                🎮 게임 모드
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setGameMode('normal')}
                  className={`px-6 py-4 rounded-xl font-bold transition-all ${
                    gameMode === 'normal'
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg scale-105'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <div className="text-3xl mb-2">🎰</div>
                  일반 모드
                  <div className="text-xs mt-1 opacity-80">룰렛/슬롯/카드</div>
                </button>
                <button
                  onClick={() => setGameMode('tournament')}
                  className={`px-6 py-4 rounded-xl font-bold transition-all ${
                    gameMode === 'tournament'
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg scale-105'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <div className="text-3xl mb-2">⚔️</div>
                  배틀 모드
                  <div className="text-xs mt-1 opacity-80">토너먼트 대결</div>
                </button>
              </div>
            </div>

            {/* 참여 인원 */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-3">
                👥 참여 인원: <span className="text-orange-600 text-2xl">{participants}명</span>
              </label>
              <input
                type="range"
                min={MIN_PARTICIPANTS}
                max={MAX_PARTICIPANTS}
                value={participants}
                onChange={(e) => setParticipants(Number(e.target.value))}
                className="w-full h-3 bg-orange-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>{MIN_PARTICIPANTS}명</span>
                <span>{MAX_PARTICIPANTS}명</span>
              </div>
            </div>

            {/* 고급 설정 토글 */}
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="w-full px-4 py-3 bg-gradient-to-r from-purple-400 to-pink-400 text-white rounded-lg font-semibold hover:from-purple-500 hover:to-pink-500 transition-all mb-4"
            >
              {showAdvanced ? '⬆️ 고급 설정 숨기기' : '⬇️ 고급 설정 보기'} (필터/블랙리스트)
            </button>

            {/* 고급 설정 */}
            {showAdvanced && (
              <div className="bg-purple-50 rounded-xl p-6 mb-6 space-y-4">
                <h3 className="font-bold text-purple-800 text-lg mb-4">🎯 고급 필터 옵션</h3>

                {/* 블랙리스트 */}
                <div>
                  <label className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-700">🚫 최근 먹은 메뉴 제외</span>
                    <span className="text-sm text-purple-600">{settings.blacklistDays || 0}일</span>
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={30}
                    value={settings.blacklistDays || 0}
                    onChange={(e) => setSettings({...settings, blacklistDays: Number(e.target.value)})}
                    className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-500"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>제외 안함</span>
                    <span>최근 30일</span>
                  </div>
                </div>

                {/* 가격대 */}
                <div>
                  <label className="block font-semibold text-gray-700 mb-2">💰 가격대</label>
                  <div className="grid grid-cols-4 gap-2">
                    {['all', 'low', 'medium', 'high'].map(price => (
                      <button
                        key={price}
                        onClick={() => setSettings({...settings, priceFilter: price as any})}
                        className={`px-3 py-2 rounded-lg font-medium transition-all ${
                          settings.priceFilter === price
                            ? 'bg-purple-500 text-white'
                            : 'bg-white text-gray-700 hover:bg-purple-100'
                        }`}
                      >
                        {price === 'all' ? '전체' : price === 'low' ? '저렴' : price === 'medium' ? '보통' : '비싸'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 거리 */}
                <div>
                  <label className="block font-semibold text-gray-700 mb-2">📍 거리</label>
                  <div className="grid grid-cols-4 gap-2">
                    {['all', 'near', 'medium', 'far'].map(dist => (
                      <button
                        key={dist}
                        onClick={() => setSettings({...settings, distanceFilter: dist as any})}
                        className={`px-3 py-2 rounded-lg font-medium transition-all ${
                          settings.distanceFilter === dist
                            ? 'bg-purple-500 text-white'
                            : 'bg-white text-gray-700 hover:bg-purple-100'
                        }`}
                      >
                        {dist === 'all' ? '전체' : dist === 'near' ? '가까움' : dist === 'medium' ? '중간' : '멀리'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 체크박스 옵션들 */}
                <div className="space-y-3 pt-2">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.deliveryOnly || false}
                      onChange={(e) => setSettings({...settings, deliveryOnly: e.target.checked})}
                      className="w-5 h-5 accent-purple-500"
                    />
                    <span className="font-semibold text-gray-700">🛵 배달 가능 메뉴만</span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.seasonTheme || false}
                      onChange={(e) => setSettings({...settings, seasonTheme: e.target.checked})}
                      className="w-5 h-5 accent-purple-500"
                    />
                    <span className="font-semibold text-gray-700">
                      {seasonEmoji[currentSeason]} 계절별 추천 (현재: {
                        currentSeason === 'spring' ? '봄' :
                        currentSeason === 'summer' ? '여름' :
                        currentSeason === 'fall' ? '가을' : '겨울'
                      })
                    </span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.weatherTheme || false}
                      onChange={(e) => setSettings({...settings, weatherTheme: e.target.checked})}
                      className="w-5 h-5 accent-purple-500"
                    />
                    <span className="font-semibold text-gray-700">🌤️ 날씨별 추천</span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.luckyNumber || false}
                      onChange={(e) => setSettings({...settings, luckyNumber: e.target.checked})}
                      className="w-5 h-5 accent-purple-500"
                    />
                    <span className="font-semibold text-gray-700">🎲 행운의 번호 뽑기 (계산대 담당자 선정)</span>
                  </label>
                </div>

                {/* 필터 적용 결과 */}
                {selectedMenus.length > 0 && (
                  <div className="bg-white rounded-lg p-4 mt-4">
                    <div className="text-sm text-gray-600">
                      필터 적용 결과: <span className="font-bold text-purple-600">{getFilteredCount()}</span> / {selectedMenus.length} 메뉴
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 커스텀 메뉴 입력 */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-3">
                ✏️ 메뉴 직접 추가
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customMenu}
                  onChange={(e) => setCustomMenu(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddCustomMenu()}
                  placeholder="메뉴 이름 입력..."
                  className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
                />
                <button
                  onClick={handleAddCustomMenu}
                  className="px-6 py-3 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors"
                >
                  추가
                </button>
              </div>
            </div>

            {/* 예시 메뉴 토글 */}
            <button
              onClick={() => setShowPresets(!showPresets)}
              className="w-full px-4 py-3 bg-gradient-to-r from-orange-400 to-red-400 text-white rounded-lg font-semibold hover:from-orange-500 hover:to-red-500 transition-all mb-4"
            >
              {showPresets ? '예시 메뉴 숨기기 ▲' : '예시 메뉴 보기 ▼ (60개+)'}
            </button>

            {/* 예시 메뉴 선택 */}
            {showPresets && (
              <div className="mb-6">
                {/* 카테고리 필터 */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-4 py-2 rounded-full font-semibold transition-colors ${
                        selectedCategory === cat.id
                          ? 'bg-orange-500 text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>

                {/* 메뉴 그리드 */}
                <div className="grid grid-cols-3 gap-2 max-h-96 overflow-y-auto p-2 bg-gray-50 rounded-lg">
                  {filteredPresets.map(menu => {
                    const isSelected = selectedMenus.find(m => m.id === menu.id);
                    return (
                      <button
                        key={menu.id}
                        onClick={() => handleTogglePresetMenu(menu)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                          isSelected
                            ? 'bg-orange-500 text-white shadow-lg scale-105'
                            : 'bg-white text-gray-700 hover:bg-orange-100 border-2 border-gray-200'
                        }`}
                      >
                        {menu.emoji} {menu.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 빠른 시작 버튼 */}
            <button
              onClick={handleQuickStart}
              className="w-full px-4 py-3 bg-gradient-to-r from-green-400 to-blue-400 text-white rounded-lg font-semibold hover:from-green-500 hover:to-blue-500 transition-all shadow-lg"
            >
              🎲 랜덤 메뉴로 빠른 시작
            </button>
          </div>

          {/* 오른쪽: 선택된 메뉴 */}
          <div className="bg-white rounded-2xl shadow-xl p-6 animate-pop-in lg:sticky lg:top-8 lg:self-start" style={{ animationDelay: '0.1s' }}>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              📋 선택된 메뉴 ({selectedMenus.length}개)
            </h2>

            {selectedMenus.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <p className="text-xl mb-2">메뉴를 추가해주세요</p>
                <p className="text-sm">최소 2개 이상 필요합니다</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-3 mb-6 max-h-96 overflow-y-auto">
                  {selectedMenus.map((menu, index) => (
                    <div
                      key={menu.id}
                      className="flex items-center justify-between bg-gradient-to-r from-orange-100 to-yellow-100 px-4 py-3 rounded-lg border-2 border-orange-300 animate-pop-in"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <div className="flex items-center gap-2 flex-1">
                        <span className="text-2xl">{menu.emoji}</span>
                        <div className="flex-1">
                          <div className="font-semibold text-gray-800">{menu.name}</div>
                          <div className="text-xs text-gray-600 flex gap-2 mt-1">
                            {menu.price && <span>💰{menu.price === 'low' ? '저' : menu.price === 'medium' ? '중' : '고'}</span>}
                            {menu.delivery && <span>🛵</span>}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveMenu(menu.id)}
                        className="text-red-500 hover:text-red-700 font-bold text-2xl ml-2"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  onClick={handleStart}
                  disabled={selectedMenus.length < 2}
                  className={`w-full px-6 py-4 rounded-lg font-bold text-xl transition-all shadow-xl ${
                    selectedMenus.length >= 2
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 animate-glow'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {gameMode === 'tournament' ? '⚔️' : '🎮'} 게임 시작! ({getFilteredCount()}개 메뉴)
                </button>

                {getFilteredCount() < selectedMenus.length && (
                  <div className="mt-3 text-center text-sm text-orange-600">
                    ⚠️ 필터로 인해 {selectedMenus.length - getFilteredCount()}개 메뉴가 제외됩니다
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
