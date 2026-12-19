import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
export const metadata: Metadata={title:'KRITDEV — Technology Portfolio',description:'Kritsada Romsri — Medical IT, software engineering, infrastructure and AI.'};
export default function Layout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>}
