import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";

function StudentLayout({ children }) {

  return (

    <div className="flex min-h-screen bg-slate-100">

      {/* Sidebar */}

      <Sidebar />

      {/* Main Area */}

      <div className="flex-1">

        <Topbar />

        <div className="p-8">

          {children}

        </div>

      </div>

    </div>

  );

}

export default StudentLayout;