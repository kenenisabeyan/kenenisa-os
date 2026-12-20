import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect } from 'vitest';
import { BrandAvatar, UserAvatar, isOwnerAvatarUser } from './BrandAvatar.js';

describe('BrandAvatar and UserAvatar', () => {
  it('identifies owner accounts reliably', () => {
    expect(isOwnerAvatarUser(undefined)).toBe(true);
    expect(isOwnerAvatarUser({ role: 'OWNER', email: 'other@example.com' })).toBe(true);
    expect(isOwnerAvatarUser({ role: 'ADMIN', email: 'BeyaNKenenisa@gmail.com' })).toBe(true);
    expect(isOwnerAvatarUser({ role: 'ADMIN', email: 'admin@example.com' })).toBe(false);
    expect(isOwnerAvatarUser({ role: 'USER', email: 'member@example.com' })).toBe(false);
  });

  it('renders circular Kenenisa avatar markup with status indicator when enabled', () => {
    const html = renderToStaticMarkup(
      React.createElement(BrandAvatar, { showStatusDot: true, statusDotTitle: 'Online' }),
    );
    expect(html).toContain('src="/kenenisa-avatar.jpg"');
    expect(html).toContain('alt="KENENISA OS"');
    expect(html).toContain('rounded-full');
    expect(html).toContain('bg-emerald-500');
  });

  it('renders avatar photo for owner user and initials for non-owner users', () => {
    const ownerHtml = renderToStaticMarkup(
      React.createElement(UserAvatar, {
        user: { role: 'OWNER', email: 'beyankenenisa@gmail.com', displayName: 'Kenenisa Beyan' },
      }),
    );
    expect(ownerHtml).toContain('src="/kenenisa-avatar.jpg"');

    const memberHtml = renderToStaticMarkup(
      React.createElement(UserAvatar, {
        user: { role: 'USER', email: 'ada@example.com', displayName: 'Ada Lovelace', firstName: 'Ada', lastName: 'Lovelace' },
      }),
    );
    expect(memberHtml).not.toContain('/kenenisa-avatar.jpg');
    expect(memberHtml).toContain('AL');
  });
});
