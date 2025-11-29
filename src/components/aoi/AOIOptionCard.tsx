import React from 'react';

interface AOIOptionCardProps {
  title: string;
  subtitle?: string;
  onClick?: () => void;
  'aria-label'?: string;
  role?: string;
}

export const AOIOptionCard: React.FC<AOIOptionCardProps> = ({
  title,
  subtitle,
  onClick,
  'aria-label': ariaLabel,
  role,
}) => {
  return (
    <div
      className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex flex-col gap-1 focus:outline-none focus:ring-2 focus:ring-orange-500"
      onClick={onClick}
      role={role || 'button'}
      aria-label={ariaLabel || title}
      tabIndex={0}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <h3 className="text-gray-900 font-medium text-sm">{title}</h3>
      {subtitle && <p className="text-gray-500 text-xs">{subtitle}</p>}
    </div>
  );
};
