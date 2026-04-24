import React from 'react';
import { UI_ASSETS_CONFIG } from '../config/uiAssets';

interface NineSliceButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  imageSrc: string;
  slice?: number | string; // Optional override
  borderWidth?: string; // Optional override
  children: React.ReactNode;
}

export const NineSliceButton: React.FC<NineSliceButtonProps> = ({ 
  imageSrc, 
  slice, 
  borderWidth, 
  children, 
  className = "", 
  style,
  ...props 
}) => {
  // Use registered config if it exists, otherwise fallback to defaults or props
  const config = UI_ASSETS_CONFIG[imageSrc];
  
  const finalSlice = slice ?? config?.slice ?? 30;
  const finalBorderWidth = borderWidth ?? config?.borderWidth ?? "12px";

  // If finalSlice is a number, we append 'fill' to keep the center.
  // If it's a string, we assume the user might have provided multiple values, 
  // so we append 'fill' at the end.
  const sliceValue = `${finalSlice} fill`;

  return (
    <button
      {...props}
      style={{
        ...style,
        borderStyle: "solid",
        borderWidth: finalBorderWidth,
        borderImageSource: `url(${imageSrc})`,
        borderImageSlice: sliceValue,
        borderImageWidth: finalBorderWidth,
        borderImageRepeat: "stretch",
        backgroundColor: "transparent",
      }}
      className={`inline-flex items-center justify-center transition-all active:scale-95 text-white font-black uppercase tracking-widest ${className}`}
    >
      <div className="relative z-10 pointer-events-none">
        {children}
      </div>
    </button>
  );
};
