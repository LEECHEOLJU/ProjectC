'use client';

import React from 'react';
import { GameResult } from '@/lib/types';
import { formatDate, calculateStats } from '@/lib/utils';

interface HistoryProps {
  history: GameResult[];
  onClose: () => void;
  onClear: () => void;
}

export default function History({ history, onClose, onClear }: HistoryProps) {
  const stats = calculateStats(history);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* 헤더 */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 text-white">
          <div className="flex justify-between items-center">
            <h2 className="text-3xl font-bold">📊 게임 기록</h2>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 text-3xl font-bold"
            >
              ×
            </button>
          </div>
        </div>

        {/* 통계 */}
        {history.length > 0 && (
          <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-b">
            <h3 className="text-xl font-bold text-gray-800 mb-4">📈 통계</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4 shadow">
                <div className="text-3xl font-bold text-purple-600">
                  {stats.totalGames}
                </div>
                <div className="text-gray-600">총 게임 수</div>
              </div>

              <div className="bg-white rounded-lg p-4 shadow">
                <div className="text-3xl font-bold text-pink-600">
                  {stats.menuFrequency.size}
                </div>
                <div className="text-gray-600">선택된 메뉴 종류</div>
              </div>

              {stats.mostPopular && (
                <div className="bg-white rounded-lg p-4 shadow">
                  <div className="text-2xl font-bold text-orange-600">
                    {stats.mostPopular}
                  </div>
                  <div className="text-gray-600">
                    최다 선택 메뉴 ({stats.menuFrequency.get(stats.mostPopular)}회)
                  </div>
                </div>
              )}
            </div>

            {/* 메뉴 빈도 차트 */}
            <div className="mt-6">
              <h4 className="font-bold text-gray-800 mb-3">메뉴별 선택 빈도</h4>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {Array.from(stats.menuFrequency.entries())
                  .sort((a, b) => b[1] - a[1])
                  .map(([menu, count]) => (
                    <div key={menu} className="flex items-center gap-2">
                      <div className="w-32 text-sm font-medium text-gray-700 truncate">
                        {menu}
                      </div>
                      <div className="flex-1 bg-gray-200 rounded-full h-6 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-purple-500 to-pink-500 h-full flex items-center justify-end pr-2 text-white text-xs font-bold"
                          style={{
                            width: `${(count / stats.totalGames) * 100}%`,
                            minWidth: '40px',
                          }}
                        >
                          {count}회
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* 히스토리 목록 */}
        <div className="p-6 overflow-y-auto" style={{ maxHeight: '400px' }}>
          {history.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <div className="text-6xl mb-4">📭</div>
              <p className="text-xl">아직 게임 기록이 없습니다</p>
              <p className="text-sm mt-2">게임을 시작해보세요!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {history
                .slice()
                .reverse()
                .map((result, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-200 hover:border-purple-400 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <div className="text-2xl font-bold text-purple-600 mb-1">
                          🍽️ {result.selectedMenu}
                        </div>
                        <div className="text-sm text-gray-600">
                          {formatDate(result.date)} · {result.participants}명 참여
                        </div>
                      </div>
                      <div className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        #{history.length - index}
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-purple-200">
                      <div className="text-sm text-gray-600 mb-2">
                        후보 메뉴 ({result.menus.length}개)
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {result.menus.map((menu, i) => (
                          <span
                            key={i}
                            className={`px-2 py-1 rounded text-xs font-medium ${
                              menu === result.selectedMenu
                                ? 'bg-purple-500 text-white'
                                : 'bg-white text-gray-700'
                            }`}
                          >
                            {menu}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* 푸터 */}
        <div className="p-6 bg-gray-50 border-t flex justify-between">
          {history.length > 0 && (
            <button
              onClick={onClear}
              className="px-6 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
            >
              🗑️ 기록 전체 삭제
            </button>
          )}
          <button
            onClick={onClose}
            className="px-6 py-3 bg-gray-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition-colors ml-auto"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}
