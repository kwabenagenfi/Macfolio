import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { locations, type LocationNode } from "#constants";

const DEFAULT_LOCATION = locations.work;

interface LocationStore {
  activeLocation: LocationNode | null;
  setActiveLocation: (location?: LocationNode | null) => void;
  resetActiveLocation: () => void;
}

const useLocationStore = create<LocationStore>()(
  immer((set) => ({
    activeLocation: DEFAULT_LOCATION,

    setActiveLocation: (location = null) =>
      set((state) => {
        state.activeLocation = location;
      }),

    resetActiveLocation: () =>
      set((state) => {
        state.activeLocation = DEFAULT_LOCATION;
      }),
  }))
);

export default useLocationStore;
