import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '@/pages/auth/LoginPage';
import ProtectedRoute from './ProtectedRoute';
import Register from '@/pages/auth/RegisterPage';
import TablePage from '@/pages/table/TablePage';
import TableIdPage from '@/pages/table/TableIdPage';
import { routes } from './route';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={routes.login} element={<LoginPage />} />
        <Route path={routes.register} element={<Register />} />
        <Route
          path={routes.table}
          element={
            <ProtectedRoute>
              <TablePage />
            </ProtectedRoute>
          }
        />
        <Route
          path={routes.tableById}
          element={
            <ProtectedRoute>
              <TableIdPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to={routes.login} replace />} />
      </Routes>
    </BrowserRouter>
  );
}
