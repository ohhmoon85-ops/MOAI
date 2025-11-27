import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Wind, ShieldCheck } from 'lucide-react';

const Technology: React.FC = () => {
  return (
    <div className="w-full bg-white">
      {/* Hero */}
      <div className="bg-slate-900 py-24 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">원천 기술 & 지식재산권</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto word-keep-all">
          조리기기의 한계를 넘는 압도적인 기술 격차를 보여줍니다.
        </p>
      </div>

      {/* Tech Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24">
        
        {/* Section 1: AI */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
              <Cpu className="text-blue-600 w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold text-moai-navy mb-4">AI & 자동화 기술</h2>
            <ul className="space-y-6">
              <li className="flex flex-col">
                <span className="font-bold text-lg text-slate-800">AI 레인지 (AI Range)</span>
                <span className="text-gray-600 word-keep-all">사용자 패턴을 학습하는 딥러닝 알고리즘을 탑재하여 개인화된 조리 경험을 제공합니다.</span>
              </li>
              <li className="flex flex-col">
                <span className="font-bold text-lg text-slate-800">스마트 밸브 제어 (Smart Valve)</span>
                <span className="text-gray-600 word-keep-all">조리물의 상태에 따라 미세하게 불꽃을 제어하는 스마트 밸브 기술을 적용했습니다.</span>
              </li>
            </ul>
          </div>
          <div className="order-1 md:order-2 h-80 bg-gray-100 rounded-2xl overflow-hidden">
             <img src="https://picsum.photos/seed/ai/800/600" className="w-full h-full object-cover" alt="AI Chip" />
          </div>
        </div>

        {/* Section 2: Burner */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="h-80 bg-gray-100 rounded-2xl overflow-hidden">
             <img src="https://picsum.photos/seed/burner/800/600" className="w-full h-full object-cover" alt="Burner Tech" />
          </div>
          <div>
            <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-6">
              <Wind className="text-red-600 w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold text-moai-navy mb-4">첨단 버너 & 공기증폭 기술</h2>
            <ul className="space-y-6">
              <li className="flex flex-col">
                <span className="font-bold text-lg text-slate-800">공기증폭 기술 (Air Amplification)</span>
                <span className="text-gray-600 word-keep-all">별도의 동력 없이 유체 역학을 이용하여 공기 유입량을 극대화하고 완전 연소를 유도하는 모아이만의 핵심 기술입니다.</span>
              </li>
              <li className="flex flex-col">
                <span className="font-bold text-lg text-slate-800">스택 버너 (Stack Burner)</span>
                <span className="text-gray-600 word-keep-all">고효율 적층 구조로 열손실을 최소화한 독자적 디자인으로 가스 소비를 줄입니다.</span>
              </li>
              <li className="flex flex-col">
                <span className="font-bold text-lg text-slate-800">듀얼/더블 버너</span>
                <span className="text-gray-600 word-keep-all">강력한 화력과 섬세한 약불을 자유자재로 오가는 북미/남미향 특화 버너입니다.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Section 3: IP */}
        <div className="bg-slate-50 rounded-3xl p-10 border border-slate-100">
           <div className="flex flex-col items-center text-center mb-10">
              <ShieldCheck className="w-12 h-12 text-moai-mint mb-4" />
              <h2 className="text-3xl font-bold text-moai-navy">지식재산권 (IP Portfolio)</h2>
              <p className="text-gray-600 mt-2">특허 기술로 선도하는 기술력</p>
           </div>
           
           <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "스택 레인지 특허 (10-2022-0026446)",
                "가스버너 화염꺼짐 방지구조 (10-2022-0021240)",
                "공기증폭 연소 장치 특허",
                "가스 버너 헤드 디자인 출원",
                "온도 조절 전기 레인지 특허",
                "AI 조리 알고리즘 (출원 중)"
              ].map((patent, idx) => (
                <div key={idx} className="bg-white p-4 rounded-xl border border-gray-200 flex items-center shadow-sm">
                   <div className="w-2 h-2 rounded-full bg-moai-mint mr-3"></div>
                   <span className="text-sm font-medium text-slate-700">{patent}</span>
                </div>
              ))}
           </div>
        </div>

        <div className="text-center">
            <Link to="/products" className="px-8 py-3 bg-moai-navy text-white rounded-full hover:bg-slate-800 transition-colors">
              제품 로드맵 보러 가기
            </Link>
        </div>
      </div>
    </div>
  );
};

export default Technology;