import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-black py-8 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-xl text-gray-300 mb-12">
          Web Development 2 - CPRG 306
        </p>
        
        <div className="space-y-6">
          <Link 
            href="/week-3"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg text-xl transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Week 3 - Shopping List
          </Link>
        </div>
      </div>
    </main>
  )
}
