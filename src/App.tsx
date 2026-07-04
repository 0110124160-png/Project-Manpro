import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  LayoutDashboard,
  FileText,
  Camera,
  Menu,
  X,
  Plus,
  Search,
  Filter,
  Building2,
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  FolderOpen,
  Calendar,
  User,
  MessageSquare,
  Paperclip,
  MapPin,
  Clock,
  Target,
  Users,
  ChevronRight,
  Eye,
  FileImage,
  AlertCircle,
  DollarSign,
} from 'lucide-react';

// Types
type ProjectStatus = 'Berjalan' | 'Selesai' | 'Terlambat';
type ProjectType = 'Jalan' | 'Jembatan' | 'Fasilitas Umum';

interface Project {
  id: number;
  name: string;
  type: ProjectType;
  budget: number;
  progress: number;
  status: ProjectStatus;
  location: string;
  startDate: string;
  targetDate: string;
  projectManager: string;
  description: string;
  progressDetails: string;
}

interface Evaluation {
  id: number;
  projectId: number;
  projectName: string;
  date: string;
  evaluator: string;
  notes: string;
  attachment: string;
  followUpStatus: string;
  fullNotes: string;
}

// Mock Data - 15 Projects
const initialProjects: Project[] = [
  // 5 Jalan
  {
    id: 1,
    name: 'Pelebaran Jalan Protokol Sudirman',
    type: 'Jalan',
    budget: 4500000000,
    progress: 100,
    status: 'Selesai',
    location: 'Kota Bogor',
    startDate: '2025-08-01',
    targetDate: '2026-02-28',
    projectManager: 'Ir. Andi Wijaya',
    description: 'Pelebaran jalan protokol sepanjang 3.5 km dari 2 lajur menjadi 4 lajur untuk mengurangi kepadatan lalu lintas di area pusat kota.',
    progressDetails: 'Fase 1: Pembersihan lahan (100%), Fase 2: Pemadatan tanah (100%), Fase 3: Pengaspalan (100%), Fase 4: Marka jalan (100%)',
  },
  {
    id: 2,
    name: 'Pembangunan Jalan Lingkar Selatan',
    type: 'Jalan',
    budget: 12500000000,
    progress: 65,
    status: 'Berjalan',
    location: 'Kab. Bogor',
    startDate: '2025-10-15',
    targetDate: '2026-10-15',
    projectManager: 'Ir. Bambang Suryadi',
    description: 'Pembangunan jalan lingkar sepanjang 8 km untuk mengurai kemacetan di pusat kota dan memberikan akses alternatif.',
    progressDetails: 'Fase 1: Studi kelayakan (100%), Fase 2: Pembebasan lahan (80%), Fase 3: Konstruksi jalan (45%), Fase 4: Drainase (30%)',
  },
  {
    id: 3,
    name: 'Perbaikan Drainase Jalan Raya Merdeka',
    type: 'Jalan',
    budget: 850000000,
    progress: 100,
    status: 'Selesai',
    location: 'Kota Bogor',
    startDate: '2025-11-01',
    targetDate: '2026-01-31',
    projectManager: 'Ir. Dewi Kartika',
    description: 'Rehabilitasi sistem drainase sepanjang jalan raya Merdeka untuk mengatasi genangan air saat hujan.',
    progressDetails: 'Penggalian saluran (100%), Pemasangan pipa (100%), Pembuatan bak kontrol (100%), Finishing (100%)',
  },
  {
    id: 4,
    name: 'Pengaspalan Jalan Perumahan Cilember',
    type: 'Jalan',
    budget: 1200000000,
    progress: 40,
    status: 'Terlambat',
    location: 'Kec. Cilember',
    startDate: '2026-01-10',
    targetDate: '2026-04-10',
    projectManager: 'Ir. Rudi Hermawan',
    description: 'Pengaspalan jalan perumahan sepanjang 2.5 km untuk meningkatkan aksesibilitas warga.',
    progressDetails: 'Persiapan lahan (100%), Lapisan pondasi (60%), Lapisan aspal (20%), Finishing (0%)',
  },
  {
    id: 5,
    name: 'Pembangunan Jalan Akses Tol Baru',
    type: 'Jalan',
    budget: 8900000000,
    progress: 75,
    status: 'Berjalan',
    location: 'Kab. Sukabumi',
    startDate: '2025-09-01',
    targetDate: '2026-09-01',
    projectManager: 'Ir. Hendra Putra',
    description: 'Pembangunan jalan akses menuju gerbang tol baru sepanjang 4 km.',
    progressDetails: 'Pembebasan lahan (100%), Konstruksi jalan (70%), Jembatan penyeberangan (60%), Rambu lalu lintas (50%)',
  },
  // 5 Jembatan
  {
    id: 6,
    name: 'Pembangunan Jembatan Gantung Ciliwung',
    type: 'Jembatan',
    budget: 15500000000,
    progress: 55,
    status: 'Berjalan',
    location: 'Kab. Bogor',
    startDate: '2025-07-01',
    targetDate: '2026-07-01',
    projectManager: 'Ir. Ahmad Suryadi, M.T.',
    description: 'Pembangunan jembatan gantung dengan bentang 250 meter sebagai ikon baru dan penghubung dua wilayah.',
    progressDetails: 'Pondasi tiang pancang (100%), Tower utama (70%), Kabel utama (40%), Deck jembatan (30%)',
  },
  {
    id: 7,
    name: 'Rehabilitasi Jembatan Lama Sukasari',
    type: 'Jembatan',
    budget: 3200000000,
    progress: 100,
    status: 'Selesai',
    location: 'Kota Bogor',
    startDate: '2025-06-01',
    targetDate: '2025-12-31',
    projectManager: 'Ir. Budi Santoso',
    description: 'Penguatan struktur jembatan lama yang sudah mengalami kerusakan akibat usia dan beban berlebih.',
    progressDetails: 'Pemeriksaan struktur (100%), Penguatan tiang (100%), Penggantian lantai jembatan (100%), Pengecatan (100%)',
  },
  {
    id: 8,
    name: 'Pembangunan Jembatan Penyeberangan Sungai Cisadane',
    type: 'Jembatan',
    budget: 8700000000,
    progress: 30,
    status: 'Terlambat',
    location: 'Kab. Tangerang',
    startDate: '2026-01-15',
    targetDate: '2026-07-15',
    projectManager: 'Ir. Maya Anggraini',
    description: 'Jembatan beton dengan panjang 180 meter untuk menghubungkan dua kecamatan yang terpisah sungai.',
    progressDetails: 'Studi tanah (100%), Pondasi (60%), Pilar jembatan (20%), Lantai jembatan (0%)',
  },
  {
    id: 9,
    name: 'Pembangunan Jembatan Pedestrian Pasar Baru',
    type: 'Jembatan',
    budget: 1800000000,
    progress: 85,
    status: 'Berjalan',
    location: 'Kota Bogor',
    startDate: '2025-12-01',
    targetDate: '2026-04-30',
    projectManager: 'Ir. Fitri Handayani',
    description: 'Jembatan penyeberangan orang dengan lift untuk kemudahan akses pejalan kaki di area pasar.',
    progressDetails: 'Pondasi (100%), Struktur baja (100%), Lantai jembatan (90%), Lift dan eskalator (70%)',
  },
  {
    id: 10,
    name: 'Pembangunan Jembatan Rel Kereta Cipanas',
    type: 'Jembatan',
    budget: 25000000000,
    progress: 20,
    status: 'Terlambat',
    location: 'Kab. Cianjur',
    startDate: '2026-02-01',
    targetDate: '2026-12-01',
    projectManager: 'Ir. Surya Dharma',
    description: 'Jembatan rel kereta api sepanjang 300 meter untuk jalur ganda kereta api.',
    progressDetails: 'Desain engineering (100%), Pembebasan lahan (50%), Pondasi (15%), Struktur atas (0%)',
  },
  // 5 Fasilitas Umum
  {
    id: 11,
    name: 'Revitalisasi RSUD Daerah',
    type: 'Fasilitas Umum',
    budget: 45000000000,
    progress: 45,
    status: 'Berjalan',
    location: 'Kota Bogor',
    startDate: '2025-06-15',
    targetDate: '2027-06-15',
    projectManager: 'Dr. Ir. Agus Prasetyo',
    description: 'Revitalisasi gedung RSUD dengan penambahan 200 tempat tidur dan peralatan medis modern.',
    progressDetails: 'Demolisi (100%), Pondasi baru (100%), Struktur gedung (50%), MEP (35%), Finishing (20%)',
  },
  {
    id: 12,
    name: 'Pembangunan Alun-Alun Kota',
    type: 'Fasilitas Umum',
    budget: 7500000000,
    progress: 100,
    status: 'Selesai',
    location: 'Kota Bogor',
    startDate: '2025-03-01',
    targetDate: '2025-12-31',
    projectManager: 'Ir. Eko Prasetyo',
    description: 'Pembangunan alun-alun kota seluas 2 hektar dengan taman, kolam, dan area pedestrian.',
    progressDetails: 'Lanskaping (100%), Pembuatan danako (100%), Taman (100%), Area parkir (100%), Penerangan (100%)',
  },
  {
    id: 13,
    name: 'Perbaikan Drainase Pasar Tradisional',
    type: 'Fasilitas Umum',
    budget: 650000000,
    progress: 50,
    status: 'Berjalan',
    location: 'Kota Bogor',
    startDate: '2026-02-01',
    targetDate: '2026-05-31',
    projectManager: 'Ir. Nina Sukmawati',
    description: 'Perbaikan sistem drainase pasar tradisional untuk mengatasi bau dan genangan air.',
    progressDetails: 'Penggalian parit (100%), Pemasangan pipa (60%), Pembuatan saluran pembuangan (50%), Finishing (30%)',
  },
  {
    id: 14,
    name: 'Pembangunan Puskesmas Terpadu',
    type: 'Fasilitas Umum',
    budget: 3800000000,
    progress: 60,
    status: 'Berjalan',
    location: 'Kec. Tanah Sereal',
    startDate: '2025-11-15',
    targetDate: '2026-08-15',
    projectManager: 'Ir. Lisa Permata',
    description: 'Pembangunan gedung puskesmas 2 lantai dengan fasilitas rawat inap dan rawat jalan.',
    progressDetails: 'Pondasi (100%), Struktur (80%), Dinding dan atap (60%), MEP (40%), Finishing (30%)',
  },
  {
    id: 15,
    name: 'Renovasi Gedung Dinas Pendidikan',
    type: 'Fasilitas Umum',
    budget: 2100000000,
    progress: 100,
    status: 'Selesai',
    location: 'Kota Bogor',
    startDate: '2025-09-01',
    targetDate: '2026-01-31',
    projectManager: 'Ir. Tono Widodo',
    description: 'Renovasi gedung dinas pendidikan untuk meningkatkan pelayanan publik dan kenyamanan pegawai.',
    progressDetails: 'Demolisi (100%), Struktur (100%), Renovasi interior (100%), MEP (100%), Furniture (100%)',
  },
];

const initialEvaluations: Evaluation[] = [
  {
    id: 1,
    projectId: 6,
    projectName: 'Pembangunan Jembatan Gantung Ciliwung',
    date: '2026-06-15',
    evaluator: 'Ir. Ahmad Suryadi, M.T.',
    notes: 'Kondisi pondasi sudah 70% selesai. Terdapat keterlambatan akibat cuaca buruk.',
    attachment: 'foto_jembatan_01.jpg',
    followUpStatus: 'Dalam Proses',
    fullNotes: 'Evaluasi mingguan proyek jembatan gantung Ciliwung:\n\n1. Kondisi pondasi utama sudah 70% selesai dengan kualitas baik.\n2. Pemasangan tower mengalami keterlambatan 2 minggu akibat cuaca buruk dan angin kencang.\n3. Material kabel utama sudah tiba di lokasi dan siap dipasang.\n4. Koordinasi dengan masyarakat sekitar berjalan lancar.\n5. Perlu penambahan tenaga kerja untuk mengejar target.\n\nSaran: Tingkatkan jumlah pekerja dan lakukan kerja shift untuk mengejar keterlambatan.',
  },
  {
    id: 2,
    projectId: 1,
    projectName: 'Pelebaran Jalan Protokol Sudirman',
    date: '2026-02-20',
    evaluator: 'Ir. Andi Wijaya',
    notes: 'Proyek sudah 100% selesai dan siap serah terima ke Dinas PU.',
    attachment: 'laporan_jalan_sudirman.pdf',
    followUpStatus: 'Selesai',
    fullNotes: 'Laporan evaluasi akhir proyek pelebaran jalan:\n\n1. Konstruksi jalan selesai sesuai spesifikasi.\n2. Marka jalan terpasang dengan baik.\n3. Rambu lalu lintas sudah berfungsi.\n4. Drainase berfungsi optimal saat hujan.\n5. Dokumen as-built drawing sudah lengkap.\n\nRekomendasi: Proyek layak untuk diserahterimakan kepada Dinas PU untuk pemeliharaan.',
  },
  {
    id: 3,
    projectId: 11,
    projectName: 'Revitalisasi RSUD Daerah',
    date: '2026-06-10',
    evaluator: 'Dr. Ir. Agus Prasetyo',
    notes: 'Pekerjaan interior terhambat ketersediaan material. Perlu koordinasi dengan supplier.',
    attachment: 'evaluasi_rsud_06.pdf',
    followUpStatus: 'Memerlukan Tindak Lanjut',
    fullNotes: 'Evaluasi progres revitalisasi RSUD:\n\n1. Struktur gedung baru sudah mencapai lantai 3 dari 5.\n2. Keterlambatan pengiriman material baja dari supplier menghambat 2 minggu.\n3. Instalasi MEP untuk lantai 1 sudah 80% selesai.\n4. Peralatan medis sudah dalam proses pengadaan.\n5. Pelatihan staf medis untuk fasilitas baru akan dimulai bulan depan.\n\nMasalah: Keterlambatan gaji kontraktor sub-ordinat.',
  },
  {
    id: 4,
    projectId: 4,
    projectName: 'Pengaspalan Jalan Perumahan Cilember',
    date: '2026-06-18',
    evaluator: 'Ir. Rudi Hermawan',
    notes: 'Proyek mengalami keterlambatan signifikan. Progres hanya 40% dari target 70%.',
    attachment: 'laporan_terlambat_cilember.pdf',
    followUpStatus: 'Perlu Percepatan',
    fullNotes: 'Evaluasi kritis proyek pengaspalan:\n\n1. Progres aktual 40% vs target 70% - keterlambatan 30%.\n2. Penyebab: Keterlambatan pengiriman aspal dari supplier dan cuaca buruk.\n3. Kondisi lahan sudah siap untuk pengaspalan.\n4. Material pondasi sudah tersedia di lokasi.\n5. Tenaga kerja cukup tetapi perlu tambahan shift malam.\n\nTindakan yang diperlukan:\n- Penambahan shift kerja malam\n- Koordinasi dengan supplier untuk prioritas pengiriman\n- Permintaan penambahan anggaran untuk percepatan',
  },
  {
    id: 5,
    projectId: 14,
    projectName: 'Pembangunan Puskesmas Terpadu',
    date: '2026-06-12',
    evaluator: 'Ir. Lisa Permata',
    notes: 'Progres sesuai jadwal. MEP sudah 40% selesai.',
    attachment: 'foto_puskesmas_06.jpg',
    followUpStatus: 'Dalam Proses',
    fullNotes: 'Evaluasi bulanan puskesmas terpadu:\n\n1. Struktur gedung sesuai jadwal.\n2. Instalasi listrik sudah 50% selesai.\n3. Instalasi air bersih dan kotoran dalam pemasangan.\n4. AC central sudah di-purchase dan dalam pengiriman.\n5. Koordinasi dengan Dinas Kesehatan untuk peralatan sudah berjalan.\n\nCatatan: Perlu perhatian pada timeline pemasangan lift untuk referensi.',
  },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b'];

// Utility Functions
const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const formatShortCurrency = (value: number) => {
  if (value >= 1000000000) {
    return `${(value / 1000000000).toFixed(1)} M`;
  }
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(0)} Jt`;
  }
  return formatCurrency(value);
};

// Components
function KPICard({
  title,
  value,
  icon,
  color,
  bgColor,
  suffix = '',
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  suffix?: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 hover:shadow-md transition-all duration-200 group">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500 font-medium mb-1">{title}</p>
          <p className={`text-2xl md:text-3xl font-bold ${color}`}>
            {value}
            {suffix && <span className="text-lg ml-1">{suffix}</span>}
          </p>
        </div>
        <div className={`p-3 rounded-xl ${bgColor} transition-transform duration-200 group-hover:scale-110`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: ProjectStatus }) {
  const styles = {
    Berjalan: 'bg-blue-100 text-blue-700 border-blue-200',
    Selesai: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    Terlambat: 'bg-amber-100 text-amber-700 border-amber-200',
  };
  const icons = {
    Berjalan: <TrendingUp size={12} className="mr-1" />,
    Selesai: <CheckCircle size={12} className="mr-1" />,
    Terlambat: <AlertTriangle size={12} className="mr-1" />,
  };
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${styles[status]}`}>
      {icons[status]}
      {status}
    </span>
  );
}

function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}) {
  if (!isOpen) return null;
  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  };
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div
        className={`bg-white rounded-2xl shadow-2xl w-full ${sizeClasses[size]} max-h-[90vh] overflow-hidden animate-slideUp`}
      >
        <div className="flex items-center justify-between p-5 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-emerald-50">
          <h3 className="text-lg font-bold text-slate-800">{title}</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 transition-colors group"
          >
            <X size={20} className="text-slate-500 group-hover:text-slate-700" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto max-h-[calc(90vh-80px)]">{children}</div>
      </div>
    </div>
  );
}

function SlideOver({
  isOpen,
  onClose,
  title,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  if (!isOpen) return null;
  return (
    <>
      <div
        className="fixed inset-0 bg-black/30 z-40 lg:bg-black/10 transition-opacity"
        onClick={onClose}
      />
      <div className="fixed inset-y-0 right-0 z-50 w-full sm:max-w-lg bg-white shadow-2xl animate-slideOver">
        <div className="flex items-center justify-between p-5 border-b border-slate-200 bg-gradient-to-r from-blue-600 to-emerald-600">
          <h3 className="text-lg font-bold text-white">{title}</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/20 transition-colors"
          >
            <X size={20} className="text-white" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto h-[calc(100vh-70px)]">{children}</div>
      </div>
    </>
  );
}

// Dashboard Page
function DashboardPage({ projects }: { projects: Project[] }) {
  const kpiData = useMemo(() => {
    const total = projects.length;
    const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0);
    const selesai = projects.filter((p) => p.status === 'Selesai').length;
    const berjalan = projects.filter((p) => p.status === 'Berjalan').length;
    const terlambat = projects.filter((p) => p.status === 'Terlambat').length;
    return { total, totalBudget, selesai, berjalan, terlambat };
  }, [projects]);

  const barData = useMemo(() => {
    const types: ProjectType[] = ['Jalan', 'Jembatan', 'Fasilitas Umum'];
    return types.map((type) => ({
      name: type,
      anggaran: projects.filter((p) => p.type === type).reduce((sum, p) => sum + p.budget, 0) / 1000000000,
    }));
  }, [projects]);

  const pieData = useMemo(() => [
    { name: 'Berjalan', value: kpiData.berjalan, color: '#3b82f6' },
    { name: 'Selesai', value: kpiData.selesai, color: '#10b981' },
    { name: 'Terlambat', value: kpiData.terlambat, color: '#f59e0b' },
  ], [kpiData]);

  const recentActivities = useMemo(() =>
    [...projects]
      .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())
      .slice(0, 6),
    [projects]);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <KPICard
          title="Total Proyek"
          value={kpiData.total}
          icon={<FolderOpen className="text-blue-600" size={24} />}
          color="text-blue-600"
          bgColor="bg-blue-100"
        />
        <KPICard
          title="Total Anggaran"
          value={formatShortCurrency(kpiData.totalBudget)}
          icon={<DollarSign className="text-emerald-600" size={24} />}
          color="text-emerald-600"
          bgColor="bg-emerald-100"
        />
        <KPICard
          title="Proyek Selesai"
          value={kpiData.selesai}
          icon={<CheckCircle className="text-emerald-600" size={24} />}
          color="text-emerald-600"
          bgColor="bg-emerald-100"
        />
        <KPICard
          title="Proyek Berjalan"
          value={kpiData.berjalan}
          icon={<TrendingUp className="text-blue-600" size={24} />}
          color="text-blue-600"
          bgColor="bg-blue-100"
        />
        <KPICard
          title="Proyek Terlambat"
          value={kpiData.terlambat}
          icon={<AlertTriangle className="text-amber-600" size={24} />}
          color="text-amber-600"
          bgColor="bg-amber-100"
          colSpan={2}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <BarChart className="w-5 h-5 text-blue-500" />
            Alokasi Anggaran per Jenis Proyek
          </h3>
          <div className="text-sm text-slate-400 mb-3">Satuan: Miliar Rupiah (IDR)</div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} />
              <YAxis tick={{ fill: '#64748b', fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  background: '#fff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                }}
                formatter={(value: number) => [`${value.toFixed(2)} M`, 'Anggaran']}
              />
              <Bar dataKey="anggaran" fill="#3b82f6" radius={[4, 4, 0, 0]}>
                {barData.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <PieChart className="w-5 h-5 text-emerald-500" />
            Distribusi Status Proyek
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={90}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activities Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
        <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-blue-500" />
          Aktivitas Terbaru
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Nama Proyek</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Jenis</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600 min-w-[180px]">Progres</th>
              </tr>
            </thead>
            <tbody>
              {recentActivities.map((project) => (
                <tr key={project.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4">
                    <p className="text-sm font-medium text-slate-800">{project.name}</p>
                    <p className="text-xs text-slate-400">{project.location}</p>
                  </td>
                  <td className="py-3 px-4 text-sm text-slate-600">{project.type}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={project.status} />
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            project.progress === 100
                              ? 'bg-emerald-500'
                              : project.status === 'Terlambat'
                              ? 'bg-amber-500'
                              : 'bg-blue-500'
                          }`}
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-slate-700 min-w-[45px]">{project.progress}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Project Management Page
function ProjectManagementPage({
  projects,
  setProjects,
}: {
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
}) {
  const [filterType, setFilterType] = useState<ProjectType | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<ProjectStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [newProject, setNewProject] = useState({
    name: '',
    type: 'Jalan' as ProjectType,
    budget: '',
    progress: '',
    status: 'Berjalan' as ProjectStatus,
    location: '',
    startDate: '',
    targetDate: '',
    projectManager: '',
    description: '',
  });

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const typeMatch = filterType === 'all' || p.type === filterType;
      const statusMatch = filterStatus === 'all' || p.status === filterStatus;
      const searchMatch = searchQuery === '' || p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return typeMatch && statusMatch && searchMatch;
    });
  }, [projects, filterType, filterStatus, searchQuery]);

  const handleAddProject = () => {
    if (!newProject.name || !newProject.budget) return;

    const project: Project = {
      id: Math.max(...projects.map((p) => p.id)) + 1,
      name: newProject.name,
      type: newProject.type,
      budget: parseInt(newProject.budget),
      progress: parseInt(newProject.progress) || 0,
      status: newProject.status,
      location: newProject.location || 'Tidak ditentukan',
      startDate: newProject.startDate || new Date().toISOString().split('T')[0],
      targetDate: newProject.targetDate || '2026-12-31',
      projectManager: newProject.projectManager || 'Belum ditentukan',
      description: newProject.description || 'Tidak ada deskripsi.',
      progressDetails: 'Belum ada rincian progres.',
    };

    setProjects([...projects, project]);
    setNewProject({
      name: '',
      type: 'Jalan',
      budget: '',
      progress: '',
      status: 'Berjalan',
      location: '',
      startDate: '',
      targetDate: '',
      projectManager: '',
      description: '',
    });
    setIsAddModalOpen(false);
  };

  const handleRowClick = (project: Project) => {
    setSelectedProject(project);
    setIsDetailOpen(true);
  };

  return (
    <div className="space-y-5">
      {/* Header Controls */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama proyek..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-3 flex-wrap">
            <Filter className="text-slate-400" size={18} />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as ProjectType | 'all')}
              className="px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-600 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Semua Jenis</option>
              <option value="Jalan">Jalan</option>
              <option value="Jembatan">Jembatan</option>
              <option value="Fasilitas Umum">Fasilitas Umum</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as ProjectStatus | 'all')}
              className="px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-600 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Semua Status</option>
              <option value="Berjalan">Berjalan</option>
              <option value="Selesai">Selesai</option>
              <option value="Terlambat">Terlambat</option>
            </select>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all text-sm font-semibold shadow-sm"
            >
              <Plus size={18} />
              Tambah Proyek
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-sm text-slate-500 px-1">
        Menampilkan {filteredProjects.length} dari {projects.length} proyek
      </div>

      {/* Projects Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-slate-50 to-slate-100">
              <tr>
                <th className="text-left py-4 px-5 text-sm font-semibold text-slate-600">ID</th>
                <th className="text-left py-4 px-5 text-sm font-semibold text-slate-600">Nama Proyek</th>
                <th className="text-left py-4 px-5 text-sm font-semibold text-slate-600">Jenis</th>
                <th className="text-left py-4 px-5 text-sm font-semibold text-slate-600">Lokasi</th>
                <th className="text-left py-4 px-5 text-sm font-semibold text-slate-600 whitespace-nowrap">Target Anggaran</th>
                <th className="text-left py-4 px-5 text-sm font-semibold text-slate-600">Progres</th>
                <th className="text-left py-4 px-5 text-sm font-semibold text-slate-600">Status</th>
                <th className="text-left py-4 px-5 text-sm font-semibold text-slate-600">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.map((project) => (
                <tr
                  key={project.id}
                  onClick={() => handleRowClick(project)}
                  className="border-b border-slate-100 hover:bg-blue-50/50 transition-colors cursor-pointer group"
                >
                  <td className="py-4 px-5 text-sm font-mono text-slate-500">PRJ-{project.id.toString().padStart(3, '0')}</td>
                  <td className="py-4 px-5">
                    <p className="text-sm font-medium text-slate-800 group-hover:text-blue-700 transition-colors">{project.name}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{project.projectManager}</p>
                  </td>
                  <td className="py-4 px-5">
                    <span className="px-2.5 py-1 bg-slate-100 rounded-md text-xs font-medium text-slate-600">
                      {project.type}
                    </span>
                  </td>
                  <td className="py-4 px-5 text-sm text-slate-600 flex items-center gap-1">
                    <MapPin size={14} className="text-slate-400" />
                    {project.location}
                  </td>
                  <td className="py-4 px-5 text-sm text-slate-700 font-medium">{formatShortCurrency(project.budget)}</td>
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-3">
                      <div className="w-20 h-2.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            project.progress === 100
                              ? 'bg-emerald-500'
                              : project.status === 'Terlambat'
                              ? 'bg-amber-500'
                              : 'bg-blue-500'
                          }`}
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-slate-700">{project.progress}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-5">
                    <StatusBadge status={project.status} />
                  </td>
                  <td className="py-4 px-5">
                    <button className="p-2 rounded-lg hover:bg-blue-100 text-blue-600 transition-colors">
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredProjects.length === 0 && (
          <div className="p-12 text-center">
            <FolderOpen size={48} className="mx-auto text-slate-300 mb-3" />
            <p className="text-slate-500">Tidak ada proyek yang sesuai dengan filter.</p>
          </div>
        )}
      </div>

      {/* Add Project Modal */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Tambah Proyek Baru" size="lg">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nama Proyek *</label>
            <input
              type="text"
              value={newProject.name}
              onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
              className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Masukkan nama proyek"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Jenis Proyek</label>
              <select
                value={newProject.type}
                onChange={(e) => setNewProject({ ...newProject, type: e.target.value as ProjectType })}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Jalan">Jalan</option>
                <option value="Jembatan">Jembatan</option>
                <option value="Fasilitas Umum">Fasilitas Umum</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Target Anggaran (IDR) *</label>
              <input
                type="number"
                value={newProject.budget}
                onChange={(e) => setNewProject({ ...newProject, budget: e.target.value })}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="500000000"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Progres (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={newProject.progress}
                onChange={(e) => setNewProject({ ...newProject, progress: e.target.value })}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
              <select
                value={newProject.status}
                onChange={(e) => setNewProject({ ...newProject, status: e.target.value as ProjectStatus })}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Berjalan">Berjalan</option>
                <option value="Selesai">Selesai</option>
                <option value="Terlambat">Terlambat</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Lokasi</label>
            <input
              type="text"
              value={newProject.location}
              onChange={(e) => setNewProject({ ...newProject, location: e.target.value })}
              className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Kota/Kecamatan"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal Mulai</label>
              <input
                type="date"
                value={newProject.startDate}
                onChange={(e) => setNewProject({ ...newProject, startDate: e.target.value })}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Target Selesai</label>
              <input
                type="date"
                value={newProject.targetDate}
                onChange={(e) => setNewProject({ ...newProject, targetDate: e.target.value })}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Penanggung Jawab (PM)</label>
            <input
              type="text"
              value={newProject.projectManager}
              onChange={(e) => setNewProject({ ...newProject, projectManager: e.target.value })}
              className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Nama Project Manager"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Deskripsi Proyek</label>
            <textarea
              value={newProject.description}
              onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
              className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[80px]"
              placeholder="Deskripsi singkat proyek..."
            />
          </div>
          <div className="flex gap-3 pt-3">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors font-medium"
            >
              Batal
            </button>
            <button
              onClick={handleAddProject}
              className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all font-semibold shadow-sm"
            >
              Simpan Proyek
            </button>
          </div>
        </div>
      </Modal>

      {/* Project Detail SlideOver */}
      <SlideOver isOpen={isDetailOpen} onClose={() => setIsDetailOpen(false)} title="Detail Proyek">
        {selectedProject && (
          <div className="space-y-6">
            {/* Project Header */}
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-xl ${
                selectedProject.type === 'Jalan' ? 'bg-blue-100' :
                selectedProject.type === 'Jembatan' ? 'bg-emerald-100' : 'bg-amber-100'
              }`}>
                <Building2 size={24} className={
                  selectedProject.type === 'Jalan' ? 'text-blue-600' :
                  selectedProject.type === 'Jembatan' ? 'text-emerald-600' : 'text-amber-600'
                } />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-lg">{selectedProject.name}</h4>
                <p className="text-sm text-slate-500">ID: PRJ-{selectedProject.id.toString().padStart(3, '0')}</p>
              </div>
            </div>

            {/* Status & Progress */}
            <div className="flex items-center gap-4">
              <StatusBadge status={selectedProject.status} />
              <span className="px-2.5 py-1 bg-slate-100 rounded-md text-xs font-medium text-slate-600">
                {selectedProject.type}
              </span>
            </div>

            {/* Progress Bar */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">Progres</span>
                <span className="text-sm font-bold text-slate-800">{selectedProject.progress}%</span>
              </div>
              <div className="h-4 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    selectedProject.progress === 100
                      ? 'bg-gradient-to-r from-emerald-400 to-emerald-600'
                      : selectedProject.status === 'Terlambat'
                      ? 'bg-gradient-to-r from-amber-400 to-amber-600'
                      : 'bg-gradient-to-r from-blue-400 to-blue-600'
                  }`}
                  style={{ width: `${selectedProject.progress}%` }}
                />
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid gap-4">
              <div className="flex items-start gap-3">
                <MapPin className="text-slate-400 flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="text-xs text-slate-400">Lokasi</p>
                  <p className="text-sm font-medium text-slate-700">{selectedProject.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <DollarSign className="text-slate-400 flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="text-xs text-slate-400">Target Anggaran</p>
                  <p className="text-sm font-medium text-slate-700">{formatCurrency(selectedProject.budget)}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="text-slate-400 flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="text-xs text-slate-400">Periode</p>
                  <p className="text-sm font-medium text-slate-700">
                    {selectedProject.startDate} - {selectedProject.targetDate}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <User className="text-slate-400 flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="text-xs text-slate-400">Project Manager</p>
                  <p className="text-sm font-medium text-slate-700">{selectedProject.projectManager}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="pt-4 border-t border-slate-200">
              <h5 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                <FileText size={16} className="text-blue-500" />
                Deskripsi Proyek
              </h5>
              <p className="text-sm text-slate-600 leading-relaxed">{selectedProject.description}</p>
            </div>

            {/* Progress Details */}
            <div className="pt-4 border-t border-slate-200">
              <h5 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                <Target size={16} className="text-emerald-500" />
                Rincian Progres
              </h5>
              <div className="bg-slate-50 rounded-lg p-4 text-sm text-slate-600 whitespace-pre-line">
                {selectedProject.progressDetails}
              </div>
            </div>
          </div>
        )}
      </SlideOver>
    </div>
  );
}

// Documentation Page
function DocumentationPage({
  projects,
  evaluations,
  setEvaluations,
}: {
  projects: Project[];
  evaluations: Evaluation[];
  setEvaluations: React.Dispatch<React.SetStateAction<Evaluation[]>>;
}) {
  const [selectedProject, setSelectedProject] = useState<number>(projects[0]?.id || 0);
  const [newEvaluation, setNewEvaluation] = useState({
    notes: '',
    evaluator: '',
    attachment: '',
    fullNotes: '',
    followUpStatus: 'Dalam Proses',
  });
  const [showForm, setShowForm] = useState(false);
  const [selectedEvaluation, setSelectedEvaluation] = useState<Evaluation | null>(null);
  const [isEvalModalOpen, setIsEvalModalOpen] = useState(false);

  const handleAddEvaluation = () => {
    if (!newEvaluation.notes || !newEvaluation.evaluator) return;

    const project = projects.find((p) => p.id === selectedProject);
    const evaluation: Evaluation = {
      id: Math.max(...evaluations.map((e) => e.id)) + 1,
      projectId: selectedProject,
      projectName: project?.name || '',
      date: new Date().toISOString().split('T')[0],
      notes: newEvaluation.notes,
      evaluator: newEvaluation.evaluator,
      attachment: newEvaluation.attachment || 'dokumen_evaluasi.pdf',
      followUpStatus: newEvaluation.followUpStatus,
      fullNotes: newEvaluation.fullNotes || newEvaluation.notes,
    };

    setEvaluations([evaluation, ...evaluations]);
    setNewEvaluation({
      notes: '',
      evaluator: '',
      attachment: '',
      fullNotes: '',
      followUpStatus: 'Dalam Proses',
    });
    setShowForm(false);
  };

  const handleCardClick = (eval_: Evaluation) => {
    setSelectedEvaluation(eval_);
    setIsEvalModalOpen(true);
  };

  const followUpStyles = {
    'Selesai': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'Dalam Proses': 'bg-blue-100 text-blue-700 border-blue-200',
    'Memerlukan Tindak Lanjut': 'bg-red-100 text-red-700 border-red-200',
    'Perlu Percepatan': 'bg-amber-100 text-amber-700 border-amber-200',
  };

  return (
    <div className="space-y-5">
      {/* Add Evaluation Form */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <button
          onClick={() => setShowForm(!showForm)}
          className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 rounded-lg">
              <Plus className="text-emerald-600" size={20} />
            </div>
            <span className="font-semibold text-slate-800">Tambah Catatan Evaluasi Baru</span>
          </div>
          <ChevronRight className={`text-slate-400 transition-transform duration-200 ${showForm ? 'rotate-90' : ''}`} size={20} />
        </button>

        {showForm && (
          <div className="p-5 pt-0 space-y-4 border-t border-slate-200 animate-fadeIn">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Pilih Proyek</label>
              <select
                value={selectedProject}
                onChange={(e) => setSelectedProject(parseInt(e.target.value))}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nama Evaluator *</label>
                <input
                  type="text"
                  value={newEvaluation.evaluator}
                  onChange={(e) => setNewEvaluation({ ...newEvaluation, evaluator: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Nama lengkap"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Status Tindak Lanjut</label>
                <select
                  value={newEvaluation.followUpStatus}
                  onChange={(e) => setNewEvaluation({ ...newEvaluation, followUpStatus: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Dalam Proses">Dalam Proses</option>
                  <option value="Selesai">Selesai</option>
                  <option value="Memerlukan Tindak Lanjut">Memerlukan Tindak Lanjut</option>
                  <option value="Perlu Percepatan">Perlu Percepatan</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Catatan Singkat *</label>
              <textarea
                value={newEvaluation.notes}
                onChange={(e) => setNewEvaluation({ ...newEvaluation, notes: e.target.value })}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 min-h-[80px]"
                placeholder="Tuliskan catatan evaluasi..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Riwayat Catatan Lengkap</label>
              <textarea
                value={newEvaluation.fullNotes}
                onChange={(e) => setNewEvaluation({ ...newEvaluation, fullNotes: e.target.value })}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 min-h-[100px]"
                placeholder="Riwayat catatan detail..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Lampiran (nama file)</label>
              <input
                type="text"
                value={newEvaluation.attachment}
                onChange={(e) => setNewEvaluation({ ...newEvaluation, attachment: e.target.value })}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="foto_bukti.jpg / laporan.pdf"
              />
            </div>
            <button
              onClick={handleAddEvaluation}
              className="w-full px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-lg hover:from-emerald-700 hover:to-emerald-800 transition-all font-semibold shadow-sm"
            >
              Simpan Evaluasi
            </button>
          </div>
        )}
      </div>

      {/* Evaluations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {evaluations.map((eval_) => (
          <div
            key={eval_.id}
            onClick={() => handleCardClick(eval_)}
            className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 hover:shadow-lg hover:border-blue-200 transition-all cursor-pointer group"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <h4 className="text-sm font-semibold text-slate-800 line-clamp-2 flex-1 pr-2 group-hover:text-blue-700 transition-colors">
                {eval_.projectName}
              </h4>
              <span className="flex-shrink-0 text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded font-mono">
                #{eval_.id}
              </span>
            </div>

            {/* Status Badge */}
            <div className="mb-3">
              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${followUpStyles[eval_.followUpStatus as keyof typeof followUpStyles] || 'bg-slate-100 text-slate-600'}`}>
                {eval_.followUpStatus}
              </span>
            </div>

            {/* Meta Info */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Calendar size={15} className="text-slate-400" />
                <span>{eval_.date}</span>
              </div>

              <div className="flex items-start gap-2">
                <MessageSquare size={15} className="text-slate-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-slate-600 line-clamp-2">{eval_.notes}</p>
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-600">
                <User size={15} className="text-slate-400" />
                <span className="truncate">{eval_.evaluator}</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-blue-600 bg-blue-50 rounded-lg px-3 py-2 group-hover:bg-blue-100 transition-colors">
                <FileImage size={15} className="text-blue-500" />
                <span className="truncate text-xs">{eval_.attachment}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {evaluations.length === 0 && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-12 text-center">
          <Camera size={48} className="mx-auto text-slate-300 mb-3" />
          <p className="text-slate-500">Belum ada dokumentasi evaluasi.</p>
        </div>
      )}

      {/* Evaluation Detail Modal */}
      <Modal isOpen={isEvalModalOpen} onClose={() => setIsEvalModalOpen(false)} title="Detail Evaluasi" size="xl">
        {selectedEvaluation && (
          <div className="space-y-5">
            {/* Project Name */}
            <div className="bg-gradient-to-r from-blue-50 to-emerald-50 rounded-xl p-4">
              <h4 className="font-bold text-slate-800 text-lg">{selectedEvaluation.projectName}</h4>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-sm text-slate-500">ID: #{selectedEvaluation.id}</span>
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${followUpStyles[selectedEvaluation.followUpStatus as keyof typeof followUpStyles]}`}>
                  {selectedEvaluation.followUpStatus}
                </span>
              </div>
            </div>

            {/* Meta */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-blue-500" />
                <div>
                  <p className="text-xs text-slate-400">Tanggal Evaluasi</p>
                  <p className="text-sm font-medium text-slate-700">{selectedEvaluation.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <User size={18} className="text-emerald-500" />
                <div>
                  <p className="text-xs text-slate-400">Evaluator</p>
                  <p className="text-sm font-medium text-slate-700">{selectedEvaluation.evaluator}</p>
                </div>
              </div>
            </div>

            {/* Notes Summary */}
            <div>
              <h5 className="text-sm font-semibold text-slate-700 mb-2">Catatan Ringkas</h5>
              <p className="text-sm text-slate-600 bg-slate-50 rounded-lg p-3">{selectedEvaluation.notes}</p>
            </div>

            {/* Full Notes */}
            <div>
              <h5 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                <FileText size={16} className="text-blue-500" />
                Riwayat Catatan Evaluasi Lengkap
              </h5>
              <div className="bg-slate-50 rounded-lg p-4 text-sm text-slate-600 whitespace-pre-line max-h-60 overflow-y-auto">
                {selectedEvaluation.fullNotes}
              </div>
            </div>

            {/* Attachment */}
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Paperclip className="text-blue-600" size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Lampiran Bukti</p>
                  <p className="text-sm font-medium text-blue-700">{selectedEvaluation.attachment}</p>
                </div>
                <button className="ml-auto px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors flex items-center gap-2">
                  <Eye size={16} />
                  Lihat
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

// Main App Component
function App() {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [evaluations, setEvaluations] = useState<Evaluation[]>(initialEvaluations);

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard Utama',
      shortLabel: 'Dashboard',
      icon: <LayoutDashboard size={20} />,
      color: 'blue',
    },
    {
      id: 'reports',
      label: 'Manajemen Laporan Proyek',
      shortLabel: 'Laporan',
      icon: <FileText size={20} />,
      color: 'emerald',
    },
    {
      id: 'documentation',
      label: 'Dokumentasi & Evaluasi',
      shortLabel: 'Dokumentasi',
      icon: <Camera size={20} />,
      color: 'amber',
    },
  ];

  const renderContent = () => {
    switch (activeMenu) {
      case 'dashboard':
        return <DashboardPage projects={projects} />;
      case 'reports':
        return <ProjectManagementPage projects={projects} setProjects={setProjects} />;
      case 'documentation':
        return (
          <DocumentationPage
            projects={projects}
            evaluations={evaluations}
            setEvaluations={setEvaluations}
          />
        );
      default:
        return <DashboardPage projects={projects} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 text-white shadow-lg flex-shrink-0 sticky top-0 z-40">
        <div className="px-4 md:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-700 transition-colors"
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <div className="p-2 bg-emerald-500/20 rounded-xl">
              <Building2 size={24} className="text-emerald-400" />
            </div>
            <div>
              <h1 className="text-base md:text-lg font-bold tracking-tight">
                Dashboard Evaluasi Kebijakan Daerah
              </h1>
              <p className="text-xs text-slate-300 hidden sm:block">
                Monitoring Proyek Infrastruktur - Dinas PU & Bappeda
              </p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <div className="px-3 py-1.5 bg-white/10 rounded-lg border border-white/20">
              <span className="text-xs text-emerald-300">Status:</span>
              <span className="text-xs text-white font-medium ml-1">Sistem Aktif</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 shadow-xl transform transition-transform duration-300 lg:translate-x-0 lg:static lg:shadow-none ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          style={{ top: '64px' }}
        >
          <nav className="p-4 space-y-1">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-3">
              Menu Utama
            </p>
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveMenu(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-left transition-all duration-200 group ${
                  activeMenu === item.id
                    ? `bg-gradient-to-r ${
                        item.color === 'blue' ? 'from-blue-500 to-blue-600' :
                        item.color === 'emerald' ? 'from-emerald-500 to-emerald-600' :
                        'from-amber-500 to-amber-600'
                      } text-white shadow-lg shadow-${item.color}-500/30`
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                <span className={`transition-transform duration-200 ${activeMenu === item.id ? 'scale-110' : 'group-hover:scale-105'}`}>
                  {item.icon}
                </span>
                <div className="flex-1">
                  <span className="text-sm font-semibold">{item.label}</span>
                </div>
                <ChevronRight
                  size={16}
                  className={`transition-all duration-200 ${
                    activeMenu === item.id ? 'opacity-100 rotate-90' : 'opacity-0 -rotate-90 group-hover:opacity-50'
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Sidebar Footer */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-200 bg-slate-50">
            <div className="flex items-center gap-3">
              <Users className="text-slate-400" size={20} />
              <div>
                <p className="text-xs text-slate-500">Total Proyek Aktif</p>
                <p className="text-lg font-bold text-slate-800">{projects.length} Proyek</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/30 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 pb-24">
          <div className="max-w-7xl mx-auto">
            {/* Page Header */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-1">
                <span className={`${
                  activeMenu === 'dashboard' ? 'text-blue-500' :
                  activeMenu === 'reports' ? 'text-emerald-500' : 'text-amber-500'
                }`}>
                  {menuItems.find((m) => m.id === activeMenu)?.icon}
                </span>
                <span className={`text-sm font-semibold ${
                  activeMenu === 'dashboard' ? 'text-blue-600' :
                  activeMenu === 'reports' ? 'text-emerald-600' : 'text-amber-600'
                }`}>
                  {menuItems.find((m) => m.id === activeMenu)?.label}
                </span>
              </div>
              <div className="h-0.5 w-16 bg-gradient-to-r from-blue-500 via-emerald-500 to-amber-500 rounded-full" />
            </div>

            {/* Page Content */}
            {renderContent()}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-40 shadow-lg">
        <div className="flex">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveMenu(item.id)}
              className={`flex-1 flex flex-col items-center py-3 transition-all ${
                activeMenu === item.id
                  ? `${
                      item.color === 'blue' ? 'text-blue-600 bg-blue-50' :
                      item.color === 'emerald' ? 'text-emerald-600 bg-emerald-50' :
                      'text-amber-600 bg-amber-50'
                    }`
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {item.icon}
              <span className="text-xs mt-1 font-semibold">{item.shortLabel}</span>
            </button>
          ))}
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideOver {
          from { opacity: 0; transform: translateX(100%); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.2s ease-out; }
        .animate-slideUp { animation: slideUp 0.3s ease-out; }
        .animate-slideOver { animation: slideOver 0.3s ease-out; }
      `}</style>
    </div>
  );
}

export default App;
