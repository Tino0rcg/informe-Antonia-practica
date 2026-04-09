import React from 'react';

interface PageSheetProps {
  children?: React.ReactNode;
  pageNumber?: number;
  folioText?: string;
  isBlank?: boolean;
}

export function PageSheet({ children, pageNumber, folioText, isBlank = false }: PageSheetProps) {
  return (
    <article className="w-full md:w-[210mm] min-h-[297mm] h-auto bg-white relative pt-[25mm] px-[25mm] pb-[40mm] mx-auto print:w-[210mm] print:h-[297mm] print:overflow-hidden print:pt-[25mm] print:px-[25mm] print:pb-[40mm] print:m-0 print:border-none print:shadow-none print:break-after-page group mb-12 print:mb-0 flex flex-col shadow-[0_20px_50px_-12px_rgba(16,5,159,0.1)] border border-primary/5">
      
      {/* Cuadrícula arquitectónica de fondo */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] print:opacity-[0.01]" style={{ backgroundImage: 'linear-gradient(#10059f 1px, transparent 1px), linear-gradient(90deg, #10059f 1px, transparent 1px)', backgroundSize: '15px 15px' }}></div>

      {!isBlank && (
        <>
          {/* Marcas de Registro y Folio */}
          {folioText && (
            <div className="hidden md:block absolute -left-12 top-1/2 -translate-y-1/2 -rotate-90 origin-center text-[8px] tracking-[0.5em] uppercase text-primary/40 font-code whitespace-nowrap print:hidden">
              {folioText}
            </div>
          )}

          <div className="flex-1 flex flex-col h-full relative z-10 w-full text-justify [&>p]:text-justify text-primary/95 font-body leading-[1.85]">
            {children}
          </div>

          {pageNumber && (
            <div className="absolute bottom-6 right-[25mm] text-primary/60 font-code text-sm font-bold flex items-center gap-4">
              <span className="w-12 h-px bg-primary/20"></span>
              {pageNumber}
            </div>
          )}
        </>
      )}
      
      {isBlank && (
         <div className="flex-1 flex items-center justify-center text-primary/20 text-xs tracking-widest uppercase font-code">
            [Página en blanco intencional]
         </div>
      )}
    </article>
  );
}
