import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

const AppLayout = () => (
  <div className="min-h-screen">
    <Sidebar />
    <div className="md:pl-72">
      <main className="mx-auto max-w-[1600px] p-4 md:p-7">
        <Topbar />
        <Outlet />
      </main>
    </div>
  </div>
);

export default AppLayout;
