import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router";
import Layout from "./Layout/Layout.jsx";
import Home from "./components/Home.jsx";
import Docs from "./components/Docs/Docs.jsx";
import {
  Installation,
  Component1,
  Component2,
  Component3,
  Animation1,
  Background1
} from "./components/Docs/routes";


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="docs" element={<Docs />}>
        <Route index element={<Installation />} />
        <Route path="getting-started">
          <Route path="installation" element={<Installation />} />
        </Route>
        <Route path="components">
          <Route index element={<Component1 />} />
          <Route path="component-1" element={<Component1 />} />
          <Route path="component-2" element={<Component2 />} />
          <Route path="component-3" element={<Component3 />} />
        </Route>
        <Route path="animations">
          <Route path="animation-1" element={<Animation1 />} />
        </Route>
        <Route path="backgrounds">
          <Route path="background-1" element={<Background1 />} />
        </Route>
      </Route>
    </Route>
  )
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
