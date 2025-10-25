import { createStore } from "framework7/lite";

// Define States
let state = {
  model: "qwen/qwen3-8b:free",
  contextLength: 10,
  temperature: 0.3,
};

// Define Getters
const getters = {
  model({ state }) {
    return state.model;
  },
  contextLength({ state }) {
    return state.contextLength;
  },
  temperature({ state }) {
    return state.temperature;
  },
};

// Define Actions
const actions = {
  setModel({ state }, newValue) {
    state.model = newValue;
  },
  setContextLength({ state }, newValue) {
    state.contextLength = newValue;
  },
  setTemperature({ state }, newValue) {
    state.temperature = newValue;
  },
};

if (typeof window !== "undefined") {
  const savedState = localStorage.getItem("state");

  if (savedState) {
    state = JSON.parse(savedState);
  }
}

const store = createStore({
  state,
  getters,
  actions,
});

store.state = new Proxy(store.state, {
  set(obj, prop, value) {
    obj[prop] = value;

    // save to localStorage
    if (typeof window !== "undefined") {
      const currentState = JSON.stringify(store.state);
      localStorage.setItem("state", currentState);
    }

    return true;
  },
});

export default store;
