/**
 * ============================================================================
 * LÀM BÀI GHI ĐIỂM (LỚP + STT + 4 SỐ CUỐI CCCD MÃ HÓA HMAC-SHA-256)
 * Công nghệ 12 (Lâm nghiệp – Thủy sản) · Lớp 12A7 & 12A8
 * Bảo mật: Không lưu 4 số rõ sau khi mã hóa; khóa bí mật giữ trong Script Properties.
 * ============================================================================
 */

const TZ = "Asia/Ho_Chi_Minh";
const VALID_CLASSES = ["12A7", "12A8"];
const PROP_SHEET_ID = "TARGET_SHEET_ID";
const PROP_HMAC_SECRET = "HMAC_SECRET_KEY";

const SH_DANH_SACH = "Danh sách";
const SH_BAI_GIAO  = "Bài giao";
const SH_LUOT_LAM  = "Lượt làm (Hệ thống)";
const SH_KET_QUA   = "Kết quả";
const SH_THEO_DOI  = "Theo dõi lớp";

const MAX_LOGIN_FAILS = 5;
const LOCK_SECONDS = 300; // 5 phút tự mở lại

const UNIT_NAMES = {
  "1.1": "Vai trò, triển vọng lâm nghiệp",
  "1.2": "Suy thoái tài nguyên rừng",
  "1.3": "Đặc trưng sản xuất lâm nghiệp",
  "2.1": "Vai trò, nhiệm vụ trồng & chăm sóc rừng",
  "2.2": "Quy luật sinh trưởng cây rừng",
  "2.3": "Kĩ thuật chăm sóc rừng",
  "3.1": "Ý nghĩa bảo vệ, khai thác rừng bền vững",
  "3.2": "Biện pháp bảo vệ, khai thác rừng",
  "4.1": "Vai trò, triển vọng thủy sản",
  "4.2": "Phân loại nhóm thủy sản",
  "4.3": "Phương thức nuôi thủy sản",
  "4.4": "Xu hướng phát triển thủy sản",
  "4.5": "Yêu cầu người lao động thủy sản",
  "5.1": "Môi trường nuôi thủy sản",
  "5.2": "Xử lí môi trường nuôi thủy sản",
  "5.3": "Quản lí môi trường nuôi thủy sản"
};

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Quản lý ôn tập")
    .addItem("1. Khởi tạo các trang tính & lịch tự chốt (giữ dữ liệu cũ)", "khoiTaoHeThong_")
    .addItem("2. Mã hóa 4 số cuối (HMAC-SHA-256) & Xóa cột tạm", "maHoaDanhSachVaXoaCotTam_")
    .addItem("3. Cấp mã 4 số thay thế cho 1 học sinh", "capMaThayThe_")
    .addSeparator()
    .addItem("4. Chốt các bài hết giờ quá hạn", "chotTuMenu_")
    .addItem("5. Cập nhật bảng Theo dõi lớp", "capNhatTheoDoiLop_")
    .addSeparator()
    .addItem("6. Tạo 2 học sinh thử cùng STT 07 (12A7 & 12A8)", "taoDuLieuThuSTT07_")
    .addToUi();
}

function doGet() {
  return HtmlService.createHtmlOutputFromFile("App")
    .setTitle("Làm bài ghi điểm · Công nghệ 12 (12A7 & 12A8)")
    .addMetaTag("viewport", "width=device-width, initial-scale=1.0");
}

/* ============================================================================
   TIỆN ÍCH AN TOÀN, HMAC-SHA-256 & THỜI GIAN VIỆT NAM
   ============================================================================ */
function norm_(v) { return String(v == null ? "" : v).trim().replace(/\s+/g, " "); }
function normSTT_(v) {
  const digits = String(v == null ? "" : v).replace(/\D/g, "");
  if (!digits) return "";
  const n = parseInt(digits, 10);
  if (isNaN(n) || n <= 0) return "";
  return String(n).padStart(2, "0"); // Chấp nhận 7 và 07 -> chuẩn hóa thành "07"
}
function normPin4_(v) {
  const s = String(v == null ? "" : v).trim();
  return /^\d{4}$/.test(s) ? s : ""; // Giữ nguyên số 0 ở đầu, ví dụ "0017"
}
function fmtVN_(d) {
  if (!d) return "";
  const dt = (d instanceof Date) ? d : new Date(d);
  if (isNaN(dt.getTime())) return "";
  return Utilities.formatDate(dt, TZ, "dd/MM/yyyy HH:mm:ss");
}
function parseDateVN_(val) {
  if (val instanceof Date && !isNaN(val.getTime())) return val;
  const s = norm_(val);
  if (!s) return null;
  const m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/);
  if (m) {
    const pad = n => String(n).padStart(2, "0");
    return new Date(m[3] + "-" + pad(m[2]) + "-" + pad(m[1]) + "T" + pad(m[4] || 0) + ":" + pad(m[5] || 0) + ":" + pad(m[6] || 0) + "+07:00");
  }
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
}
function fmtDuration_(ms) {
  const sec = Math.max(0, Math.round(ms / 1000));
  const m = Math.floor(sec / 60), s = sec % 60;
  return m + " phút" + (s > 0 ? " " + s + " giây" : "");
}
function scoreDS_(okCount, mode) {
  if (mode === "tung-y") return Math.round(okCount * 0.25 * 100) / 100;
  return ([0, 0.10, 0.25, 0.50, 1.00])[okCount] || 0;
}
function shuffle_(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function getTargetSpreadsheet_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty(PROP_SHEET_ID);
  if (id) return SpreadsheetApp.openById(id);
  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) { props.setProperty(PROP_SHEET_ID, active.getId()); return active; }
  throw new Error("Chưa khởi tạo bảng tính. Thầy hãy chạy khoiTaoHeThong_() từ Google Sheets trước.");
}
function getOrCreateSecret_() {
  const props = PropertiesService.getScriptProperties();
  let sec = props.getProperty(PROP_HMAC_SECRET);
  if (!sec) {
    sec = Utilities.getUuid() + "-" + Utilities.getUuid();
    props.setProperty(PROP_HMAC_SECRET, sec);
  }
  return sec;
}
function computePinHash_(maHS, pin4) {
  const secret = getOrCreateSecret_();
  const sig = Utilities.computeHmacSha256Signature(maHS + "|" + pin4, secret, Utilities.Charset.UTF_8);
  return sig.map(function (b) {
    const v = b < 0 ? b + 256 : b;
    return ("0" + v.toString(16)).slice(-2);
  }).join("");
}
function constantTimeEqual_(a, b) {
  const s1 = String(a || ""), s2 = String(b || "");
  if (s1.length !== s2.length) return false;
  let diff = 0;
  for (let i = 0; i < s1.length; i++) diff |= (s1.charCodeAt(i) ^ s2.charCodeAt(i));
  return diff === 0;
}

/* ============================================================================
   1. KHỞI TẠO & MÃ HÓA DANH SÁCH (XÓA SẠCH CỘT 4 SỐ RÕ)
   ============================================================================ */
function ensureSheets_(ss) {
  let shDS = ss.getSheetByName(SH_DANH_SACH);
  if (!shDS) {
    shDS = ss.insertSheet(SH_DANH_SACH);
    shDS.appendRow([
      "Mã HS nội bộ", "Lớp", "STT", "Họ và tên",
      "4 số cuối CCCD (tạm – tự xóa sau mã hóa)", "Mã kiểm tra (HMAC)",
      "Trạng thái", "Giờ vào gần nhất"
    ]);
    shDS.setFrozenRows(1);
    shDS.getRange("1:1").setFontWeight("bold").setBackground("#143556").setFontColor("#FFFFFF");
    // Định dạng cột E thành văn bản thuần để giữ số 0 ở đầu (ví dụ 0017)
    shDS.getRange("E2:E200").setNumberFormat("@");
  }

  let shBG = ss.getSheetByName(SH_BAI_GIAO);
  if (!shBG) {
    shBG = ss.insertSheet(SH_BAI_GIAO);
    shBG.appendRow(["Mã bài", "Tên bài giao", "Lớp nhận", "Giờ mở", "Giờ đóng", "Thời lượng (phút)", "Số lượt tối đa", "Cách chấm Đ/S", "Trạng thái"]);
    shBG.setFrozenRows(1);
    shBG.getRange("1:1").setFontWeight("bold").setBackground("#0F4C5C").setFontColor("#FFFFFF");
    const now = new Date(), close = new Date(now.getTime() + 14 * 86400000);
    shBG.appendRow(["CN12-HK1-01", "Ôn tập cuối học kì I – Công nghệ 12", "12A7, 12A8", fmtVN_(now), fmtVN_(close), 45, 3, "bac-thang", "Đang mở"]);
  }

  let shLL = ss.getSheetByName(SH_LUOT_LAM);
  if (!shLL) {
    shLL = ss.insertSheet(SH_LUOT_LAM);
    shLL.appendRow([
      "Mã lượt", "Mã HS nội bộ", "Họ và tên", "Lớp", "STT", "Mã bài", "Lần làm",
      "Trạng thái", "Giờ vào", "Giờ bắt đầu", "Hạn nộp", "Giờ kết thúc",
      "Cách chấm", "Cấu trúc đề (JSON)", "Đáp án tạm (JSON)",
      "Điểm P1", "Điểm P2", "Tổng điểm", "Hình thức", "Nhận xét"
    ]);
    shLL.setFrozenRows(1);
    shLL.getRange("1:1").setFontWeight("bold").setBackground("#334155").setFontColor("#FFFFFF");
  }

  let shKQ = ss.getSheetByName(SH_KET_QUA);
  if (!shKQ) {
    shKQ = ss.insertSheet(SH_KET_QUA);
    shKQ.appendRow([
      "Mã lượt", "Mã HS nội bộ", "Họ và tên", "Lớp", "STT", "Mã bài", "Lần làm",
      "Giờ vào", "Giờ bắt đầu", "Giờ kết thúc", "Thời lượng",
      "Phần I (/6)", "Phần II (/4)", "Tổng điểm (/10)", "Hình thức", "Nhận xét"
    ]);
    shKQ.setFrozenRows(1);
    shKQ.getRange("1:1").setFontWeight("bold").setBackground("#047857").setFontColor("#FFFFFF");
  }

  let shTD = ss.getSheetByName(SH_THEO_DOI);
  if (!shTD) {
    shTD = ss.insertSheet(SH_THEO_DOI);
    shTD.getRange("A1:I1").merge().setValue("THEO DÕI LỚP – CÔNG NGHỆ 12 (12A7 & 12A8)")
      .setFontWeight("bold").setFontSize(13).setBackground("#143556").setFontColor("#FFFFFF");
    shTD.getRange("A2").setValue("Lọc Lớp (12A7/12A8/Tất cả):").setFontWeight("bold");
    shTD.getRange("B2").setValue("Tất cả").setBackground("#FEF3C7").setFontWeight("bold");
    shTD.getRange("C2").setValue("Lọc Mã bài:").setFontWeight("bold");
    shTD.getRange("D2").setValue("CN12-HK1-01").setBackground("#FEF3C7").setFontWeight("bold");
    shTD.getRange("E2").setValue("Lọc Họ tên (tùy chọn):").setFontWeight("bold");
    shTD.getRange("F2").setValue("").setBackground("#FEF3C7");
  }

  return { shDS, shBG, shLL, shKQ, shTD };
}

function caiDatLichTuChot_() {
  const has = ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === "chotCacBaiHetGioTuDong_"; });
  if (!has) ScriptApp.newTrigger("chotCacBaiHetGioTuDong_").timeBased().everyMinutes(1).create();
}

function khoiTaoHeThong_() {
  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) PropertiesService.getScriptProperties().setProperty(PROP_SHEET_ID, active.getId());
  getOrCreateSecret_();
  ensureSheets_(getTargetSpreadsheet_());
  caiDatLichTuChot_();
  SpreadsheetApp.getUi().alert("✅ Đã khởi tạo các trang tính, tạo khóa HMAC-SHA-256 trong Script Properties và cài lịch tự chốt 1 phút (không tạo trùng).");
}

/**
 * Chuyển cột "4 số cuối CCCD (tạm)" sang HMAC-SHA-256 gắn với Mã HS nội bộ, rồi XÓA SẠCH giá trị 4 số rõ.
 */
function maHoaDanhSachVaXoaCotTam_() {
  const ss = getTargetSpreadsheet_();
  const { shDS } = ensureSheets_(ss);
  const last = shDS.getLastRow();
  if (last < 2) return { hashed: 0, errors: ["Trang Danh sách chưa có học sinh."] };

  const rng = shDS.getRange(2, 1, last - 1, 7);
  const rows = rng.getValues();
  let hashed = 0;
  const errors = [];

  for (let i = 0; i < rows.length; i++) {
    const line = i + 2;
    let maHS = norm_(rows[i][0]);
    const lop = norm_(rows[i][1]).toUpperCase();
    const stt = normSTT_(rows[i][2]);
    const hoTen = norm_(rows[i][3]);
    const rawPin = normPin4_(rows[i][4]);

    if (!hoTen && !maHS) continue;
    if (VALID_CLASSES.indexOf(lop) === -1) { errors.push("Dòng " + line + ": Lớp phải là 12A7 hoặc 12A8."); continue; }
    if (!stt) { errors.push("Dòng " + line + ": Thiếu hoặc sai Số thứ tự."); continue; }
    if (!maHS) maHS = "HS-" + lop + "-" + Utilities.getUuid().slice(0, 6).toUpperCase();

    rows[i][0] = maHS;
    rows[i][1] = lop;
    rows[i][2] = stt;

    if (rawPin) {
      rows[i][5] = computePinHash_(maHS, rawPin);
      rows[i][4] = ""; // XÓA SẠCH 4 số dạng rõ sau khi mã hóa thành công!
      rows[i][6] = "Hoạt động";
      hashed++;
    } else if (norm_(rows[i][4])) {
      errors.push("Dòng " + line + ": Ô 4 số cuối phải gồm đúng 4 chữ số (ví dụ '0017).");
    }
  }
  rng.setValues(rows);
  if (SpreadsheetApp.getUi) {
    try {
      SpreadsheetApp.getUi().alert("Đã mã hóa HMAC-SHA-256 và xóa cột tạm cho " + hashed + " học sinh." + (errors.length ? "\nLỗi:\n- " + errors.join("\n- ") : ""));
    } catch (ignore) {}
  }
  return { hashed: hashed, errors: errors };
}

function capMaThayThe_() {
  const ui = SpreadsheetApp.getUi();
  const r1 = ui.prompt("Cấp mã 4 số thay thế", "Nhập Mã HS nội bộ:", ui.ButtonSet.OK_CANCEL);
  if (r1.getSelectedButton() !== ui.Button.OK) return;
  const maHS = norm_(r1.getResponseText());
  const r2 = ui.prompt("Cấp mã 4 số thay thế", "Nhập 4 chữ số mới (giữ số 0 đầu, ví dụ 0017):", ui.ButtonSet.OK_CANCEL);
  if (r2.getSelectedButton() !== ui.Button.OK) return;
  const pin4 = normPin4_(r2.getResponseText());
  if (!pin4) { ui.alert("Mã mới phải gồm đúng 4 chữ số."); return; }

  const ss = getTargetSpreadsheet_();
  const { shDS } = ensureSheets_(ss);
  const last = shDS.getLastRow();
  if (last < 2) return;
  const rows = shDS.getRange(2, 1, last - 1, 7).getValues();
  for (let i = 0; i < rows.length; i++) {
    if (norm_(rows[i][0]).toLowerCase() === maHS.toLowerCase()) {
      shDS.getRange(i + 2, 5, 1, 3).setValues([["", computePinHash_(norm_(rows[i][0]), pin4), "Hoạt động"]]);
      ui.alert("✅ Đã cập nhật mã HMAC mới cho " + rows[i][3] + " (" + rows[i][1] + "). Mã 4 số không lưu dạng rõ và lịch sử điểm cũ vẫn giữ nguyên.");
      return;
    }
  }
  ui.alert("Không tìm thấy Mã HS nội bộ: " + maHS);
}

function taoDuLieuThuSTT07_() {
  const ss = getTargetSpreadsheet_();
  const { shDS } = ensureSheets_(ss);
  if (shDS.getLastRow() > 1) { SpreadsheetApp.getUi().alert("Chỉ tạo dữ liệu mẫu khi Danh sách còn trống."); return; }
  shDS.appendRow(["HS-THU-A7-07", "12A7", "07", "Nguyễn Văn Thử A7", "0017", "", "Hoạt động", ""]);
  shDS.appendRow(["HS-THU-A8-07", "12A8", "07", "Trần Thị Thử A8",   "0088", "", "Hoạt động", ""]);
  maHoaDanhSachVaXoaCotTam_();
}

/* ============================================================================
   2. ĐĂNG NHẬP 3 BƯỚC (LỚP + STT + 4 SỐ CUỐI CCCD) & GIỚI HẠN THỬ SAI
   ============================================================================ */
const GENERIC_LOGIN_ERR = "Thông tin chưa khớp, em kiểm tra lại lớp, số thứ tự và 4 số đã nhập";

function apiDangNhapCCCD4(lopRaw, sttRaw, pin4Raw) {
  const lop = norm_(lopRaw).toUpperCase();
  const stt = normSTT_(sttRaw);
  const pin4 = normPin4_(pin4Raw);
  if (VALID_CLASSES.indexOf(lop) === -1 || !stt || !pin4) {
    return { ok: false, error: GENERIC_LOGIN_ERR };
  }

  // Giới hạn số lần nhập sai theo (Lớp + STT), tự mở lại sau LOCK_SECONDS
  const cache = CacheService.getScriptCache();
  const rlKey = "RL_" + lop + "_" + stt;
  const fails = Number(cache.get(rlKey) || "0");
  if (fails >= MAX_LOGIN_FAILS) {
    return { ok: false, error: "Em đã nhập sai quá " + MAX_LOGIN_FAILS + " lần. Vui lòng chờ 5 phút rồi thử lại." };
  }

  const ss = getTargetSpreadsheet_();
  const { shDS } = ensureSheets_(ss);
  const last = shDS.getLastRow();
  let matched = null;
  if (last >= 2) {
    const rows = shDS.getRange(2, 1, last - 1, 8).getValues();
    for (let i = 0; i < rows.length; i++) {
      if (norm_(rows[i][1]).toUpperCase() === lop && normSTT_(rows[i][2]) === stt && norm_(rows[i][6]) !== "Khóa") {
        const maHS = norm_(rows[i][0]);
        const storedHash = norm_(rows[i][5]);
        if (storedHash && constantTimeEqual_(storedHash, computePinHash_(maHS, pin4))) {
          matched = { rowIndex: i + 2, maHS: maHS, lop: lop, stt: stt, hoTen: norm_(rows[i][3]) };
          break;
        }
      }
    }
  }

  if (!matched) {
    cache.put(rlKey, String(fails + 1), LOCK_SECONDS);
    return { ok: false, error: GENERIC_LOGIN_ERR };
  }

  cache.remove(rlKey);
  const now = new Date();
  const token = "SES-" + Utilities.getUuid().replace(/-/g, "").toUpperCase();
  const sess = {
    token: token,
    maHS: matched.maHS,
    hoTen: matched.hoTen,
    lop: matched.lop,
    stt: matched.stt,
    gioVao: fmtVN_(now)
  };
  cache.put("SESS_" + token, JSON.stringify(sess), 21600);
  shDS.getRange(matched.rowIndex, 8).setValue(sess.gioVao);

  return apiLayTongQuan_(sess);
}

function requireSession_(token) {
  if (!token) throw new Error("Phiên làm việc đã hết hạn. Em hãy nhập lại thông tin để vào bài.");
  const raw = CacheService.getScriptCache().get("SESS_" + token);
  if (!raw) throw new Error("Phiên làm việc đã hết hạn. Em hãy đăng nhập lại.");
  return JSON.parse(raw);
}

function apiThoat(token) {
  if (token) CacheService.getScriptCache().remove("SESS_" + token);
  return { ok: true };
}

function apiLayTongQuanPhien(token) {
  return apiLayTongQuan_(requireSession_(token));
}

function apiLayTongQuan_(sess) {
  const ss = getTargetSpreadsheet_();
  const { shBG, shLL } = ensureSheets_(ss);
  const bgRows = (shBG.getLastRow() >= 2) ? shBG.getRange(2, 1, shBG.getLastRow() - 1, 9).getValues() : [];
  const llRows = (shLL.getLastRow() >= 2) ? shLL.getRange(2, 1, shLL.getLastRow() - 1, 20).getValues().filter(function (r) {
    return norm_(r[1]) === sess.maHS;
  }) : [];

  const assignments = [];
  bgRows.forEach(function (r) {
    const maBai = norm_(r[0]);
    if (!maBai || norm_(r[8]) === "Tạm ẩn") return;
    if (norm_(r[2]).toUpperCase().indexOf(sess.lop) === -1) return;
    const my = llRows.filter(function (x) { return norm_(x[5]) === maBai; });
    const active = my.find(function (x) { return norm_(x[7]) === "Đang làm"; });
    const done = my.filter(function (x) { return norm_(x[7]) === "Đã nộp"; });
    assignments.push({
      maBai: maBai, tenBai: norm_(r[1]), soCau: QUESTION_BANK_SERVER.length,
      thoiLuongPhut: Number(r[5]) || 45, soLuotToiDa: Number(r[6]) || 1,
      soLuotDaNop: done.length, dangLamMaLuot: active ? norm_(active[0]) : ""
    });
  });

  return {
    ok: true,
    sessionToken: sess.token,
    student: { maHS: sess.maHS, hoTen: sess.hoTen, lop: sess.lop, stt: sess.stt, gioVao: sess.gioVao },
    assignments: assignments
  };
}

/* ============================================================================
   3. BẮT ĐẦU, LƯU TẠM, NỘP BÀI & TẠO NHẬN XÉT TỰ ĐỘNG TỪ CÂU TRẢ LỜI
   ============================================================================ */
function apiBatDauLamBai(token, maBai) {
  const sess = requireSession_(token);
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    chotCacBaiHetGio_(sess.maHS);
    const ss = getTargetSpreadsheet_();
    const { shBG, shLL } = ensureSheets_(ss);
    const bgRows = (shBG.getLastRow() >= 2) ? shBG.getRange(2, 1, shBG.getLastRow() - 1, 9).getValues() : [];
    const baiRow = bgRows.find(function (r) { return norm_(r[0]) === norm_(maBai); });
    if (!baiRow || norm_(baiRow[8]) !== "Đang mở" || !norm_(baiRow[2]).toUpperCase().split(/[,;\s]+/).includes(sess.lop)) return { ok: false, error: "Không tìm thấy bài giao." };

    const llRows = (shLL.getLastRow() >= 2) ? shLL.getRange(2, 1, shLL.getLastRow() - 1, 20).getValues() : [];
    const my = llRows.filter(function (r) { return norm_(r[1]) === sess.maHS && norm_(r[5]) === norm_(maBai); });
    const active = my.find(function (r) { return norm_(r[7]) === "Đang làm"; });
    if (active) return buildAttemptPayload_(active, norm_(baiRow[1]));

    const doneCount = my.filter(function (r) { return norm_(r[7]) === "Đã nộp"; }).length;
    if (doneCount >= (Number(baiRow[6]) || 1)) return { ok: false, error: "Em đã hết lượt làm bài này." };

    const now = new Date();
    const closeDt = parseDateVN_(baiRow[4]);
    const openDt = parseDateVN_(baiRow[3]);
    if ((openDt && now < openDt) || (closeDt && now >= closeDt)) return {ok:false, error:"Bài nằm ngoài thời gian làm bài."};
    const durMs = (Number(baiRow[5]) || 45) * 60000;
    const endDur = new Date(now.getTime() + durMs);
    const deadline = (closeDt && closeDt < endDur) ? closeDt : endDur;

    const structure = QUESTION_BANK_SERVER.map(function (q, idx) {
      return q.phan === 1
        ? { no: idx + 1, phan: 1, qId: q.id, order: shuffle_([0, 1, 2, 3]) }
        : { no: idx - 23, phan: 2, qId: q.id };
    });

    const maLuot = "LT-" + Utilities.getUuid().replace(/-/g, "").slice(0, 12).toUpperCase();
    const newRow = [
      maLuot, sess.maHS, sess.hoTen, sess.lop, sess.stt, norm_(maBai), doneCount + 1,
      "Đang làm", sess.gioVao, fmtVN_(now), fmtVN_(deadline), "",
      norm_(baiRow[7]) === "tung-y" ? "tung-y" : "bac-thang",
      JSON.stringify(structure), JSON.stringify({}), "", "", "", "", ""
    ];
    shLL.appendRow(newRow);
    return buildAttemptPayload_(newRow, norm_(baiRow[1]));
  } finally {
    try { SpreadsheetApp.flush(); lock.releaseLock(); } catch (ignore) {}
  }
}

function buildAttemptPayload_(row, tenBai) {
  const structure = JSON.parse(row[13]);
  const saved = JSON.parse(row[14] || "{}");
  const bMap = {}; QUESTION_BANK_SERVER.forEach(function (q) { bMap[q.id] = q; });
  const questions = structure.map(function (s) {
    const q = bMap[s.qId];
    return s.phan === 1
      ? { no: s.no, phan: 1, qId: q.id, bai: q.bai, cauHoi: q.cauHoi, options: s.order.map(function (i) { return q.dapAn[i]; }) }
      : { no: s.no, phan: 2, qId: q.id, bai: q.bai, dan: q.dan, y: q.y.map(function (it) { return { nhan: it.nhan, noiDung: it.noiDung }; }) };
  });
  const dl = parseDateVN_(row[10]);
  return {
    ok: true,
    attempt: {
      maLuot: norm_(row[0]), tenBai: tenBai, gioBatDau: norm_(row[9]), hanNop: norm_(row[10]),
      remainingSec: Math.max(0, Math.floor((dl.getTime() - Date.now()) / 1000)),
      savedAnswers: saved, questions: questions
    }
  };
}

function apiLuuTam(token, maLuot, ansMap) {
  const sess = requireSession_(token);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = getTargetSpreadsheet_();
    const { shLL } = ensureSheets_(ss);
    const rows = (shLL.getLastRow() >= 2) ? shLL.getRange(2, 1, shLL.getLastRow() - 1, 20).getValues() : [];
    for (let i = 0; i < rows.length; i++) {
      if (norm_(rows[i][0]) === norm_(maLuot) && norm_(rows[i][1]) === sess.maHS) {
        if (norm_(rows[i][7]) !== "Đang làm") return { ok: false, closed: true };
        const dl = parseDateVN_(rows[i][10]);
        if (dl && Date.now() > dl.getTime()) {
          return { ok: false, closed: true, expiredResult: finalizeRow_(ss, shLL, i + 2, rows[i], "Hết giờ") };
        }
        shLL.getRange(i + 2, 15).setValue(JSON.stringify(ansMap || {}));
        return { ok: true };
      }
    }
    return { ok: false, error: "Không tìm thấy lượt làm." };
  } finally {
    try { SpreadsheetApp.flush(); lock.releaseLock(); } catch (ignore) {}
  }
}

function apiNopBai(token, maLuot, ansMap) {
  const sess = requireSession_(token);
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = getTargetSpreadsheet_();
    const { shLL } = ensureSheets_(ss);
    const rows = (shLL.getLastRow() >= 2) ? shLL.getRange(2, 1, shLL.getLastRow() - 1, 20).getValues() : [];
    for (let i = 0; i < rows.length; i++) {
      if (norm_(rows[i][0]) === norm_(maLuot) && norm_(rows[i][1]) === sess.maHS) {
        const row = rows[i];
        if (norm_(row[7]) === "Đã nộp") {
          return {
            ok: true, duplicate: true,
            result: {
              maLuot: norm_(row[0]), diemP1: Number(row[15]), diemP2: Number(row[16]),
              tongDiem: Number(row[17]), gioNop: norm_(row[11]), hinhThuc: norm_(row[18]),
              nhanXet: norm_(row[19]), wrongItems: []
            }
          };
        }
        const dl = parseDateVN_(row[10]);
        const expired = dl && Date.now() > dl.getTime();
        if (!expired && ansMap) {
          row[14] = JSON.stringify(ansMap);
          shLL.getRange(i + 2, 15).setValue(row[14]);
        }
        return { ok: true, duplicate: false, result: finalizeRow_(ss, shLL, i + 2, row, expired ? "Hết giờ" : "Tự nộp") };
      }
    }
    return { ok: false, error: "Không tìm thấy lượt làm." };
  } finally {
    try { SpreadsheetApp.flush(); lock.releaseLock(); } catch (ignore) {}
  }
}

/**
 * Chấm bài + tạo nhận xét ngắn từ dữ liệu câu trả lời (không gọi AI).
 */
function finalizeRow_(ss, shLL, rowNum, row, hinhThuc) {
  const structure = JSON.parse(row[13]);
  const ansMap = JSON.parse(row[14] || "{}");
  const mode = norm_(row[12]) === "tung-y" ? "tung-y" : "bac-thang";
  const bMap = {}; QUESTION_BANK_SERVER.forEach(function (q) { bMap[q.id] = q; });

  let p1 = 0, p2 = 0, blankQ = 0, totalRightCmd = 0;
  const unitStats = {};
  const wrongItems = [];

  structure.forEach(function (s) {
    const q = bMap[s.qId];
    if (!q) return;
    if (!unitStats[q.bai]) unitStats[q.bai] = { r: 0, t: 0 };

    if (s.phan === 1) {
      unitStats[q.bai].t += 1;
      const disp = ansMap[s.qId];
      if (disp === 0 || disp === 1 || disp === 2 || disp === 3) {
        if (s.order[disp] === q.dung) {
          p1 += 0.25; unitStats[q.bai].r += 1; totalRightCmd += 1;
        } else {
          wrongItems.push({ cau: "Câu " + s.no, bai: q.bai, noiDung: q.cauHoi, dapAnDung: q.dapAn[q.dung] });
        }
      } else {
        blankQ += 1;
        wrongItems.push({ cau: "Câu " + s.no + " (Bỏ trống)", bai: q.bai, noiDung: q.cauHoi, dapAnDung: q.dapAn[q.dung] });
      }
    } else {
      const arr = Array.isArray(ansMap[s.qId]) ? ansMap[s.qId] : [null, null, null, null];
      let ok = 0, filled = 0;
      for (let k = 0; k < 4; k++) {
        unitStats[q.bai].t += 1;
        if (arr[k] === true || arr[k] === false) {
          filled += 1;
          if (arr[k] === q.y[k].dung) { ok += 1; unitStats[q.bai].r += 1; totalRightCmd += 1; }
        }
      }
      if (filled === 0) blankQ += 1;
      if (ok < 4) {
        wrongItems.push({ cau: "Câu II." + s.no + " (" + ok + "/4 ý đúng)", bai: q.bai, noiDung: q.dan, dapAnDung: q.y.map(function (it) { return it.nhan + ") " + (it.dung ? "Đúng" : "Sai"); }).join("; ") });
      }
      p2 += scoreDS_(ok, mode);
    }
  });

  p1 = Math.round(p1 * 100) / 100;
  p2 = Math.round(p2 * 100) / 100;
  const total = Math.round((p1 + p2) * 100) / 100;

  // Tạo nhận xét tự động dựa trên dữ liệu câu trả lời
  let nhanXet = "";
  if (totalRightCmd === 40) {
    nhanXet = "Xuất sắc! Em làm đúng toàn bộ 28 câu (40/40 lệnh hỏi), nắm rất vững kiến thức Lâm nghiệp và Thủy sản.";
  } else if (blankQ >= 10) {
    nhanXet = "Em còn bỏ trống " + blankQ + "/28 câu. Hãy dành thời gian làm đầy đủ các câu trước khi nộp để đánh giá chính xác năng lực.";
  } else {
    const units = Object.keys(unitStats).map(function (b) {
      return { bai: b, pct: Math.round(unitStats[b].r * 100 / unitStats[b].t) };
    });
    const best = units.filter(function (u) { return u.pct >= 75; }).slice(0, 2).map(function (u) { return "Bài " + u.bai; });
    const weak = units.filter(function (u) { return u.pct < 75; }).sort(function (a, b) { return a.pct - b.pct; }).slice(0, 2).map(function (u) { return "Bài " + u.bai + " (" + (UNIT_NAMES[u.bai] || "") + ")"; });
    const pGood = best.length ? "Làm tốt: " + best.join(", ") + ". " : "";
    const pWeak = weak.length ? "Gợi ý ôn tập: xem lại " + weak.join("; ") + "." : "Cần rà lại các câu sai để đạt điểm tối đa.";
    const pBlank = blankQ > 0 ? " (Còn bỏ trống " + blankQ + " câu)." : "";
    nhanXet = (pGood + pWeak + pBlank).trim();
  }

  const startDt = parseDateVN_(row[9]) || new Date();
  const dlDt = parseDateVN_(row[10]) || new Date();
  const endDt = (hinhThuc === "Hết giờ") ? dlDt : new Date();
  const durTxt = fmtDuration_(endDt.getTime() - startDt.getTime());


  shLL.getRange(rowNum, 12).setValue(fmtVN_(endDt));
  shLL.getRange(rowNum, 16, 1, 5).setValues([[p1, p2, total, hinhThuc, nhanXet]]);

  const { shKQ } = ensureSheets_(ss);
  const prior = shKQ.getRange("A:A").createTextFinder(norm_(row[0])).matchEntireCell(true).findNext();
  if (!prior) shKQ.appendRow([
    norm_(row[0]), norm_(row[1]), norm_(row[2]), norm_(row[3]), norm_(row[4]),
    norm_(row[5]), Number(row[6]), norm_(row[8]), norm_(row[9]), fmtVN_(endDt),
    durTxt, p1, p2, total, hinhThuc, nhanXet
  ]);

  shLL.getRange(rowNum, 8).setValue("Đã nộp");

  return {
    maLuot: norm_(row[0]), diemP1: p1, diemP2: p2, tongDiem: total,
    gioNop: fmtVN_(endDt), thoiLuong: durTxt, hinhThuc: hinhThuc,
    blankCount: blankQ, nhanXet: nhanXet, wrongItems: wrongItems
  };
}

function chotCacBaiHetGio_(onlyMaHS) {
  const ss = getTargetSpreadsheet_();
  const { shLL } = ensureSheets_(ss);
  const rows = (shLL.getLastRow() >= 2) ? shLL.getRange(2, 1, shLL.getLastRow() - 1, 20).getValues() : [];
  let n = 0;
  for (let i = 0; i < rows.length; i++) {
    if (norm_(rows[i][7]) !== "Đang làm") continue;
    if (onlyMaHS && norm_(rows[i][1]) !== onlyMaHS) continue;
    const dl = parseDateVN_(rows[i][10]);
    if (dl && Date.now() > dl.getTime()) {
      finalizeRow_(ss, shLL, i + 2, rows[i], "Hết giờ");
      n++;
    }
  }
  return n;
}
function chotCacBaiHetGioTuDong_() {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try { return chotCacBaiHetGio_(null); }
  finally { SpreadsheetApp.flush(); lock.releaseLock(); }
}
function chotTuMenu_() { chotCacBaiHetGioTuDong_(); capNhatTheoDoiLop_(); }

/* ============================================================================
   4. THEO DÕI LỚP (LỌC LỚP, BÀI GIAO & HỌC SINH – LIÊN KẾT THEO MÃ HS NỘI BỘ)
   ============================================================================ */
function capNhatTheoDoiLop_() {
  const ss = getTargetSpreadsheet_();
  const { shDS, shKQ, shTD } = ensureSheets_(ss);
  const lopF = norm_(shTD.getRange("B2").getValue() || "Tất cả").toUpperCase();
  const baiF = norm_(shTD.getRange("D2").getValue() || "CN12-HK1-01");
  const nameF = norm_(shTD.getRange("F2").getValue() || "").toLowerCase();
  const isAll = (!lopF || lopF === "TẤT CẢ" || lopF === "ALL");

  if (shTD.getMaxRows() >= 4) shTD.getRange(4, 1, shTD.getMaxRows() - 3, 9).clearContent().clearFormat();
  const dsRows = (shDS.getLastRow() >= 2) ? shDS.getRange(2, 1, shDS.getLastRow() - 1, 8).getValues() : [];
  const kqRows = (shKQ.getLastRow() >= 2) ? shKQ.getRange(2, 1, shKQ.getLastRow() - 1, 16).getValues().filter(function (r) {
    return !baiF || norm_(r[5]) === baiF;
  }) : [];

  const filtered = dsRows.filter(function (r) {
    if (!norm_(r[0])) return false;
    if (!isAll && norm_(r[1]).toUpperCase() !== lopF) return false;
    if (nameF && norm_(r[3]).toLowerCase().indexOf(nameF) === -1) return false;
    return true;
  });

  const out = filtered.map(function (st) {
    const maHS = norm_(st[0]);
    // Liên kết lịch sử bằng Mã HS nội bộ -> đổi STT vẫn giữ nguyên điểm cũ!
    const myKQ = kqRows.filter(function (r) { return norm_(r[1]) === maHS; });
    const latest = myKQ.length ? myKQ[myKQ.length - 1] : null;
    return [
      maHS, norm_(st[1]), normSTT_(st[2]), norm_(st[3]),
      myKQ.length ? "Đã nộp (" + myKQ.length + " lượt)" : (norm_(st[7]) ? "Đã vào, chưa nộp" : "Chưa vào"),
      latest ? Number(latest[11]) : "",
      latest ? Number(latest[12]) : "",
      latest ? Number(latest[13]) : "",
      latest ? norm_(latest[15]) : ""
    ];
  });

  shTD.getRange("A4:I4").setValues([[
    "Mã HS nội bộ", "Lớp", "STT", "Họ và tên", "Trạng thái",
    "Phần I (/6)", "Phần II (/4)", "Tổng (/10)", "Nhận xét gần nhất"
  ]]).setFontWeight("bold").setBackground("#E6F4FB");
  if (out.length) shTD.getRange(5, 1, out.length, 9).setValues(out);
  return out;
}
