import { createStore } from "vuex";

interface State {
  menuActive: boolean;
  popupActive: boolean;
  globalSettings: unknown;
  pagination: {
    page: number;
    perPage: number;
    total: number | null;
  };
  algoliaActive: boolean;
}

const store = createStore<State>({
  modules: {},
  state: {
    menuActive: false,
    popupActive: false,
    globalSettings: null,
    pagination: {
      page: 1,
      perPage: 3,
      total: null,
    },
    algoliaActive: false,
  },
  mutations: {
    SET_GLOBAL_SETTINGS(state: { globalSettings: {} }, payload: any) {
      state.globalSettings = payload;
    },
    SET_TOTAL(state: { pagination: { total: number } }, payload: any) {
      state.pagination.total = payload;
    },
    SET_MENU_ACTIVE(state: { menuActive: boolean }, payload: any) {
      state.menuActive = !state.menuActive;
    },
    setAlgolia(state: { algoliaActive: boolean }, payload: any) {
      state.algoliaActive = payload;
    },
  },
  actions: {}, // Optional: Add actions if needed
  getters: {
    totalPages(state: { pagination: { total: number; perPage: number } }) {
      return Math.ceil(state.pagination.total / state.pagination.perPage);
    },
    getAlgoliaStatus(state: { algoliaActive: boolean }) {
      return state.algoliaActive;
    },
    getGlobalSettings(state: { globalSettings: {} }) {
      return state.globalSettings;
    },
  },
});

export default store;
