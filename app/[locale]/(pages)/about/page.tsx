import { useTranslations } from 'next-intl'
import React from 'react'


const AboutPage = ( ) => {
 const t = useTranslations('About')
  return (
    <div>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>
    </div>
  )
}

export default AboutPage