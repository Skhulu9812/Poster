
import React, { useState, useEffect, useCallback } from 'react';
import { EventDetails, TemplateType } from './types';
import { generateBackgroundImage } from './services/geminiService';
import Poster from './components/Poster';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

const INITIAL_DETAILS: EventDetails = {
  subject: "Christmas Function for the Elderly",
  date: "18 December 2025",
  venue: "Zintwala Community Hall @ Zone 03",
  time: "09h00"
};

const CATEGORIES = [
  {
    name: "Classic",
    templates: [
      { id: 'traditional' as const, name: 'Traditional', color: 'bg-red-700' },
      { id: 'midnight' as const, name: 'Midnight', color: 'bg-slate-900' },
    ]
  },
  {
    name: "Modernist",
    templates: [
      { id: 'modern' as const, name: 'Minimalist', color: 'bg-slate-200' },
      { id: 'luxe' as const, name: 'Luxury Black', color: 'bg-black' },
    ]
  },
  {
    name: "Whimsical",
    templates: [
      { id: 'playful' as const, name: 'Bright Joy', color: 'bg-cyan-500' },
      { id: 'nordic' as const, name: 'Nordic Red', color: 'bg-white border' },
    ]
  },
  {
    name: "Heritage",
    templates: [
      { id: 'rustic' as const, name: 'Woodland', color: 'bg-green-800' },
      { id: 'retro' as const, name: 'Retro Vibes', color: 'bg-orange-100' },
    ]
  }
];

const App: React.FC = () => {
  const [details, setDetails] = useState<EventDetails>(INITIAL_DETAILS);
  const [template, setTemplate] = useState<TemplateType>('traditional');
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateImage = useCallback(async (currentTemplate: TemplateType = template) => {
    setIsGenerating(true);
    setError(null);
    try {
      let themePrompt = "Christmas decorations, festive atmosphere.";
      switch(currentTemplate) {
        case 'midnight': themePrompt = "Navy blue snowy Christmas night, silver stars, elegant blue bokeh."; break;
        case 'luxe': themePrompt = "Luxury black and gold Christmas party, champagne lights, elegant gold ornaments."; break;
        case 'playful': themePrompt = "Colorful whimsical Christmas, candy canes, bright pink and cyan holiday cheer."; break;
        case 'nordic': themePrompt = "Clean Scandi Christmas, minimal red and white decor, wooden textures, bright light."; break;
        case 'rustic': themePrompt = "Warm cozy cabin interior, fireplace, pine branches, rustic wood textures."; break;
        case 'retro': themePrompt = "Vintage 1950s Christmas living room, mid-century modern ornaments, warm teal and beige."; break;
        case 'modern': themePrompt = "Minimalist white Christmas, red highlights, modern geometric decorations."; break;
        case 'traditional':
        default: themePrompt = "Red and gold traditional Christmas tree, warm lighting, cozy community hall.";
      }

      const imageUrl = await generateBackgroundImage(themePrompt);
      if (imageUrl) {
        setBackgroundImage(imageUrl);
      } else {
        setError("AI could not generate the image. Using style default.");
      }
    } catch (err) {
      setError("An unexpected error occurred.");
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  }, [template]);

  useEffect(() => {
    handleGenerateImage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleTemplateChange = (id: TemplateType) => {
    setTemplate(id);
  };

  const handleDownloadPDF = async () => {
    const element = document.getElementById('poster-container');
    if (!element) return;

    setIsExporting(true);
    try {
      const canvas = await html2canvas(element, {
        scale: 4, // Higher scale for A4 print quality
        useCORS: true,
        backgroundColor: null,
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png');
      
      // Initialize A4 PDF
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      // Since the container is now 210/297, it fits A4 perfectly
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Christmas_Poster_A4_${details.subject.replace(/\s+/g, '_')}.pdf`);
    } catch (err) {
      console.error('PDF Generation Error:', err);
      setError("Failed to generate PDF. Try using the Print option instead.");
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row">
      {/* Sidebar Controls */}
      <div className="no-print w-full lg:w-96 bg-white shadow-xl border-r border-slate-200 p-8 flex flex-col overflow-y-auto">
        <header className="mb-8">
            <div className="flex items-center space-x-3 mb-2">
                <i className="fa-solid fa-wand-magic-sparkles text-red-600 text-2xl"></i>
                <h1 className="text-2xl font-playfair font-bold text-slate-800">Poster Studio</h1>
            </div>
            <p className="text-slate-500 text-sm">A4 Size Designs & AI Art.</p>
        </header>

        <section className="space-y-8 flex-grow">
            {/* Template Categories */}
            <div className="space-y-6">
              {CATEGORIES.map((cat) => (
                <div key={cat.name}>
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">{cat.name}</label>
                  <div className="grid grid-cols-2 gap-2">
                    {cat.templates.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => handleTemplateChange(t.id)}
                        className={`relative p-2 rounded-lg border-2 transition-all flex items-center space-x-2 ${
                          template === t.id 
                          ? 'border-red-600 bg-red-50' 
                          : 'border-slate-100 hover:border-slate-200 bg-slate-50'
                        }`}
                      >
                        <div className={`w-6 h-6 rounded ${t.color}`}></div>
                        <span className={`text-[11px] font-bold truncate ${template === t.id ? 'text-red-700' : 'text-slate-600'}`}>
                          {t.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <hr className="border-slate-100" />

            {/* Inputs */}
            <div className="space-y-4">
                <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Event Title</label>
                    <input 
                        type="text" 
                        name="subject"
                        value={details.subject}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none transition-all text-sm"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                      <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Date</label>
                      <input 
                          type="text" 
                          name="date"
                          value={details.date}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none text-sm"
                      />
                  </div>
                  <div>
                      <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Time</label>
                      <input 
                          type="text" 
                          name="time"
                          value={details.time}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none text-sm"
                      />
                  </div>
                </div>

                <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Venue</label>
                    <textarea 
                        name="venue"
                        value={details.venue}
                        onChange={handleInputChange}
                        rows={2}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none resize-none text-sm"
                    />
                </div>
            </div>

            {/* Actions */}
            <div className="pt-4 space-y-3">
                <button 
                    onClick={() => handleGenerateImage()}
                    disabled={isGenerating}
                    className={`w-full py-3 px-4 rounded-lg font-bold flex items-center justify-center space-x-2 transition-all ${
                        isGenerating 
                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                        : 'bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-100'
                    }`}
                >
                    <i className={`fa-solid ${isGenerating ? 'fa-spinner fa-spin' : 'fa-image'}`}></i>
                    <span>{isGenerating ? 'Designing...' : 'New AI Artwork'}</span>
                </button>

                <div className="grid grid-cols-2 gap-3">
                    <button 
                        onClick={handleDownloadPDF}
                        disabled={isExporting}
                        className={`py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold flex items-center justify-center space-x-2 transition-all shadow-lg shadow-emerald-50 ${isExporting ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        <i className={`fa-solid ${isExporting ? 'fa-spinner fa-spin' : 'fa-file-pdf'}`}></i>
                        <span>{isExporting ? 'Saving A4...' : 'Download PDF'}</span>
                    </button>
                    <button 
                        onClick={handlePrint}
                        className="py-3 px-4 bg-slate-800 hover:bg-slate-900 text-white rounded-lg font-bold flex items-center justify-center space-x-2 transition-all shadow-lg"
                    >
                        <i className="fa-solid fa-print"></i>
                        <span>Print</span>
                    </button>
                </div>
            </div>

            {error && (
                <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-xs">
                    <p className="font-bold">Notice</p>
                    <p>{error}</p>
                </div>
            )}
        </section>

        <footer className="mt-8 text-center border-t border-slate-100 pt-6">
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Studio v2.2 • A4 Standard</p>
        </footer>
      </div>

      {/* Poster Preview Area */}
      <main className="flex-grow p-4 md:p-12 flex items-start justify-center overflow-y-auto print:p-0">
        <div className="w-full max-w-[600px] print:max-w-none">
          <div className="no-print flex items-center justify-between mb-4">
            <h2 className="text-slate-600 font-bold uppercase text-[10px] tracking-widest">Active Canvas (A4)</h2>
            <div className="flex space-x-2">
                <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                <div className="w-2 h-2 rounded-full bg-slate-300"></div>
            </div>
          </div>
          <Poster 
            details={details} 
            template={template}
            backgroundImage={backgroundImage} 
            isLoading={isGenerating} 
          />
        </div>
      </main>
    </div>
  );
};

export default App;
