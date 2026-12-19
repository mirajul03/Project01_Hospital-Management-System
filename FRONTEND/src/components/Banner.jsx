import React from 'react'
import { bannerStyles } from '../assets/dummyStyles'
import {
    Clock,
    Ribbon,
    ShieldUser,
    Star,
    Stethoscope,
    User,
    CalendarDays,
    Phone,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import banner from "../assets/BannerImg.png";


export const Banner = () => {
    const navigate = useNavigate();
    return (
        <div>
            <div className={bannerStyles.bannerContainer}>
                <div className={bannerStyles.mainContainer}>
                    <div className={bannerStyles.borderOutline}>
                        <div className={bannerStyles.outerAnimatedBand}>
                            <div className={bannerStyles.innerWhiteBorder}>
                            </div>

                            <div className={bannerStyles.contentContainer}>
                                <div className={bannerStyles.flexContainer}>
                                    <div className={bannerStyles.leftContent}>
                                        <div className={bannerStyles.headerBadgeContainer}>
                                            <div className={bannerStyles.stethoscopeContainer}>
                                                <div className={bannerStyles.stethoscopeInner}>
                                                    <Stethoscope className={bannerStyles.stethoscopeIcon} />
                                                </div>
                                            </div>

                                            <div className={bannerStyles.titleContainer}>
                                                <h1 className={bannerStyles.titleContainer}>
                                                    Omni
                                                    <span className={bannerStyles.titleGradient}> Care+</span>
                                                </h1>

                                                {/* star  */}
                                                <div className={bannerStyles.starsContainer}>
                                                    <div className={bannerStyles.starsInner}>
                                                        {[1, 2, 3, 4, 5,].map((star) => (
                                                            <Star className={bannerStyles.starIcon} key={star} />
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>


                                        {/* taggline  */}
                                        <p className={bannerStyles.tagline}>
                                            Premium Care
                                            <span className={`block ${bannerStyles.taglineHighlight}`}>
                                                of Your Health
                                            </span>
                                        </p>
                                        <div className={bannerStyles.featuresGrid}>
                                            <div className={`${bannerStyles.featureItem} ${bannerStyles.featureBorderGreen}`}>
                                                <Ribbon className={bannerStyles.featureIcon} />
                                                <span className={bannerStyles.featureText}>
                                                    Certified Specialists.
                                                </span>
                                            </div>

                                            <div className={`${bannerStyles.featureItem} ${bannerStyles.featureBorderBlue}`}>
                                                <Clock className={bannerStyles.featureIcon} />
                                                <span className={bannerStyles.featureText}>
                                                    24/7 Availability
                                                </span>
                                            </div>

                                            <div className={`${bannerStyles.featureItem} ${bannerStyles.featureBorderEmerald}`}>
                                                <ShieldUser className={bannerStyles.featureIcon} />
                                                <span className={bannerStyles.featureText}>
                                                    Safe & Secure
                                                </span>
                                            </div>

                                            <div className={`${bannerStyles.featureItem} ${bannerStyles.featureBorderPurple}`}>
                                                <User className={bannerStyles.featureIcon} />
                                                <span className={bannerStyles.featureText}>
                                                    100+ DOctor present here
                                                </span>
                                            </div>
                                        </div>

                                        <div className={bannerStyles.ctaButtonsContainer}>
                                            <button onClick={() => navigate("/doctors")}
                                                className={bannerStyles.bookButton}
                                            >
                                                <div className={bannerStyles.bookButtonOverlay}></div>
                                                <div className={bannerStyles.bookButtonContent}>
                                                    <CalendarDays className={bannerStyles.bookButtonIcon} />
                                                    <span> Book your appointment </span>
                                                </div>

                                            </button>

                                            <button onClick={() => {
                                                (window.location.href = "Tel: 8099261254")
                                            }}
                                                className={bannerStyles.emergencyButton}
                                            >
                                                <div className={bannerStyles.emergencyButtonContent}>
                                                    <Phone className={bannerStyles.emergencyButtonIcon} />
                                                    <span> Emergency Call </span>
                                                </div>
                                            </button>
                                        </div>
                                    </div>

                                    <div className={bannerStyles.rightImageSection}>
                                        <div className={bannerStyles.imageContainer}>
                                            <div className={bannerStyles.imageFrame}>
                                                <img src={banner} alt="banner"
                                                    className={bannerStyles.image}
                                                />
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
