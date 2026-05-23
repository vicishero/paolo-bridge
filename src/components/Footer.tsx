import { useContext } from 'react'
import { ArrowRightLeft, Send, Twitter, Youtube } from 'lucide-react'
import { I18nContext } from '../i18n'

const Footer = () => {
  const { t } = useContext(I18nContext)
  return (
    <footer className="w-full mt-20 py-8 px-6" style={{ backgroundColor: '#0a0a0a', borderTop: '1px solid #ef4444', boxShadow: '0 -1px 3px 0 rgba(239,68,68,0.25)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-row justify-between items-center gap-3">
          {/* 左侧品牌Logo */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9">
              <img src="/paulcoinblack.jpg" alt="PAULO" className="w-7 h-7 object-contain" />
            </div>
            <span style={{ fontFamily: "'Open Sans', sans-serif", fontSize: '16px', fontWeight: 700, color: 'white' }}>PAULO Bridge</span>
          </div>

          {/* 右侧社交图标 */}
          <div className="flex items-center gap-5">
            <a href="#" target="_blank" rel="noopener noreferrer" className="transition-colors" style={{ color: '#a1a1aa' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#a1a1aa'}>
              <Send className="w-5 h-5" />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="transition-colors" style={{ color: '#a1a1aa' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#a1a1aa'}>
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="transition-colors" style={{ color: '#a1a1aa' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#a1a1aa'}>
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>

        <p className="mt-5" style={{ color: '#71717a', fontFamily: "'Open Sans', sans-serif", fontSize: '12px' }}>
          {t.copyright}
        </p>
      </div>
    </footer>
  )
}

export default Footer
