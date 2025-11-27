import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Leaf, Cpu, Award } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/glacier/1600/900" 
            alt="Glacier Technology" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-moai-navy/90 to-moai-navy/60 mix-blend-multiply" />
        </div>
        
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6 drop-shadow-lg">
              두려움을 이기고, <br/>
              새로운 길을 <span className="text-moai-mint">창조하라.</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-200 mb-8 leading-relaxed max-w-2xl word-keep-all">
              (주)모아이는 아무도 생각하지 못한 혁신적 사고로 기후위기의 해법을 제시합니다. 
              탄소중립 AI 레인지로 지구를 시원하게, 조리를 즐겁게 만듭니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/products"
                className="px-8 py-4 bg-moai-mint text-white font-bold rounded-full hover:bg-emerald-600 transition-all shadow-lg hover:shadow-emerald-500/30 flex items-center justify-center"
              >
                기술 로드맵 보기 <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link 
                to="/contact"
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-moai-navy transition-all flex items-center justify-center"
              >
                파트너십 문의
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-moai-mint font-bold tracking-widest uppercase text-sm">Why Now?</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-moai-navy mt-2 mb-6 word-keep-all">폭염과 기후 변화, 더 이상 남의 일이 아닙니다.</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg word-keep-all">
              끓는 지구(Global Boiling) 시대, 가정 내 가스 배출과 에너지 비효율은 지구 온난화의 보이지 않는 주범입니다.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
             <div className="relative rounded-2xl overflow-hidden shadow-2xl group h-80">
                <img 
                  src="https://picsum.photos/seed/fire/800/600" 
                  alt="Traditional Cooking Issues" 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <h3 className="text-white text-2xl font-bold">The Problem</h3>
                </div>
             </div>
             <div>
                <h3 className="text-2xl font-bold text-moai-navy mb-4">우리의 솔루션: Net Zero AI</h3>
                <p className="text-gray-600 mb-6 leading-relaxed word-keep-all">
                  모아이는 '초고효율 연소 기술'과 'AI 자동화'를 통해 주방에서부터 탄소 배출을 줄이는 <strong>NET ZERO GAS & AI Range</strong> 솔루션을 제공합니다.
                </p>
                <ul className="space-y-4">
                  {[
                    "가스 소비량의 획기적 절감",
                    "독자적인 공기증폭(Air Amplification) 기술",
                    "AI 기반 최적의 열효율 제어"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center text-moai-navy font-medium">
                      <div className="w-6 h-6 rounded-full bg-moai-mint/20 flex items-center justify-center mr-3">
                        <span className="text-moai-mint text-sm">✓</span>
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
             </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100">
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-blue-600">
                  <Cpu size={32} />
                </div>
                <h3 className="text-xl font-bold text-moai-navy mb-3">AI 자동 조리 (Automatic Cooking)</h3>
                <p className="text-gray-600 word-keep-all">
                  AI가 조리 과정을 학습하고 화력을 자동 조절하여 최상의 맛과 에너지 효율을 동시에 달성합니다.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100">
                <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-6 text-red-600">
                  <Flame size={32} />
                </div>
                <h3 className="text-xl font-bold text-moai-navy mb-3">초고효율 & 공기증폭 (Air Amplification)</h3>
                <p className="text-gray-600 word-keep-all">
                  공기를 증폭시켜 완전 연소를 유도하는 독자적인 유체 역학 기술과 스택 버너로 가스비를 획기적으로 절감합니다.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100">
                <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6 text-green-600">
                  <Leaf size={32} />
                </div>
                <h3 className="text-xl font-bold text-moai-navy mb-3">탄소중립 (Carbon Neutrality)</h3>
                <p className="text-gray-600 word-keep-all">
                  We're in business to save our home planet. 혁신적인 연소 기술로 탄소 배출을 최소화하여 기후 위기에 대응합니다.
                </p>
              </div>
           </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-moai-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col items-center justify-center mb-12">
            <Award size={48} className="text-moai-mint mb-4" />
            <h2 className="text-3xl font-bold mb-4">검증된 혁신</h2>
            <p className="text-gray-400 max-w-2xl word-keep-all">
              스택 레인지, 온도조절 전기레인지 등 10건 이상의 특허 보유로 독보적인 기술력을 입증받았습니다.
            </p>
          </div>
          
          <div className="border-t border-white/10 pt-12">
            <p className="text-sm text-gray-400 mb-8 uppercase tracking-widest">글로벌 파트너 (Expected)</p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
               {['SAMSUNG', 'LG Electronics', 'Whirlpool', 'Bosch'].map((brand) => (
                 <span key={brand} className="text-2xl font-bold font-sans">{brand}</span>
               ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;