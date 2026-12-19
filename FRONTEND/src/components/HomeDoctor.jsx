import React, { useEffect, useState } from 'react';
import { homeDoctorsStyles, iconSize } from '../assets/dummyStyles';
import { ChevronRight, Medal, MousePointer2Off } from 'lucide-react';
import { Link } from 'react-router-dom';

const getDoctorList = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.doctors)) return payload.doctors;
  return [];
};

const HomeDoctor = ({ previewCount = 6 }) => {
  const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:9999").replace(/\/$/, "");
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  //to fatch doctors from the server 
  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`${API_BASE}/api/doctors`);
        const json = await res.json().catch(() => null);

        if (!res.ok) {
          const msg =
            (json && json.message) || `Failed to load doctors (${res.status})`;
          if (!mounted) return;
          setError(msg);
          setDoctors([]);
          setLoading(false);
          return;
        }
        const normalized = getDoctorList(json).map((d) => {
          const id = d._id || d.id;
          const image =
            d.imageUrl || d.image || d.imageSmall || d.imageSrc || "";
          return {
            id,
            name: d.name || "Unknown",
            specialization: d.specialization || "",
            image,
            experience:
              d.experience || d.experience === 0 ? String(d.experience) : "",
            fee: d.fee ?? d.fees ?? d.price ?? 0,
            available: true,
            raw: d,
          };
        });

        if (!mounted) return;
        setDoctors(normalized);
      }
      catch (err) {
        if (!mounted) return;
        console.error("load doctors error:", err);
        setError(`Could not reach the backend at ${API_BASE}. Start the backend with npm start.`);
        setDoctors([]);
      }
      finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [API_BASE]);

  const preview = doctors.slice(0, Math.min(previewCount, 6));


  return (
    <section className={homeDoctorsStyles.section}>
      <div className={homeDoctorsStyles.container}>
        <div className={homeDoctorsStyles.header}>
          <h1 className={homeDoctorsStyles.title}>
            Our {" "}
            <span className={homeDoctorsStyles.titleSpan}> Doctors </span>
          </h1>
          <p className={homeDoctorsStyles.subtitle}>
            Book your appointment quickly with our verified specialiests.
          </p>
        </div>


        {/* error / retry */}
        {error ? (
          <div className={homeDoctorsStyles.errorContainer}>
            <div className={homeDoctorsStyles.errorText}>{error}</div>
            <button
              onClick={() => {
                setLoading(true);
                setError("");
                (async () => {
                  try {
                    const res = await fetch(`${API_BASE}/api/doctors`);
                    const json = await res.json().catch(() => null);
                    if (!res.ok) {
                      throw new Error(json?.message || `Failed to load doctors (${res.status})`);
                    }
                    const normalized = getDoctorList(json).map((d) => {
                        const id = d._id || d.id;
                        const image = d.imageUrl || d.image || "";
                        return {
                          id,
                          name: d.name || "Unknown",
                          specialization: d.specialization || "",
                          image,
                          experience: d.experience ?? "",
                          fee: d.fee ?? d.fees ?? d.price ?? 0,
                          available: true,
                          raw: d,
                        };
                      });
                    setDoctors(normalized);
                    setError("");
                  } catch (err) {
                    console.error(err);
                    setError(`Could not reach the backend at ${API_BASE}. Start the backend with npm start.`);
                    setDoctors([]);
                  } finally {
                    setLoading(false);
                  }
                })();
              }} doctors
              className={homeDoctorsStyles.retryButton}
            >
              Retry
            </button>
          </div>
        ) : null}

        {loading ? (
          <div className={homeDoctorsStyles.skeletonGrid}>
            {Array.from({ length: Math.min(previewCount, 6) }).map((_, i) => (
              <div key={i} className={homeDoctorsStyles.skeletonCard}>
                <div className={homeDoctorsStyles.skeletonImage}></div>
                <div className={homeDoctorsStyles.skeletonText1}></div>
                <div className={homeDoctorsStyles.skeletonText2}></div>
                <div className=" flex-gap-2 mt-auto">
                  <div className={homeDoctorsStyles.skeletonButton}> </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className={homeDoctorsStyles.doctorsGrid}>
            {preview.map((doctor) => (
              <article key={doctor.id || doctor.name} className={homeDoctorsStyles.article}>
                {doctor.available ? (
                  <Link to={`/doctors/${doctor.id}`}
                    state={{ doctor: doctor.raw || doctor }}>
                    <div className={homeDoctorsStyles.imageContainerAvailable}>

                      <img
                        src={doctor.image || "/doctor-placeholder.svg"}
                        alt={doctor.name}
                        loading="lazy"
                        className={homeDoctorsStyles.image}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/doctor-placeholder.svg";
                        }}
                      />


                    </div>
                  </Link>
                ) : (
                  <div className={homeDoctorsStyles.imageContainerUnavailable}>

                    <img
                      src={doctor.image || "/doctor-placeholder.svg"}
                      alt={doctor.name}
                      loading="lazy"
                      className={homeDoctorsStyles.image}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/doctor-placeholder.svg";
                      }}
                    />
                    <div className={homeDoctorsStyles.unavailableBadge}>
                      Not available RN.
                    </div>
                  </div>
                )}

                {/* body  */}

                <div className={homeDoctorsStyles.cardBody}>
                  <h3 className={homeDoctorsStyles.doctorName} id={`doctor-${doctor.id}-name`}>
                    {doctor.name}
                  </h3>
                  <p className={homeDoctorsStyles.specialization}>
                    {doctor.specialization || "Specialist"}
                  </p>
                  <div className={homeDoctorsStyles.experienceContainer}>
                    <div className={homeDoctorsStyles.experienceBadge}>
                      <Medal className={`${iconSize.small} h-4`} />
                      <span> {doctor.experience || "—"} years of experience </span>
                    </div>
                  </div>

                  <p className={homeDoctorsStyles.specialization}>
                    Consultation fee: ₹{doctor.fee}
                  </p>

                  <div className={homeDoctorsStyles.buttonContainer}>
                    <div className="w-full">
                      {doctor.available ? (
                        <Link to={`/doctors/${doctor.id}`} state={{
                          doctor: doctor.raw || doctor
                        }} className={homeDoctorsStyles.buttonAvailable}>
                          <ChevronRight className=" w-5 h-5" />
                          Book Now
                        </Link>
                      ) : (
                        <button disabled className={homeDoctorsStyles.buttonUnavailable}>
                          < MousePointer2Off className="w-5 h-5" />
                          Not Available
                        </button>
                      )}
                    </div>
                  </div>

                </div>

              </article>
            ))}
            </div>
            {!error && doctors.length > 0 && (
              <div className="mt-9 flex justify-center">
                <Link
                  to="/doctors#doctor-directory"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-emerald-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                >
                  View all doctors
                  <ChevronRight className="h-5 w-5" />
                </Link>
              </div>
            )}
          </>
        )}

      </div>
    </section>
  )
}

export default HomeDoctor;
