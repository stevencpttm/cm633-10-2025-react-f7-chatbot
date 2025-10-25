import { createStore } from "framework7/lite";

// Define States
let state = {
  model: "qwen/qwen3-8b:free",
  contextLength: 10,
  temperature: 0.3,

  // {id: 1, messageCount: 2}
  conversations: [],

  // {conversationId: 1, type: 'sent|received', text: 'content'}
  messages: [],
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
  conversations({ state }) {
    return state.conversations;
  },
  messages({ state }) {
    return state.messages;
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
  setConversations({ state }, newValue) {
    state.conversations = newValue;
  },
  newConversation({ state }) {
    state.conversations = [
      ...state.conversations,
      {
        id: Math.floor(Math.random() * 99999999),
        messageCount: 0,
      },
    ];
  },
  setMessages({ state }, newValue) {
    state.messages = newValue;
  },
  addMessage({ state }, newValue) {
    // newValue = {conversationId: 1, type: 'sent|received', text: 'content'}
    state.messages = [...state.messages, newValue];

    const newConversations = [...state.conversations];

    for (let i = 0; i < newConversations.length; i++) {
      if (newConversations[i].id === Number(newValue.conversationId)) {
        newConversations[i].messageCount++;
      }
    }

    state.conversations = newConversations;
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
