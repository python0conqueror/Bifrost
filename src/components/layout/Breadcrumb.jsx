import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { ROUTES } from '../../config/routes';

export const Breadcrumb = ({ className = '' }) => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <nav className={`flex items-center gap-2 text-xs text-gray-400 mb-4 ${className}`}>
      <Link to={ROUTES.PUBLIC.LANDING} className="hover:text-white flex items-center gap-1">
        <Home className="w-3.5 h-3.5" />
      </Link>
      {pathnames.map((name, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;
        const formattedName = name.replace(/-/g, ' ');

        return (
          <React.Fragment key={name}>
            <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
            {isLast ? (
              <span className="font-semibold text-gray-200 capitalize">{formattedName}</span>
            ) : (
              <Link to={routeTo} className="hover:text-white capitalize">
                {formattedName}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;
