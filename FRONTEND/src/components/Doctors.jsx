
import { useEffect, useState } from "react";

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch(
          "http://localhost:9999/api/doctors"
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to fetch doctors");
        }

        setDoctors(data.doctors);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  if (loading) return <p>Loading doctors...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="doctors-container">
      <h2>Our Doctors</h2>

      <div className="doctors-grid">
        {doctors.map((doctor) => (
          <div className="doctor-card" key={doctor._id}>
            {doctor.imageUrl && (
              <img
                src={doctor.imageUrl}
                alt={doctor.name}
                className="doctor-image"
              />
            )}

            <h3>{doctor.name}</h3>
            <p>{doctor.specialization}</p>
            <p>Experience: {doctor.experience}</p>
            <p>Qualification: {doctor.qualifications}</p>
            <p>Consultation Fee: ₹{doctor.fee}</p>

            <button>Book Appointment</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Doctors;
