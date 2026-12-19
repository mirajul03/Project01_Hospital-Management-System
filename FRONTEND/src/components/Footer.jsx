import React from 'react'
import { footerStyles } from '../assets/dummyStyles';
import logo from '../assets/logo.png';
import { Activity, ArrowRight, Mail, MapPin, Phone, Send, Stethoscope } from 'lucide-react';

const InstagramIcon = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
        <circle cx="18" cy="6" r="1.2" fill="currentColor" />
    </svg>
);

const FacebookIcon = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
        <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" />
    </svg>
);

const TwitterIcon = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
        <path d="M22 5.9a8 8 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.4 8.4 0 0 1-2.7 1 4.2 4.2 0 0 0-7.2 3.8 11.9 11.9 0 0 1-8.6-4.4 4.2 4.2 0 0 0 1.3 5.6 4.2 4.2 0 0 1-1.9-.5v.1a4.2 4.2 0 0 0 3.4 4.1 4.2 4.2 0 0 1-1.9.1 4.2 4.2 0 0 0 3.9 2.9A8.4 8.4 0 0 1 2.5 19a11.8 11.8 0 0 0 18.2-10c0-.2 0-.4-.1-.5A8.4 8.4 0 0 0 22 5.9Z" />
    </svg>
);

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: "Home", href: "/" },
        { name: "Doctors", href: "/doctors" },
        { name: "Services", href: "/services" },
        { name: "Contact", href: "/contact" },
        { name: "Appointments", href: "/appointments" },
    ];

    const services = [
        { name: "Blood Pressure Check", href: "/services" },
        { name: "Blood Sugar Test", href: "/services" },
        { name: "Full Blood Count", href: "/services" },
        { name: "X-Ray Scan", href: "/services" },
        { name: "Blood Sugar Test", href: "/services" },
    ];

    const socialLinks = [
        {
            Icon: FacebookIcon,
            color: footerStyles.facebookColor,
            name: "Facebook",
            href: "https://www.facebook.com/",
        },
        {
            Icon: TwitterIcon,
            color: footerStyles.twitterColor,
            name: "Twitter",
            href: "https://twitter.com/",
        },
        {
            Icon: InstagramIcon,
            color: footerStyles.instagramColor,
            name: "Instagram",
            href: "https://www.instagram.com/",
        },
    ];

    return (
        <footer className={footerStyles.footerContainer}>
            <div className={footerStyles.floatingIcon1}>
                <Stethoscope className={footerStyles.stethoscopeIcon} />
            </div>
            <div className={footerStyles.floatingIcon2} style={{
                animationDelay: "3s"
            }}>
                <Activity className={footerStyles.activityIcon} />
            </div>

            <div className={footerStyles.mainContent}>
                <div className={footerStyles.gridContainer}>
                    <div className={footerStyles.companySection}>
                        <div className={footerStyles.logoContainer}>
                            <div className={footerStyles.logoWrapper}>
                                <div className={footerStyles.logoImageContainer}>
                                    <img src={logo}
                                        alt="logo"
                                        className={footerStyles.logoImage}
                                    />
                                </div>
                            </div>

                            <div>
                                <h2 className={footerStyles.companyName}>
                                    Omni Care
                                </h2>
                                <p className={footerStyles.companyTagline}>
                                    Solution of your health.
                                </p>
                            </div>
                        </div>

                        <p className={footerStyles.companyDescription}>
                            Your trusted partner in healthcare innovation.
                            We're committed to providing excptional medical care with cutting-edge technology
                            and compassionate services in affordable fee.
                        </p>

                        <div className={footerStyles.contactContainer}>
                            <div className={footerStyles.contactItem}>
                                <div className={footerStyles.contactIcon}>
                                    <Phone className={footerStyles.contactIcon} />
                                </div>
                                <span className={footerStyles.contactText}> +91 9087654321 </span>
                            </div>

                            <div className={footerStyles.contactItem}>
                                <div className={footerStyles.contactIcon}>
                                    <Mail className={footerStyles.contactIcon} />
                                </div>
                                <span className={footerStyles.contactText}> hepl@onmicare.co.in </span>
                            </div>

                            <div className={footerStyles.contactItem}>
                                <div className={footerStyles.contactIcon}>
                                    <MapPin className={footerStyles.contactIcon} />
                                </div>
                                <span className={footerStyles.contactText}> Kolkata, WB , India</span>
                            </div>
                        </div>
                    </div>

                    {/* quick links  */}

                    <div className={footerStyles.linksSection}>
                        <h3 className={footerStyles.sectionTitle}>
                            Quick Links
                        </h3>
                        <ul className={footerStyles.linksList}>
                            {quickLinks.map((link, index) => (
                                <li key={link.name} className={footerStyles.linkItem}>
                                    <a href={link.href}
                                        className={footerStyles.quickLinks}
                                        style={{
                                            animationDelay: `${index * 60}ms`,
                                        }}>

                                        <div className={footerStyles.quickLinkIconWrapper}>
                                            <ArrowRight className={footerStyles.quickLinkIcon} />
                                        </div>
                                        <span> {link.name} </span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className={footerStyles.linksSection}>
                        <h3 className={footerStyles.sectionTitle}> Our services </h3>
                        <ul className={footerStyles.linksList}>
                            {services.map((service, index) => (
                                <li key={`${service.name}-${index}`}>
                                    <a
                                        href={service.href} className={footerStyles.serviceLink}>
                                        <div className={footerStyles.serviceIcon}> </div>
                                        <span> {service.name} </span>

                                    </a>
                                </li>
                            ))}

                        </ul>
                    </div>

                    {/* Newsletter & Social */}
                    <div className={footerStyles.newsletterSection}>
                        <h3 className={footerStyles.newsletterTitle}>Stay Connected</h3>
                        <p className={footerStyles.newsletterDescription}>
                            Subscribe for health tips, medical updates, and wellness insights delivered
                            to your inbox.
                        </p>

                        {/* Newsletter form */}
                        <div className={footerStyles.newsletterForm}>
                            <div className={footerStyles.newsletterInputRow}>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    aria-label="Email address for newsletter"
                                    className={footerStyles.newsletterEmailInput}
                                />
                                <button type="button" className={footerStyles.newsletterSubmitButton}>
                                    <Send className={footerStyles.mobileButtonIcon} />
                                    Subscribe
                                </button>
                            </div>

                            {/* Social icons */}
                            <div className={footerStyles.socialContainer}>
                                {socialLinks.map(({ Icon, color, name, href }, index) => (
                                    <a
                                        key={name}
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={name}
                                        title={name}
                                        className={footerStyles.socialLink}
                                        style={{ animationDelay: `${index * 120}ms` }}
                                    >
                                        <div className={footerStyles.socialIconBackground} />
                                        <Icon className={`${footerStyles.socialIcon} ${color}`} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className={footerStyles.bottomSection} >
                    <div className={footerStyles.copyright}>
                        <span>&copy; {currentYear} Omni Care </span>
                    </div>

                    <div className={footerStyles.designerText}>
                        <span> Designed by </span>
                        <h4>
                        Us with love
                        </h4>
                    </div>
                </div>
            </div>

            <style> {footerStyles.animationStyles} </style>
        </footer>
    );
};

export default Footer;
