import { create } from "zustand";

interface GlobalState {
    initState: boolean;
    setInitState: (value: boolean) => void;
}

const useGlobalStore = create<GlobalState>()((set) => ({
    initState: false,
    setInitState: (value) => set({ initState: value }),
}));

export default useGlobalStore;
