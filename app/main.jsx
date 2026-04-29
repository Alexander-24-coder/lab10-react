import React from "react";
import ReactDOM from "react-dom/client";
import {
  RouterProvider,
  createBrowserRouter,
} from "react-router";

import "./app.css";
import Root from "./app/root";
import Home from "./app/home";
import DocsLayout from "./app/DocsLayout";
import DocsWelcome from "./app/welcome";
import PaginaPage from "./app/PaginaPage";
import SectiunePage from "./app/SectiunePage";
import EditarePage from "./app/EditarePage";
import CautaPage from "./app/CautaPage";
import IstoricPage from "./app/IstoricPage";
import NotFound from "./app/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <Home /> },
      { path: "despre", element: <div>Despre</div> },
      { path: "contact", element: <div>Contact</div> },
    ],
  },
  {
    path: "/docs",
    element: <DocsLayout />,
    children: [
      { index: true, element: <DocsWelcome /> },
      { path: ":sectiune", element: <SectiunePage /> },
      {
        path: ":sectiune/:paginaId",
        element: <PaginaPage />,
        children: [
          { path: "comentarii", element: <div>Comentarii</div> },
          { path: "editare", element: <EditarePage /> },
        ],
      },
      { path: "*", element: <NotFound context="docs" /> },
    ],
  },
  { path: "cauta", element: <CautaPage /> },
  { path: "istoric", element: <IstoricPage /> },
  { path: "*", element: <NotFound /> },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);