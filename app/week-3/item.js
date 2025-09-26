export default function Item({ name, quantity, category }) {
  return (
    <li className="bg-blue-900 text-white mb-3 p-4 rounded">
      <h3 className="text-lg font-bold">{name}</h3>
      <p className="text-sm capitalize">Buy {quantity} in {category}</p>
    </li>
  )
}
