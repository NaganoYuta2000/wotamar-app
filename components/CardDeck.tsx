'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Company, mockCompanies } from '../lib/supabaseClient'
import Card from './Card'
import DetailModal from './DetailModal'

export default function CardDeck() {
  const [companies, setCompanies] = useState<Company[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    fetchCompanies()
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        handleSwipe('left')
      } else if (e.key === 'ArrowRight') {
        handleSwipe('right')
      } else if (e.key === 'Enter' && companies[currentIndex]) {
        setIsModalOpen(true)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [currentIndex, companies])

  const fetchCompanies = async () => {
    try {
      setLoading(true)
      setError(null)
      
      // モックデータを使用（Supabase連携は後日実装予定）
      // const { data, error: fetchError } = await supabase
      //   .from('companies')
      //   .select('id, name, industry, intro, mbti')
      //   .order('created_at', { ascending: false })
      //   .limit(20)

      // if (fetchError) {
      //   throw fetchError
      // }

      // if (!data || data.length === 0) {
      //   setError('企業データがありません')
      //   return
      // }

      // モックデータを少し遅延させてローディング状態を確認できるようにする
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      if (!mockCompanies || mockCompanies.length === 0) {
        setError('企業データがありません')
        return
      }

      setCompanies(mockCompanies)
      setCurrentIndex(0)
    } catch (err) {
      console.error('Error fetching companies:', err)
      setError('データの取得に失敗しました')
    } finally {
      setLoading(false)
    }
  }

  const handleSwipe = (direction: 'left' | 'right') => {
    if (currentIndex < companies.length - 1) {
      setCurrentIndex(prev => prev + 1)
    }
  }

  const handleOpenDetail = () => {
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const handleRetry = () => {
    fetchCompanies()
  }

  // ローディング状態
  if (loading) {
    return (
      <div className="w-full max-w-[320px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[600px] xl:max-w-[700px] 2xl:max-w-[800px] space-y-4">
        <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-5 md:p-6 lg:p-8 aspect-[3/4]">
          <div className="animate-pulse">
            <div className="h-5 sm:h-6 md:h-7 lg:h-8 bg-neutral-200 rounded mb-3 sm:mb-4 md:mb-5 lg:mb-6"></div>
            <div className="h-3 sm:h-4 bg-neutral-200 rounded w-16 sm:w-20 mb-2 sm:mb-3 md:mb-4"></div>
            <div className="space-y-2 sm:space-y-3">
              <div className="h-3 sm:h-4 bg-neutral-200 rounded"></div>
              <div className="h-3 sm:h-4 bg-neutral-200 rounded w-5/6"></div>
              <div className="h-3 sm:h-4 bg-neutral-200 rounded w-4/6"></div>
            </div>
            <div className="h-8 sm:h-10 md:h-12 lg:h-14 bg-neutral-200 rounded mt-3 sm:mt-4 md:mt-5 lg:mt-6"></div>
          </div>
        </div>
      </div>
    )
  }

  // エラー状態
  if (error) {
    return (
      <div className="w-full max-w-[320px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[600px] xl:max-w-[700px] 2xl:max-w-[800px] text-center">
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 lg:p-12">
          <div className="text-4xl sm:text-5xl md:text-6xl mb-3 sm:mb-4 md:mb-5 lg:mb-6">📊</div>
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-neutral-900 mb-2 sm:mb-3 md:mb-4">
            {error}
          </h3>
          <button
            onClick={handleRetry}
            className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 sm:py-2.5 md:py-3 lg:py-4 px-4 sm:px-6 md:px-8 lg:px-10 rounded-lg transition-colors text-sm sm:text-base md:text-lg"
          >
            再試行
          </button>
        </div>
      </div>
    )
  }

  // カードがなくなった場合
  if (currentIndex >= companies.length) {
    return (
      <div className="w-full max-w-[320px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[600px] xl:max-w-[700px] 2xl:max-w-[800px] text-center">
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 lg:p-12">
          <div className="text-4xl sm:text-5xl md:text-6xl mb-3 sm:mb-4 md:mb-5 lg:mb-6">🎉</div>
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-neutral-900 mb-2 sm:mb-3 md:mb-4">
            すべての企業を確認しました
          </h3>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-neutral-600 mb-3 sm:mb-4 md:mb-5 lg:mb-6">
            新しい企業が追加されるまでお待ちください
          </p>
          <button
            onClick={handleRetry}
            className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 sm:py-2.5 md:py-3 lg:py-4 px-4 sm:px-6 md:px-8 lg:px-10 rounded-lg transition-colors text-sm sm:text-base md:text-lg"
          >
            再読み込み
          </button>
        </div>
      </div>
    )
  }

  const currentCompany = companies[currentIndex]
  const nextCompany = companies[currentIndex + 1]

  return (
    <div className="relative w-full max-w-[320px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[600px] xl:max-w-[700px] 2xl:max-w-[800px]">
      {/* 現在のカード */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentCompany.id}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, x: -300, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="relative z-20"
        >
          <Card
            company={currentCompany}
            onSwipe={handleSwipe}
            onOpenDetail={handleOpenDetail}
          />
        </motion.div>
      </AnimatePresence>

      {/* 次のカード（影） */}
      {nextCompany && (
        <motion.div
          className="absolute inset-0 z-10 opacity-30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
        >
          <div className="w-full max-w-[320px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[600px] xl:max-w-[700px] 2xl:max-w-[800px] aspect-[3/4] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl shadow-lg transform scale-95 overflow-hidden">
            {/* 上段：社名とMBTI */}
            <div className="absolute top-0 left-0 right-0 p-3 sm:p-4 md:p-5 lg:p-6">
              <div className="flex items-start justify-between">
                <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white/60 pr-3 sm:pr-4">
                  {nextCompany.name}
                </h3>
                <span className="bg-white/20 text-white/60 text-xs sm:text-sm font-semibold px-2 sm:px-2.5 py-1 rounded-full border border-white/30">
                  {nextCompany.mbti}
                </span>
              </div>
            </div>

            {/* 中段：株価チャート（簡略化） */}
            <div className="absolute top-[28%] left-0 right-0 px-3 sm:px-4 md:px-5 lg:px-6">
              <div className="bg-white/30 backdrop-blur-sm rounded-xl p-2 sm:p-3 md:p-4 lg:p-5">
                <div className="h-16 sm:h-20 md:h-24 lg:h-28 bg-white/20 rounded"></div>
              </div>
            </div>

            {/* 下段：会社プロフィール */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent p-3 sm:p-4 md:p-5 lg:p-6">
              <div className="space-y-2 sm:space-y-3">
                {nextCompany.industry && (
                  <div className="mb-1 sm:mb-2">
                    <span className="text-xs sm:text-sm text-white/60 bg-white/20 px-2 sm:px-3 py-1 rounded-full">
                      {nextCompany.industry}
                    </span>
                  </div>
                )}
                
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/60 line-clamp-2 sm:line-clamp-3">
                  {nextCompany.intro}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* フッターボタン */}
      <div className="flex justify-center space-x-2 sm:space-x-3 md:space-x-4 mt-4 sm:mt-5 md:mt-6 lg:mt-8">
        <button
          onClick={() => handleSwipe('left')}
          disabled={currentIndex >= companies.length - 1}
          className="flex items-center space-x-1 sm:space-x-2 bg-red-500 hover:bg-red-600 disabled:bg-neutral-300 text-white font-medium py-2 sm:py-2.5 md:py-3 lg:py-4 px-3 sm:px-4 md:px-5 lg:px-6 rounded-full transition-colors disabled:cursor-not-allowed text-sm sm:text-base md:text-lg"
          aria-label="左にスワイプ（スキップ）"
        >
          <span className="text-lg sm:text-xl md:text-2xl">⟵</span>
          <span className="hidden sm:inline">スキップ</span>
        </button>
        
        <button
          onClick={() => handleSwipe('right')}
          disabled={currentIndex >= companies.length - 1}
          className="flex items-center space-x-1 sm:space-x-2 bg-green-500 hover:bg-green-600 disabled:bg-neutral-300 text-white font-medium py-2 sm:py-2.5 md:py-3 lg:py-4 px-3 sm:px-4 md:px-5 lg:px-6 rounded-lg transition-colors disabled:cursor-not-allowed text-sm sm:text-base md:text-lg"
          aria-label="右にスワイプ（次へ）"
        >
          <span className="hidden sm:inline">次へ</span>
          <span className="text-lg sm:text-xl md:text-2xl">⟶</span>
        </button>
      </div>

      {/* 詳細モーダル */}
      <DetailModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        company={currentCompany}
      />
    </div>
  )
}
