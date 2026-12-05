/**
 * ============================================================================
 * NGÂN HÀNG CÂU HỎI & QUY TẮC CHẤM DÙNG CHUNG (CÔNG NGHỆ 12 – CUỐI KÌ I)
 * Gồm 24 câu Nhiều lựa chọn (Phần I, tối đa 6,0 điểm) + 4 câu Đúng–Sai (Phần II, tối đa 4,0 điểm)
 * Quy tắc chấm mặc định: "bac-thang" (1 ý = 0,10; 2 ý = 0,25; 3 ý = 0,50; 4 ý = 1,00)
 * ============================================================================
 */

const BANK_VERSION = "CN12-CK1-2026-v1";
const BANK_CONFIG = {
  THOI_LUONG_MAC_DINH_PHUT: 45,
  CHAM_DUNG_SAI: "bac-thang", // "bac-thang" hoặc "tung-y"
  DIEM_MOI_CAU_PHAN_1: 0.25
};

const QUESTION_BANK_SERVER = [
      /* -------------------- PHẦN I: 24 CÂU NHIỀU LỰA CHỌN -------------------- */
      {
        id: "C1-v1", slot: "C1", phan: 1, chuong: 1, bai: "1.1", mucDo: "Biet",
        yccd: "Trình bày vai trò của lâm nghiệp đối với đời sống con người, môi trường và nền kinh tế",
        cauHoi: "Vai trò nào sau đây của lâm nghiệp thể hiện trực tiếp chức năng bảo vệ môi trường sinh thái?",
        dapAn: [
          "Cung cấp gỗ nguyên liệu cho sản xuất đồ nội thất và xây dựng.",
          "Tạo việc làm, tăng thu nhập ổn định cho người dân vùng nông thôn.",
          "Chống xói mòn đất, điều hòa nguồn nước và hấp thụ khí carbon dioxide.",
          "Cung cấp lâm sản ngoài gỗ phục vụ xuất khẩu và chế biến dược liệu."
        ],
        dung: 2,
        giaiThich: "Rừng giữ đất, điều hòa dòng chảy và hấp thụ CO₂ là vai trò sinh thái – môi trường trực tiếp. Các phương án còn lại thuộc nhóm vai trò kinh tế và xã hội của lâm nghiệp.",
        goiY: "Hãy tách biệt vai trò bảo vệ tự nhiên với vai trò tạo thu nhập, hàng hóa.",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C2-v1", slot: "C2", phan: 1, chuong: 1, bai: "1.2", mucDo: "Biet",
        yccd: "Nêu các nguyên nhân chủ yếu làm suy thoái tài nguyên rừng",
        cauHoi: "Nguyên nhân chủ yếu dẫn đến suy thoái tài nguyên rừng ở nước ta hiện nay là gì?",
        dapAn: [
          "Khai thác gỗ trái phép, chuyển đổi mục đích sử dụng đất rừng và cháy rừng.",
          "Thực hiện trồng dặm cây con ở những khoảng trống có tỉ lệ sống thấp.",
          "Tiến hành tỉa thưa cây rừng theo đúng mật độ kĩ thuật khi cây đã khép tán.",
          "Áp dụng biện pháp khoanh nuôi xúc tiến tái sinh rừng tự nhiên tại địa phương."
        ],
        dung: 0,
        giaiThich: "Khai thác trái phép, phá rừng chuyển đổi đất nông nghiệp/xây dựng và cháy rừng là các nguyên nhân hàng đầu làm mất và suy thoái rừng. Ba phương án còn lại là biện pháp phục hồi và chăm sóc rừng.",
        goiY: "Tìm nhóm hoạt động gây mất diện tích và giảm chất lượng rừng.",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C3-v1", slot: "C3", phan: 1, chuong: 1, bai: "1.3", mucDo: "Biet",
        yccd: "Nêu những đặc trưng cơ bản của sản xuất lâm nghiệp",
        cauHoi: "Đặc trưng cơ bản nào sau đây phản ánh đúng bản chất của sản xuất lâm nghiệp?",
        dapAn: [
          "Chu kì sản xuất ngắn, thu hoạch liên tục nhiều vụ trong cùng một năm.",
          "Chu kì kinh doanh dài, địa bàn rộng lớn và mang tính thời vụ rõ rệt.",
          "Chủ yếu diễn ra trong nhà xưởng khép kín, không chịu tác động thời tiết.",
          "Tập trung tại khu vực đô thị có hạ tầng giao thông đồng bộ, bằng phẳng."
        ],
        dung: 1,
        giaiThich: "Cây rừng sinh trưởng qua nhiều năm nên chu kì sản xuất dài, phân bố trên địa bàn rộng, địa hình phức tạp và phụ thuộc mạnh vào mùa vụ. Các phương án khác trái ngược với thực tế sản xuất lâm nghiệp.",
        goiY: "Nhớ 3 từ khóa: chu kì dài, địa bàn rộng, tính thời vụ.",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C4-v1", slot: "C4", phan: 1, chuong: 2, bai: "2.1", mucDo: "Biet",
        yccd: "Trình bày vai trò và nhiệm vụ của trồng rừng",
        cauHoi: "Nhiệm vụ chủ yếu của việc trồng rừng phòng hộ đầu nguồn là gì?",
        dapAn: [
          "Tạo vùng chuyên canh khai thác trắng gỗ lớn phục vụ xuất khẩu nhanh.",
          "Chuyển đổi đất rừng tự nhiên sang sản xuất cây lương thực ngắn ngày.",
          "Mở rộng diện tích đồng cỏ phục vụ chăn nuôi gia súc quy mô công nghiệp.",
          "Bảo vệ nguồn nước, bảo vệ đất, chống xói mòn và hạn chế thiên tai."
        ],
        dung: 3,
        giaiThich: "Rừng phòng hộ đầu nguồn có nhiệm vụ trọng tâm là giữ đất, điều tiết dòng chảy, hạn chế lũ quét và sạt lở. Rừng phòng hộ không nhằm mục đích khai thác trắng hay chuyển đổi đất trồng trọt.",
        goiY: "Tên gọi “phòng hộ” gắn với chức năng che chắn và bảo vệ thiên nhiên.",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C5-v1", slot: "C5", phan: 1, chuong: 2, bai: "2.1", mucDo: "Hieu",
        yccd: "Giải thích vai trò, nhiệm vụ của trồng rừng/chăm sóc rừng; phân tích mối quan hệ giữa trồng và chăm sóc rừng",
        cauHoi: "Vì sao sau khi trồng rừng mới cần kết hợp chặt chẽ các biện pháp chăm sóc rừng trong những năm đầu?",
        dapAn: [
          "Giúp loại bỏ hoàn toàn nhu cầu chọn giống tốt và làm đất trước khi trồng.",
          "Giảm cạnh tranh ánh sáng, nước, dinh dưỡng giúp cây con đạt tỉ lệ sống cao.",
          "Làm cây rừng ngừng phát triển tán lá để tập trung thu hoạch gỗ ngay năm đầu.",
          "Thay thế hoàn toàn vai trò của rừng tự nhiên trong bảo tồn nguồn gene."
        ],
        dung: 1,
        giaiThich: "Trồng rừng tạo tiền đề mật độ ban đầu, còn chăm sóc (làm cỏ, vun xới, tưới, dặm) giúp cây non vượt qua cạnh tranh của cỏ dại, nâng tỉ lệ sống và sinh trưởng đồng đều.",
        goiY: "Cây rừng mới trồng còn yếu, dễ bị cỏ dại chèn ép nếu không chăm sóc.",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C6-v1", slot: "C6", phan: 1, chuong: 2, bai: "2.2", mucDo: "Biet",
        yccd: "Trình bày các giai đoạn sinh trưởng của cây rừng",
        cauHoi: "Đa số loài cây rừng lấy gỗ trải qua các giai đoạn sinh trưởng, phát triển theo trình tự nào?",
        dapAn: [
          "Giai đoạn non → Giai đoạn gần thành thục → Giai đoạn thành thục → Giai đoạn già cỗi.",
          "Giai đoạn già cỗi → Giai đoạn thành thục → Giai đoạn gần thành thục → Giai đoạn non.",
          "Giai đoạn thành thục → Giai đoạn non → Giai đoạn già cỗi → Giai đoạn gần thành thục.",
          "Giai đoạn nảy mầm → Giai đoạn thu hoạch → Giai đoạn non → Giai đoạn gần thành thục."
        ],
        dung: 0,
        giaiThich: "Cây trải qua bốn giai đoạn: non → gần thành thục → thành thục → già cỗi. Lần ra hoa đầu tiên đánh dấu cây chuyển từ giai đoạn non sang giai đoạn gần thành thục (SGK Công nghệ 12 – Lâm nghiệp, thủy sản, Kết nối tri thức với cuộc sống, Bài 4, tr. 24–25).",
        goiY: "Hãy xét các giai đoạn trước và sau lần ra hoa đầu tiên của cây.",
        canXacMinh: false, ghiChuGV: "Đã đối chiếu Bài 4, mục II, tr. 24–25 của SGK."
      },
      {
        id: "C7-v1", slot: "C7", phan: 1, chuong: 2, bai: "2.2", mucDo: "Hieu",
        yccd: "Phân tích các giai đoạn sinh trưởng của cây rừng",
        cauHoi: "Vì sao ở giai đoạn non, người trồng rừng phải tập trung làm cỏ, vun xới và bảo vệ cây kĩ nhất?",
        dapAn: [
          "Cây đã đạt năng suất gỗ tối đa nên cần chăm sóc để khai thác ngay.",
          "Tán cây đã khép kín hoàn toàn, che phủ toàn bộ tầng cỏ dại dưới đất.",
          "Bộ rễ và thân cây còn yếu, sức chống chịu kém nhưng phản ứng tốt với chăm sóc.",
          "Cây đã ngừng tăng trưởng chiều cao và bắt đầu bước vào thời kì suy thoái."
        ],
        dung: 2,
        giaiThich: "Ở giai đoạn non, cây rừng dễ bị tổn thương bởi cỏ dại, sâu bệnh và thời tiết bất lợi; chăm sóc đúng lúc giúp cây nhanh bén rễ, vượt tầng cỏ và tạo đà sinh trưởng cho các giai đoạn sau.",
        goiY: "So sánh sức chống chịu của cây con với cây trưởng thành.",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C8-v1", slot: "C8", phan: 1, chuong: 2, bai: "2.2", mucDo: "VanDung",
        yccd: "Vận dụng quy luật sinh trưởng, phát triển của cây rừng vào thực tiễn trồng, chăm sóc và bảo vệ rừng ở địa phương",
        cauHoi: "Một hộ dân ở vùng Đồng Tháp Mười quản lí lô rừng tràm đã có một số cây già cỗi, sâu bệnh nặng, trong khi các cây xung quanh vẫn đang thành thục khỏe mạnh. Biện pháp xử lí hợp lí nhất là gì?",
        dapAn: [
          "Khai thác trắng toàn bộ lô rừng tràm trong một đợt để dễ trồng lại từ đầu.",
          "Giữ nguyên các cây già cỗi bị sâu bệnh để làm nguồn hạt giống cho vụ sau.",
          "Chặt bỏ các cây khỏe mạnh xung quanh nhằm nhường không gian cho cây già cỗi.",
          "Chặt vệ sinh, khai thác chọn những cây già cỗi sâu bệnh và giữ lại cây khỏe."
        ],
        dung: 3,
        giaiThich: "Cây già cỗi có sức đề kháng suy giảm, dễ thành ổ sâu bệnh lây lan; chặt vệ sinh chọn lọc vừa tận thu gỗ, vừa tạo không gian ánh sáng cho quần thể cây khỏe tiếp tục phát triển.",
        goiY: "Áp dụng hiểu biết về giai đoạn già cỗi để bảo vệ cả lô rừng.",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C9-v1", slot: "C9", phan: 1, chuong: 2, bai: "2.3", mucDo: "Hieu",
        yccd: "Tóm tắt yêu cầu kĩ thuật của các biện pháp chăm sóc rừng",
        cauHoi: "Trong kĩ thuật chăm sóc rừng trồng, mục đích chính của việc tỉa cành hợp lí vào đầu mùa khô là gì?",
        dapAn: [
          "Giúp vết cắt nhanh liền sẹo, giảm mắt chết trên thân gỗ và tăng phẩm chất gỗ.",
          "Thay thế hoàn toàn bước làm cỏ và bón phân thúc cho rừng mới trồng.",
          "Làm giảm nhanh số lượng cây trên đơn vị diện tích thay cho biện pháp tỉa thưa.",
          "Kích thích cây ra thật nhiều cành nhánh thấp sát mặt đất để giữ ẩm."
        ],
        dung: 0,
        giaiThich: "Tỉa cành khô, cành sâu bệnh ở phần tán dưới vào thời điểm khô ráo giúp hạn chế nấm bệnh xâm nhập vết cắt, mau liền sẹo, giảm mắt chết và nâng cao chất lượng thân gỗ.",
        goiY: "Liên hệ giữa vết cắt cành trong thời tiết khô ráo với chất lượng thân gỗ.",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C10-v1", slot: "C10", phan: 1, chuong: 3, bai: "3.1", mucDo: "Biet",
        yccd: "Trình bày ý nghĩa của việc bảo vệ và khai thác tài nguyên rừng bền vững",
        cauHoi: "Ý nghĩa cốt lõi của việc bảo vệ và khai thác tài nguyên rừng bền vững là gì?",
        dapAn: [
          "Cấm tuyệt đối mọi hoạt động trồng rừng sản xuất và sử dụng lâm sản.",
          "Duy trì đa dạng sinh học, bảo tồn nguồn gene và đáp ứng nhu cầu lâu dài.",
          "Tối đa hóa sản lượng gỗ khai thác trong ngắn hạn bất chấp khả năng tái sinh.",
          "Thay thế toàn bộ rừng tự nhiên đa loài bằng rừng thuần loài lấy gỗ nhanh."
        ],
        dung: 1,
        giaiThich: "Phát triển lâm nghiệp bền vững kết hợp hài hòa giữa bảo tồn hệ sinh thái, đa dạng sinh học với khai thác hợp lí để rừng luôn có khả năng tái tạo cho thế hệ tương lai.",
        goiY: "Từ khóa “bền vững” luôn cân bằng giữa bảo vệ sinh thái và sử dụng lâu dài.",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C11-v1", slot: "C11", phan: 1, chuong: 4, bai: "4.2", mucDo: "Biet",
        yccd: "Nêu cách phân loại thủy sản theo đặc tính sinh vật học",
        cauHoi: "Dựa vào đặc điểm cấu tạo (đặc tính sinh vật học), động vật thủy sản thường được chia thành những nhóm phổ biến nào?",
        dapAn: [
          "Nhóm bản địa, nhóm nhập nội và nhóm lai tạo nhân tạo.",
          "Nhóm nuôi quảng canh, nhóm bán thâm canh và nhóm nuôi thâm canh.",
          "Nhóm cá, nhóm giáp xác, nhóm thân mềm và nhóm bò sát – lưỡng cư.",
          "Nhóm xuất khẩu tươi sống, nhóm chế biến đông lạnh và nhóm làm thức ăn."
        ],
        dung: 2,
        giaiThich: "Phân loại theo cấu tạo (đặc tính sinh vật học) chia thủy sản thành nhóm cá, nhóm giáp xác (tôm, cua), nhóm thân mềm (nghêu, sò, mực) và nhóm bò sát – lưỡng cư. Bản địa/nhập nội thuộc phân loại theo nguồn gốc.",
        goiY: "Phân biệt tiêu chí “cấu tạo cơ thể” với “nguồn gốc xuất xứ” và “phương thức nuôi”.",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C12-v1", slot: "C12", phan: 1, chuong: 4, bai: "4.2", mucDo: "Hieu",
        yccd: "Phân loại các loại thủy sản theo nguồn gốc",
        cauHoi: "Vì sao cá diếc và cá hồi vân đều sống trong môi trường nước ngọt nhưng được xếp vào hai nhóm nguồn gốc khác nhau?",
        dapAn: [
          "Do một loài được nuôi trong ao đất còn loài kia chỉ nuôi trong bể xi măng.",
          "Do phân loại theo nguồn gốc dựa vào xuất xứ bản địa hay nhập nội, không dựa vào độ mặn.",
          "Do cá diếc thuộc nhóm thân mềm còn cá hồi vân thuộc nhóm giáp xác nước ngọt.",
          "Do tiêu chí nguồn gốc chỉ căn cứ vào kích thước cá thể khi đạt tuổi trưởng thành."
        ],
        dung: 1,
        giaiThich: "Cá diếc phân bố tự nhiên tại Việt Nam (thủy sản bản địa), còn cá hồi vân được du nhập từ nước ngoài (thủy sản nhập nội). Độ mặn là tiêu chí môi trường sống, không phải tiêu chí nguồn gốc.",
        goiY: "Nhớ lại cặp khái niệm “bản địa” và “nhập nội”.",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C13-v1", slot: "C13", phan: 1, chuong: 4, bai: "4.2", mucDo: "Hieu",
        yccd: "Phân loại các loại thủy sản theo đặc tính sinh vật học",
        cauHoi: "Dựa vào đặc điểm cấu tạo cơ thể, cặp đối tượng thủy sản nào sau đây thuộc cùng nhóm giáp xác?",
        dapAn: [
          "Tôm thẻ chân trắng và cua biển.",
          "Cá tra và nghêu Bến Tre.",
          "Sò huyết và mực ống.",
          "Cá rô phi và ốc bươu đen."
        ],
        dung: 0,
        giaiThich: "Tôm thẻ chân trắng và cua biển đều là động vật chân khớp có lớp vỏ giáp che chở bên ngoài nên thuộc nhóm giáp xác. Nghêu, sò huyết, mực ống, ốc thuộc nhóm thân mềm; cá tra, cá rô phi thuộc nhóm cá.",
        goiY: "Nhóm giáp xác là động vật chân khớp có lớp vỏ giáp bảo vệ.",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C14-v1", slot: "C14", phan: 1, chuong: 4, bai: "4.2", mucDo: "VanDung",
        yccd: "Phân loại các loại thủy sản của địa phương vào các nhóm phù hợp theo nguồn gốc và đặc tính sinh vật học",
        cauHoi: "Một cơ sở nuôi thủy sản tại vùng Đồng bằng sông Cửu Long có các đối tượng: cá tra, tôm càng xanh, ốc bươu đen và cá tầm nhập nội. Nhận định phân loại nào sau đây đúng?",
        dapAn: [
          "Nhóm giáp xác gồm tôm càng xanh và ốc bươu đen; nhóm nhập nội gồm cá tra.",
          "Nhóm thân mềm gồm cá tra và ốc bươu đen; nhóm bản địa gồm cá tầm.",
          "Nhóm thân mềm gồm ốc bươu đen; nhóm giáp xác gồm tôm càng xanh; nhóm nhập nội gồm cá tầm.",
          "Cả bốn loài đều thuộc nhóm thủy sản nước mặn và có cùng nguồn gốc nhập nội."
        ],
        dung: 2,
        giaiThich: "Ốc bươu đen thuộc nhóm thân mềm; tôm càng xanh thuộc nhóm giáp xác; cá tra và cá tầm thuộc nhóm cá, trong đó cá tầm là loài nhập nội còn cá tra là loài bản địa vùng ĐBSCL.",
        goiY: "Xếp từng loài vào đúng 2 trục: Cấu tạo (cá/giáp xác/thân mềm) và Nguồn gốc (bản địa/nhập nội).",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C15-v1", slot: "C15", phan: 1, chuong: 4, bai: "4.3", mucDo: "Biet",
        yccd: "Nêu đặc điểm của một số phương thức nuôi thủy sản phổ biến ở nước ta",
        cauHoi: "Đặc điểm nổi bật của phương thức nuôi thủy sản quảng canh là gì?",
        dapAn: [
          "Mật độ thả giống rất cao, sử dụng hoàn toàn thức ăn công nghiệp viên nổi.",
          "Chủ động kiểm soát toàn bộ chỉ tiêu môi trường bằng hệ thống cảm biến IoT.",
          "Đầu tư cơ sở vật chất lớn và bổ sung đồng thời thức ăn tự nhiên lẫn nhân tạo.",
          "Phụ thuộc hoàn toàn vào nguồn con giống, thức ăn tự nhiên và điều kiện môi trường."
        ],
        dung: 3,
        giaiThich: "Nuôi quảng canh thả mật độ rất thấp, ít đầu tư, con giống và thức ăn hoàn toàn dựa vào tự nhiên nên năng suất thấp. Các đặc điểm còn lại thuộc nuôi bán thâm canh và thâm canh.",
        goiY: "Quảng canh là hình thức nuôi đơn giản nhất, dựa vào tự nhiên.",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C16-v1", slot: "C16", phan: 1, chuong: 4, bai: "4.3", mucDo: "Hieu",
        yccd: "Phân tích ưu và nhược điểm của một số phương thức nuôi thủy sản phổ biến",
        cauHoi: "Vì sao nuôi thủy sản thâm canh cho năng suất rất cao nhưng lại tiềm ẩn rủi ro lớn về dịch bệnh và môi trường nếu quản lí chưa tốt?",
        dapAn: [
          "Vì mật độ thả nuôi lớn và lượng thức ăn công nghiệp nhiều dễ làm thiếu oxygen, tích tụ chất thải hữu cơ.",
          "Vì ao nuôi thâm canh không sử dụng thức ăn công nghiệp nên thủy sản dễ bị suy dinh dưỡng.",
          "Vì mật độ thả nuôi quá thưa khiến thủy sản khó tìm được thức ăn và chậm lớn.",
          "Vì nuôi thâm canh hoàn toàn không có sự can thiệp kĩ thuật của người nuôi."
        ],
        dung: 0,
        giaiThich: "Mật độ dày và lượng thức ăn lớn tạo ra nhiều chất thải hữu cơ, làm tăng nhu cầu tiêu thụ oxygen hòa tan và dễ phát sinh khí độc, mầm bệnh nếu không quản lí chặt chẽ.",
        goiY: "Liên hệ mật độ thả dày + thức ăn nhiều với chất lượng nước ao.",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C17-v1", slot: "C17", phan: 1, chuong: 4, bai: "4.4", mucDo: "Biet",
        yccd: "Nêu xu hướng phát triển của thủy sản ở Việt Nam",
        cauHoi: "Xu hướng phát triển bền vững của ngành thủy sản Việt Nam hiện nay là gì?",
        dapAn: [
          "Tăng tối đa khai thác tận diệt ven bờ và giảm dần diện tích nuôi trồng.",
          "Phát triển nuôi trồng công nghệ cao, tuần hoàn, đạt chuẩn VietGAP/GlobalGAP và bảo vệ nguồn lợi.",
          "Bỏ qua truy xuất nguồn gốc để hạ giá thành sản phẩm xuất khẩu.",
          "Chuyển toàn bộ vùng nuôi công nghệ cao về hình thức quảng canh truyền thống."
        ],
        dung: 1,
        giaiThich: "Ngành thủy sản Việt Nam hướng tới tăng tỉ trọng nuôi trồng, ứng dụng công nghệ cao (CNSH, IoT, hệ thống tuần hoàn), áp dụng tiêu chuẩn an toàn (VietGAP, GlobalGAP) gắn với bảo vệ nguồn lợi tự nhiên.",
        goiY: "Tìm phương án gắn với công nghệ cao, tiêu chuẩn sạch và bảo vệ nguồn lợi.",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C18-v1", slot: "C18", phan: 1, chuong: 4, bai: "4.5", mucDo: "Biet",
        yccd: "Nêu những yêu cầu cơ bản với người lao động của một số ngành nghề phổ biến trong thủy sản",
        cauHoi: "Nhóm phẩm chất và năng lực nào sau đây là yêu cầu cơ bản đối với người lao động trong lĩnh vực thủy sản?",
        dapAn: [
          "Có năng khiếu hội họa, âm nhạc nhưng không cần am hiểu đặc tính sinh vật.",
          "Ưu tiên làm việc thật nhanh kể cả khi bỏ qua quy trình an toàn sinh học.",
          "Chỉ cần kĩ năng bán hàng trực tuyến mà không cần sức khỏe tốt.",
          "Chăm chỉ, chịu khó, yêu thiên nhiên, có sức khỏe tốt và kiến thức kĩ thuật nuôi, phòng bệnh."
        ],
        dung: 3,
        giaiThich: "Lao động thủy sản thường làm việc ngoài trời, gắn với sinh vật sống nên đòi hỏi sức khỏe tốt, sự kiên trì, trách nhiệm cao, yêu thiên nhiên và nắm vững quy trình kĩ thuật.",
        goiY: "Nghề thủy sản gắn chặt với sinh vật sống và môi trường nước ngoài trời.",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C19-v1", slot: "C19", phan: 1, chuong: 5, bai: "5.1", mucDo: "Biet",
        yccd: "Nêu các tiêu chuẩn chung về môi trường nuôi thủy sản",
        cauHoi: "Màu nước ao nuôi nào sau đây thường được xem là phù hợp cho các loài thủy sản nước ngọt (như cá rô phi, cá tra)?",
        dapAn: [
          "Màu xanh nhạt (xanh nõn chuối), thể hiện mật độ tảo lục phát triển tốt.",
          "Màu đỏ gạch đậm do nước mang nhiều phù sa lơ lửng dày đặc.",
          "Màu xanh rêu đậm đóng váng dày trên mặt nước do tảo lam bùng phát.",
          "Màu đen sẫm có mùi hôi thối bốc lên từ lớp bùn đáy ao."
        ],
        dung: 0,
        giaiThich: "Nước ngọt nuôi thủy sản thích hợp có màu xanh nhạt (xanh nõn chuối) nhờ tảo lục có lợi. Nước lợ/mặn phù hợp có màu vàng nâu (màu nước trà). Các màu còn lại báo hiệu môi trường ao bất lợi.",
        goiY: "Nhớ màu nước chuẩn cho nước ngọt (xanh nõn chuối) và nước lợ/mặn (vàng nâu).",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C20-v1", slot: "C20", phan: 1, chuong: 5, bai: "5.1", mucDo: "Biet",
        yccd: "Trình bày các yêu cầu chính của môi trường nuôi thủy sản (nguồn nước, độ trong của nước, nồng độ oxygen trong nước…)",
        cauHoi: "Trong các chỉ tiêu đánh giá môi trường nước ao nuôi, chỉ tiêu nào thuộc nhóm chỉ tiêu thủy hóa?",
        dapAn: [
          "Nhiệt độ nước ao nuôi.",
          "Độ trong của nước đo bằng đĩa Secchi.",
          "Hàm lượng oxygen hòa tan (DO) và độ pH của nước.",
          "Màu sắc nước quan sát bằng mắt thường."
        ],
        dung: 2,
        giaiThich: "Oxygen hòa tan (DO), pH, độ mặn và khí độc (như NH₃) là các chỉ tiêu thủy hóa. Nhiệt độ, độ trong và màu nước thuộc nhóm chỉ tiêu thủy lí.",
        goiY: "Thủy hóa liên quan đến tính chất hóa học và các chất khí/muối hòa tan trong nước.",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C21-v1", slot: "C21", phan: 1, chuong: 5, bai: "5.1", mucDo: "Hieu",
        yccd: "Phân tích các yêu cầu chính của môi trường nuôi thủy sản",
        cauHoi: "Vì sao khi nước ao nuôi cá quá đục (độ trong quá thấp) lại dễ dẫn đến tình trạng suy giảm hàm lượng oxygen hòa tan?",
        dapAn: [
          "Nước quá đục làm tăng cường ánh sáng chiếu xuống đáy nên cá ngừng hô hấp.",
          "Hạt lơ lửng cản trở ánh sáng truyền vào nước, làm giảm quang hợp của thực vật phù du.",
          "Độ trong thấp làm nước ao tự động mất hoàn toàn muối khoáng hòa tan.",
          "Nước đục khiến nhiệt độ nước luôn giảm xuống dưới ngưỡng đóng băng."
        ],
        dung: 1,
        giaiThich: "Độ trong quá thấp ngăn cản ánh sáng xuyên xuống tầng nước, làm giảm khả năng quang hợp tạo oxygen của tảo và thực vật phù du, đồng thời hạt phù sa còn bám vào mang cá gây khó hô hấp.",
        goiY: "Ánh sáng yếu ảnh hưởng trực tiếp tới quá trình quang hợp tạo oxygen trong ao.",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C22-v1", slot: "C22", phan: 1, chuong: 5, bai: "5.1", mucDo: "Hieu",
        yccd: "Phân tích ảnh hưởng của một số yếu tố phi sinh học đến môi trường nuôi thủy sản",
        cauHoi: "Khi ao nuôi mật độ cao tích tụ nhiều thức ăn dư thừa và chất thải hữu cơ, chuỗi biến đổi môi trường nào sau đây xảy ra?",
        dapAn: [
          "Chất hữu cơ tăng → vi sinh vật phân hủy mạnh → tiêu tốn nhiều oxygen hòa tan và phát sinh khí độc.",
          "Chất hữu cơ tăng → hàm lượng oxygen hòa tan tăng vọt → nước ao trong sạch hơn.",
          "Thức ăn thừa tăng → độ pH luôn giữ nguyên tuyệt đối → không ảnh hưởng đến cá nuôi.",
          "Chất thải tăng → toàn bộ vi khuẩn gây bệnh tự tiêu biến → giảm chi phí xử lí nước."
        ],
        dung: 0,
        giaiThich: "Thức ăn thừa và mùn bã hữu cơ bị vi sinh vật phân hủy sẽ tiêu thụ mạnh oxygen hòa tan (làm giảm DO) và sinh ra các khí độc như NH₃, H₂S gây sốc hoặc chết thủy sản.",
        goiY: "Quá trình phân hủy chất hữu cơ trong nước tiêu tốn oxygen và tạo khí độc.",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C23-v1", slot: "C23", phan: 1, chuong: 5, bai: "5.1", mucDo: "VanDung",
        yccd: "Xác định các yếu tố ảnh hưởng đến môi trường nuôi thủy sản ở gia đình, địa phương và đề xuất giải pháp khắc phục",
        cauHoi: "Vào khoảng 5 giờ 30 sáng, hộ nuôi cá rô phi tại Cai Lậy thấy cá nổi đầu hàng loạt trên mặt ao, kết quả đo oxygen hòa tan (DO) thấp hơn nhiều so với ngưỡng thích hợp. Giải pháp xử lí cấp bách và đúng kĩ thuật nhất là gì?",
        dapAn: [
          "Tăng gấp đôi lượng thức ăn công nghiệp ngay lập tức để cá có thêm sức khỏe.",
          "Thả bổ sung thêm cá giống mới vào ao để tăng khả năng khuấy đảo nước.",
          "Ngừng cho ăn tạm thời và vận hành ngay hệ thống quạt nước hoặc máy sục khí tăng DO.",
          "Che kín toàn bộ mặt ao suốt ban ngày để ngăn ánh sáng mặt trời chiếu xuống."
        ],
        dung: 2,
        giaiThich: "Cá nổi đầu lúc sáng sớm kèm DO thấp là dấu hiệu thiếu oxygen nghiêm trọng. Cần bật ngay quạt nước/máy sục khí để hòa tan oxygen từ không khí vào nước và tạm ngừng cho ăn để tránh làm tăng tiêu hao oxygen.",
        goiY: "Khi thiếu oxygen cấp tính, ưu tiên bổ sung oxygen nhanh và giảm tải chất thải.",
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "C24-v1", slot: "C24", phan: 1, chuong: 5, bai: "5.1", mucDo: "VanDung",
        yccd: "Đo/đọc một số chỉ tiêu cơ bản của nước nuôi thủy sản (dạng tình huống: chọn dụng cụ, cách đo, đọc kết quả; chỉ dùng chỉ tiêu và ngưỡng có trong SGK)",
        cauHoi: "Một học sinh dùng máy đo cầm tay đang ở chế độ đo pH và muốn chuyển sang so sánh hàm lượng oxygen hòa tan (DO) giữa đầu cống cấp nước và góc cuối ao. Thao tác nào sau đây đúng kĩ thuật?",
        dapAn: [
          "Giữ nguyên chế độ pH, cắm đầu đo vào một vị trí rồi tự quy đổi sang giá trị DO.",
          "Lấy nước ở hai vị trí trộn chung vào một xô nhựa rồi đo một lần để tiết kiệm thời gian.",
          "Cắm điện cực trực tiếp xuống ao khi chưa tháo nắp bảo vệ để tránh bẩn đầu đo.",
          "Chuyển máy sang chế độ đo DO, mở nắp bảo vệ điện cực, đo riêng từng vị trí, chờ số ổn định rồi ghi lại."
        ],
        dung: 3,
        giaiThich: "Để so sánh chính xác hai vị trí, phải chuyển thiết bị sang đúng chế độ DO, tháo nắp bảo vệ đầu dò, đo tách biệt từng điểm (không trộn mẫu) và đợi giá trị hiển thị ổn định trước khi ghi nhận.",
        goiY: "Muốn so sánh hai điểm thì không được trộn mẫu và luôn chọn đúng chế độ đo.",
        canXacMinh: false, ghiChuGV: ""
      },

      /* -------------------- PHẦN II: 4 CÂU ĐÚNG – SAI -------------------- */
      {
        id: "DS1-v1", slot: "DS1", phan: 2, chuong: 3, bai: "3.2",
        dan: "Một địa phương vùng ngập nước Đồng bằng sông Cửu Long có diện tích rừng tràm phòng hộ và rừng sản xuất xen kẽ đất canh tác nông nghiệp. Vào mùa khô, nguy cơ cháy rừng và khai thác gỗ trái phép tăng cao; một số hộ đề nghị chặt trắng rừng phòng hộ để lấy đất trồng cây ngắn ngày.",
        y: [
          {
            nhan: "a", mucDo: "Biet",
            noiDung: "Tuần tra kiểm soát, phòng cháy chữa cháy rừng và tuyên truyền nâng cao ý thức cộng đồng là những biện pháp bảo vệ rừng phổ biến.",
            dung: true,
            giaiThich: "Đúng. Đây là các nhóm biện pháp cơ bản, phổ biến trong bảo vệ tài nguyên rừng hiện nay."
          },
          {
            nhan: "b", mucDo: "Hieu",
            noiDung: "So với khai thác chọn, biện pháp khai thác trắng luôn giữ được tán rừng che phủ liên tục và hoàn toàn không gây xói mòn đất.",
            dung: false,
            giaiThich: "Sai. Khai thác trắng chặt toàn bộ cây trên khoảnh rừng nên làm mất lớp tán che phủ, dễ gây rửa trôi và xói mòn đất hơn nhiều so với khai thác chọn."
          },
          {
            nhan: "c", mucDo: "VanDung",
            noiDung: "Thực trạng nguy cơ cháy rừng mùa khô và ý định chuyển đổi rừng phòng hộ sang cây ngắn ngày cho thấy công tác bảo vệ rừng tại địa phương đang đối mặt nhiều áp lực cần sớm khắc phục.",
            dung: true,
            giaiThich: "Đúng. Cháy rừng và áp lực chuyển đổi mục đích sử dụng đất rừng phòng hộ là nguy cơ trực tiếp làm suy thoái tài nguyên rừng."
          },
          {
            nhan: "d", mucDo: "VanDung",
            noiDung: "Địa phương nên đồng ý cho chặt trắng toàn bộ khu rừng tràm phòng hộ trong mùa khô để tăng thu nhập nhanh cho người dân.",
            dung: false,
            giaiThich: "Sai. Rừng phòng hộ có chức năng bảo vệ sinh thái, nguồn nước nên không được phép chặt trắng; cần giữ rừng, tăng cường phòng cháy mùa khô và phát triển sinh kế bền vững dưới tán rừng."
          }
        ],
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "DS2-v1", slot: "DS2", phan: 2, chuong: 4, bai: "4.1",
        dan: "Tại khu vực Đồng bằng sông Cửu Long, nhiều hợp tác xã nuôi cá tra và tôm càng xanh đang liên kết với doanh nghiệp chế biến xuất khẩu, từng bước áp dụng cảm biến theo dõi môi trường nước và ghi chép nhật kí điện tử truy xuất nguồn gốc, đồng thời tuyên truyền người dân không đánh bắt bằng xung điện trên sông rạch.",
        y: [
          {
            nhan: "a", mucDo: "Biet",
            noiDung: "Thủy sản đóng vai trò cung cấp thực phẩm giàu protein, tạo việc làm, đóng góp kim ngạch xuất khẩu và góp phần bảo vệ chủ quyền biển đảo.",
            dung: true,
            giaiThich: "Đúng. Đây là các vai trò trọng tâm của ngành thủy sản đối với đời sống, kinh tế – xã hội và an ninh quốc phòng."
          },
          {
            nhan: "b", mucDo: "Hieu",
            noiDung: "Trong bối cảnh cách mạng công nghiệp 4.0, ứng dụng công nghệ số và tự động hóa giúp nâng cao năng suất, kiểm soát chất lượng và mở rộng triển vọng xuất khẩu thủy sản.",
            dung: true,
            giaiThich: "Đúng. Công nghệ 4.0 (IoT, cảm biến, truy xuất điện tử) giúp giám sát ao nuôi chính xác, giảm rủi ro và đáp ứng yêu cầu khắt khe của thị trường quốc tế."
          },
          {
            nhan: "c", mucDo: "VanDung",
            noiDung: "Để bảo vệ nguồn lợi thủy sản tự nhiên trên sông rạch, cộng đồng cần khuyến khích sử dụng lưới mắt thật nhỏ và xung điện để thu hoạch nhanh hơn.",
            dung: false,
            giaiThich: "Sai. Xung điện và lưới mắt quá nhỏ là hình thức khai thác tận diệt, phá hủy cả cá giống và hệ sinh thái thủy sinh nên bị nghiêm cấm."
          },
          {
            nhan: "d", mucDo: "VanDung",
            noiDung: "Việc liên kết hợp tác xã nuôi cá tra, tôm càng xanh đạt chuẩn tại địa phương góp phần nâng giá trị nông sản và tạo sinh kế bền vững cho người dân vùng ĐBSCL.",
            dung: true,
            giaiThich: "Đúng. Sản xuất theo chuỗi liên kết và tiêu chuẩn sạch giúp ổn định đầu ra, nâng cao thu nhập và bảo vệ môi trường vùng nuôi."
          }
        ],
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "DS3-v1", slot: "DS3", phan: 2, chuong: 5, bai: "5.2",
        dan: "Một hộ nuôi cá tại Đồng Tháp chuẩn bị cấp nước vào ao nuôi mới: nước được bơm qua túi lọc vào ao lắng, sau đó khử khuẩn bằng chlorine nhưng mới quạt nước được 3 ngày (chưa kiểm tra hết dư chlorine) đã dự định bơm ngay vào ao thả cá giống. Ở ao nuôi cũ vừa thu hoạch, nước đáy giàu mùn bã hữu cơ và có mùi hôi khí độc NH₃.",
        y: [
          {
            nhan: "a", mucDo: "Biet",
            noiDung: "Thức ăn dư thừa, chất thải thủy sản và hóa chất tồn dư là những nguyên nhân gây ô nhiễm môi trường nuôi, làm thủy sản dễ mắc bệnh và giảm năng suất.",
            dung: true,
            giaiThich: "Đúng. Ô nhiễm nước ao làm suy giảm sức đề kháng, phát sinh dịch bệnh và ảnh hưởng trực tiếp tới năng suất vụ nuôi."
          },
          {
            nhan: "b", mucDo: "Hieu",
            noiDung: "Trong xử lí nước trước khi nuôi, các bước cơ bản thường gồm lắng lọc loại cặn rác, diệt tạp – khử khuẩn và khử hết dư hóa chất trước khi cấp vào ao nuôi.",
            dung: true,
            giaiThich: "Đúng. Cần loại bỏ tạp chất cơ học, diệt mầm bệnh và đảm bảo hết tồn dư hóa chất để không gây độc cho con giống."
          },
          {
            nhan: "c", mucDo: "VanDung",
            noiDung: "Hộ nuôi có thể bơm ngay nước vừa khử chlorine sau 3 ngày vào thả cá giống mà không cần kiểm tra dư lượng hóa chất.",
            dung: false,
            giaiThich: "Sai. Chlorine còn tồn dư trong nước sẽ gây độc trực tiếp cho cá giống; bắt buộc phải quạt nước đủ thời gian và kiểm tra hết dư hóa chất mới được cấp vào ao thả giống."
          },
          {
            nhan: "d", mucDo: "VanDung",
            noiDung: "Với ao nước thải giàu mùn bã hữu cơ và khí độc NH₃ sau thu hoạch, hộ nuôi có thể áp dụng chế phẩm vi sinh vật có lợi phù hợp để phân giải chất hữu cơ và chuyển hóa khí độc trước khi xả.",
            dung: true,
            giaiThich: "Đúng. Công nghệ sinh học sử dụng các nhóm vi sinh vật chuyên biệt (phân giải hữu cơ, chuyển hóa nitrogen) là giải pháp xử lí nước thải an toàn và thân thiện môi trường."
          }
        ],
        canXacMinh: false, ghiChuGV: ""
      },
      {
        id: "DS4-v1", slot: "DS4", phan: 2, chuong: 5, bai: "5.3",
        dan: "Gia đình em nuôi cá tra và cá rô phi tại vùng Cai Lậy. Trong đợt nắng nóng kéo dài, nhiệt độ nước mặt buổi trưa tăng cao; đồng thời vào sáng sớm hôm sau, ao cá có biểu hiện giảm oxygen hòa tan. Gia đình đang xây dựng lịch theo dõi định kì các yếu tố môi trường ao nuôi.",
        y: [
          {
            nhan: "a", mucDo: "Biet",
            noiDung: "Định kì đo và theo dõi các chỉ tiêu nhiệt độ, pH, độ trong, oxygen hòa tan và quản lí lượng thức ăn là những biện pháp quản lí môi trường nuôi thủy sản phổ biến.",
            dung: true,
            giaiThich: "Đúng. Theo dõi định kì các yếu tố thủy lí, thủy hóa và quản lí thức ăn giúp phát hiện sớm biến động xấu của ao nuôi."
          },
          {
            nhan: "b", mucDo: "Hieu",
            noiDung: "Quản lí tốt môi trường nuôi không chỉ giúp thủy sản sinh trưởng nhanh mà còn giảm nguy cơ bùng phát dịch bệnh và hạn chế chi phí xử lí sự cố.",
            dung: true,
            giaiThich: "Đúng. Phòng ngừa và duy trì môi trường ổn định luôn hiệu quả, ít tốn kém hơn xử lí khi ao đã ô nhiễm nặng."
          },
          {
            nhan: "c", mucDo: "VanDung",
            noiDung: "Tình huống 1 (nắng nóng buổi trưa): Nên giảm bớt lượng thức ăn vào thời điểm nắng gắt, dùng lưới che mát hoặc cấp bổ sung nguồn nước mát đã xử lí để ổn định nhiệt độ ao.",
            dung: true,
            giaiThich: "Đúng. Che nắng, bổ sung nước mát hợp lí và điều chỉnh khẩu phần ăn giúp tránh sốc nhiệt và giảm tích tụ thức ăn thừa trong ngày nắng nóng."
          },
          {
            nhan: "d", mucDo: "VanDung",
            noiDung: "Tình huống 2 (giảm oxygen sáng sớm): Nên bỏ hẳn lịch đo oxygen lúc rạng sáng và chỉ đo vào buổi trưa vì ban đêm cá không tiêu thụ oxygen.",
            dung: false,
            giaiThich: "Sai. Ban đêm cả cá và tảo đều hô hấp tiêu thụ oxygen trong khi không có quang hợp nên oxygen thường xuống thấp nhất lúc sáng sớm; cần ưu tiên kiểm tra vào thời điểm này."
          }
        ],
        canXacMinh: false, ghiChuGV: ""
      }
    ];
