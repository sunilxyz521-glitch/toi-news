import axios from 'axios'

export default async function handler(req, res){
  try{
    const { type='top', country='us', category='general', q='', pageSize='20' } = req.query
    const base = 'https://newsapi.org/v2'
    const key = process.env.NEWSAPI_KEY
    let url = ''

    if(type==='top'){
      url = `${base}/top-headlines?country=${country}&pageSize=${pageSize}`
    } else if(type==='category'){
      url = `${base}/top-headlines?country=${country}&category=${category}&pageSize=${pageSize}`
    } else if(type==='search'){
      url = `${base}/everything?q=${encodeURIComponent(q)}&sortBy=publishedAt&language=en&pageSize=${pageSize}`
    } else {
      url = `${base}/top-headlines?country=${country}&pageSize=${pageSize}`
    }

    const { data } = await axios.get(url, { headers: { 'X-Api-Key': key } })
    res.setHeader('Cache-Control', 's-maxage=120, stale-while-revalidate=60')
    return res.status(200).json(data)
  }catch(err){
    console.error(err?.response?.data || err.message)
    return res.status(500).json({ error: 'Failed to fetch news' })
  }
}