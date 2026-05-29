'use client';

import { useCallback, useMemo, useRef } from 'react';
import { create } from 'zustand';
import type { Panel } from 'react-resizable-panels';

interface BuilderSidebarState {
  leftSidebar: Panel | null;
  rightSidebar: Panel | null;
  setLeftSidebar: (panel: Panel | null) => void;
  setRightSidebar: (panel: Panel | null) => void;
  toggleSidebar: (side: 'left' | 'right') => void;
}

export const useBuilderSidebarStore = create<BuilderSidebarState>((set, get) => ({
  leftSidebar: null,
  rightSidebar: null,
  setLeftSidebar: (panel) => set({ leftSidebar: panel }),
  setRightSidebar: (panel) => set({ rightSidebar: panel }),
  toggleSidebar: (side) => {
    const sidebar = side === 'left' ? get().leftSidebar : get().rightSidebar;
    if (!sidebar) return;

    if (sidebar.isCollapsed()) {
      sidebar.resize("32%");
    } else {
      sidebar.collapse();
    }
  },
}));

export function useBuilderSidebar() {
  const store = useBuilderSidebarStore();

  const toggleSidebar = useCallback(
    (side: 'left' | 'right') => {
      store.toggleSidebar(side);
    },
    [store]
  );

  return useMemo(
    () => ({
      toggleSidebar,
    }),
    [toggleSidebar]
  );
}
