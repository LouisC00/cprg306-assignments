import ItemList from './item-list'

export const metadata = {
  title: 'Shopping List',
  description: 'Week 6 Shopping List with Sorting',
}

export default function Week6Page() {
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
