export interface HeroInfo {
  title: string
  description: string,
  front_page: boolean
}

export const defaultHero = {
  title: 'Web Developer & UX Designer',
  description: 'Weaving the virtual tapestry of the Internet, developing immersive online experiences',
  front_page: true
}

export const useHeroInfo = () => {
  const { t, locale } = useI18n()
  const hero = useState<HeroInfo>('hero-info', () => ({
    title: t('hero.title'),
    description: t('hero.description'),
    front_page: true
  }))

  watch(locale, () => {
    if (hero.value.front_page) {
      hero.value = {
        title: t('hero.title'),
        description: t('hero.description'),
        front_page: true
      }
    }
  })

  return hero
}