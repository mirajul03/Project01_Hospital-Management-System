import { adminFetch } from '../lib/api.js';
import React, { useEffect, useMemo, useState } from "react";
import { BadgeIndianRupee, CalendarRange, CheckCircle, Search, UserRoundCheck, Users, XCircle } from "lucide-react";
import { dashboardStyles as s } from "../assets/dummyStyle";

const API_BASE = "http://localhost:9999";
const PATIENT_COUNT_API = `${API_BASE}/api/appointments/patients/count`;

const safeNumber = (value, fallback = 0) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
};

function normalizeDoctor(doc) {
  const id = doc._id || doc.id || String(Math.random()).slice(2);
  const appointments = {
    total: safeNumber(doc.appointments?.total ?? doc.totalAppointments ?? doc.appointmentsTotal),
    completed: safeNumber(doc.appointments?.completed ?? doc.completedAppointments ?? doc.appointmentsCompleted),
    canceled: safeNumber(doc.appointments?.canceled ?? doc.canceledAppointments ?? doc.appointmentsCanceled),
  };

  return {
    id,
    name: doc.name || doc.fullName || `${doc.firstName || ""} ${doc.lastName || ""}`.trim() || "Unknown",
    specialization: doc.specialization || doc.speciality || (Array.isArray(doc.specializations) ? doc.specializations.join(", ") : "") || "General",
    fee: safeNumber(doc.fee ?? doc.fees ?? doc.consultationFee ?? doc.consultation_fee),
    image: doc.imageUrl || doc.image || doc.avatar || `https://i.pravatar.cc/150?u=${id}`,
    appointments,
    earnings: safeNumber(doc.earnings),
    raw: doc,
  };
}

const DashboardPage = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [patientCount, setPatientCount] = useState(null);
  const [patientCountLoading, setPatientCountLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function loadDoctors() {
      setLoading(true);
      setError(null);
      try {
        const response = await adminFetch(`${API_BASE}/api/doctors?limit=200`);
        if (!response.ok) {
          const body = await response.json().catch(() => ({}));
          throw new Error(body?.message || `Failed to fetch doctors (${response.status})`);
        }
        const body = await response.json();
        const list = Array.isArray(body) ? body : body.doctors || body.data || body.items || [];
        if (mounted) setDoctors(list.map(normalizeDoctor));
      } catch (err) {
        if (mounted) {
          setError(err.message || "Failed to load doctors");
          setDoctors([]);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadDoctors();
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    let mounted = true;

    async function loadPatientCount() {
      setPatientCountLoading(true);
      try {
        const response = await adminFetch(PATIENT_COUNT_API);
        const body = response.ok ? await response.json() : {};
        if (mounted) setPatientCount(safeNumber(body?.count ?? body?.totalUsers ?? body?.data));
      } catch {
        if (mounted) setPatientCount(0);
      } finally {
        if (mounted) setPatientCountLoading(false);
      }
    }

    loadPatientCount();
    return () => { mounted = false; };
  }, []);

  const totals = useMemo(() => ({
    totalDoctors: doctors.length,
    totalAppointments: doctors.reduce((sum, doctor) => sum + doctor.appointments.total, 0),
    totalEarnings: doctors.reduce((sum, doctor) => sum + doctor.earnings, 0),
    completed: doctors.reduce((sum, doctor) => sum + doctor.appointments.completed, 0),
    canceled: doctors.reduce((sum, doctor) => sum + doctor.appointments.canceled, 0),
    totalLoginPatients: doctors.reduce((sum, doctor) => sum + safeNumber(doctor.raw?.loginPatientsCount), 0),
  }), [doctors]);

  const filteredDoctors = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return doctors;
    const amount = Number(value);
    return doctors.filter((doctor) => doctor.name.toLowerCase().includes(value)
      || doctor.specialization.toLowerCase().includes(value)
      || doctor.fee.toString().includes(value)
      || (!Number.isNaN(amount) && doctor.fee <= amount));
  }, [doctors, query]);

  const initialCount = 8;
  const visibleDoctors = showAll ? filteredDoctors : filteredDoctors.slice(0, initialCount);

  return (
    <div className={s.pageContainer}>
      <div className={s.maxWidthContainer}>
        <div className={s.headerContainer}>
          <div>
            <h1 className={s.headerTitle}>DASHBOARD</h1>
            <p className={s.headerSubtitle}>Overview of doctors appointments</p>
          </div>
        </div>

        <div className={s.statsGrid}>
          <StatCard icon={<Users className="h-6 w-6" />} label="Total Doctors" value={totals.totalDoctors} />
          <StatCard icon={<UserRoundCheck className="h-6 w-6" />} label="Total Registered Users" value={patientCountLoading ? "Loading..." : (patientCount ?? totals.totalLoginPatients)} />
          <StatCard icon={<CalendarRange className="h-6 w-6" />} label="Total Appointments" value={totals.totalAppointments} />
          <StatCard icon={<BadgeIndianRupee className="h-6 w-6" />} label="Total Earnings" value={`₹ ${totals.totalEarnings.toLocaleString()}`} />
          <StatCard icon={<CheckCircle className="h-6 w-6" />} label="Completed" value={totals.completed} />
          <StatCard icon={<XCircle className="h-6 w-6" />} label="Canceled" value={totals.canceled} />
        </div>

        <div className="mb-6">
          <label className={s.searchLabel} htmlFor="doctor-search">Search Doctor</label>
          <div className={s.searchContainer}>
            <div className={s.searchInputContainer}>
              <input id="doctor-search" value={query} onChange={(event) => setQuery(event.target.value)} className={s.searchInput} placeholder="Search name / specialization / fee" />
              <Search className={s.searchIcon} />
            </div>
            <button type="button" onClick={() => { setQuery(""); setShowAll(false); }} className={`${s.clearButton} ${s.cursorPointer}`}>Clear</button>
          </div>
        </div>

        <div className={s.tableContainer}>
          <div className={s.tableHeader}>
            <h2 className={s.tableTitle}>Doctors</h2>
            <p className={s.tableCount}>{loading ? "Loading..." : `Showing ${visibleDoctors.length} of ${filteredDoctors.length}`}</p>
          </div>
          {error && <div className={s.errorContainer}>Error loading doctors: {error}</div>}
          <div className={s.tableWrapper}>
            <table className={s.table}>
              <thead className={s.tableHead}><tr><th className={s.tableHeaderCell}>Doctor</th><th className={s.tableHeaderCell}>Specialization</th><th className={s.tableHeaderCell}>Fee</th><th className={s.tableHeaderCell}>Appointments</th><th className={s.tableHeaderCell}>Completed</th><th className={s.tableHeaderCell}>Canceled</th><th className={s.tableHeaderCell}>Total Earnings</th></tr></thead>
              <tbody className={s.tableBody}>{visibleDoctors.map((doctor, index) => <DoctorRow key={doctor.id} doctor={doctor} index={index} />)}</tbody>
            </table>
          </div>
          <div className={s.mobileDoctorContainer}><div className={s.mobileDoctorGrid}>{visibleDoctors.map((doctor) => <MobileDoctorCard key={doctor.id} doctor={doctor} />)}</div></div>
          {filteredDoctors.length > initialCount && <div className={s.showMoreContainer}><button type="button" onClick={() => setShowAll((value) => !value)} className={`${s.showMoreButton} ${s.cursorPointer}`}>{showAll ? "Show less" : `Show more (${filteredDoctors.length - initialCount})`}</button></div>}
        </div>
      </div>
    </div>
  );
};

function StatCard({ icon, label, value }) {
  return <div className={s.statCard}><div className={s.statCardContent}><div className={s.statIconContainer}>{icon}</div><div className="flex-1"><div className={s.statLabel}>{label}</div><div className={s.statValue}>{value}</div></div></div></div>;
}

function DoctorRow({ doctor, index }) {
  return <tr className={`${s.tableRow} ${index % 2 === 0 ? s.tableRowEven : s.tableRowOdd}`}><td className={`${s.tableCell} ${s.tableCellFlex}`}><div className={s.verticalLine} /><img src={doctor.image} alt={doctor.name} className={s.doctorImage} /><div><div className={s.doctorName}>{doctor.name}</div><div className={s.doctorId}>ID: {doctor.id}</div></div></td><td className={`${s.tableCell} ${s.doctorSpecialization}`}>{doctor.specialization}</td><td className={`${s.tableCell} ${s.feeText}`}>₹ {doctor.fee}</td><td className={`${s.tableCell} ${s.appointmentsText}`}>{doctor.appointments.total}</td><td className={`${s.tableCell} ${s.completedText}`}>{doctor.appointments.completed}</td><td className={`${s.tableCell} ${s.canceledText}`}>{doctor.appointments.canceled}</td><td className={`${s.tableCell} ${s.earningsText}`}>₹ {doctor.earnings.toLocaleString()}</td></tr>;
}

function MobileDoctorCard({ doctor }) {
  return <div className={s.mobileDoctorCard}><div className={s.mobileDoctorHeader}><div className="flex items-center gap-3"><img src={doctor.image} alt={doctor.name} className={s.mobileDoctorImage} /><div><div className={s.mobileDoctorName}>{doctor.name}</div><div className={s.mobileDoctorSpecialization}>{doctor.specialization}</div></div></div><div className={s.mobileDoctorFee}>₹ {doctor.fee}</div></div><div className={s.mobileStatsGrid}><div><div className={s.mobileStatLabel}>Appts</div><div className={s.mobileStatValue}>{doctor.appointments.total}</div></div><div><div className={s.mobileStatLabel}>Done</div><div className={`${s.mobileStatValue} ${s.textEmerald600}`}>{doctor.appointments.completed}</div></div><div><div className={s.mobileStatLabel}>Cancel</div><div className={`${s.mobileStatValue} ${s.textRose500}`}>{doctor.appointments.canceled}</div></div></div><div className={s.mobileEarningsContainer}><div>Earned</div><div className="font-semibold">₹ {doctor.earnings.toLocaleString()}</div></div></div>;
}

export default DashboardPage;
