import React from 'react';
import { Link } from 'react-router-dom';
import { Quote } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="w-full bg-white">
      {/* Header */}
      <div className="relative h-[400px] bg-moai-navy flex items-center justify-center overflow-hidden">
        <img 
          src="https://picsum.photos/seed/stone/1600/900" 
          alt="Moai Statue Inspiration" 
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">"미스터리를 혁신으로"</h1>
          <p className="text-xl text-moai-mint font-light">불가능을 가능으로 만듭니다.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24">
        
        {/* Spirit */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-moai-mint font-bold uppercase tracking-wider text-sm">Philosophy</span>
            <h2 className="text-3xl font-bold text-moai-navy mt-2 mb-6">모아이 정신 (The Spirit of Moai)</h2>
            <p className="text-gray-600 leading-relaxed mb-4 word-keep-all">
              이스터 섬의 거대한 모아이 석상을 수레 없이 운반했던 원주민들의 지혜를 계승합니다. 
            </p>
            <p className="text-gray-600 leading-relaxed word-keep-all">
              남들이 불가능하다고 생각하는 방식(뒤뚱걸음 운반 등)을 통해 새로운 길을 개척하듯, 모아이는 혁신적인 사고로 기후 위기의 해법을 찾아냅니다.
            </p>
          </div>
          <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg">
             <img src="https://picsum.photos/seed/history/600/400" className="w-full h-full object-cover" alt="Ancient Wisdom" />
          </div>
        </div>

        {/* Mission */}
        <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 text-center">
           <Quote className="w-10 h-10 text-moai-mint mx-auto mb-6" />
           <h2 className="text-2xl md:text-3xl font-bold text-moai-navy mb-6 word-keep-all">
             "우리는 지구라는 집을 구하기 위해 사업을 합니다."
           </h2>
           <p className="text-gray-600 max-w-2xl mx-auto word-keep-all">
             모아이의 비즈니스 목적은 명확합니다. 우리의 터전인 지구를 구하는 것입니다. 
             단순한 가전 제조를 넘어, 기후 위기에 대응하는 실질적인 솔루션 기업이 되는 것이 우리의 비전입니다.
           </p>
        </div>

        {/* Leadership */}
        <div>
           <h2 className="text-3xl font-bold text-moai-navy mb-8 text-center">CEO 인사말</h2>
           <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-full md:w-1/3 aspect-[3/4] bg-gray-200 rounded-xl overflow-hidden">
                <img src="https://picsum.photos/seed/ceo/400/500" alt="CEO" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" />
              </div>
              <div className="w-full md:w-2/3">
                 <p className="text-gray-600 leading-relaxed mb-6 word-keep-all">
                   "모아이는 세계 최고 수준의 기술진이 모여 '조리 편리'와 '탄소 중립'이라는 두 마리 토끼를 잡기 위해 끊임없이 연구합니다. 기술은 인간을 편리하게 할 뿐만 아니라, 우리가 살아가는 환경을 보호해야 한다고 믿습니다."
                 </p>
                 <p className="text-gray-600 leading-relaxed mb-8 word-keep-all">
                   혁신의 여정에 여러분을 초대합니다.
                 </p>
                 <div className="border-t border-gray-200 pt-6">
                    <p className="font-bold text-moai-navy">대표이사</p>
                    <p className="text-sm text-gray-500">(주)모아이</p>
                 </div>
              </div>
           </div>
        </div>

        <div className="text-center pt-8">
           <Link to="/technology" className="inline-flex items-center text-moai-navy font-bold hover:text-moai-mint transition-colors">
              모아이의 핵심 기술 확인하기 <span className="ml-2">→</span>
           </Link>
        </div>

      </div>
    </div>
  );
};

export default About;