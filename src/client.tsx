import { hydrateRoot } from "react-dom/client";
import { App, type AppData } from "./App.tsx";

declare global {
  interface Window {
    __INITIAL_DATA__: AppData;
  }
}

const data = window.__INITIAL_DATA__;
const root = document.getElementById("root")!;

hydrateRoot(root, <App data={data} />);
