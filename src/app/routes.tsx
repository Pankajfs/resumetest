import { createBrowserRouter } from "react-router";
import Root from "./components/Root";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Sessions from "./pages/Sessions";
import SessionDetail from "./pages/SessionDetail";
import Billing from "./pages/Billing";
import Wallet from "./pages/Wallet";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";
import LoginNew from "./pages/LoginNew";
import Register from "./pages/Register";
import Pricing from "./pages/Pricing";
import Landing from "./pages/Landing";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Landing },
      { path: "loginNew", Component: LoginNew },
      { path: "register", Component: Register },
      { path: "pricing", Component: Pricing },
      { path: "dashboard", Component: Dashboard },
      { path: "upload", Component: Upload },
      { path: "sessions", Component: Sessions },
      { path: "sessions/:sessionId", Component: SessionDetail },
      { path: "billing", Component: Billing },
      { path: "wallet", Component: Wallet },
      { path: "profile", Component: Profile },
      { path: "admin", Component: AdminDashboard },
    ],
  },
]);
