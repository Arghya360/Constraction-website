import React from 'react';
import Link from 'next/link';
import { COMPANY } from '@/data/company';
import { TopBar } from '@/components/layout/TopBar';
import { Navigation } from '@/components/layout/Navigation';
import { PhoneIcon, ShoppingBasketIcon } from '@/components/ui/Icons';

function BrandLogo({ widgetId }: { widgetId: string }) {
  return (
    <div
      className={`elementor-element elementor-element-${widgetId} elementor-widget__width-auto elementor-widget elementor-widget-mtfe-rebarra-brand`}
      data-id={widgetId}
      data-element_type="widget"
      data-e-type="widget"
      data-widget_type="mtfe-rebarra-brand.default"
    >
      <div className="elementor-widget-container">
        <Link className="gk gk-brand gk-brand--dark-text" href="/" rel="home">
          <img src={COMPANY.logoDark} alt={COMPANY.name} />
        </Link>
      </div>
    </div>
  );
}

function HeaderActions({ widgetId }: { widgetId: string }) {
  return (
    <div
      className={`elementor-element elementor-element-${widgetId} elementor-widget__width-auto elementor-widget elementor-widget-mtfe-rebarra-header-actions`}
      data-id={widgetId}
      data-element_type="widget"
      data-e-type="widget"
      data-widget_type="mtfe-rebarra-header-actions.default"
    >
      <div className="elementor-widget-container">
        <div className="gk gk-hact">
          <a className="gk-hact__phone" href={COMPANY.phoneHref} aria-label={`Call us ${COMPANY.phoneDisplay}`}>
            <span className="gk-hact__icon" aria-hidden="true">
              <PhoneIcon />
            </span>
            <span className="gk-hact__txt">
              <span className="gk-hact__label">Call us</span>
              <strong>{COMPANY.phoneDisplay}</strong>
            </span>
          </a>
          <a className="gk-hact__cart" href={COMPANY.cartHref} aria-label="View cart">
            <ShoppingBasketIcon />
            <span className="gk-hact__count is-empty">0</span>
          </a>
          <a className="gk-btn gk-btn--accent gk-hact__cta" href={COMPANY.quoteHref}>
            <span className="gk-hact__long">Free site survey</span>
            <span className="gk-hact__short">Quote</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  return (
    <header id="masthead" className="site-header header-custom-layout rebarra-header-fade-in rebarra-header-visible">
      <div data-elementor-type="wp-post" data-elementor-id="12352" className="elementor elementor-12352">
        <div
          className="mt_layouts elementor-element elementor-element-cd69801 e-con-full rebarra-hdr-top e-flex e-con e-parent"
          data-id="cd69801"
          data-element_type="container"
          data-e-type="container"
        >
          <TopBar />
        </div>

      {/* Desktop Header */}
      <div
        className="mt_layouts elementor-element elementor-element-4e020e2 e-con-boxed rebarra-hdr elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-parent"
        data-id="4e020e2"
        data-element_type="container"
        data-e-type="container"
      >
        <div className="e-con-inner">
          <div
            className="mt_layouts elementor-element elementor-element-28fb36d e-con-full rebarra-hdr-row e-flex e-con e-child"
            data-id="28fb36d"
            data-element_type="container"
            data-e-type="container"
          >
            <BrandLogo widgetId="4efb68f" />
            <Navigation widgetId="efd19ae" extraClass="rebarra-hdr-nav" />
            <HeaderActions widgetId="3e8e5df" />
          </div>
        </div>
      </div>

      {/* Tablet & Mobile Header */}
      <div
        className="mt_layouts elementor-element elementor-element-21bb00f e-con-boxed rebarra-hdr rebarra-hdr--mobile elementor-hidden-desktop e-flex e-con e-parent"
        data-id="21bb00f"
        data-element_type="container"
        data-e-type="container"
      >
        <div className="e-con-inner">
          <div
            className="mt_layouts elementor-element elementor-element-c46c03c e-con-full rebarra-hdr-row e-flex e-con e-child"
            data-id="c46c03c"
            data-element_type="container"
            data-e-type="container"
          >
            <BrandLogo widgetId="67318b4" />
            <HeaderActions widgetId="0af47f4" />
            <Navigation widgetId="92d549d" />
          </div>
        </div>
      </div>
      </div>
    </header>
  );
}
