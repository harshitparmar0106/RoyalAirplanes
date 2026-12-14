import { useState } from 'react';
import AdminLogin from './AdminLogin';
import AdminPanel from './AdminPanel';
import Seo from '../components/Seo';

export default function AdminRoute() {
  const [authed, setAuthed] = useState(
    () => sessionStorage.getItem('ra_admin_auth') === 'true',
  );

  const handleLogout = () => {
    sessionStorage.removeItem('ra_admin_auth');
    setAuthed(false);
  };

  if (!authed) {
    return (
      <>
        <Seo title="Admin Login" description="Royal Airplanes admin login." path="/admin" noindex />
        <AdminLogin onLogin={() => setAuthed(true)} />
      </>
    );
  }

  return <AdminPanel onLogout={handleLogout} />;
}
