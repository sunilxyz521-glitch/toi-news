export default function Carousel({ items = [] }){
  if(!items.length) return null
  return (
    <div className="relative">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FeaturedCard item={items[0]} large />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.slice(1,5).map((it, idx) => (
            <FeaturedCard key={idx} item={it} />
          ))}
        </div>
      </div>
    </div>
  )
}

function FeaturedCard({ item, large }){
  const height = large ? 420 : 180
  return (
    <a href={item.url} target="_blank" rel="noreferrer" className="relative block group rounded-2xl overflow-hidden bg-white shadow hover:shadow-lg transition">
      {item.urlToImage && (
        <div className="relative w-full" style={{height}}>
          <img src={item.urlToImage} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
        </div>
      )}
      <div className="p-4 bg-gradient-to-t from-black/70 to-black/10 text-white absolute bottom-0 w-full">
        <h3 className={`font-bold ${large? 'text-2xl' : 'text-base'} clamp-2`}>{item.title}</h3>
        {item.source?.name && <p className="text-xs opacity-90 mt-1">{item.source.name}</p>}
      </div>
    </a>
  )
}
