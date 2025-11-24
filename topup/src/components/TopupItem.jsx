export default function TopupItem({ topup, onEdit, onDelete }){
return (
<div className="border rounded p-4 flex justify-between items-center">
<div>
<h3 className="font-semibold">{topup.title} <span className="text-sm text-gray-500">({topup.provider})</span></h3>
<p className="text-sm text-gray-600">{topup.description}</p>
<p className="text-sm text-gray-700">Harga: Rp {topup.price.toLocaleString()}</p>
</div>
<div className="flex gap-2">
<button onClick={() => onEdit(topup)} className="px-3 py-1 bg-yellow-400 rounded">Edit</button>
<button onClick={() => onDelete(topup.id)} className="px-3 py-1 bg-red-500 text-white rounded">Delete</button>
</div>
</div>
)
}