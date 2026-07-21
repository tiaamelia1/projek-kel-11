import { supabase } from "../lib/supabaseClient";

function handleSupabaseError(error) {
  console.log("========== ERROR ==========");
  console.log("code:", error.code);
  console.log("message:", error.message);
  console.log("details:", error.details);
  console.log("hint:", error.hint);
  console.log(error);

  throw error;
}

/* =========================
   AUTH / LOGIN / REGISTER
========================= */

export async function registerUser({ email, password, fullName, phone }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        phone,
      },
    },
  });

  if (error) handleSupabaseError(error);
  return data;
}

export async function loginUser({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) handleSupabaseError(error);
  return data;
}

export async function logoutUser() {
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error("Logout error:", error);
    throw new Error(error.message);
  }
}
export async function getCurrentUser() {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    return null;
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    console.error("Get user error:", error);
    return null;
  }

  return user;
}

export async function getMyProfile() {
  const user = await getCurrentUser();

  if (!user) return null;

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) handleSupabaseError(error);

  return data;
}

/* =========================
   GAMBAR KAMAR
========================= */
export function getRoomImageUrl(filePath) {
  if (!filePath) return "";

  if (filePath.startsWith("http")) {
    return filePath;
  }

  const { data } = supabase.storage.from("room-images").getPublicUrl(filePath);

  return data?.publicUrl || "";
}

export async function uploadRoomImage(file) {
  if (!file) return null;

  const fileExt = file.name.split(".").pop();
  const fileName = `${Date.now()}-${Math.random()
    .toString(36)
    .substring(2)}.${fileExt}`;

  const filePath = `rooms/${fileName}`;

  const { error } = await supabase.storage
    .from("room-images")
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (error) handleSupabaseError(error);

  return filePath;
}

/* =========================
   KAMAR / ROOMS
========================= */

export async function getAllRooms() {
  const { data, error } = await supabase
    .from("rooms")
    .select("*")
    .order("room_number", { ascending: true });

  if (error) handleSupabaseError(error);

  return data || [];
}

export async function getAvailableRooms() {
  const { data, error } = await supabase
    .from("rooms")
    .select(
      `
      id,
      room_number,
      room_type,
      price,
      facilities,
      status,
      image_url,
    `,
    )
    .order("room_number", { ascending: true });

  if (error) handleSupabaseError(error);

  return data || [];
}

export async function getRoomById(roomId) {
  const { data, error } = await supabase
    .from("rooms")
    .select("*")
    .eq("id", roomId)
    .single();

  if (error) handleSupabaseError(error);

  return data;
}

export async function uploadRoomImages(files = []) {
  const uploadedPaths = [];

  for (const file of files) {
    if (file) {
      const path = await uploadRoomImage(file);
      uploadedPaths.push(path);
    } else {
      uploadedPaths.push(null);
    }
  }

  return uploadedPaths;
}

export async function createRoom(roomData, imageFiles = []) {
  const [image1, image2, image3] = await uploadRoomImages(imageFiles);

  const { data, error } = await supabase
    .from("rooms")
    .insert({
      room_number: roomData.room_number,
      room_type: roomData.room_type,
      price: Number(roomData.price),
      facilities: roomData.facilities,
      status: roomData.status,
      image_url: image1,
      image_url_2: image2,
      image_url_3: image3,
    })
    .select()
    .single();

  if (error) handleSupabaseError(error);

  return data;
}

export async function updateRoom(roomId, roomData, imageFiles = []) {
  let image1 = roomData.image_url || null;
  let image2 = roomData.image_url_2 || null;
  let image3 = roomData.image_url_3 || null;

  if (imageFiles[0]) image1 = await uploadRoomImage(imageFiles[0]);
  if (imageFiles[1]) image2 = await uploadRoomImage(imageFiles[1]);
  if (imageFiles[2]) image3 = await uploadRoomImage(imageFiles[2]);

  const { data, error } = await supabase
    .from("rooms")
    .update({
      room_number: roomData.room_number,
      room_type: roomData.room_type,
      price: Number(roomData.price),
      facilities: roomData.facilities,
      status: roomData.status,
      image_url: image1,
      image_url_2: image2,
      image_url_3: image3,
    })
    .eq("id", roomId)
    .select()
    .single();

  if (error) handleSupabaseError(error);

  return data;
}

export async function deleteRoom(roomId) {
  // 1. Lepaskan penghuni dari kamar
  const { error: profileError } = await supabase
    .from("profiles")
    .update({
      room_id: null,
    })
    .eq("room_id", roomId);

  if (profileError) throw profileError;

  // 2. Hapus kamar
  const { error } = await supabase.from("rooms").delete().eq("id", roomId);

  if (error) throw error;
}

/* =========================
   BOOKING KAMAR
========================= */

export async function bookRoom(roomId) {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error("Silakan login terlebih dahulu untuk memesan kamar.");
  }

  const { data, error } = await supabase
    .from("bookings")
    .insert({
      user_id: user.id,
      room_id: roomId,
      status: "pending_payment",
    })
    .select()
    .single();

  if (error) handleSupabaseError(error);

  return data;
}

export async function getMyBookings() {
  const user = await getCurrentUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from("bookings")
    .select("*, rooms(*)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) handleSupabaseError(error);

  return data || [];
}

export async function getAllBookings() {
  const { data, error } = await supabase
    .from("bookings")
    .select("*, profiles(full_name, phone), rooms(*)")
    .order("created_at", { ascending: false });

  if (error) handleSupabaseError(error);

  return data || [];
}

/* =========================
   BUKTI PEMBAYARAN
========================= */

export function getPaymentProofUrl(proofPath) {
  if (!proofPath) return null;

  const { data } = supabase.storage
    .from("payment-proofs")
    .getPublicUrl(proofPath);

  return data.publicUrl;
}

export async function uploadPaymentFile(file) {
  if (!file) return null;

  const user = await getCurrentUser();

  if (!user) {
    throw new Error("User belum login.");
  }

  const fileExt = file.name.split(".").pop();
  const fileName = `${Date.now()}-${Math.random()
    .toString(36)
    .substring(2)}.${fileExt}`;

  const filePath = `${user.id}/${fileName}`;

  const { error } = await supabase.storage
    .from("payment-proofs")
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (error) handleSupabaseError(error);

  return filePath;
}

export async function uploadPaymentProof({ bookingId, amount, file }) {
  const profile = await getMyProfile();

  if (!profile) {
    throw new Error("Profil akun tidak ditemukan.");
  }

  if (profile.role === "pemilik") {
    throw new Error("Admin tidak boleh upload bukti pembayaran.");
  }

  if (profile.role !== "calon_penghuni") {
    throw new Error("Hanya calon penghuni yang bisa upload bukti pembayaran.");
  }

  const user = await getCurrentUser();

  if (!user) {
    throw new Error("User belum login.");
  }

  const proofPath = file ? await uploadPaymentFile(file) : null;

  const { data, error } = await supabase
    .from("payments")
    .insert({
      booking_id: bookingId,
      user_id: user.id,
      amount: Number(amount),
      proof_url: proofPath,
      status: "pending",
    })
    .select()
    .single();

  if (error) handleSupabaseError(error);

  return data;
}

export async function getMyPayments() {
  const user = await getCurrentUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from("payments")
    .select("*, bookings(*, rooms(*))")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) handleSupabaseError(error);

  return data || [];
}

/* =========================
   ADMIN / PEMBAYARAN MASUK
========================= */

export async function getAllPayments() {
  const { data, error } = await supabase
    .from("payments")
    .select(
      `
      *,
      profiles(full_name, phone),
      bookings(
        id,
        status,
        room_id,
        rooms(room_number, room_type, price)
      )
    `,
    )
    .order("created_at", { ascending: false });

  if (error) handleSupabaseError(error);

  return data || [];
}

export async function approvePayment(paymentId) {
  const { error } = await supabase.rpc("approve_payment", {
    p_payment_id: paymentId,
  });

  if (error) handleSupabaseError(error);
}

export async function rejectPayment(paymentId, note = "Pembayaran ditolak") {
  const { error } = await supabase.rpc("reject_payment", {
    p_payment_id: paymentId,
    p_note: note,
  });

  if (error) handleSupabaseError(error);
}

/* =========================
   LAPORAN KERUSAKAN
========================= */

export function getDamagePhotoUrl(photoPath) {
  if (!photoPath) return null;

  const { data } = supabase.storage
    .from("damage-photos")
    .getPublicUrl(photoPath);

  return data.publicUrl;
}

export async function uploadDamagePhoto(file) {
  if (!file) return null;

  const user = await getCurrentUser();

  if (!user) {
    throw new Error("User belum login.");
  }

  const fileExt = file.name.split(".").pop();
  const fileName = `${Date.now()}-${Math.random()
    .toString(36)
    .substring(2)}.${fileExt}`;

  const filePath = `${user.id}/${fileName}`;

  const { error } = await supabase.storage
    .from("damage-photos")
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (error) handleSupabaseError(error);

  return filePath;
}

export async function createDamageReport({
  roomId,
  category,
  description,
  file,
}) {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error("User belum login.");
  }

  const photoPath = file ? await uploadDamagePhoto(file) : null;

  const { data, error } = await supabase
    .from("damage_reports")
    .insert({
      user_id: user.id,
      room_id: roomId,
      category,
      description,
      photo_url: photoPath,
      status: "dikirim",
    })
    .select()
    .single();

  if (error) handleSupabaseError(error);

  return data;
}

export async function getMyDamageReports() {
  const user = await getCurrentUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from("damage_reports")
    .select("*, rooms(room_number, room_type)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) handleSupabaseError(error);

  return data || [];
}

export async function getDamageReports() {
  const { data, error } = await supabase
    .from("damage_reports")
    .select(
      `
      *,
      profiles(full_name, phone),
      rooms(room_number, room_type)
    `,
    )
    .order("created_at", { ascending: false });

  if (error) handleSupabaseError(error);

  return data || [];
}

export async function updateDamageReportStatus(reportId, status) {
  const { data, error } = await supabase
    .from("damage_reports")
    .update({
      status,
      updated_at: new Date().toISOString(),
    })
    .eq("id", reportId)
    .select()
    .single();

  if (error) handleSupabaseError(error);

  return data;
}

/* =========================
   PENGHUNI
========================= */

export async function getAllResidents() {
  const { data, error } = await supabase
    .from("profiles")
    .select("*, rooms(room_number, room_type)")
    .in("role", ["guest", "penghuni_kos"])
    .order("created_at", { ascending: false });

  if (error) handleSupabaseError(error);

  return data || [];
}

export async function updateResident(profileId, residentData) {
  const { data, error } = await supabase
    .from("profiles")
    .update({
      full_name: residentData.full_name,
      phone: residentData.phone,
      role: residentData.role,
      room_id: residentData.room_id || null,
    })
    .eq("id", profileId)
    .select()
    .single();

  if (error) handleSupabaseError(error);

  return data;
}

export async function deleteResident(profileId) {
  const { error } = await supabase
    .from("profiles")
    .delete()
    .eq("id", profileId);

  if (error) handleSupabaseError(error);
}

/* =========================
   LAPORAN KEUANGAN
========================= */

export async function getFinancialReport() {
  const { data, error } = await supabase
    .from("payments")
    .select(
      `
      *,
      profiles(full_name, phone),
      bookings(
        rooms(room_number, room_type)
      )
    `,
    )
    .eq("status", "accepted")
    .order("confirmed_at", { ascending: false });

  if (error) handleSupabaseError(error);

  return data || [];
}

export async function getFinancialSummary() {
  const payments = await getFinancialReport();

  const totalIncome = payments.reduce(
    (total, payment) => total + Number(payment.amount || 0),
    0,
  );

  return {
    payments,
    totalIncome,
    totalTransaction: payments.length,
  };
}

export async function getBookingForPayment(bookingId = null) {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error("User belum login.");
  }

  let query = supabase
    .from("bookings")
    .select(
      `
      id,
      user_id,
      room_id,
      status,
      created_at,
      rooms (
        id,
        room_number,
        room_type,
        price,
        facilities
      )
    `,
    )
    .eq("user_id", user.id);

  if (bookingId) {
    query = query.eq("id", bookingId).single();
  } else {
    query = query
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
  }

  const { data: booking, error: bookingError } = await query;

  if (bookingError) handleSupabaseError(bookingError);

  if (!booking) {
    return {
      booking: null,
      payment: null,
    };
  }

  const { data: payment, error: paymentError } = await supabase
    .from("payments")
    .select("*")
    .eq("booking_id", booking.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (paymentError) handleSupabaseError(paymentError);

  return {
    booking,
    payment,
  };
}

export async function getIncomingPayments() {
  const { data, error } = await supabase
    .from("payments")
    .select(
      `
      id,
      booking_id,
      user_id,
      amount,
      proof_url,
      status,
      created_at,
      profiles:user_id (
        full_name,
        phone
      ),
      bookings:booking_id (
        id,
        room_id,
        rooms:room_id (
          room_number,
          room_type
        )
      )
    `,
    )
    .order("created_at", { ascending: false });

  if (error) handleSupabaseError(error);

  return data || [];
}

export async function getAllTenants() {
  const { data, error } = await supabase
    .from("profiles")
    .select(
      `
      id,
      full_name,
      phone,
      role,
      room_id,
      rooms:room_id (
        id,
        room_number,
        room_type,
        price
      )
    `,
    )
    .eq("role", "penghuni_kos")
    .order("full_name", { ascending: true });

  if (error) handleSupabaseError(error);

  return data || [];
}

export async function updateTenant(tenantId, tenantData) {
  const { data, error } = await supabase
    .from("profiles")
    .update({
      full_name: tenantData.full_name,
      phone: tenantData.phone,
    })
    .eq("id", tenantId)
    .select()
    .single();

  if (error) handleSupabaseError(error);

  return data;
}

export async function deleteTenant(tenantId, roomId) {
  const { error: profileError } = await supabase
    .from("profiles")
    .update({
      role: "calon_penghuni",
      room_id: null,
    })
    .eq("id", tenantId);

  if (profileError) handleSupabaseError(profileError);

  if (roomId) {
    const { error: roomError } = await supabase
      .from("rooms")
      .update({
        status: "tersedia",
      })
      .eq("id", roomId);

    if (roomError) handleSupabaseError(roomError);
  }
}

export async function getTenantDashboardData() {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error("User belum login.");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select(
      `
      id,
      full_name,
      phone,
      role,
      room_id,
      rooms:room_id (
        id,
        room_number,
        room_type,
        price,
        facilities,
        status
      )
    `,
    )
    .eq("id", user.id)
    .single();

  if (profileError) handleSupabaseError(profileError);

  const { data: latestPayment, error: paymentError } = await supabase
    .from("payments")
    .select("id, amount, status, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (paymentError) handleSupabaseError(paymentError);

  return {
    profile,
    room: profile.rooms,
    payment: latestPayment,
  };
}

export function getDamageReportPhotoUrl(filePath) {
  if (!filePath) return "";

  if (filePath.startsWith("http")) {
    return filePath;
  }

  const { data } = supabase.storage
    .from("damage-photos")
    .getPublicUrl(filePath);

  return data?.publicUrl || "";
}

export async function getAllDamageReports() {
  const { data, error } = await supabase
    .from("damage_reports")
    .select(
      `
      id,
      title,
      category,
      description,
      photo_url,
      status,
      created_at,
      profiles:user_id (
        full_name,
        phone
      ),
      rooms:room_id (
        room_number,
        room_type
      )
    `,
    )
    .order("created_at", { ascending: false });

  if (error) handleSupabaseError(error);

  return data || [];
}

export async function getDamageReportPhotoSignedUrl(filePath) {
  if (!filePath) return "";

  if (filePath.startsWith("http")) {
    return filePath;
  }

  const { data, error } = await supabase.storage
    .from("damage-photos")
    .createSignedUrl(filePath, 3600);

  if (error) {
    throw error;
  }

  return data?.signedUrl || "";
}

export async function getFinanceReportData(year = new Date().getFullYear()) {
  const startDate = `${year}-01-01`;
  const endDate = `${year + 1}-01-01`;

  const { data: payments, error: paymentError } = await supabase
    .from("payments")
    .select(
      `
      id,
      amount,
      status,
      created_at,
      profiles:user_id (
        full_name
      ),
      bookings:booking_id (
        rooms:room_id (
          room_number
        )
      )
    `,
    )
    .eq("status", "accepted")
    .gte("created_at", startDate)
    .lt("created_at", endDate)
    .order("created_at", { ascending: false });

  if (paymentError) handleSupabaseError(paymentError);

  const { data: expenses, error: expenseError } = await supabase
    .from("finance_expenses")
    .select("*")
    .gte("expense_date", startDate)
    .lt("expense_date", endDate)
    .order("expense_date", { ascending: false });

  if (expenseError) handleSupabaseError(expenseError);

  const safePayments = payments || [];
  const safeExpenses = expenses || [];

  const monthlyIncome = Array(12).fill(0);
  const monthlyExpense = Array(12).fill(0);

  safePayments.forEach((payment) => {
    const monthIndex = new Date(payment.created_at).getMonth();
    monthlyIncome[monthIndex] += Number(payment.amount || 0);
  });

  safeExpenses.forEach((expense) => {
    const monthIndex = new Date(expense.expense_date).getMonth();
    monthlyExpense[monthIndex] += Number(expense.amount || 0);
  });

  const totalIncome = safePayments.reduce(
    (total, item) => total + Number(item.amount || 0),
    0,
  );

  const totalExpense = safeExpenses.reduce(
    (total, item) => total + Number(item.amount || 0),
    0,
  );

  const activeIncomeMonths = monthlyIncome.filter((item) => item > 0).length;

  const averageIncome =
    activeIncomeMonths > 0 ? Math.round(totalIncome / activeIncomeMonths) : 0;

  const transactions = [
    ...safePayments.map((item) => ({
      id: `payment-${item.id}`,
      date: item.created_at,
      month: new Date(item.created_at).toLocaleDateString("id-ID", {
        month: "long",
      }),
      category: `Pembayaran Kos ${
        item.bookings?.rooms?.room_number
          ? "- Kamar " + item.bookings.rooms.room_number
          : ""
      }`,
      description: item.profiles?.full_name || "Penghuni",
      type: "pemasukan",
      amount: Number(item.amount || 0),
    })),
    ...safeExpenses.map((item) => ({
      id: `expense-${item.id}`,
      originalId: item.id,
      date: item.expense_date,
      month: new Date(item.expense_date).toLocaleDateString("id-ID", {
        month: "long",
      }),
      category: item.category,
      description: item.description || "-",
      type: "pengeluaran",
      amount: Number(item.amount || 0),
    })),
  ].sort((a, b) => new Date(b.date) - new Date(a.date));

  return {
    totalIncome,
    totalExpense,
    profit: totalIncome - totalExpense,
    averageIncome,
    monthlyIncome,
    monthlyExpense,
    transactions,
  };
}

export async function addFinanceExpense({
  category,
  description,
  amount,
  expenseDate,
}) {
  const { data, error } = await supabase
    .from("finance_expenses")
    .insert({
      category,
      description,
      amount: Number(amount),
      expense_date: expenseDate,
    })
    .select()
    .single();

  if (error) handleSupabaseError(error);

  return data;
}

export async function deleteFinanceExpense(expenseId) {
  const { error } = await supabase
    .from("finance_expenses")
    .delete()
    .eq("id", expenseId);

  if (error) handleSupabaseError(error);
}

export async function getGuestRooms() {
  const { data, error } = await supabase
    .from("rooms")
    .select(
      `
      id,
      room_number,
      room_type,
      price,
      facilities,
      status,
      image_url,
  
    `,
    )
    .order("room_number", { ascending: true });

  if (error) handleSupabaseError(error);

  return data || [];
}
