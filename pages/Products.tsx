import React from 'react';
import { RoadmapItem } from '../types';
import { Link } from 'react-router-dom';

const ROADMAP: RoadmapItem[] = [
  {
    year: '2021-2022',
    phase: 'Phase 1',
    title: '기초 기술 확보 & R&D',
    description: '초고효율/저화력 버너 개발 및 연소 핵심 기술 확보 완료.'
  },
  {
    year: '2023',
    phase: 'Phase 2',
    title: 'In-Range (하이브리드)',
    description: '인덕션과 가스의 장점을 결합한 하이브리드 기초 모델 출시.'
  },
  {
    year: '2024',
    phase: 'Phase 3',
    title: 'Hy-In Range',
    description: '수소 혼소 등 친환경 연료 대응이 가능한 차세대 레인지 개발.'
  },
  {
    year: '2026+',
    phase: 'Phase 4',
    title: 'AI Range (완전 자율)',
    description: '완전 자율 조리가 가능한 AI 탑재 탄소중립 레인지 완성.'
  }
];

const Products: React.FC = () => {
  return (
    <div className="w-full bg-white">
       {/* Hero */}
       <div className="bg-moai-navy py-20 text-center px-4">
        <h1 className="text-4xl font-bold text-white mb-4">성장 로드맵 & 제품</h1>
        <p className="text-gray-400">2021년부터 2026년까지, 멈추지 않는 혁신의 여정.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Roadmap Visualization */}
        <div className="relative border-l-4 border-moai-mint/20 ml-4 md:ml-12 space-y-12 my-12">
           {ROADMAP.map((item, index) => (
             <div key={index} className="relative pl-8 md:pl-12 group">
                {/* Dot */}
                <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-white border-4 border-moai-mint group-hover:scale-125 transition-transform duration-300"></div>
                
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-12 items-start">
                   <div className="sm:w-32 flex-shrink-0">
                      <span className="text-moai-mint font-bold text-xl block">{item.year}</span>
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{item.phase}</span>
                   </div>
                   <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 flex-grow hover:shadow-md transition-shadow">
                      <h3 className="text-xl font-bold text-moai-navy mb-2">{item.title}</h3>
                      <p className="text-gray-600 word-keep-all">{item.description}</p>
                   </div>
                </div>
             </div>
           ))}
        </div>

        {/* Product Lineup Grid */}
        <div className="mt-32">
           <h2 className="text-3xl font-bold text-moai-navy mb-12 text-center">현재 및 미래 라인업</h2>
           <div className="grid md:grid-cols-3 gap-8">
              {/* Product 1 */}
              <div className="group relative overflow-hidden rounded-2xl shadow-lg">
                 <img src="https://picsum.photos/seed/stove/600/600" className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500" alt="Gas Range" />
                 <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                    <h3 className="text-white text-xl font-bold">프리미엄 가스 레인지</h3>
                    <p className="text-gray-300 text-sm mt-1">고효율 스택 버너 탑재</p>
                 </div>
              </div>
               {/* Product 2 */}
               <div className="group relative overflow-hidden rounded-2xl shadow-lg">
                 <img src="https://picsum.photos/seed/induction/600/600" className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500" alt="Induction" />
                 <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                    <h3 className="text-white text-xl font-bold">스마트 쿡탑 모듈</h3>
                    <p className="text-gray-300 text-sm mt-1">모듈형 주방 솔루션</p>
                 </div>
              </div>
               {/* Product 3 */}
               <div className="group relative overflow-hidden rounded-2xl shadow-lg">
                 <img src="https://picsum.photos/seed/portable/600/600" className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500" alt="Portable" />
                 <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                    <h3 className="text-white text-xl font-bold">휴대용 AI 버너</h3>
                    <p className="text-gray-300 text-sm mt-1">캠핑 및 아웃도어용</p>
                 </div>
              </div>
           </div>
        </div>

        <div className="mt-20 text-center bg-moai-navy/5 p-12 rounded-3xl">
           <h3 className="text-2xl font-bold text-moai-navy mb-4">비즈니스 제휴에 관심이 있으신가요?</h3>
           <p className="text-gray-600 mb-8 word-keep-all">친환경 주방 혁명을 함께 확대할 글로벌 파트너를 찾고 있습니다.</p>
           <Link to="/contact" className="px-8 py-3 bg-moai-mint text-white font-bold rounded-full hover:bg-emerald-600 transition-colors">
              파트너 신청하기
           </Link>
        </div>

      </div>
    </div>
  );
};

export default Products;