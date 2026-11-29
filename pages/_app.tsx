import type { AppProps } from 'next/app'
import Head from 'next/head'
import { useRef, useCallback, useEffect, useState } from 'react'

import { AmbientBubbles, Compose, Footer, Header } from 'src/components'
import { ThemeContextProvider } from 'src/contexts'
import { useLocalStorage } from 'src/hooks'
import { useSearchText } from 'src/hooks/useSearchText'
import { SearchApiResponse, SearchInsights } from 'src/types/searchInsights'

import 'src/styles/globals.scss'

import { sleep } from 'src/utils'
import { Landing } from 'src/screens'

import { useRouter } from 'next/router'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { Analytics } from '@vercel/analytics/react'
import { isAsteroidQuery, matchPlaygroundQuery } from 'src/playground/data'
import {
  ExperienceProvider,
  useExperience,
} from 'src/experience/ExperienceContext'
import { CommandPalette } from 'src/experience/CommandPalette'
import { AsteroidDestroyer } from 'src/experience/AsteroidDestroyer'
import { ExperienceDock } from 'src/experience/ExperienceDock'
import { InteractiveHome } from 'src/experience/InteractiveHome'
import {
  pageSeo,
  profileStructuredData,
  siteName,
  siteUrl,
  socialImage,
} from 'constants/seo'

const luckyQueries = [
  'Show me an interesting Sabyasachi project',
  'What is Sabyasachi best at?',
  'Tell me about Sabyasachi experience',
  'What technologies does Sabyasachi use?',
]

function PortfolioApp({ Component, pageProps }: AppProps) {
  const router = useRouter()
  const { startAsteroid } = useExperience()
  const [landing, setLanding] = useState(router.pathname === '/')
  const [isLandingTyping, setIsLandingTyping] = useState(
    router.pathname === '/'
  )
  const [searchQuery, setSearchQuery] = useState('Sabyasachi Seal')
  const [aiSummary, setAiSummary] = useState('')
  const [searchInsights, setSearchInsights] = useState<SearchInsights | null>(
    null
  )
  const [isSummaryLoading, setIsSummaryLoading] = useState(false)
  const [recentSearches, setRecentSearches] = useLocalStorage<string[]>(
    'RECENT_SEARCHES',
    []
  )
  const searchText = useSearchText(1000, landing && isLandingTyping)
  const searchRef = useRef<HTMLInputElement>(null)
  const seo = pageSeo[router.pathname] || pageSeo['/']
  const canonicalUrl =
    router.pathname === '/' ? `${siteUrl}/` : `${siteUrl}${router.pathname}`
  const ogImageAlt = `${siteName}, GenAI and ML Engineer`
  const [searchNotice, setSearchNotice] = useState('')
  const [searchEffect, setSearchEffect] = useState(false)

  useEffect(() => {
    const query = new URLSearchParams(window.location.search).get('q')
    if (query) void onSearchClick(query)
    // Search links intentionally run once when the landing page loads.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!searchNotice) return
    const timeout = window.setTimeout(() => setSearchNotice(''), 8000)
    return () => window.clearTimeout(timeout)
  }, [searchNotice])

  useEffect(() => {
    const focus = async () => {
      await sleep(500)
      searchRef.current?.focus()
    }

    focus()
  }, [])

  useEffect(() => {
    const isLandingRoute = router.pathname === '/'
    setLanding(isLandingRoute)
    setIsLandingTyping(isLandingRoute)
  }, [router.pathname])

  const fetchAiSummary = useCallback(async (prompt: string) => {
    const mode =
      prompt.toLowerCase().includes(' vs ') ||
      prompt.toLowerCase().includes('compare')
        ? 'compare'
        : 'overview'

    const response = await fetch('/api/callGeminiApi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode,
        query: prompt,
        question: prompt,
      }),
    })

    if (!response.ok) {
      throw new Error('Failed to fetch AI summary')
    }

    const data = (await response.json()) as SearchApiResponse
    return {
      response: data.response || '',
      insights: data.insights ?? null,
      model: data.model,
    }
  }, [])

  const onSearchClick = useCallback(
    async (query: string) => {
      const trimmedQuery = query.trim() || 'Sabyasachi Seal'
      const normalizedQuery = trimmedQuery.toLowerCase()
      const playgroundRoute = matchPlaygroundQuery(trimmedQuery)

      if (isAsteroidQuery(trimmedQuery)) {
        startAsteroid()
        return
      }

      if (playgroundRoute) {
        void router.push(playgroundRoute)
        return
      }

      if (normalizedQuery === 'sudo make me a sandwich') {
        setSearchNotice(
          'Permission granted: one virtual sandwich, freshly compiled. 🥪'
        )
      } else if (normalizedQuery === 'do a barrel roll') {
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          setSearchEffect(true)
          window.setTimeout(() => setSearchEffect(false), 1000)
        }
        setSearchNotice(
          'Wheee! Your search results are still right-side up where it matters.'
        )
      } else {
        setSearchNotice('')
      }

      setSearchQuery(trimmedQuery)
      setRecentSearches((previous) =>
        [
          trimmedQuery,
          ...previous.filter((item) => item !== trimmedQuery),
        ].slice(0, 6)
      )
      setAiSummary('')
      setSearchInsights(null)
      setIsSummaryLoading(true)
      // Show the results page immediately while the AI overview loads in the background.
      setLanding(false)

      try {
        const result = await fetchAiSummary(trimmedQuery)
        // Some model responses may contain structured insights without a separate
        // response string, so always give the overview something to render.
        setAiSummary(result.response || result.insights?.summary || '')
        setSearchInsights(result.insights)
      } catch (error) {
        console.error('Error fetching AI summary:', error)
        setAiSummary(
          'AI summary is temporarily unavailable, but the main portfolio results are still shown below.'
        )
        setSearchInsights(null)
      } finally {
        setIsSummaryLoading(false)
      }
    },
    [fetchAiSummary, router, setRecentSearches, startAsteroid]
  )

  const handleLandingSearch = useCallback(
    (query: string) => {
      setIsLandingTyping(false)
      void onSearchClick(query)
    },
    [onSearchClick]
  )

  const handleLandingInteraction = useCallback(() => {
    setIsLandingTyping(false)
  }, [])

  const onLuckyClick = useCallback(() => {
    const randomQuery =
      luckyQueries[Math.floor(Math.random() * luckyQueries.length)]
    void handleLandingSearch(randomQuery)
  }, [handleLandingSearch])

  return (
    <>
      <SpeedInsights route={router.pathname} />
      <Compose components={[ThemeContextProvider, ExperienceProvider]}>
        <Head>
          <title>{seo.title}</title>
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1, viewport-fit=cover"
          />
          <meta name="description" content={seo.description} />
          <meta name="author" content={siteName} />
          <meta
            name="robots"
            content="index, follow, max-image-preview:large"
          />
          <link rel="canonical" href={canonicalUrl} key="canonical" />
          <meta
            property="og:type"
            content={router.pathname === '/' ? 'profile' : 'website'}
            key="og:type"
          />
          <meta property="og:site_name" content={siteName} />
          <meta property="og:locale" content="en_IN" />
          <meta property="og:url" content={canonicalUrl} key="og:url" />
          <meta property="og:title" content={seo.title} key="og:title" />
          <meta
            property="og:description"
            content={seo.description}
            key="og:description"
          />
          <meta property="og:image" content={socialImage} key="og:image" />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:image:alt" content={ogImageAlt} />
          <meta property="profile:first_name" content="Sabyasachi" />
          <meta property="profile:last_name" content="Seal" />
          <meta property="profile:username" content="sabyasachiseal" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={seo.title} key="twitter:title" />
          <meta
            name="twitter:description"
            content={seo.description}
            key="twitter:description"
          />
          <meta
            name="twitter:image"
            content={socialImage}
            key="twitter:image"
          />
          <meta name="twitter:image:alt" content={ogImageAlt} />
          <meta
            name="google-site-verification"
            content="jTRTtqSEQc13By4SUDwI-AMNG7LzDbbevmZjJSxFATM"
          />
          <link rel="icon" href="/favicon.ico" />
          <meta name="referrer" content="no-referrer" />
          {router.pathname === '/' && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(profileStructuredData),
              }}
            />
          )}
        </Head>
        <div className={`root ${searchEffect ? 'search-barrel-roll' : ''}`}>
          <AmbientBubbles muted={!landing} />
          {searchNotice && (
            <div className="search-notice" role="status">
              <span>{searchNotice}</span>
              <button
                type="button"
                onClick={() => setSearchNotice('')}
                aria-label="Dismiss message"
              >
                ×
              </button>
            </div>
          )}
          <div className="app-content">
            {landing ? (
              <Landing
                searchText={searchText}
                searchRef={searchRef}
                onSearchClick={handleLandingSearch}
                onLuckyClick={onLuckyClick}
                onUserInteraction={handleLandingInteraction}
              />
            ) : (
              <>
                <Header searchText={searchQuery} />
                <Component
                  {...pageProps}
                  aiSummary={aiSummary}
                  searchQuery={searchQuery}
                  searchInsights={searchInsights}
                  isSummaryLoading={isSummaryLoading}
                  recentSearches={recentSearches}
                />
                <Footer />
              </>
            )}
          </div>
        </div>
        <ExperienceDock />
        <CommandPalette />
        <AsteroidDestroyer />
      </Compose>
      <Analytics route={router.pathname} />
    </>
  )
}

const AppWithExperience = (props: AppProps) => (
  <ExperienceProvider>
    <PortfolioApp {...props} />
  </ExperienceProvider>
)

export default AppWithExperience
