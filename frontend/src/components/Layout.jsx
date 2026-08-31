import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

function Layout() {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <main style={{ marginLeft: '240px', flex: 1, minHeight: '100vh', backgroundColor: '#f5f6fa' }}>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;