import CardDeck from '../components/CardDeck'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <header className="p-3 sm:p-4 md:p-6 lg:p-8 text-center">
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-neutral-900">
          Wotamar
        </h1>
        <p className="text-xs sm:text-sm md:text-base lg:text-lg text-neutral-600 mt-1 sm:mt-2 md:mt-3">
          投資家初心者向け企業探索アプリ
        </p>
      </header>
      
      <div className="flex-1 flex items-center justify-center px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="w-full max-w-none flex justify-center">
          <CardDeck />
        </div>
      </div>
    </main>
  )
}
