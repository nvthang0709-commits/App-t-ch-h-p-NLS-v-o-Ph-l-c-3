
import React, { useState, useRef } from 'react';
import { NLS_FRAMEWORK } from './constants';
import { generateIntegratedObjectives, IntegratedPlanOutput } from './services/geminiService';

declare var mammoth: any;

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'assistant' | 'framework'>('assistant');
  const [loading, setLoading] = useState(false);
  const [subject, setSubject] = useState('');
  const [rawContent, setRawContent] = useState('');
  const [results, setResults] = useState<IntegratedPlanOutput | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const arrayBuffer = event.target?.result as ArrayBuffer;
      if (file.name.endsWith('.docx')) {
        try {
          const result = await mammoth.extractRawText({ arrayBuffer });
          setRawContent(result.value);
        } catch (err) {
          alert("Không thể đọc file .docx này. Vui lòng copy nội dung và dán vào ô văn bản.");
        }
      } else {
        const text = new TextDecoder().decode(arrayBuffer);
        setRawContent(text);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !rawContent) {
      alert("Vui lòng nhập môn học và nội dung Phụ lục 3.");
      return;
    }
    setLoading(true);
    try {
      const data = await generateIntegratedObjectives(subject, rawContent);
      setResults(data);
    } catch (error) {
      alert("Đã có lỗi xảy ra khi kết nối với AI. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  const exportToWord = () => {
    if (!results) return;

    const content = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset='utf-8'><title>Export</title></head>
      <body style="font-family: 'Times New Roman', serif;">
        <h1 style="text-align: center; color: #1d4ed8;">KẾ HOẠCH BÀI DẠY (TÍCH HỢP NĂNG LỰC SỐ)</h1>
        <p><b>Môn học:</b> ${subject}</p>
        <p><b>Tên bài:</b> ${results.title}</p>
        <p><b>Khối lớp:</b> ${results.grade}</p>
        
        <h2 style="color: #1e40af; border-bottom: 1px solid #ddd;">1. Mục tiêu bài học hiện tại</h2>
        <p>${results.originalObjectives}</p>

        <h2 style="color: #1e40af; border-bottom: 1px solid #ddd;">2. Mục tiêu Năng lực số (Tích hợp theo CV 3456)</h2>
        <ul>
          ${results.digitalObjectives.map(obj => `<li>${obj}</li>`).join('')}
        </ul>
        
        <p style="margin-top: 20px; font-style: italic; color: #666;">Cơ sở lý luận: ${results.explanation}</p>
        <p style="text-align: right; margin-top: 40px;"><i>Ngày xuất bản: ${new Date().toLocaleDateString('vi-VN')}</i></p>
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff', content], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Giao_an_so_${results.title.replace(/\s+/g, '_')}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-indigo-700 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-3 mb-4 md:mb-0">
            <div className="bg-white p-2 rounded-lg shadow-inner">
              <i className="fas fa-file-invoice text-indigo-700 text-2xl"></i>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">DigiEdu Pro 3456</h1>
              <p className="text-xs text-indigo-100 opacity-80 uppercase tracking-widest">Tích hợp Năng lực số vào Phụ lục 3</p>
            </div>
          </div>
          <nav className="flex space-x-1 bg-indigo-800 p-1 rounded-full">
            <button
              onClick={() => setActiveTab('assistant')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeTab === 'assistant' ? 'bg-white text-indigo-700 shadow-sm' : 'hover:bg-indigo-600'}`}
            >
              <i className="fas fa-magic mr-2"></i>Trợ lý Soạn giảng
            </button>
            <button
              onClick={() => setActiveTab('framework')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeTab === 'framework' ? 'bg-white text-indigo-700 shadow-sm' : 'hover:bg-indigo-600'}`}
            >
              <i className="fas fa-book mr-2"></i>Tra cứu Khung NLS
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-8">
        {activeTab === 'assistant' ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                <h2 className="text-lg font-semibold text-slate-800 flex items-center">
                  <i className="fas fa-upload mr-3 text-indigo-500"></i>Nhập liệu nhanh
                </h2>
                <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-1 rounded font-bold uppercase">CV 3456/BGDĐT-GDPT</span>
              </div>
              <form onSubmit={handleGenerate} className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Môn học</label>
                  <input
                    type="text"
                    required
                    placeholder="VD: Toán, Ngữ Văn, Khoa học tự nhiên..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-lg"
                    value={subject}
                    onChange={e => setSubject(e.target.value)}
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-bold text-slate-700">Nội dung Phụ lục 3 (Kế hoạch bài dạy)</label>
                    <button 
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-xs text-indigo-600 hover:text-indigo-800 font-medium"
                    >
                      <i className="fas fa-file-upload mr-1"></i>Tải file (.docx, .txt)
                    </button>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      accept=".docx,.txt" 
                      onChange={handleFileUpload} 
                    />
                  </div>
                  <div className="relative group">
                    <textarea
                      rows={12}
                      required
                      placeholder="Dán nội dung Phụ lục 3 của bạn vào đây (AI sẽ tự động tìm tên bài, khối lớp và mục tiêu hiện có)..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm font-mono bg-slate-50 group-hover:bg-white"
                      value={rawContent}
                      onChange={e => setRawContent(e.target.value)}
                    />
                    {rawContent.length > 0 && (
                      <button 
                        type="button"
                        onClick={() => setRawContent('')}
                        className="absolute top-2 right-2 text-slate-400 hover:text-red-500"
                      >
                        <i className="fas fa-times-circle"></i>
                      </button>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-4 px-6 rounded-xl bg-indigo-600 text-white font-bold text-lg shadow-lg hover:bg-indigo-700 hover:shadow-indigo-200 transition-all flex items-center justify-center ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {loading ? (
                    <>
                      <i className="fas fa-brain fa-spin mr-3"></i>AI Đang xử lý Phụ lục 3...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-sparkles mr-3"></i>Tạo mục tiêu Năng lực số
                    </>
                  )}
                </button>
              </form>
            </section>

            <section className="space-y-6">
              {!results && !loading && (
                <div className="bg-white border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center h-full flex flex-col justify-center items-center">
                  <div className="p-5 bg-indigo-50 rounded-full mb-6">
                    <i className="fas fa-robot text-indigo-500 text-4xl"></i>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">Chưa có kết quả</h3>
                  <p className="text-slate-500 max-w-xs mx-auto text-sm leading-relaxed">
                    Hãy cung cấp nội dung bài dạy của bạn. AI sẽ phân tích và đưa ra các mục tiêu Năng lực số phù hợp nhất.
                  </p>
                </div>
              )}

              {loading && (
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 space-y-6 animate-pulse">
                  <div className="h-4 bg-slate-200 rounded w-1/4"></div>
                  <div className="h-10 bg-slate-200 rounded w-full"></div>
                  <div className="space-y-3">
                    <div className="h-20 bg-slate-100 rounded"></div>
                    <div className="h-20 bg-slate-100 rounded"></div>
                  </div>
                </div>
              )}

              {results && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden fade-in flex flex-col h-full">
                  <div className="bg-emerald-50 px-6 py-4 border-b border-emerald-100 flex justify-between items-center">
                    <div>
                      <h2 className="text-lg font-bold text-emerald-800">Kết quả phân tích</h2>
                      <p className="text-xs text-emerald-600 uppercase font-bold">{results.grade} | {results.title}</p>
                    </div>
                    <div className="flex space-x-2">
                       <button 
                        onClick={() => {
                          const text = `${results.title}\n${results.digitalObjectives.join('\n')}`;
                          navigator.clipboard.writeText(text);
                          alert("Đã copy!");
                        }}
                        className="p-2 bg-white border border-emerald-200 rounded-lg text-emerald-600 hover:bg-emerald-100 transition-colors"
                        title="Copy text"
                      >
                        <i className="fas fa-copy"></i>
                      </button>
                      <button 
                        onClick={exportToWord}
                        className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 shadow-md transition-all font-bold text-sm"
                      >
                        <i className="fas fa-file-word"></i>
                        <span>Xuất File Word</span>
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-6 space-y-6 overflow-y-auto max-h-[600px]">
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Mục tiêu hiện tại (Tóm tắt)</h4>
                      <div className="bg-slate-50 p-4 rounded-xl text-sm text-slate-600 border border-slate-100 italic leading-relaxed">
                        "{results.originalObjectives}"
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-3">Mục tiêu Năng lực số đề xuất</h4>
                      <div className="space-y-3">
                        {results.digitalObjectives.map((obj, idx) => (
                          <div key={idx} className="flex items-start bg-indigo-50/50 p-4 rounded-xl border border-indigo-100 group hover:border-indigo-300 transition-colors">
                            <span className="flex-shrink-0 w-6 h-6 rounded-md bg-indigo-600 text-white flex items-center justify-center font-bold mr-4 text-xs">
                              {idx + 1}
                            </span>
                            <p className="text-slate-800 font-medium text-sm leading-relaxed">{obj}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="bg-amber-50 rounded-xl p-4 text-xs text-amber-900 border border-amber-100">
                      <h4 className="font-bold mb-1 flex items-center">
                        <i className="fas fa-shield-halved mr-2"></i>Cơ sở lý luận (CV 3456):
                      </h4>
                      <p className="opacity-80">{results.explanation}</p>
                    </div>
                  </div>
                </div>
              )}
            </section>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 fade-in">
            {NLS_FRAMEWORK.map((domain) => (
              <div key={domain.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col hover:shadow-md transition-shadow">
                <div className="bg-indigo-50 px-6 py-4 border-b border-indigo-100">
                  <h3 className="text-indigo-900 font-bold text-sm">{domain.name}</h3>
                </div>
                <div className="p-4 flex-grow space-y-4">
                  {domain.subCompetencies.map((sub) => (
                    <div key={sub.id} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded">{sub.id}</span>
                      </div>
                      <h4 className="font-bold text-slate-800 text-xs mb-1">{sub.name}</h4>
                      <p className="text-[10px] text-slate-500 mb-3 leading-relaxed">{sub.definition}</p>
                      
                      <div className="space-y-2">
                        {sub.indicators.map((indicator, idx) => (
                          <div key={idx} className="bg-white p-2 rounded border border-slate-200 text-[10px] leading-tight group hover:bg-indigo-50 transition-colors">
                            <span className="font-bold text-indigo-600 mr-1">{indicator.level}:</span>
                            <span className="text-slate-600">{indicator.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="bg-slate-900 text-slate-500 py-12 mt-12 border-t border-slate-800">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center space-x-6 mb-6">
            <i className="fas fa-graduation-cap text-2xl opacity-20"></i>
            <i className="fas fa-microchip text-2xl opacity-20"></i>
            <i className="fas fa-book-open text-2xl opacity-20"></i>
          </div>
          <p className="text-sm font-medium text-slate-400 mb-2">Hệ thống hỗ trợ Giáo dục Quốc gia v2.0</p>
          <p className="text-[10px] uppercase tracking-widest opacity-50">Dữ liệu chuẩn hóa theo Công văn 3456/BGDĐT-GDPT</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
