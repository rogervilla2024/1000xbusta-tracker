import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'

// Article slug to file mapping
const ARTICLE_MAP = {
  'what-is-1000x-busta': '01-what-is-1000x-busta.html',
  '1000x-busta-rtp': '02-1000x-busta-rtp.html',
  '1000x-busta-statistics': '03-1000x-busta-statistics.html',
  'how-to-play-1000x-busta': '04-how-to-play-1000x-busta.html',
  '1000x-busta-strategies': '05-1000x-busta-strategies.html',
  '1000x-busta-vs-aviator': '06-1000x-busta-vs-aviator.html',
  '1000x-busta-mega-bust': '07-1000x-busta-mega-bust.html',
  '1000x-busta-tips': '08-1000x-busta-tips.html',
  'history-of-1000x-busta': '09-history-of-1000x-busta.html',
  '1000x-busta-responsible-gambling': '10-1000x-busta-responsible-gambling.html',
  '1000xbusta-demo': '11-1000xbusta-demo.html',
  '1000xbusta-casinos': '12-1000xbusta-casinos.html',
  '1000xbusta-predictor-scam': '13-1000xbusta-predictor-scam.html'
}

export default function ArticlePage() {
  const { slug } = useParams()
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchArticle = async () => {
      setLoading(true)
      setError(null)

      const cleanSlug = slug?.replace(/\/$/, '')
      const filename = ARTICLE_MAP[cleanSlug]

      if (!filename) {
        setError('Article not found')
        setLoading(false)
        return
      }

      try {
        const res = await fetch(`/articles/${filename}`)
        if (!res.ok) throw new Error('Failed to load article')
        const html = await res.text()
        setContent(html)
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }

    fetchArticle()
  }, [slug])

  if (loading) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-slate-700 rounded w-3/4"></div>
          <div className="h-4 bg-slate-700 rounded w-full"></div>
          <div className="h-4 bg-slate-700 rounded w-5/6"></div>
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-slate-800 rounded-xl text-center py-12">
          <h1 className="text-2xl font-bold text-red-400 mb-4">Article Not Found</h1>
          <p className="text-slate-400">The requested article could not be found.</p>
        </div>
      </main>
    )
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <article
        className="prose prose-invert prose-slate max-w-none"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </main>
  )
}
