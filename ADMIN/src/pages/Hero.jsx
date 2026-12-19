import Navbar from "../components/Navbar";
import { heroStyles } from "../assets/dummyStyle";
import logoImage from "../assets/logo.png";

export default function Hero() {
  return (
    <div className={heroStyles.container}>
      <Navbar />
      <main className={heroStyles.mainContainer}>
        <section className={heroStyles.section}>
          <div className={heroStyles.decorativeBg.container}>
            <div className={heroStyles.decorativeBg.blurBackground}><div className={heroStyles.decorativeBg.blurShape} /></div>
            <div className={heroStyles.contentBox}>
              <div className={heroStyles.logoContainer}><img src={logoImage} alt="Omni Care" className={heroStyles.logo} /></div>
              <h1 className={heroStyles.heading}>Welcome to Omni Care Admin</h1>
              <p className={heroStyles.description}>Manage hospital operations, doctors, staff, patient records, and system settings from a centralized control panel.</p>
              <div className={heroStyles.infoCards.container}>
                <div className={heroStyles.infoCards.cards}><h3 className={heroStyles.infoCards.cardTitle}>Secure Access</h3><p className={heroStyles.infoCards.cardText}>Role-based login with protected medical data.</p></div>
                <div className={heroStyles.infoCards.cards}><h3 className={heroStyles.infoCards.cardTitle}>Real-Time Management</h3><p className={heroStyles.infoCards.cardText}>Monitor hospital activity and patient flow.</p></div>
                <div className={heroStyles.infoCards.cards}><h3 className={heroStyles.infoCards.cardTitle}>Medical Dashboard</h3><p className={heroStyles.infoCards.cardText}>Clean, fast, and doctor-friendly interface.</p></div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
