import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'

function Header() {
  const { t, i18n } = useTranslation()
  const [dropdown, setDropdown] = useState(false)

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng)
    setDropdown(false)
  }

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark')
  }

  return (
    <header className="flex justify-between items-center px-6 py-6">
      <h1 className="font-bold text-lg">LOGO</h1>

      <nav className="flex gap-4">
        <a href="#">{t('nav.home')}</a>
        <a href="#">{t('nav.about')}</a>
        <a href="#">{t('nav.portfolio')}</a>
      </nav>

      <div className="relative">
        <button onClick={() => setDropdown(!dropdown)} className="px-3 py-1 border rounded">
          🌐
        </button>

        {dropdown && (
          <div className="absolute right-0 mt-2 bg-white dark:bg-gray-800 shadow rounded p-2">
            <button onClick={() => changeLanguage('en')} className="block px-2 py-1">English</button>
            <button onClick={() => changeLanguage('uz')} className="block px-2 py-1">O‘zbek</button>
            <button onClick={() => changeLanguage('ru')} className="block px-2 py-1">Русский</button>
          </div>
        )}

        <button onClick={toggleTheme} className="ml-4 px-3 py-1 border rounded">
          🌓
        </button>
      </div>
    </header>
  )
}

export default Header