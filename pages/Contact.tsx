import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="w-full bg-white">
      {/* Hero */}
      <div className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <img 
          src="https://picsum.photos/seed/handshake/1600/900" 
          alt="Partnership" 
          className="absolute inset-0 w-full h-full object-cover"
        />
         <div className="absolute inset-0 bg-moai-navy/80" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Partner With Us</h1>
          <p className="text-xl text-moai-mint font-light">저희와 함께 프로젝트를 시작하시겠습니까?</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        <div className="grid md:grid-cols-2 gap-16">
          {/* Info Side */}
          <div>
            <h2 className="text-3xl font-bold text-moai-navy mb-6">파트너십 철학</h2>
            <p className="text-gray-600 leading-relaxed mb-10 word-keep-all">
              고객의 욕구를 선제적으로 파악하고, 제품이 적재적소에서 빛을 발하도록 최선의 마케팅과 지원을 제공합니다. 지속 가능한 주방을 위한 혁명에 동참해 주세요.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-moai-mint mt-1 mr-4 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-slate-800">본사 (Headquarters)</h3>
                  <p className="text-gray-600 leading-relaxed">
                    경기도 안양시 동안구 엘에스로 142,<br/>
                    금정역 SK V1 센터 321호
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="w-6 h-6 text-moai-mint mt-1 mr-4 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-slate-800">이메일 (Email)</h3>
                  <p className="text-gray-600">mo-ai@naver.com</p>
                </div>
              </div>
               <div className="flex items-start">
                <Phone className="w-6 h-6 text-moai-mint mt-1 mr-4 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-slate-800">전화번호 (Phone)</h3>
                  <p className="text-gray-600">010-8933-4602</p>
                  <p className="text-gray-600">010-2340-7019</p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-moai-navy mb-4">네트워크 (Network)</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">국내 (Domestic)</span>
                  <span className="font-medium text-slate-700">삼성전자, LG전자, 동양다이캐스팅(주)</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">해외 (Global)</span>
                  <span className="font-medium text-slate-700">Whirlpool, Bosch, Haier, Electrolux, GE</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
             <h3 className="text-2xl font-bold text-moai-navy mb-6">메시지 보내기</h3>
             <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">이름 (Name)</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-moai-mint focus:outline-none transition-all" placeholder="성함을 입력해주세요" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">이메일 (Email)</label>
                  <input type="email" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-moai-mint focus:outline-none transition-all" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">문의 유형 (Inquiry Type)</label>
                  <select className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-moai-mint focus:outline-none transition-all">
                    <option>비즈니스 파트너십</option>
                    <option>투자 문의</option>
                    <option>제품 문의</option>
                    <option>기타</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">메시지 (Message)</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-moai-mint focus:outline-none transition-all" placeholder="내용을 입력해주세요..."></textarea>
                </div>
                <button className="w-full py-4 bg-moai-navy text-white font-bold rounded-lg hover:bg-slate-800 transition-colors shadow-lg">
                  전송하기
                </button>
             </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;