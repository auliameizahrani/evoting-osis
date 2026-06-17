// src/data/students.js
export const europeanNames = [
  "Oliver Smith", "Emma Watson", "Liam Dubois", "Sophia Martinez", "Noah Müller",
  "Mia Bianchi", "Lucas Lefebvre", "Amelia Novak", "Ethan Hansen", "Ava Anderson",
  "Mason Fischer", "Harper Gallagher", "Logan O'Connor", "Ella Peters", "Alexander Rossi",
  "Aria Lindqvist", "James Campbell", "Evelyn Nowak", "Elijah De Jong", "Abigail Morozov",
  "Benjamin Silva", "Avery Murphy", "Lucas Jensen", "Scarlett Davies", "Henry Taylor",
  "Chloe Wilson", "Sebastian Thomas", "Victoria Roberts", "Jack Evans", "Madison Johnson",
  "Owen Jones", "Luna Robinson", "Samuel Wright", "Grace Thompson", "Matthew Walker",
  "Chloe Ryan", "David Green", "Zoey Edwards", "Joseph Hill", "Penelope Flores",
  "Jackson Baker", "Lily Adams", "Levi Nelson", "Beatrice Carter", "Daniel Mitchell",
  "Aurora Perez", "William Roberts", "Alice Turner", "Michael Phillips", "Charlotte Campbell"
];

export const studentsData = Array.from({ length: 50 }, (_, index) => {
  const id = index + 1;
  const nomorUrut = String(id).padStart(2, '0');
  const nisn = `0026${String(id).padStart(6, '0')}`;
  
  return {
    nisn: nisn,
    password: `siswa${nomorUrut}`,
    nama: europeanNames[index] || `Student ${id}`,
    kelas: `${10 + (id % 3)} International RPL ${1 + (id % 2)}`,
    sudahMemilih: false
  };
});

export const kandidatData = [
  { 
    id: 1, 
    nama: "Arkan & Bella", 
    foto: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=400&fit=crop", // Foto Paslon 1
    visi: "Mewujudkan OSIS yang aktif, kreatif, dan berbasis teknologi masa kini." 
  },
  { 
    id: 2, 
    nama: "Candra & Dewa", 
    foto: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=400&fit=crop", // Foto Paslon 2
    visi: "Menciptakan lingkungan sekolah yang inklusif, disiplin, dan peduli lingkungan." 
  }
];