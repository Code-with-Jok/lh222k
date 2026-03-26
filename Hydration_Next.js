import React, { useState, useEffect, useRef } from 'react';
import { 
  Server, 
  Monitor, 
  FileCode2, 
  Droplets, 
  Zap, 
  Play, 
  Pause, 
  RotateCcw,
  MousePointerClick,
  FileJson,
  Wifi,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

const STEPS = [
  {
    id: 0,
    title: '1. Server-Side Rendering (SSR)',
    desc: 'Next.js chạy code React trên Server để tạo ra mã HTML tĩnh. Quá trình này không chứa logic tương tác (JS).',
    icon: Server,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
    borderColor: 'border-purple-500'
  },
  {
    id: 1,
    title: '2. First Paint (Dry HTML)',
    desc: 'Trình duyệt nhận HTML và hiển thị NGAY LẬP TỨC. Người dùng thấy giao diện nhanh chóng, nhưng các nút bấm CHƯA hoạt động.',
    icon: Monitor,
    color: 'text-slate-600',
    bgColor: 'bg-slate-100',
    borderColor: 'border-slate-400'
  },
  {
    id: 2,
    title: '3. Tải JavaScript',
    desc: 'Trình duyệt ngầm tải các file bundle JavaScript (React, logic ứng dụng) từ máy chủ.',
    icon: Wifi,
    color: 'text-blue-500',
    bgColor: 'bg-blue-100',
    borderColor: 'border-blue-400'
  },
  {
    id: 3,
    title: '4. Hydration (Thủy hợp)',
    desc: 'React khởi động trên trình duyệt, quét qua HTML tĩnh và gắn kết các Event Listeners (onClick...) vào các phần tử DOM.',
    icon: Droplets,
    color: 'text-cyan-500',
    bgColor: 'bg-cyan-100',
    borderColor: 'border-cyan-400'
  },
  {
    id: 4,
    title: '5. Fully Interactive (Hoàn tất)',
    desc: 'Trang web đã "sống lại". Toàn bộ logic Client-side đã sẵn sàng hoạt động mượt mà.',
    icon: Zap,
    color: 'text-amber-500',
    bgColor: 'bg-amber-100',
    borderColor: 'border-amber-400'
  }
];

export default function HydrationVisualization() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [showWarning, setShowWarning] = useState(false);
  const [simulateError, setSimulateError] = useState(false);
  const timerRef = useRef(null);

  // Tự động chuyển bước khi đang play
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setTimeout(() => {
        if (currentStep === 3 && simulateError) {
          // Dừng lại ở bước Hydration và báo lỗi
          setIsPlaying(false);
        } else if (currentStep < STEPS.length - 1) {
          setCurrentStep(prev => prev + 1);
        } else {
          setIsPlaying(false);
        }
      }, 3500); // 3.5 giây mỗi bước
    }
    return () => clearTimeout(timerRef.current);
  }, [isPlaying, currentStep, simulateError]);

  const handlePlayPause = () => {
    if (currentStep === STEPS.length - 1 && !isPlaying) {
      setCurrentStep(0);
      setClickCount(0);
    }
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
    setClickCount(0);
    setShowWarning(false);
  };

  const handleMockButtonClick = () => {
    if (currentStep < 4) {
      // Chưa hydrate xong -> Hiển thị cảnh báo
      setShowWarning(true);
      setTimeout(() => setShowWarning(false), 1500);
    } else {
      // Đã hydrate -> Tăng biến đếm
      setClickCount(prev => prev + 1);
    }
  };

  // Trạng thái của "Mock Browser" dựa trên Step hiện tại
  const isHydrated = currentStep === 4 && !simulateError;
  const isHydrating = currentStep === 3;
  const hasHtml = currentStep >= 1;
  const hasHydrationError = currentStep >= 3 && simulateError;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Tiêu đề & Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Droplets className="w-6 h-6 text-cyan-500" />
              Mô phỏng Hydration (Next.js)
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              Quá trình biến HTML tĩnh thành ứng dụng React tương tác.
            </p>
          </div>
          <div className="flex gap-3">
            <label className="flex items-center gap-2 cursor-pointer bg-red-50 px-3 py-2 rounded-lg border border-red-100 hover:bg-red-100 transition-colors" title="Bật để xem điều gì xảy ra khi Client và Server render khác nhau">
              <input 
                type="checkbox" 
                className="hidden" 
                checked={simulateError}
                onChange={(e) => setSimulateError(e.target.checked)}
              />
              <div className={`w-8 h-4 rounded-full relative transition-colors ${simulateError ? 'bg-red-500' : 'bg-slate-300'}`}>
                <div className="absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all" style={{ left: simulateError ? '18px' : '2px' }}></div>
              </div>
              <span className="text-sm font-semibold text-red-700 flex items-center gap-1">
                <AlertTriangle className="w-4 h-4" /> Giả lập Lỗi
              </span>
            </label>
            <button 
              onClick={handleReset}
              className="p-2.5 rounded-lg border border-slate-300 hover:bg-slate-100 text-slate-600 transition-colors"
              title="Làm lại từ đầu"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
            <button 
              onClick={handlePlayPause}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold text-white transition-all shadow-md ${
                isPlaying ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/30' : 'bg-cyan-600 hover:bg-cyan-700 shadow-cyan-600/30'
              }`}
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              {isPlaying ? 'Tạm dừng' : currentStep === STEPS.length - 1 ? 'Chạy lại' : 'Tự động chạy'}
            </button>
          </div>
        </div>

        {/* Khung Hiển thị Trực quan */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Cột trái: Timeline các bước */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between">
            <h2 className="text-lg font-bold mb-6 text-slate-800">Tiến trình Rendering</h2>
            <div className="space-y-4 relative">
              {/* Đường line kết nối */}
              <div className="absolute left-[27px] top-6 bottom-6 w-0.5 bg-slate-200 z-0"></div>

              {STEPS.map((step, index) => {
                const isActive = index === currentStep;
                const isPassed = index < currentStep;
                const Icon = step.icon;

                return (
                  <div 
                    key={step.id} 
                    className={`relative z-10 flex gap-4 p-3 rounded-xl cursor-pointer transition-all duration-300 ${
                      isActive ? `${step.bgColor} shadow-sm ring-1 ring-slate-200/50 scale-[1.02] transform` : 'hover:bg-slate-50'
                    } ${isPassed ? 'opacity-70' : index > currentStep ? 'opacity-40 grayscale' : ''}`}
                    onClick={() => {
                      setCurrentStep(index);
                      setIsPlaying(false);
                      if (index < 4) setClickCount(0);
                    }}
                  >
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 border-2 transition-colors ${
                      isActive || isPassed ? step.borderColor + ' bg-white' : 'border-slate-300 bg-slate-100'
                    }`}>
                      {isPassed ? <CheckCircle2 className={`w-6 h-6 ${step.color}`} /> : <Icon className={`w-6 h-6 ${step.color}`} />}
                    </div>
                    <div>
                      <h3 className={`font-bold text-base ${isActive ? step.color : 'text-slate-700'}`}>
                        {step.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Cột phải: Khung mô phỏng kiến trúc & Trình duyệt */}
          <div className="flex flex-col gap-6">
            
            {/* Sơ đồ Client - Server */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col items-center justify-center min-h-[180px] relative overflow-hidden">
              <div className="flex justify-between w-full max-w-sm relative z-10">
                
                {/* Server Node */}
                <div className="flex flex-col items-center">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg transition-colors ${
                    currentStep === 0 ? 'bg-purple-600 animate-pulse ring-4 ring-purple-200' : 'bg-slate-800'
                  }`}>
                    <Server className="w-8 h-8 text-white" />
                  </div>
                  <span className="mt-2 font-bold text-slate-700 text-sm">Next.js Server</span>
                </div>

                {/* Network Animations */}
                <div className="flex-1 flex flex-col items-center justify-center relative px-4">
                  {/* Dây mạng */}
                  <div className="w-full h-1 bg-slate-200 rounded-full absolute top-1/2 -translate-y-1/2"></div>
                  
                  {/* Animation Gửi HTML */}
                  {currentStep === 0 && isPlaying && (
                    <div className="absolute top-1/2 -translate-y-1/2 animate-[slideRight_2s_ease-in-out_infinite] bg-purple-100 text-purple-600 px-2 py-1 rounded text-xs font-bold shadow border border-purple-200 flex items-center gap-1">
                      <FileCode2 className="w-3 h-3" /> HTML
                    </div>
                  )}

                  {/* Animation Gửi JS */}
                  {currentStep === 2 && isPlaying && (
                    <div className="absolute top-1/2 -translate-y-1/2 animate-[slideRight_3s_ease-in-out_infinite] bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs font-bold shadow border border-blue-200 flex items-center gap-1">
                      <FileJson className="w-3 h-3" /> app.js
                    </div>
                  )}
                </div>

                {/* Client Node */}
                <div className="flex flex-col items-center">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg transition-all ${
                    currentStep >= 1 ? 'bg-cyan-500' : 'bg-slate-200 text-slate-400'
                  }`}>
                    <Monitor className={`w-8 h-8 ${currentStep >= 1 ? 'text-white' : ''}`} />
                  </div>
                  <span className="mt-2 font-bold text-slate-700 text-sm">Browser</span>
                </div>
              </div>
              
              <style dangerouslySetInnerHTML={{__html: `
                @keyframes slideRight {
                  0% { left: 0%; opacity: 0; }
                  20% { opacity: 1; }
                  80% { opacity: 1; }
                  100% { left: 80%; opacity: 0; }
                }
                @keyframes scanLine {
                  0% { top: 0%; opacity: 0; }
                  10% { opacity: 0.5; }
                  90% { opacity: 0.5; }
                  100% { top: 100%; opacity: 0; }
                }
              `}} />
            </div>

            {/* Trình duyệt Mô phỏng */}
            <div className="bg-white rounded-2xl shadow-lg border border-slate-300 flex-1 flex flex-col overflow-hidden relative">
              {/* Browser Chrome (Thanh địa chỉ) */}
              <div className="bg-slate-200 px-4 py-3 flex items-center gap-2 border-b border-slate-300 shrink-0">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="ml-4 bg-white/70 h-6 w-full max-w-[200px] rounded text-[10px] text-slate-400 flex items-center px-2 font-mono">
                  localhost:3000
                </div>
              </div>

              {/* Màn hình Trình duyệt */}
              <div className="flex-1 bg-slate-50 relative p-8 flex flex-col items-center justify-center min-h-[250px]">
                
                {/* Trạng thái Trống (Chưa có HTML) */}
                {!hasHtml && (
                  <div className="text-slate-400 flex flex-col items-center">
                    <Monitor className="w-12 h-12 mb-2 opacity-20" />
                    <p className="text-sm font-medium">Đang chờ phản hồi từ Server...</p>
                  </div>
                )}

                {/* Khi đã có HTML */}
                {hasHtml && (
                  <div className="relative w-full max-w-xs text-center">
                    
                    {/* Hiệu ứng quét Hydration */}
                    {isHydrating && !hasHydrationError && (
                      <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden rounded-xl border-2 border-cyan-400">
                        <div className="absolute w-full h-8 bg-gradient-to-b from-transparent via-cyan-400/30 to-cyan-500/50 animate-[scanLine_2s_linear_infinite] blur-sm"></div>
                        <div className="absolute top-2 right-2 flex items-center gap-1 bg-cyan-100 text-cyan-700 text-xs px-2 py-0.5 rounded-full font-bold animate-pulse shadow-sm">
                          <Droplets className="w-3 h-3" /> Hydrating...
                        </div>
                      </div>
                    )}

                    {/* Component Giả lập */}
                    <div className={`p-6 rounded-xl border-2 transition-all duration-700 relative overflow-hidden ${
                      isHydrated 
                        ? 'bg-white border-amber-200 shadow-xl shadow-amber-500/10' 
                        : hasHydrationError
                          ? 'bg-red-50 border-red-300 shadow-xl shadow-red-500/20'
                          : 'bg-slate-100 border-slate-200 shadow-none grayscale opacity-80'
                    }`}>
                      <h3 className="text-lg font-bold text-slate-800">Sản phẩm Demo</h3>
                      
                      {/* Dữ liệu gây lỗi Mismatch (Ví dụ: Thời gian) */}
                      <div className="text-xs text-slate-500 mb-4 mt-1 font-mono bg-slate-200/50 py-1 rounded">
                        Load lúc: {hasHydrationError ? (
                          <span className="text-red-600 font-bold border-b border-red-500 border-dashed">12:00:05 (Client)</span>
                        ) : (
                          "12:00:00 (Server)"
                        )}
                      </div>

                      <button 
                        onClick={handleMockButtonClick}
                        className={`w-full py-3 px-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all cursor-pointer relative z-10 ${
                          isHydrated 
                            ? 'bg-amber-500 hover:bg-amber-600 text-white hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0' 
                            : 'bg-slate-300 text-slate-500'
                        }`}
                      >
                        <MousePointerClick className="w-5 h-5" />
                        {isHydrated ? `Đã Thêm (${clickCount})` : 'Thêm vào giỏ hàng'}
                      </button>

                      {/* Cảnh báo khi người dùng click vào lúc chưa Hydrate xong */}
                      {showWarning && !hasHydrationError && (
                        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-max bg-amber-600 text-white text-xs px-3 py-1.5 rounded shadow-lg animate-in fade-in slide-in-from-bottom-2 z-20">
                          Nút bấm chưa có JavaScript! (Chưa Hydrate)
                        </div>
                      )}
                      
                      {isHydrated && clickCount > 0 && (
                        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-max text-green-600 text-sm font-bold animate-in zoom-in duration-300 z-20">
                          Thành công! (+1)
                        </div>
                      )}

                      {/* Bảng báo lỗi Hydration Mismatch (Mô phỏng Next.js Error Overlay) */}
                      {hasHydrationError && (
                        <div className="absolute inset-0 z-30 bg-black/90 text-white p-5 flex flex-col justify-center text-left animate-in fade-in zoom-in-95 duration-300">
                           <div className="flex items-center gap-2 text-red-400 mb-2">
                             <AlertTriangle className="w-6 h-6 shrink-0" />
                             <h4 className="font-bold text-sm leading-tight">Unhandled Runtime Error</h4>
                           </div>
                           <p className="text-xs font-mono mb-3 text-slate-200">Error: Text content does not match server-rendered HTML.</p>
                           <div className="text-[11px] font-mono bg-slate-900 p-2.5 rounded border border-slate-700">
                             <span className="text-red-400">- Server: "12:00:00"</span><br/>
                             <span className="text-green-400">+ Client: "12:00:05"</span>
                           </div>
                           <p className="text-[11px] mt-4 opacity-80 leading-relaxed text-slate-300 border-t border-slate-700 pt-3">
                             <strong className="text-white">Lý do:</strong> Do có sự khác biệt (ở đây là thời gian), Hydration thất bại. React phải xóa bỏ HTML tĩnh có sẵn và render lại từ đầu, làm giảm hiệu suất.
                           </p>
                        </div>
                      )}
                    </div>

                    {/* Badge trạng thái ở góc dưới */}
                    <div className="mt-8 flex justify-center">
                      <span className={`text-xs px-3 py-1 rounded-full font-mono border shadow-sm ${
                        isHydrated 
                          ? 'bg-amber-50 text-amber-600 border-amber-200' 
                          : hasHydrationError
                            ? 'bg-red-50 text-red-600 border-red-200'
                            : 'bg-slate-200 text-slate-500 border-slate-300'
                      }`}>
                        State: {isHydrated ? 'Interactive (Hydrated)' : hasHydrationError ? 'Hydration Mismatch ❌' : 'Static (Dry HTML)'}
                      </span>
                    </div>

                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
