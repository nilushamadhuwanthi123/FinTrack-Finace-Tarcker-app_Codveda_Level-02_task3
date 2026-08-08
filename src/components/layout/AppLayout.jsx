import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import Navbar, { BottomTabBar } from './Navbar.jsx';
import ToastContainer from '../common/Toast.jsx';

export default function AppLayout() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 min-w-0">
        <Navbar />
        <main className="px-4 sm:px-6 lg:px-10 py-6 lg:py-8 max-w-6xl mx-auto pb-24 lg:pb-8">
          <Outlet />
        </main>
      </div>
      <BottomTabBar />
      <ToastContainer />
    </div>
  );
}
