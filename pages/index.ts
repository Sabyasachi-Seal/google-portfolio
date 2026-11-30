import type { GetServerSideProps } from 'next'
import { Home as HomeScreen } from 'src/screens'
import type {
  SearchApiResponse,
  SearchInsights,
} from 'src/types/searchInsights'

interface IndexProps {
  initialQuery?: string
  initialSummary?: string
  initialInsights?: SearchInsights | null
}

export const getServerSideProps: GetServerSideProps<IndexProps> = async ({
  query,
  req,
}) => {
  const rawQuery = Array.isArray(query.q) ? query.q[0] : query.q
  const initialQuery = rawQuery?.trim().slice(0, 180)
  if (!initialQuery) return { props: {} }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 8000)
  try {
    const protocol =
      req.headers['x-forwarded-proto'] === 'https' ? 'https' : 'http'
    const response = await fetch(
      `${protocol}://${req.headers.host}/api/callGeminiApi`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode:
            initialQuery.toLowerCase().includes(' vs ') ||
            initialQuery.toLowerCase().includes('compare')
              ? 'compare'
              : 'overview',
          query: initialQuery,
          question: initialQuery,
        }),
        signal: controller.signal,
      }
    )
    if (!response.ok) throw new Error('Summary unavailable')
    const data = (await response.json()) as SearchApiResponse
    return {
      props: {
        initialQuery,
        initialSummary: data.response || data.insights?.summary || '',
        initialInsights: data.insights ?? null,
      },
    }
  } catch {
    return {
      props: {
        initialQuery,
        initialSummary:
          'The portfolio results are ready. AI-generated context is temporarily unavailable.',
        initialInsights: null,
      },
    }
  } finally {
    clearTimeout(timeout)
  }
}

export default HomeScreen
