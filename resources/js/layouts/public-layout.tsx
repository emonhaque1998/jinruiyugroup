import { Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    BookOpen,
    ChevronDown,
    Mail,
    MapPin,
    Menu,
    Phone,
    X,
} from 'lucide-react';
import type { CSSProperties } from 'react';
import { useState } from 'react';
import PageLoadingOverlay from '@/components/page-loading-overlay';
import { usePublicContent } from '@/hooks/use-public-content';

const navigation = [
    { labelKey: 'nav_services', href: '/services' },
    { labelKey: 'nav_products', href: '/products' },
    { labelKey: 'nav_sustainability', href: '/sustainability' },
    { labelKey: 'nav_about', href: '/about-us' },
    { labelKey: 'nav_contact', anchor: 'contact' },
];

type FooterNavigationItem = {
    label: string;
    labelKey?: string;
    href: string;
    section?: string;
};

const footerProductLinks: FooterNavigationItem[] = [
    { label: 'Services', labelKey: 'nav_services', href: '/services' },
    {
        label: 'Collections',
        labelKey: 'footer_collections',
        href: '/',
        section: 'collections',
    },
    { label: 'Products', labelKey: 'nav_products', href: '/products' },
    { label: 'Catalogs', labelKey: 'nav_catalogs', href: '/catalogs' },
];

const footerCompanyLinks: FooterNavigationItem[] = [
    { label: 'Home', labelKey: 'footer_home', href: '/' },
    {
        label: 'Sustainability',
        labelKey: 'nav_sustainability',
        href: '/sustainability',
    },
    { label: 'About Us', labelKey: 'nav_about', href: '/about-us' },
    {
        label: 'Contact',
        labelKey: 'nav_contact',
        href: '/',
        section: 'contact',
    },
];

type PublicThemeStyle = CSSProperties & {
    '--site-background': string;
    '--site-surface': string;
    '--site-text': string;
    '--site-heading': string;
    '--site-primary': string;
    '--site-primary-dark': string;
    '--site-primary-foreground': string;
    '--site-accent': string;
    '--site-border': string;
};

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [menuOpen, setMenuOpen] = useState(false);
    const { text, image, companyInfo } = usePublicContent();
    const themeStyle: PublicThemeStyle = {
        '--site-background': text('theme_background'),
        '--site-surface': text('theme_surface'),
        '--site-text': text('theme_text'),
        '--site-heading': text('theme_heading'),
        '--site-primary': text('theme_primary'),
        '--site-primary-dark': text('theme_primary_dark'),
        '--site-primary-foreground': text('theme_primary_foreground'),
        '--site-accent': text('theme_accent'),
        '--site-border': text('theme_border'),
    };
    const pageUrl = usePage().url.split(/[?#]/)[0];
    const isHome = pageUrl === '/';
    const isProduct = pageUrl === '/products';
    const isServices = pageUrl === '/services';
    const isSustainability = pageUrl === '/sustainability';
    const isAboutUs = pageUrl === '/about-us';
    const isCatalogs = pageUrl === '/catalogs';

    function scrollToSection(section: string) {
        document
            .getElementById(section)
            ?.scrollIntoView({ behavior: 'smooth' });
    }

    function scrollToContact() {
        scrollToSection('contact');
    }

    function renderFooterLink(item: FooterNavigationItem) {
        const label = item.labelKey ? text(item.labelKey) : item.label;
        const className =
            'text-sm leading-6 text-white/75 transition-colors hover:text-white';
        const section = item.section;

        if (section) {
            if (isHome) {
                return (
                    <a
                        href="/"
                        onClick={(event) => {
                            event.preventDefault();
                            scrollToSection(section);
                        }}
                        className={className}
                    >
                        {label}
                    </a>
                );
            }

            return (
                <Link
                    href={item.href}
                    onSuccess={() => scrollToSection(section)}
                    className={className}
                >
                    {label}
                </Link>
            );
        }

        return (
            <Link href={item.href} className={className}>
                {label}
            </Link>
        );
    }

    function renderNavigationLink(
        item: (typeof navigation)[number],
        mobile = false,
    ) {
        const label = text(item.labelKey);
        const className = mobile
            ? 'block border-b border-[#eeede7] py-3 text-sm font-semibold text-[#39483f] last:border-0'
            : `text-[13px] font-semibold transition-colors hover:text-[#173c2e] ${
                  item.href &&
                  ((item.href === '/services' && isServices) ||
                      (item.href === '/products' && isProduct) ||
                      (item.href === '/sustainability' && isSustainability) ||
                      (item.href === '/about-us' && isAboutUs))
                      ? 'text-[#173c2e]'
                      : 'text-[#626c65]'
              }`;
        const closeMenu = () => setMenuOpen(false);

        if (item.href === '/products') {
            const productClassName = mobile
                ? 'block border-b border-[#eeede7] py-3 text-sm font-semibold text-[#39483f]'
                : `inline-flex items-center gap-1 text-[13px] font-semibold transition-colors hover:text-[#173c2e] ${
                      isProduct || isCatalogs
                          ? 'text-[#173c2e]'
                          : 'text-[#626c65]'
                  }`;

            if (mobile) {
                return (
                    <div key={item.labelKey}>
                        <Link
                            href="/products"
                            onClick={closeMenu}
                            aria-current={isProduct ? 'page' : undefined}
                            className={productClassName}
                        >
                            {label}
                        </Link>
                        <Link
                            href="/catalogs"
                            onClick={closeMenu}
                            aria-current={isCatalogs ? 'page' : undefined}
                            className="block border-b border-[#eeede7] py-2 pl-4 text-xs font-semibold text-[#626c65] transition-colors hover:text-[#173c2e]"
                        >
                            {text('nav_catalogs')}
                        </Link>
                    </div>
                );
            }

            return (
                <div key={item.labelKey} className="group relative">
                    <Link
                        href="/products"
                        aria-current={isProduct ? 'page' : undefined}
                        className={productClassName}
                    >
                        {label}
                        <ChevronDown size={14} aria-hidden="true" />
                    </Link>
                    <div className="invisible absolute top-full left-0 z-50 min-w-40 pt-2 opacity-0 transition duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                        <div className="rounded-xl border border-[#e7e6df] bg-[#faf9f5] p-2 shadow-lg">
                            <Link
                                href="/catalogs"
                                aria-current={isCatalogs ? 'page' : undefined}
                                className="block rounded-lg px-4 py-2.5 text-sm font-semibold text-[#39483f] transition-colors hover:bg-[#eeede7] hover:text-[#173c2e]"
                            >
                                {text('nav_catalogs')}
                            </Link>
                        </div>
                    </div>
                </div>
            );
        }

        if (item.href) {
            return (
                <Link
                    key={item.labelKey}
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={
                        (item.href === '/services' && isServices) ||
                        (item.href === '/products' && isProduct) ||
                        (item.href === '/sustainability' && isSustainability) ||
                        (item.href === '/about-us' && isAboutUs)
                            ? 'page'
                            : undefined
                    }
                    className={className}
                >
                    {label}
                </Link>
            );
        }

        if (item.anchor === 'contact') {
            if (isHome) {
                return (
                    <a
                        key={item.labelKey}
                        href="/"
                        onClick={(event) => {
                            event.preventDefault();
                            closeMenu();
                            scrollToContact();
                        }}
                        className={className}
                    >
                        {label}
                    </a>
                );
            }

            return (
                <Link
                    key={item.labelKey}
                    href="/"
                    onClick={closeMenu}
                    onSuccess={scrollToContact}
                    className={className}
                >
                    {label}
                </Link>
            );
        }

        const isLocalAnchor = isHome || (isProduct && item.anchor === 'about');
        const href = isLocalAnchor ? `#${item.anchor}` : `/#${item.anchor}`;

        if (isLocalAnchor) {
            return (
                <a
                    key={item.labelKey}
                    href={href}
                    onClick={closeMenu}
                    className={className}
                >
                    {label}
                </a>
            );
        }

        return (
            <Link
                key={item.labelKey}
                href={href}
                onClick={closeMenu}
                className={className}
            >
                {label}
            </Link>
        );
    }

    return (
        <div
            id="top"
            style={themeStyle}
            className="marketing-site min-h-screen bg-[#faf9f5] font-marketing text-[#202923] antialiased"
        >
            <PageLoadingOverlay />
            <header className="sticky top-0 z-50 border-b border-[#e7e6df] bg-[#faf9f5]/95 backdrop-blur-md">
                <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
                    <Link
                        href="/"
                        aria-label={`${companyInfo.name} home`}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-center gap-3"
                    >
                        <img
                            src={image('site_logo') ?? '/storage/logo.svg'}
                            alt=""
                            aria-hidden="true"
                            className="h-11 w-11 object-contain transition-transform group-hover:rotate-[-8deg]"
                        />
                        <span className="flex flex-col leading-none">
                            <span className="font-display text-xl font-semibold tracking-wide text-[#173c2e]">
                                {companyInfo.name}
                            </span>
                            <span className="mt-1 text-[9px] font-bold tracking-[0.24em] text-[#82877f]">
                                {text('brand_tagline')}
                            </span>
                        </span>
                    </Link>

                    <nav
                        aria-label="Main navigation"
                        className="hidden items-center gap-8 lg:flex"
                    >
                        {navigation.map((item) => renderNavigationLink(item))}
                    </nav>

                    <div className="flex items-center gap-3">
                        <Link
                            href="/request-a-quote"
                            className="hidden items-center gap-2 rounded-full bg-[#173c2e] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-[#245944] sm:inline-flex"
                        >
                            {text('header_quote')} <ArrowUpRight size={15} />
                        </Link>
                        <button
                            type="button"
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#deded5] text-[#173c2e] lg:hidden"
                            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={menuOpen}
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            {menuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
                {menuOpen && (
                    <nav
                        aria-label="Mobile navigation"
                        className="border-t border-[#e7e6df] bg-[#faf9f5] px-5 py-3 lg:hidden"
                    >
                        {navigation.map((item) =>
                            renderNavigationLink(item, true),
                        )}
                        <Link
                            href="/request-a-quote"
                            onClick={() => setMenuOpen(false)}
                            className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#173c2e] px-5 py-3 text-xs font-bold text-white sm:hidden"
                        >
                            {text('header_quote')} <ArrowUpRight size={15} />
                        </Link>
                    </nav>
                )}
            </header>

            {children}

            <footer className="bg-[#122f25] text-white">
                <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
                    <div className="flex flex-col gap-5 border-b border-white/15 pb-8 md:flex-row md:items-center md:justify-between">
                        <div>
                            <p className="text-[10px] font-bold tracking-[0.2em] text-[#d9b78c] uppercase">
                                {companyInfo.name}
                            </p>
                            <h2 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                                {text('footer_heading')}
                            </h2>
                        </div>
                        <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                            <Link
                                href="/catalogs"
                                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-white/10 sm:text-sm"
                            >
                                <BookOpen size={16} aria-hidden="true" />
                                {text('footer_catalogs_link')}
                            </Link>
                            <Link
                                href="/request-a-quote"
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-xs font-bold text-[#173c2e] transition-colors hover:bg-[#ffdec0] sm:text-sm"
                            >
                                {text('header_quote')}
                                <ArrowRight size={16} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
                        <div className="flex flex-col gap-4 lg:col-span-4">
                            <Link
                                href="/"
                                className="flex items-center gap-3 self-start"
                                aria-label={`${companyInfo.name} home`}
                            >
                                <img
                                    src={
                                        image('site_logo') ??
                                        '/storage/logo.svg'
                                    }
                                    alt=""
                                    aria-hidden="true"
                                    className="h-11 w-11 object-contain"
                                />
                                <span>
                                    <span className="block font-display text-lg font-semibold tracking-wide">
                                        {companyInfo.name}
                                    </span>
                                    <span className="mt-1 block text-[9px] font-semibold tracking-[0.2em] text-white/55">
                                        {text('brand_tagline')}
                                    </span>
                                </span>
                            </Link>
                            <p className="max-w-sm text-sm leading-6 text-white/75">
                                {text('footer_description')}
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 lg:col-span-3">
                            <h3 className="text-xs font-bold tracking-[0.16em] text-[#d9b78c] uppercase">
                                {text('footer_products_heading')}
                            </h3>
                            <nav
                                aria-label="Footer products and solutions"
                                className="flex flex-col items-start gap-1"
                            >
                                {footerProductLinks.map((item) => (
                                    <div key={item.label}>
                                        {renderFooterLink(item)}
                                    </div>
                                ))}
                            </nav>
                        </div>

                        <div className="flex flex-col gap-3 lg:col-span-2">
                            <h3 className="text-xs font-bold tracking-[0.16em] text-[#d9b78c] uppercase">
                                {text('footer_company_heading')}
                            </h3>
                            <nav
                                aria-label="Footer company pages"
                                className="flex flex-col items-start gap-1"
                            >
                                {footerCompanyLinks.map((item) => (
                                    <div key={item.label}>
                                        {renderFooterLink(item)}
                                    </div>
                                ))}
                            </nav>
                        </div>

                        <div className="flex flex-col gap-3 lg:col-span-3">
                            <h3 className="text-xs font-bold tracking-[0.16em] text-[#d9b78c] uppercase">
                                {text('footer_contact_heading')}
                            </h3>
                            <div className="flex flex-col gap-3 text-sm leading-6 text-white/75">
                                <a
                                    href={companyInfo.phoneHref}
                                    className="inline-flex items-center gap-2 transition-colors hover:text-white"
                                >
                                    <Phone
                                        size={16}
                                        className="shrink-0 text-[#d9b78c]"
                                        aria-hidden="true"
                                    />
                                    <span>{companyInfo.phone}</span>
                                </a>
                                <a
                                    href={companyInfo.emailHref}
                                    className="inline-flex items-center gap-2 break-all transition-colors hover:text-white"
                                >
                                    <Mail
                                        size={16}
                                        className="shrink-0 text-[#d9b78c]"
                                        aria-hidden="true"
                                    />
                                    <span>{companyInfo.email}</span>
                                </a>
                                <div className="flex items-start gap-2">
                                    <MapPin
                                        size={16}
                                        className="mt-1 shrink-0 text-[#d9b78c]"
                                        aria-hidden="true"
                                    />
                                    <span>{companyInfo.address}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col items-center justify-between gap-3 text-center text-[10px] text-white/55 sm:flex-row sm:text-left">
                        <span>
                            © {new Date().getFullYear()} {companyInfo.name}.{' '}
                            {text('footer_copyright_suffix')}
                        </span>
                        <span>{text('footer_tagline')}</span>
                        {isHome ? (
                            <a
                                href="/"
                                onClick={(event) => {
                                    event.preventDefault();
                                    scrollToSection('top');
                                }}
                                className="inline-flex items-center gap-1 font-semibold text-white/75 transition-colors hover:text-white"
                            >
                                {text('footer_back_to_top')}{' '}
                                <ArrowUpRight size={13} />
                            </a>
                        ) : (
                            <Link
                                href="/"
                                onSuccess={() => scrollToSection('top')}
                                className="inline-flex items-center gap-1 font-semibold text-white/75 transition-colors hover:text-white"
                            >
                                {text('footer_back_to_top')}{' '}
                                <ArrowUpRight size={13} />
                            </Link>
                        )}
                    </div>
                </div>
            </footer>
        </div>
    );
}
