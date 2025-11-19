'use client';

import React, { useState } from 'react';
import { MenuItem } from '@/lib/types';
import { KOREAN_LUNCH_MENUS, MAX_PARTICIPANTS, MIN_PARTICIPANTS } from '@/lib/constants';
import { generateId } from '@/lib/utils';

interface SetupProps {
  onStart: (participants: number, menus: MenuItem[]) => void;
}

export default function Setup({ onStart }: SetupProps) {
  const [participants, setParticipants] = useState<number>(4);
  const [selectedMenus, setSelectedMenus] = useState<MenuItem[]>([]);
  const [customMenu, setCustomMenu] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showPresets, setShowPresets] = useState<boolean>(false);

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
      onStart(participants, selectedMenus);
    }
  };

  const handleQuickStart = () => {
    const randomMenus = [...KOREAN_LUNCH_MENUS]
      .sort(() => Math.random() - 0.5)
      .slice(0, 8);
    onStart(participants, randomMenus);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 animate-slide-in">
          <h1 className="text-5xl md:text-6xl font-bold text-orange-600 mb-2">
            🍽️ 점심 메뉴 추천 게임
          </h1>
          <p className="text-gray-600 text-lg">
            오늘 점심은 뭐 먹을까? 재미있게 선택해보세요!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* 왼쪽: 설정 */}
          <div className="bg-white rounded-2xl shadow-xl p-6 animate-pop-in">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">⚙️ 게임 설정</h2>

            {/* 참여 인원 */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-3">
                참여 인원: <span className="text-orange-600 text-2xl">{participants}명</span>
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

            {/* 커스텀 메뉴 입력 */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-3">
                메뉴 직접 추가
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
              {showPresets ? '예시 메뉴 숨기기 ▲' : '예시 메뉴 보기 ▼'}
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
              className="w-full px-4 py-3 bg-gradient-to-r from-green-400 to-blue-400 text-white rounded-lg font-semibold hover:from-green-500 hover:to-blue-500 transition-all mb-4 shadow-lg"
            >
              🎲 랜덤 메뉴로 빠른 시작
            </button>
          </div>

          {/* 오른쪽: 선택된 메뉴 */}
          <div className="bg-white rounded-2xl shadow-xl p-6 animate-pop-in" style={{ animationDelay: '0.1s' }}>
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
                <div className="grid grid-cols-2 gap-3 mb-6 max-h-96 overflow-y-auto">
                  {selectedMenus.map((menu, index) => (
                    <div
                      key={menu.id}
                      className="flex items-center justify-between bg-gradient-to-r from-orange-100 to-yellow-100 px-4 py-3 rounded-lg border-2 border-orange-300 animate-pop-in"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <span className="font-semibold text-gray-800">
                        {menu.emoji} {menu.name}
                      </span>
                      <button
                        onClick={() => handleRemoveMenu(menu.id)}
                        className="text-red-500 hover:text-red-700 font-bold text-xl"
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
                  🎮 게임 시작! ({selectedMenus.length}개 메뉴)
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
