'use client'

import { motion, PanInfo, useMotionValue, useTransform } from 'framer-motion'
import { Company } from '../lib/supabaseClient'

interface CardProps {
  company: Company
  onSwipe: (direction: 'left' | 'right') => void
  onOpenDetail: () => void
}

export default function Card({ company, onSwipe, onOpenDetail }: CardProps) {
  const x = useMotionValue(0)
  
  // ドラッグ中の値を変換
  const rotate = useTransform(x, [-200, 200], [-15, 15])
  const opacity = useTransform(x, [-200, 0, 200], [0.3, 1, 0.3])

  const handleDragEnd = (event: any, info: PanInfo) => {
    const threshold = window.innerWidth * 0.25 // カード幅の25%
    
    if (Math.abs(info.offset.x) > threshold) {
      const direction = info.offset.x > 0 ? 'right' : 'left'
      onSwipe(direction)
    }
  }

  // モック株価データ（実際のAPIから取得予定）
  const generateMockStockData = () => {
    const data = []
    let price = 100 + Math.random() * 50
    let volume = 1000000 + Math.random() * 5000000
    
    for (let i = 0; i < 60; i++) {
      price += (Math.random() - 0.5) * 8
      volume = Math.max(500000, volume + (Math.random() - 0.5) * 1000000)
      data.push({ 
        day: i, 
        price: Math.max(50, price),
        volume: volume,
        high: price + Math.random() * 5,
        low: price - Math.random() * 5
      })
    }
    return data
  }

  const stockData = generateMockStockData()
  const currentPrice = stockData[stockData.length - 1].price
  const previousPrice = stockData[stockData.length - 2].price
  const priceChange = currentPrice - previousPrice
  const priceChangePercent = ((priceChange / previousPrice) * 100).toFixed(2)
  const isPositive = priceChange >= 0

  // 移動平均線の計算
  const calculateMA = (period: number) => {
    const ma = []
    for (let i = period - 1; i < stockData.length; i++) {
      const sum = stockData.slice(i - period + 1, i + 1).reduce((acc, val) => acc + val.price, 0)
      ma.push({ day: i, value: sum / period })
    }
    return ma
  }

  const ma5 = calculateMA(5)
  const ma20 = calculateMA(20)

  // 価格範囲の計算
  const prices = stockData.map(d => d.price)
  const maxPrice = Math.max(...prices)
  const minPrice = Math.min(...prices)
  const priceRange = maxPrice - minPrice

  // ボリュームの正規化
  const volumes = stockData.map(d => d.volume)
  const maxVolume = Math.max(...volumes)

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.1}
      onDragEnd={handleDragEnd}
      style={{ 
        x,
        rotate,
        opacity
      }}
      whileDrag={{
        scale: 1.05,
        transition: { duration: 0.1 }
      }}
      className="w-full max-w-[320px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[600px] xl:max-w-[700px] 2xl:max-w-[800px] aspect-[3/4] bg-white rounded-2xl shadow-xl cursor-grab active:cursor-grabbing overflow-hidden"
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* スワイプ方向ラベル */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-50"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        {/* 右スワイプラベル */}
        <motion.div
          className="text-6xl sm:text-7xl md:text-8xl font-bold text-green-500 absolute"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ 
            opacity: x.get() > window.innerWidth * 0.25 ? 0.8 : 0,
            scale: x.get() > window.innerWidth * 0.25 ? 1 : 0.5
          }}
          transition={{ duration: 0.2 }}
        >
          →
        </motion.div>
        
        {/* 左スワイプラベル */}
        <motion.div
          className="text-6xl sm:text-7xl md:text-8xl font-bold text-red-500 absolute"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ 
            opacity: x.get() < -window.innerWidth * 0.25 ? 0.8 : 0,
            scale: x.get() < -window.innerWidth * 0.25 ? 1 : 0.5
          }}
          transition={{ duration: 0.2 }}
        >
          ←
        </motion.div>
      </motion.div>

      {/* 上段：社名とMBTI */}
      <div className="absolute top-0 left-0 right-0 z-20 p-3 sm:p-4 md:p-5 lg:p-6">
        <div className="flex items-start justify-between">
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white drop-shadow-lg pr-3 sm:pr-4">
            {company.name}
          </h3>
          <span className="bg-white/20 backdrop-blur-sm text-white text-xs sm:text-sm font-semibold px-2 sm:px-2.5 py-1 rounded-full border border-white/30 flex-shrink-0">
            {company.mbti}
          </span>
        </div>
      </div>

      {/* 中段：株価チャート */}
      <div className="absolute top-[25%] left-0 right-0 z-10 px-3 sm:px-4 md:px-5 lg:px-6">
        <div className="bg-white/95 backdrop-blur-sm rounded-xl p-3 sm:p-4 md:p-5 lg:p-6 shadow-lg">
          {/* 株価情報 */}
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <div>
              <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-neutral-900">
                ¥{currentPrice.toFixed(0)}
              </div>
              <div className={`text-sm sm:text-base font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {isPositive ? '+' : ''}{priceChange.toFixed(2)} ({priceChangePercent}%)
              </div>
              <div className="text-xs text-neutral-600 mt-1">
                範囲: ¥{minPrice.toFixed(0)} - ¥{maxPrice.toFixed(0)}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-neutral-600">60日間</div>
              <div className="text-xs text-neutral-600">株価推移</div>
              <div className="text-xs text-neutral-600 mt-1">
                MA5: ¥{ma5[ma5.length - 1]?.value.toFixed(0)}
              </div>
              <div className="text-xs text-neutral-600">
                MA20: ¥{ma20[ma20.length - 1]?.value.toFixed(0)}
              </div>
            </div>
          </div>

          {/* メインチャート */}
          <div className="relative h-24 sm:h-28 md:h-32 lg:h-36 mb-2">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={isPositive ? "#10B981" : "#EF4444"} stopOpacity="0.3"/>
                  <stop offset="100%" stopColor={isPositive ? "#10B981" : "#EF4444"} stopOpacity="0.1"/>
                </linearGradient>
                <linearGradient id="volumeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#6B7280" stopOpacity="0.6"/>
                  <stop offset="100%" stopColor="#6B7280" stopOpacity="0.2"/>
                </linearGradient>
              </defs>
              
              {/* 価格チャートエリア */}
              <path
                d={`M 0,${100 - (stockData[0].price - minPrice) / priceRange * 100} ${stockData.map((point, index) => 
                  `L ${(index / (stockData.length - 1)) * 100},${100 - (point.price - minPrice) / priceRange * 100}`
                ).join(' ')}`}
                fill="none"
                stroke={isPositive ? "#10B981" : "#EF4444"}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              
              {/* 価格チャートエリア塗りつぶし */}
              <path
                d={`M 0,${100 - (stockData[0].price - minPrice) / priceRange * 100} ${stockData.map((point, index) => 
                  `L ${(index / (stockData.length - 1)) * 100},${100 - (point.price - minPrice) / priceRange * 100}`
                ).join(' ')} L 100,100 Z`}
                fill="url(#chartGradient)"
              />

              {/* 移動平均線 MA5 */}
              <path
                d={`M 0,${100 - (ma5[0]?.value - minPrice) / priceRange * 100} ${ma5.map((point, index) => 
                  `L ${(point.day / (stockData.length - 1)) * 100},${100 - (point.value - minPrice) / priceRange * 100}`
                ).join(' ')}`}
                fill="none"
                stroke="#3B82F6"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="3,3"
              />

              {/* 移動平均線 MA20 */}
              <path
                d={`M 0,${100 - (ma20[0]?.value - minPrice) / priceRange * 100} ${ma20.map((point, index) => 
                  `L ${(point.day / (stockData.length - 1)) * 100},${100 - (point.value - minPrice) / priceRange * 100}`
                ).join(' ')}`}
                fill="none"
                stroke="#8B5CF6"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="5,5"
              />
            </svg>
          </div>

          {/* ボリュームチャート */}
          <div className="relative h-12 sm:h-14 md:h-16 lg:h-18">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              {stockData.map((point, index) => {
                const x = (index / (stockData.length - 1)) * 100
                const height = (point.volume / maxVolume) * 100
                const y = 100 - height
                return (
                  <rect
                    key={index}
                    x={x - 0.5}
                    y={y}
                    width="1"
                    height={height}
                    fill="url(#volumeGradient)"
                    opacity="0.7"
                  />
                )
              })}
            </svg>
          </div>

          {/* チャート凡例 */}
          <div className="flex items-center justify-center space-x-4 mt-2 text-xs text-neutral-600">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-0.5 bg-green-500"></div>
              <span>価格</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-0.5 bg-blue-500 border-dashed border"></div>
              <span>MA5</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-0.5 bg-purple-500 border-dashed border"></div>
              <span>MA20</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-0.5 bg-gray-500"></div>
              <span>ボリューム</span>
            </div>
          </div>
        </div>
      </div>

      {/* 下段：会社プロフィール */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 sm:p-4 md:p-5 lg:p-6">
        <div className="space-y-2 sm:space-y-3">
          {company.industry && (
            <div className="mb-1 sm:mb-2">
              <span className="text-xs sm:text-sm text-white/80 bg-white/20 px-2 sm:px-3 py-1 rounded-full backdrop-blur-sm">
                {company.industry}
              </span>
            </div>
          )}
          
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white line-clamp-2 sm:line-clamp-3 leading-relaxed drop-shadow-lg">
            {company.intro}
          </p>

          <button
            onClick={onOpenDetail}
            className="w-full bg-white/20 hover:bg-white/30 text-white font-medium py-2 sm:py-2.5 md:py-3 lg:py-4 px-3 sm:px-4 md:px-5 lg:px-6 rounded-lg transition-colors text-sm sm:text-base md:text-lg backdrop-blur-sm border border-white/30"
            aria-label="詳細を見る"
          >
            詳細を見る
          </button>
        </div>
      </div>

      {/* 背景グラデーション */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 opacity-90"></div>
    </motion.div>
  )
}
