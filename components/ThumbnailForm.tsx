import React, { useRef, useState, useEffect } from 'react';
import { Emotion, VisualStyle, AspectRatio, ImageSize, ThumbnailRequest, ModelTier } from '../types';

interface ThumbnailFormProps {
  onSubmit: (request: ThumbnailRequest) => void;
  isGenerating: boolean;
}

const STANDARD_RATIOS = [
  AspectRatio.SQUARE_1_1,
  AspectRatio.PORTRAIT_2_3,
  AspectRatio.LANDSCAPE_3_2,
  AspectRatio.PORTRAIT_3_4,
  AspectRatio.LANDSCAPE_4_3,
];

const ThumbnailForm: React.FC<ThumbnailFormProps> = ({ onSubmit, isGenerating }) => {
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [emotion, setEmotion] = useState<Emotion>(Emotion.EXCITED);
  const [style, setStyle] = useState<VisualStyle>(VisualStyle.FUN_COLORFUL);
  const [intensity, setIntensity] = useState<number>(75);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio.SQUARE_1_1);
  const [imageSize, setImageSize] = useState<ImageSize>(ImageSize.SIZE_1K);
  const [tier, setTier] = useState<ModelTier>(ModelTier.STANDARD);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Reset aspect ratio to a standard one if switching to Standard tier while a Pro ratio is selected
  useEffect(() => {
    if (tier === ModelTier.STANDARD && !STANDARD_RATIOS.includes(aspectRatio)) {
      setAspectRatio(AspectRatio.SQUARE_1_1);
    }
  }, [tier, aspectRatio]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageBase64(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageBase64) return;
    
    onSubmit({
      imageBase64,
      title,
      description,
      emotion,
      style,
      textIntensity: intensity,
      aspectRatio,
      imageSize,
      tier
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-xl space-y-6">
      
      {/* Tier Selection */}
      <div className="bg-slate-900/50 p-1 rounded-xl flex gap-1 border border-slate-700">
        <button
          type="button"
          onClick={() => setTier(ModelTier.STANDARD)}
          className={`
            flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-all
            ${tier === ModelTier.STANDARD 
              ? 'bg-slate-700 text-white shadow-md' 
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}
          `}
        >
          Standard (Flash)
        </button>
        <button
          type="button"
          onClick={() => setTier(ModelTier.PRO)}
          className={`
            flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2
            ${tier === ModelTier.PRO
              ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}
          `}
        >
          <span>Pro (High Quality)</span>
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </button>
      </div>

      {/* 1. Image Upload */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          1. Upload Creator Photo (Portrait/Selfie)
        </label>
        <div 
          onClick={() => fileInputRef.current?.click()}
          className={`
            relative h-48 rounded-xl border-2 border-dashed border-slate-600 
            flex flex-col items-center justify-center cursor-pointer 
            transition-all hover:border-blue-500 hover:bg-slate-700/50 overflow-hidden
            ${!imageBase64 ? 'bg-slate-800' : ''}
          `}
        >
          {imageBase64 ? (
            <img src={imageBase64} alt="Preview" className="h-full w-full object-contain" />
          ) : (
            <div className="text-center text-slate-400">
              <svg className="mx-auto h-12 w-12 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm">Click to upload photo</span>
            </div>
          )}
          <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            ref={fileInputRef} 
            onChange={handleFileChange}
          />
        </div>
      </div>

      {/* 2. Video Title */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          2. Video Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., I TRIED 100 PIZZAS!"
          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          maxLength={60}
          required
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Video Description (Optional)
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g., I'm standing in front of a giant pizza volcano with lava cheese..."
          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all h-24 resize-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 3. Desired Emotion */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            3. Desired Emotion
          </label>
          <select
            value={emotion}
            onChange={(e) => setEmotion(e.target.value as Emotion)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
          >
            {Object.values(Emotion).map((emo) => (
              <option key={emo} value={emo}>{emo}</option>
            ))}
          </select>
        </div>

        {/* 4. Visual Style */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            4. Visual Style
          </label>
          <select
            value={style}
            onChange={(e) => setStyle(e.target.value as VisualStyle)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
          >
            {Object.values(VisualStyle).map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Aspect Ratio */}
        <div>
           <label className="block text-sm font-medium text-slate-300 mb-2">
            Aspect Ratio
          </label>
          <select
            value={aspectRatio}
            onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
          >
             {Object.values(AspectRatio).map((ratio) => {
               const isPro = !STANDARD_RATIOS.includes(ratio);
               return (
                <option 
                  key={ratio} 
                  value={ratio}
                  disabled={tier === ModelTier.STANDARD && isPro}
                  className={tier === ModelTier.STANDARD && isPro ? 'text-slate-500' : ''}
                >
                  {ratio} {isPro ? '(Pro Plan)' : ''}
                </option>
               );
             })}
          </select>
        </div>

        {/* Image Size (Pro Only) */}
        <div>
           <label className="block text-sm font-medium text-slate-300 mb-2 flex justify-between">
            <span>Quality / Size</span>
            {tier === ModelTier.STANDARD && (
              <span className="text-amber-500 text-xs flex items-center gap-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
                Pro only
              </span>
            )}
          </label>
          <select
            value={imageSize}
            onChange={(e) => setImageSize(e.target.value as ImageSize)}
            disabled={tier === ModelTier.STANDARD}
            className={`w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none appearance-none transition-opacity ${tier === ModelTier.STANDARD ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
             {Object.values(ImageSize).map((size) => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </div>
      </div>

      {/* 5. Text Intensity Slider */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-medium text-slate-300">
            5. Text Intensity
          </label>
          <span className="text-xs text-blue-400 font-semibold">{intensity}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={intensity}
          onChange={(e) => setIntensity(Number(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
        <div className="flex justify-between text-xs text-slate-500 mt-1">
          <span>Discrete</span>
          <span>Imposing</span>
        </div>
      </div>

      {/* 6. Generate Button */}
      <button
        type="submit"
        disabled={!imageBase64 || isGenerating}
        className={`
          w-full py-4 rounded-xl font-bold text-lg text-white shadow-lg transition-all
          flex items-center justify-center gap-2
          ${!imageBase64 || isGenerating 
            ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
            : tier === ModelTier.PRO 
              ? 'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 hover:shadow-orange-500/20 active:scale-[0.98]'
              : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 hover:shadow-blue-500/20 active:scale-[0.98]'
          }
        `}
      >
        {isGenerating ? (
          <>
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating Magic...
          </>
        ) : (
          <>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Generate Thumbnails
          </>
        )}
      </button>
    </form>
  );
};

export default ThumbnailForm;