import { create } from "zustand";

export type PageView = "landing" | "token" | "game" | "profile" | "marketplace";

interface NavigationState {
  currentView: PageView;
  navigate: (view: PageView) => void;
}

export const useNavigationStore = create<NavigationState>((set) => ({
  currentView: "landing",
  navigate: (view) => set({ currentView: view }),
}));
