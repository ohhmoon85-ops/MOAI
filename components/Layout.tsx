import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, ChevronRight } from 'lucide-react';
import { NavItem } from '../types';

const NAV_ITEMS: NavItem[] = [
  { label: '회사 소개', path: '/about' },
  { label: '핵심 기술', path: '/technology' },
  { label: '제품 및 로드맵', path: '/products' },
  { label: '문의하기', path: '/contact' },
];

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-800 bg-white">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-moai-navy/95 backdrop-blur-md border-b border-white/10 shadow-lg transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 bg-moai-mint rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                <span className="text-moai-navy font-bold text-xl">M</span>
              </div>
              <span className="text-2xl font-bold text-white tracking-wider">MOAI</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-moai-mint ${
                    isActive(item.path) ? 'text-moai-mint' : 'text-gray-300'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-white hover:text-moai-mint focus:outline-none"
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-moai-navy border-t border-white/10">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium ${
                    isActive(item.path)
                      ? 'bg-moai-navy text-moai-mint'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-moai-navy text-white py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                 <div className="w-8 h-8 bg-moai-mint rounded flex items-center justify-center">
                    <span className="text-moai-navy font-bold">M</span>
                 </div>
                 <span className="text-xl font-bold tracking-wider">MOAI</span>
              </div>
              <p className="text-gray-400 text-sm max-w-sm mb-6 leading-relaxed">
                조리편리를 구현하는 (주)모아이 입니다.<br/>
                지속 가능한 미래를 위한 주방 가전의 혁신.<br/>
                Net Zero AI 기술로 지구를 지킵니다.
              </p>
              <div className="flex items-start text-gray-400 text-sm">
                <Globe size={16} className="mr-2 mt-1 flex-shrink-0" />
                <span>경기도 안양시 동안구 엘에스로 142,<br/> 금정역 SK V1 센터 321호</span>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 text-moai-mint">사이트맵</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="hover:text-white transition-colors flex items-center">
                      <ChevronRight size={12} className="mr-1" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 text-moai-mint">연락처</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><span className="block text-gray-500 text-xs">이메일</span> <a href="mailto:mo-ai@naver.com" className="hover:text-white transition-colors">mo-ai@naver.com</a></li>
                <li><span className="block text-gray-500 text-xs mt-2">전화번호</span> 010-8933-4602 <br/> 010-2340-7019</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
            Copyright © {new Date().getFullYear()} Moai | Powered by Moai
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;