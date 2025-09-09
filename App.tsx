import React from "react";
import { SettingsProvider } from "./src/context/settingcontext";
import HomeScreen from "./src/screens/homescreen";

export default function App() {
  return (
    <SettingsProvider>
      <HomeScreen />
    </SettingsProvider>
  );
}
