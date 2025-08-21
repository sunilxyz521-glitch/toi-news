import useSWR from 'swr'
import axios from 'axios'

const fetcher = url => axios.get(url).then(r => r.data)

export default function Ticker(){
  const { data } = useSWR('/api/news?type=top&country=us&pageSize=10', fetcher, { refreshInterval: 120000 })
  const items = data?.articles || []
  if(!items.length) return null
  return (
    <div className="bg-red-600 text-white overflow-hidden">
      <div className="container mx-auto flex items-center gap-3 py-2">
        <span className="font-semibold text-xs uppercase bg-white/20 px-2 py-1 rounded">Breaking</span>
        <div className="relative whitespace-nowrap overflow-hidden w-full">
          <div className="inline-block animate-ticker">
            {items.concat(items).map((a, i) => (
              <a key={i} href={a.url} target="_blank" rel="noreferrer" className="mx-6 hover:underline">
                {a.title}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
