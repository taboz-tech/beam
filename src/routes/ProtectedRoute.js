import React, { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Loader from '../components/Loader';
import PropTypes from 'prop-types';

const ProtectedRoute = ({ roles }) => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const userRoles = useSelector((state) => state.auth.role);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
    } else if (roles && roles.length > 0 && !roles.some((role) => userRoles.includes(role))) {
      navigate('/unauthorized', { replace: true });
    }
  }, [isAuthenticated, userRoles, navigate, roles]);

  return isAuthenticated ? <Outlet /> : <Loader />;
};

ProtectedRoute.propTypes = {
  roles: PropTypes.array
};

export default ProtectedRoute;
