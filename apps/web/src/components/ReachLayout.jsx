import React from 'react';
import { Outlet } from 'react-router-dom';
import CustomCursor from '@/components/CustomCursor';

// Layout de las páginas con el diseño "Reach" (home y servicios): traen su propia nav (con WhatsApp siempre visible)
// y su propio footer. Se mantiene el cursor personalizado porque el sitio oculta el cursor nativo.
const ReachLayout = () => (
  <>
    <CustomCursor />
    <main className="min-h-screen bg-[#0C0D0D] text-white">
      <Outlet />
    </main>
  </>
);

export default ReachLayout;
