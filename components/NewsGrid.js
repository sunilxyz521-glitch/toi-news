export default function NewsGrid({ items = [], title }){
  return (
    <section className="mt-6">
      {title && <h2 className="text-xl font-extrabold mb-3">{title}</h2>}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((a, i) => <Card key={i} a={a} />)}
      </div>
    </section>
  )
}

function Card({ a }){
  return (
    <a href={a.url} target="_blank" rel="noreferrer" className="bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition block">
      {a.urlToImage && (
        <img src={a.urlToImage} alt={a.title} className="w-full h-48 object-cover" />
      )}
      <div className="p-4">
        <h3 className="font-bold text-lg clamp-2">{a.title}</h3>
        <p className="text-sm text-gray-600 mt-1 clamp-3">{a.description}</p>
        <div className="text-xs text-gray-500 mt-2 flex items-center justify-between">
          <span>{a.source?.name}</span>
          {a.publishedAt && <span>{new Date(a.publishedAt).toLocaleString()}</span>}
        </div>
      </div>
    </a>
  )
}
