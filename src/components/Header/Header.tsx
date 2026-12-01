import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { isRouteActive, siteRoutes } from 'constants/navigation'
import {
  AuthenticateButton,
  Logo,
  SiteInfoDialog,
  menu,
  dots,
  ThemeButton,
  SearchBar,
} from 'src/components'

import styles from './Header.module.scss'
import classNames from 'classnames'
import { useExperience } from 'src/experience/ExperienceContext'

interface HeaderProps {
  searchText?: string
}

export const Header: React.FC<HeaderProps> = ({
  searchText = 'Sabyasachi Seal',
}) => {
  const { pathname } = useRouter()
  const { openPalette } = useExperience()
  const [isSiteInfoOpen, setIsSiteInfoOpen] = useState(false)
  const navigationRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const active = navigationRef.current?.querySelector<HTMLElement>(
      '[aria-current="page"]'
    )
    const nav = navigationRef.current
    if (active && nav)
      nav.scrollLeft =
        active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2
  }, [pathname])

  return (
    <>
      <div className={styles.container}>
        <div className={styles.search}>
          <Link
            href="/"
            className={styles.logo}
            aria-label="Return to portfolio landing page"
          >
            <Logo height={30} width={92} />
          </Link>
          <SearchBar searchText={searchText} />
          <div className={styles.control}>
            <ThemeButton />
            {dots}
            <div className={styles.authenticate}>
              <AuthenticateButton
                onClick={() => setIsSiteInfoOpen(true)}
                aria-label="About this site"
                aria-haspopup="dialog"
                aria-expanded={isSiteInfoOpen}
              >
                About this site
              </AuthenticateButton>
            </div>
          </div>
        </div>
        {/* Mobile Only */}
        <div className={styles.mobile}>
          <button
            type="button"
            className={styles.menuButton}
            onClick={openPalette}
            aria-label="Open portfolio menu"
          >
            {menu}
          </button>
          <Link
            href="/"
            className={styles.mobileLogo}
            aria-label="Return to portfolio landing page"
          >
            <Logo height={30} width={92} />
          </Link>
          <ThemeButton />
        </div>
        <nav
          className={styles.navigation}
          aria-label="Primary navigation"
          ref={navigationRef}
        >
          {siteRoutes.map(({ label, route, icon, activeIcon }) => {
            const isActive = isRouteActive(pathname, route)
            return (
              <Link
                key={route}
                href={route}
                className={styles.link}
                aria-current={isActive ? 'page' : undefined}
              >
                <span
                  className={classNames(styles.tab, {
                    [styles.active]: isActive,
                  })}
                >
                  <span>{isActive ? activeIcon : icon}</span> {label}
                </span>
              </Link>
            )
          })}
          <div className={styles.overlay} />
        </nav>
      </div>
      <SiteInfoDialog
        isOpen={isSiteInfoOpen}
        onClose={() => setIsSiteInfoOpen(false)}
      />
    </>
  )
}
