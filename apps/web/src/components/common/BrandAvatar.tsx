import React from 'react';

export interface BrandAvatarProps {
  alt?: string;
  sizeClassName?: string;
  pixelSize?: number;
  ringClassName?: string;
  shadowClassName?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  showStatusDot?: boolean;
  statusDotClassName?: string;
  statusDotPulse?: boolean;
  statusDotTitle?: string;
}

interface AvatarUserLike {
  role?: string;
  email?: string;
  displayName?: string;
  firstName?: string;
  lastName?: string;
}

export interface UserAvatarProps {
  user?: AvatarUserLike | null;
  initials?: string;
  sizeClassName?: string;
  pixelSize?: number;
  fallbackClassName?: string;
  showStatusDot?: boolean;
  statusDotClassName?: string;
  statusDotPulse?: boolean;
  statusDotTitle?: string;
}

const OWNER_EMAIL = 'beyankenenisa@gmail.com';

/**
 * Returns true when the given account represents the system owner whose
 * portrait avatar should be rendered in place of generic initials.
 */
export function isOwnerAvatarUser(user?: AvatarUserLike | null): boolean {
  if (!user) return true;
  if (user.role === 'OWNER') return true;
  if (user.email && user.email.toLowerCase() === OWNER_EMAIL) return true;
  return false;
}

/**
 * Renders the circular Kenenisa OS profile avatar with a resilient fallback
 * to `/logo-icon.jpg` and an optional online status indicator dot.
 */
export const BrandAvatar: React.FC<BrandAvatarProps> = ({
  alt = 'KENENISA OS',
  sizeClassName = 'w-10 h-10',
  pixelSize = 40,
  ringClassName = '',
  shadowClassName = 'shadow-sm',
  imgClassName = '',
  loading,
  fetchPriority,
  showStatusDot = false,
  statusDotClassName = 'bottom-0 right-0 w-2.5 h-2.5',
  statusDotPulse = false,
  statusDotTitle,
}) => {
  return (
    <div className={`relative shrink-0 ${sizeClassName}`}>
      <div className={`w-full h-full rounded-full overflow-hidden ${shadowClassName} ${ringClassName}`}>
        <img
          src="/kenenisa-avatar.jpg"
          alt={alt}
          width={pixelSize}
          height={pixelSize}
          loading={loading}
          decoding="async"
          fetchPriority={fetchPriority}
          className={`w-full h-full object-cover aspect-square rounded-full ${imgClassName}`}
          onError={(e) => {
            const target = e.currentTarget as HTMLImageElement;
            if (target.dataset.fallbackApplied) return;
            target.dataset.fallbackApplied = 'true';
            target.src = '/logo-icon.jpg';
          }}
        />
      </div>
      {showStatusDot && (
        <span
          title={statusDotTitle}
          className={`absolute rounded-full bg-emerald-500 ring-2 ring-white ${statusDotPulse ? 'animate-pulse ' : ''}${statusDotClassName}`}
        />
      )}
    </div>
  );
};

/**
 * Renders the owner profile photo for owner accounts and styled initials for
 * secondary RBAC accounts.
 */
export const UserAvatar: React.FC<UserAvatarProps> = ({
  user,
  initials,
  sizeClassName = 'w-8 h-8',
  pixelSize = 32,
  fallbackClassName = 'rounded-full bg-gradient-to-tr from-[#20B5D6] to-[#3B82F6] text-white font-black text-xs flex items-center justify-center shadow-xs',
  showStatusDot = false,
  statusDotClassName = '-bottom-0.5 -right-0.5 w-2.5 h-2.5',
  statusDotPulse = false,
  statusDotTitle,
}) => {
  if (isOwnerAvatarUser(user)) {
    return (
      <BrandAvatar
        alt={user?.displayName || 'Kenenisa Beyan'}
        sizeClassName={sizeClassName}
        pixelSize={pixelSize}
        ringClassName="ring-1 ring-cyan-400/35"
        showStatusDot={showStatusDot}
        statusDotClassName={statusDotClassName}
        statusDotPulse={statusDotPulse}
        statusDotTitle={statusDotTitle}
      />
    );
  }

  const label =
    initials ||
    `${user?.firstName?.[0] || ''}${user?.lastName?.[0] || ''}`.toUpperCase() ||
    (user?.displayName || 'U')[0].toUpperCase();

  return (
    <div className={`relative shrink-0 ${sizeClassName}`}>
      <div className={`w-full h-full ${fallbackClassName}`}>{label}</div>
      {showStatusDot && (
        <span
          title={statusDotTitle}
          className={`absolute rounded-full bg-emerald-500 ring-2 ring-white ${statusDotPulse ? 'animate-pulse ' : ''}${statusDotClassName}`}
        />
      )}
    </div>
  );
};
