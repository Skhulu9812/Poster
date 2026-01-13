
import React from 'react';
import { EventDetails, TemplateType } from '../types';

interface PosterProps {
  details: EventDetails;
  template: TemplateType;
  backgroundImage: string | null;
  isLoading: boolean;
}

const Poster: React.FC<PosterProps> = ({ details, template, backgroundImage, isLoading }) => {
  
  const getTemplateStyles = () => {
    switch (template) {
      case 'midnight':
        return {
          container: "border-slate-400 bg-slate-900",
          overlay: "bg-slate-900/70",
          accent: "text-blue-200",
          heading: "font-playfair text-white text-left",
          body: "text-slate-100 text-left",
          decoration: "fa-snowflake text-blue-300",
          box: "bg-slate-800/40 border-slate-700 items-start text-left",
          layout: "items-start text-left"
        };
      case 'luxe':
        return {
          container: "border-yellow-600 bg-black",
          overlay: "bg-black/60",
          accent: "text-yellow-500",
          heading: "font-playfair italic text-yellow-400 tracking-tight",
          body: "text-stone-200",
          decoration: "fa-crown text-yellow-500",
          box: "bg-black/80 border-yellow-900/50 items-center text-center",
          layout: "items-center text-center"
        };
      case 'playful':
        return {
          container: "border-pink-300 bg-cyan-500",
          overlay: "bg-white/20",
          accent: "text-pink-100",
          heading: "font-vibes text-white text-6xl",
          body: "text-white",
          decoration: "fa-candy-cane text-pink-200",
          box: "bg-pink-600/30 border-white/30 items-center text-center rounded-3xl",
          layout: "items-center text-center"
        };
      case 'nordic':
        return {
          container: "border-slate-100 bg-white",
          overlay: "bg-slate-50/10",
          accent: "text-red-700",
          heading: "font-montserrat font-bold text-slate-900 uppercase tracking-tighter",
          body: "text-slate-600",
          decoration: "fa-reindeer text-red-600",
          box: "bg-slate-50 border-slate-200 items-center text-center",
          layout: "items-center text-center"
        };
      case 'retro':
        return {
          container: "border-teal-700 bg-orange-50",
          overlay: "bg-orange-100/40",
          accent: "text-teal-700",
          heading: "font-playfair font-black text-orange-900",
          body: "text-orange-900",
          decoration: "fa-music text-teal-600",
          box: "bg-teal-50 border-teal-200 items-center text-center shadow-md",
          layout: "items-center text-center"
        };
      case 'modern':
        return {
          container: "border-slate-200 bg-white",
          overlay: "bg-white/50",
          accent: "text-red-600",
          heading: "font-montserrat font-light tracking-tighter text-slate-900",
          body: "text-slate-700",
          decoration: "fa-star text-red-500",
          box: "bg-white/80 border-slate-100 items-center text-center",
          layout: "items-center text-center"
        };
      case 'rustic':
        return {
          container: "border-green-900 bg-stone-200",
          overlay: "bg-stone-900/50",
          accent: "text-yellow-200",
          heading: "font-vibes text-white text-5xl",
          body: "text-stone-50",
          decoration: "fa-tree text-green-400",
          box: "bg-green-900/40 border-green-700/50 items-center text-center",
          layout: "items-center text-center"
        };
      case 'traditional':
      default:
        return {
          container: "border-red-800 bg-red-900",
          overlay: "bg-black/30",
          accent: "text-yellow-400",
          heading: "font-playfair text-white",
          body: "text-white",
          decoration: "fa-holly-berry text-yellow-400",
          box: "bg-white/10 border-white/20 items-center text-center",
          layout: "items-center text-center"
        };
    }
  };

  const s = getTemplateStyles();

  return (
    <div 
      id="poster-container"
      className={`relative w-full aspect-[210/297] shadow-2xl overflow-hidden rounded-lg mx-auto max-w-[600px] border-8 border-double ${s.container}`}
    >
      {/* Background Image */}
      {backgroundImage ? (
        <div 
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      ) : (
        <div className={`absolute inset-0 flex items-center justify-center ${template === 'modern' || template === 'nordic' ? 'bg-slate-50' : 'bg-slate-800'}`}>
            <div className={`opacity-10 transform -rotate-12`}>
                <i className={`fa-solid ${s.decoration.split(' ')[0]} text-[240px] ${s.accent}`}></i>
            </div>
        </div>
      )}

      {/* Aesthetic Overlay */}
      <div className={`absolute inset-0 backdrop-blur-[1px] ${s.overlay}`}></div>

      {/* Content Layout */}
      <div className={`relative h-full flex flex-col justify-between p-12 z-10 ${s.layout}`}>
        
        {/* Top Decoration */}
        {template !== 'modern' && template !== 'nordic' && (
          <div className={`w-full flex ${template === 'midnight' ? 'justify-start' : 'justify-center'} space-x-4 mb-4`}>
              <div className={`h-[1px] w-12 self-center ${s.accent.replace('text', 'bg')}`}></div>
              <i className={`fa-solid ${s.decoration} text-xl`}></i>
              <div className={`h-[1px] w-12 self-center ${s.accent.replace('text', 'bg')}`}></div>
          </div>
        )}

        {/* Header Text */}
        <div className="w-full">
            {template === 'traditional' && <h2 className="font-vibes text-4xl text-yellow-400 mb-2">Merry Christmas</h2>}
            {template === 'rustic' && <h2 className="font-vibes text-5xl text-yellow-400 mb-2">Season's Greetings</h2>}
            {template === 'playful' && <h2 className="font-vibes text-5xl text-white mb-2">Holiday Party!</h2>}
            
            <h1 className={`font-bold mb-4 drop-shadow-md leading-tight ${s.heading} ${template === 'modern' ? 'text-4xl' : template === 'nordic' ? 'text-5xl' : 'text-3xl md:text-5xl'}`}>
                {details.subject}
            </h1>
            <div className={`w-24 h-1 mb-6 ${template === 'midnight' || template === 'luxe' ? 'bg-current' : 'mx-auto bg-current'} ${s.accent}`}></div>
        </div>

        {/* Details Box */}
        <div className="space-y-8 flex-grow flex flex-col justify-center w-full">
            <div className={`p-6 border backdrop-blur-md flex flex-col transition-all duration-500 ${s.box}`}>
                <p className={`text-xs uppercase tracking-[0.2em] mb-6 font-bold ${s.accent}`}>
                  {template === 'luxe' ? 'An Evening of Celebration' : template === 'nordic' ? 'Event Details' : 'You are cordially invited'}
                </p>
                
                <div className={`grid grid-cols-1 gap-8 w-full`}>
                    <div className={`flex items-center space-x-4 ${template === 'midnight' ? '' : 'justify-center'}`}>
                        <i className={`fa-regular fa-calendar-days text-xl ${s.accent}`}></i>
                        <div>
                          <p className={`text-[10px] uppercase tracking-widest opacity-60 ${s.body}`}>Date</p>
                          <p className={`text-2xl font-bold ${s.body}`}>{details.date}</p>
                        </div>
                    </div>

                    <div className={`flex items-center space-x-4 ${template === 'midnight' ? '' : 'justify-center'}`}>
                        <i className={`fa-regular fa-clock text-xl ${s.accent}`}></i>
                        <div>
                          <p className={`text-[10px] uppercase tracking-widest opacity-60 ${s.body}`}>Time</p>
                          <p className={`text-2xl font-bold ${s.body}`}>{details.time}</p>
                        </div>
                    </div>

                    <div className={`flex items-center space-x-4 ${template === 'midnight' ? '' : 'justify-center'}`}>
                        <i className={`fa-solid fa-location-dot text-xl ${s.accent}`}></i>
                        <div>
                          <p className={`text-[10px] uppercase tracking-widest opacity-60 ${s.body}`}>Venue</p>
                          <p className={`text-lg font-medium leading-snug ${s.body}`}>{details.venue}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Footer */}
        <div className={`w-full pt-6 ${template === 'midnight' ? 'text-left' : 'text-center'}`}>
            <p className={`text-sm italic mb-4 font-medium opacity-80 ${s.body}`}>
              {template === 'nordic' ? "Simple joys, shared together." : "Bringing warmth and joy to our community"}
            </p>
            <div className={`flex space-x-6 text-xl ${template === 'midnight' ? 'justify-start' : 'justify-center'} ${s.accent}`}>
                <i className={`fa-solid ${s.decoration.split(' ')[0]}`}></i>
                <i className="fa-solid fa-gift"></i>
                <i className="fa-solid fa-bell"></i>
            </div>
        </div>
      </div>

      {isLoading && (
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white z-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-400 mb-4"></div>
            <p className="font-playfair text-xl">Creating festive magic...</p>
        </div>
      )}
    </div>
  );
};

export default Poster;
