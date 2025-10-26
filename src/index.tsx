// // import React from "react";
// // import ReactDOM from "react-dom/client";
// // import { RouterProvider } from "react-router-dom";
// // import { router } from "../routes";

// // ReactDOM.createRoot(document.getElementById("root")!).render(
// //   <React.StrictMode>
// //     <RouterProvider router={router} />
// //   </React.StrictMode>
// // );
// import React from "react";
// import { createRoot } from "react-dom/client";
// import { RouterProvider } from "react-router-dom";
// import { router } from "./routes"; // make sure this path is correct
// import "./index.css";

// // Optional: API base URL for your backend
// export const API_BASE_URL = "http://127.0.0.1:8000/candidates";

// const container = document.getElementById("root");

// if (!container) {
//   throw new Error("Root container not found");
// }

// const root = createRoot(container);

// root.render(
//   <React.StrictMode>
//     <RouterProvider router={router} />
//   </React.StrictMode>
// );

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Assuming Tailwind CSS is imported here
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);