import { App, View } from "framework7-react";

import ConversationPage from "./pages/ConversationPage";
import MessagePage from "./pages/MessagePage";
import SettingPage from "./pages/SettingPage";

import store from "./store";

const f7params = {
  name: "My App",
  view: {
    browserHistory: true,
  },
  // specify routes for app
  routes: [
    {
      path: "/",
      component: ConversationPage,
    },
    {
      path: "/conversation/:id/",
      component: MessagePage,
    },
    {
      path: "/settings",
      component: SettingPage,
    },
  ],
};

export default () => (
  // Main Framework7 App component where we pass Framework7 params
  <App store={store} theme="auto" {...f7params}>
    {/* Your main view, should have "main" prop */}
    <View main url="/" />
  </App>
);
