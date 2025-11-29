import { useTranslations } from 'next-intl';
import React from 'react'


const Navbar = () => {
  
 const t = useTranslations("Navbar");
  return (
    <nav>
      <ul className='flex gap-4'>
        <li><a href="/">{t('home')}</a></li>
        <li><a href="/about">{t('about')}</a></li>
        <li><a href="/contact">{t('contact')}</a></li>
      </ul>
    </nav>
  )
}

export default Navbar