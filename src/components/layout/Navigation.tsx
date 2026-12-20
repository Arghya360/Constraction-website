'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MAIN_NAV_ITEMS } from '@/data/navigation';
import { COMPANY } from '@/data/company';
import { NavItem } from '@/types';

interface NavigationProps {
  widgetId: string;
  extraClass?: string;
}

function NavLink({ item, className, isActive }: { item: NavItem; className?: string; isActive?: boolean }) {
  const isInternal = item.href.startsWith('/') || item.href.startsWith('#');
  if (isInternal && item.href !== '#') {
    return (
      <Link href={item.href} className={className} aria-current={isActive ? 'page' : undefined}>
        {item.label}
      </Link>
    );
  }
  return (
    <a href={item.href} className={className} aria-current={isActive ? 'page' : undefined}>
      {item.label}
    </a>
  );
}

export function Navigation({ widgetId, extraClass = '' }: NavigationProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSubmenus, setOpenSubmenus] = useState<Record<string, boolean>>({});
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mobileOpen) {
      document.body.classList.add('mtfe-off-canvas-active');
    } else {
      document.body.classList.remove('mtfe-off-canvas-active');
    }
    return () => {
      document.body.classList.remove('mtfe-off-canvas-active');
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const toggleSubmenu = (id: string) => {
    setOpenSubmenus((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      className={`elementor-element elementor-element-${widgetId} mtfe-nav-align-center ${extraClass} elementor-widget__width-auto mtfe-nav-dropdown-icon-yes mtfe-nav-breakpoint-mobile elementor-widget elementor-widget-mtfe-navigation`}
      data-id={widgetId}
      data-element_type="widget"
      data-e-type="widget"
      data-widget_type="mtfe-navigation.default"
    >
      <div className="elementor-widget-container">
        <div className="mtfe-nav-mobile-burger-wrapper">
          <button
            type="button"
            className={`mtfe-burger-menu mtfe-nav-mobile-burger${mobileOpen ? ' is-active' : ''}`}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            style={{ background: 'transparent', border: 0, padding: 0 }}
          >
            <span className="line" />
            <span className="line" />
            <span className="line" />
          </button>
        </div>

        <div
          ref={panelRef}
          className={`mtfe-off-canvas-panel mtfe-navigation-wrapper mtfe-nav-mobile-toggle-wrapper${mobileOpen ? ' is-active' : ''}`}
          id={`mtfe-nav-${widgetId}`}
        >
          <div className="mtfe-off-canvas-overlay" onClick={() => setMobileOpen(false)} />
          <div className="mtfe-off-canvas-content">
            <div className="mtfe-off-canvas-header">
              <div className="mtfe-off-canvas-logo">
                <Link href="/" onClick={() => setMobileOpen(false)}>
                  <img src={COMPANY.logoLight} alt={COMPANY.name} className="mtfe-logo-img" />
                </Link>
              </div>
              <button
                type="button"
                className="mtfe-off-canvas-close mtfe-nav-mobile-close"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
                style={{ background: 'transparent', border: 0 }}
              >
                <i className="fas fa-times" />
              </button>
            </div>
            <div className="mtfe-off-canvas-body">
              <nav className="main-navigation mtfe-navigation-container">
                <ul className="mtfe-navigation-menu nav-menu sf-menu list-unstyled mb-0">
                  {MAIN_NAV_ITEMS.map((item) => {
                    const hasChildren = Boolean(item.children && item.children.length > 0);
                    const isOpen = Boolean(openSubmenus[item.id]);
                    const isActive = item.href === '/' ? pathname === '/' : item.href !== '#' && pathname.startsWith(item.href);
                    return (
                      <li
                        key={item.id}
                        className={`menu-item ${hasChildren ? 'menu-item-has-children' : ''} ${isActive ? 'current-menu-item current_page_item' : ''} ${isOpen ? 'is-open sfHover' : ''} menu-item-${item.id}`}
                      >
                        <a
                          href={item.href}
                          aria-current={isActive ? 'page' : undefined}
                          onClick={(e) => {
                            if (hasChildren && item.href === '#') {
                              e.preventDefault();
                              toggleSubmenu(item.id);
                            } else {
                              setMobileOpen(false);
                            }
                          }}
                        >
                          {item.label}
                          {hasChildren && (
                            <span
                              className="nav-dropdown-toggle"
                              aria-label="Toggle submenu"
                              role="button"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                toggleSubmenu(item.id);
                              }}
                            >
                              <span className="nav-icon-angle" aria-hidden="true" />
                            </span>
                          )}
                        </a>
                        {hasChildren && (
                          <ul className="sub-menu" style={{ display: isOpen ? 'block' : 'none' }}>
                            {item.children!.map((child) => (
                              <li
                                key={child.id}
                                className={`menu-item ${child.isCurrent ? 'current-menu-item current_page_item' : ''} menu-item-${child.id}`}
                              >
                                <NavLink item={child} />
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
          </div>
        </div>

        <div className="site-navigation">
          <nav id="site-navigation" className="main-navigation">
            <div className="mtfe-nav-overflow-wrapper mtfe-nav-ready">
              <ul className="mtfe-navigation-menu nav-menu sf-menu d-flex list-unstyled mb-0">
                {MAIN_NAV_ITEMS.map((item) => {
                  const hasChildren = Boolean(item.children && item.children.length > 0);
                  const isActive = item.href === '/' ? pathname === '/' : item.href !== '#' && pathname.startsWith(item.href);
                  return (
                    <li
                      key={item.id}
                      className={`menu-item ${hasChildren ? 'menu-item-has-children' : ''} ${isActive ? 'current-menu-item current_page_item current-menu-ancestor current-menu-parent' : ''} menu-item-${item.id}`}
                    >
                      <NavLink item={item} isActive={isActive} />
                      {hasChildren && (
                        <ul className="sub-menu">
                          {item.children!.map((child) => (
                            <li
                              key={child.id}
                              className={`menu-item ${child.isCurrent ? 'current-menu-item current_page_item' : ''} menu-item-${child.id}`}
                            >
                              <NavLink item={child} />
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
