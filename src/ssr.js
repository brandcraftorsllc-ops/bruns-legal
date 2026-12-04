import { createContext, useContext } from 'react';

// True while prerendering at build time. Head tags are then written by
// scripts/postbuild.mjs instead of being rendered inside <body>.
export const SsrContext = createContext(false);
export const useIsSsr = () => useContext(SsrContext);
