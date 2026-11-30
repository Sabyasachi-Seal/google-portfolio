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
  const { startAsteroid, asteroidActive } = useExperience()
  const queryValue = router.query.q
  const urlQuery = Array.isArray(queryValue) ? queryValue[0] : queryValue
  const landing = router.pathname === '/' && !urlQuery
  const [isLandingTyping, setIsLandingTyping] = useState(landing)
  const [searchQuery, setSearchQuery] = useState(
    pageProps.initialQuery ?? urlQuery ?? 'Sabyasachi Seal'
  )
  const [aiSummary, setAiSummary] = useState(pageProps.initialSummary || '')
  const [searchInsights, setSearchInsights] = useState<SearchInsights | null>(
    pageProps.initialInsights ?? null
  )
  const [isSummaryLoading, setIsSummaryLoading] = useState(false)
  const [recentSearches, setRecentSearches] = useLocalStorage<string[]>(
    'RECENT_SEARCHES',
    []
  )
  const searchText = useSearchText(1000, landing && isLandingTyping)
  const searchRef = useRef<HTMLInputElement>(null)
  const isClientSearchRef = useRef(false)
  const isErrorPage =
    router.pathname === '/404' || router.pathname === '/_error'
  const seo = isErrorPage
    ? {
        title: `Page not found | ${siteName}`,
        description: 'The requested portfolio page could not be found.',
      }
    : urlQuery
    ? {
        title: `${urlQuery} | ${siteName}`,
        description: `Explore Sabyasachi Seal's portfolio results for “${urlQuery}”: projects, engineering experience, skills, and public evidence.`,
      }
    : pageSeo[router.pathname] || pageSeo['/']
  const canonicalUrl = isErrorPage
    ? null
    : router.pathname === '/'
    ? urlQuery
      ? `${siteUrl}/?q=${encodeURIComponent(urlQuery)}`
      : `${siteUrl}/`
    : `${siteUrl}${router.pathname}`
  const ogImageAlt = `${siteName}, GenAI and ML Engineer`
  const [searchNotice, setSearchNotice] = useState('')
  const [searchEffect, setSearchEffect] = useState(false)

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

    if (!asteroidActive) focus()
  }, [asteroidActive])

  useEffect(() => {
    setIsLandingTyping(landing)
  }, [landing])

  const fetchAiSummary = useCallback(
    async (prompt: string, signal?: AbortSignal) => {
      const mode =
        prompt.toLowerCase().includes(' vs ') ||
        prompt.toLowerCase().includes('compare')
          ? 'compare'
          : 'overview'

      const response = await fetch('/api/callGeminiApi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal,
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
    },
    []
  )

  const runQuery = useCallback(
    async (query: string) => {
      const trimmedQuery = query.trim() || 'Sabyasachi Seal'
      const normalizedQuery = trimmedQuery.toLowerCase()
      const playgroundRoute = matchPlaygroundQuery(trimmedQuery)
      if (router.pathname !== '/' || urlQuery !== trimmedQuery) {
        isClientSearchRef.current = true
        void router.push(
          { pathname: '/', query: { q: trimmedQuery } },
          undefined,
          { shallow: true }
        )
      }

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
      // The URL effect owns summary loading and request cancellation.
    },
    [router, setRecentSearches, startAsteroid, urlQuery]
  )

  const searchRequestRef = useRef(0)
  const lastUrlQueryRef = useRef<string>()
  const summaryAbortRef = useRef<AbortController | null>(null)
  const initialSsrQueryRef = useRef(pageProps.initialQuery ?? urlQuery)

  useEffect(() => {
    if (!router.isReady || !urlQuery) return
    if (lastUrlQueryRef.current === urlQuery) return
    lastUrlQueryRef.current = urlQuery
    if (initialSsrQueryRef.current === urlQuery && !isClientSearchRef.current) {
      setAiSummary(pageProps.initialSummary || '')
      setSearchInsights(pageProps.initialInsights ?? null)
      setIsSummaryLoading(false)
      if (isAsteroidQuery(urlQuery)) startAsteroid()
      else void runQuery(urlQuery)
      return
    }
    isClientSearchRef.current = false
    const requestId = ++searchRequestRef.current
    summaryAbortRef.current?.abort()
    const controller = new AbortController()
    summaryAbortRef.current = controller
    setSearchQuery(urlQuery)
    setRecentSearches((previous) =>
      [urlQuery, ...previous.filter((item) => item !== urlQuery)].slice(0, 6)
    )
    setAiSummary('')
    setSearchInsights(null)
    setIsSummaryLoading(true)
    if (isAsteroidQuery(urlQuery)) {
      setAiSummary('')
      setSearchInsights(null)
      setIsSummaryLoading(false)
      startAsteroid()
      return
    }
    if (matchPlaygroundQuery(urlQuery)) {
      void runQuery(urlQuery)
      return
    }
    void runQuery(urlQuery)
    void fetchAiSummary(urlQuery, controller.signal)
      .then((result) => {
        if (searchRequestRef.current !== requestId) return
        setAiSummary(result.response || result.insights?.summary || '')
        setSearchInsights(result.insights)
      })
      .catch((error: unknown) => {
        if (searchRequestRef.current !== requestId || controller.signal.aborted)
          return
        console.error('Error fetching AI summary:', error)
        setAiSummary(
          'AI summary is temporarily unavailable, but the main portfolio results are still shown below.'
        )
        setSearchInsights(null)
      })
      .finally(() => {
        if (searchRequestRef.current === requestId) setIsSummaryLoading(false)
      })
  }, [
    router.isReady,
    urlQuery,
    fetchAiSummary,
    setRecentSearches,
    startAsteroid,
    runQuery,
  ])

  useEffect(() => {
    if (router.pathname !== '/') {
      lastUrlQueryRef.current = undefined
      searchRequestRef.current += 1
      summaryAbortRef.current?.abort()
      setIsSummaryLoading(false)
    }
  }, [router.pathname])

  const handleLandingSearch = useCallback(
    (query: string) => {
      setIsLandingTyping(false)
      void runQuery(query)
    },
    [runQuery]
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
      <Compose components={[ThemeContextProvider]}>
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
            content={
              isErrorPage
                ? 'noindex, follow'
                : 'index, follow, max-image-preview:large'
            }
          />
          {canonicalUrl && (
            <link rel="canonical" href={canonicalUrl} key="canonical" />
          )}
          <meta
            property="og:type"
            content={router.pathname === '/' ? 'profile' : 'website'}
            key="og:type"
          />
          <meta property="og:site_name" content={siteName} />
          <meta property="og:locale" content="en_IN" />
          {canonicalUrl && (
            <meta property="og:url" content={canonicalUrl} key="og:url" />
          )}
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
