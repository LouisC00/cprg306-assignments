import ItemList from './item-list'

export const metadata = {
  title: 'Shopping List',
  description: 'Week 3 Shopping List',
}

export default function Week3Page() {
  return (
    <main className="min-h-screen bg-black py-8 px-4">
      <h1 className="text-4xl font-bold text-white text-center mb-8">
        Shopping List
      </h1>
      <div className="flex justify-center">
        <ItemList />
      </div>
    </main>
  )
}
