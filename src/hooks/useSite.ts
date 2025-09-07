import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type Site = {
  id: string;
  name: string;
  url: string;
};

type SiteStore = {
  selectedSite: Site | null;
  sites: Site[];
  isMainMenu: boolean;
  isTransitioning: boolean;
  animationDirection: "main-to-site" | "site-to-main" | null;
  userManuallyNavigated: boolean;
  setSelectedSite: (site: Site | null) => void;
  setSites: (sites: Site[]) => void;
  toggleMenuView: () => void;
  setIsMainMenu: (isMainMenu: boolean) => void;
  setIsTransitioning: (isTransitioning: boolean) => void;
  setAnimationDirection: (
    direction: "main-to-site" | "site-to-main" | null,
  ) => void;
  setUserManuallyNavigated: (manually: boolean) => void;
  goToMainMenu: () => void;
};

export const useSite = create(
  persist<SiteStore>(
    (set, get) => ({
      selectedSite: null,
      sites: [
        // Sample sites - replace with actual data
        { id: "1", name: "example.com", url: "https://example.com" },
        { id: "2", name: "test-site.com", url: "https://test-site.com" },
      ],
      isMainMenu: true,
      isTransitioning: false,
      animationDirection: null,
      userManuallyNavigated: false,
      setSelectedSite: (site: Site | null) => {
        // When a site is selected, automatically switch to site menu
        // When site is cleared, automatically switch to main menu
        set({
          selectedSite: site,
          isMainMenu: site === null,
          userManuallyNavigated: true,
        });
      },
      setSites: (sites: Site[]) => {
        set({ sites });
      },
      toggleMenuView: () => {
        set({ isMainMenu: !get().isMainMenu, userManuallyNavigated: true });
      },
      setIsMainMenu: (isMainMenu: boolean) => {
        set({ isMainMenu, userManuallyNavigated: true });
      },
      setIsTransitioning: (isTransitioning: boolean) => {
        set({ isTransitioning });
      },
      setAnimationDirection: (
        direction: "main-to-site" | "site-to-main" | null,
      ) => {
        set({ animationDirection: direction });
      },
      setUserManuallyNavigated: (manually: boolean) => {
        set({ userManuallyNavigated: manually });
      },
      goToMainMenu: () => {
        // Clear site selection and go to main menu
        set({
          selectedSite: null,
          isMainMenu: true,
          userManuallyNavigated: true,
        });
      },
    }),
    {
      name: "site-selection",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
