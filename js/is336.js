const D={
 "models": [
  [
   "Riêng dữ liệu → lệch quyết định. Chung mã, chung quy trình → giảm nhập lại và giao thiếu.",
   "Ốc đảo thông tin hình thành khi mỗi phòng ban thu thập và lưu dữ liệu theo cách riêng, còn việc trao đổi phụ thuộc vào email hoặc bảng tính. Mỗi bộ phận có thể xử lý đúng theo số liệu của mình nhưng toàn doanh nghiệp vẫn ra quyết định sai vì các bản dữ liệu khác nhau về mã, đơn vị tính hoặc thời điểm cập nhật.",
   "Ví dụ, bảng bán hàng ghi còn 8 kệ. Kho vừa giao 3 kệ nhưng chưa gửi báo cáo mới. Nhân viên nhận đơn 8 kệ, khiến doanh nghiệp thiếu 3 kệ, phải giao nhiều lần và điều chỉnh chứng từ. Kế toán còn phải nhập lại thông tin đơn hàng nên dễ phát sinh sai lệch.",
   "ERP thống nhất mã hàng và liên kết các bước trên cùng nguồn dữ liệu. Khi nhận đơn, nhân viên kiểm tra số khả dụng sau các cam kết trước. Hệ thống có thể giữ 5 kệ, báo thiếu 3 và chuyển nhu cầu bổ sung cho bộ phận phụ trách. Kho và kế toán kế thừa thông tin từ chứng từ trước.",
   "Để duy trì hiệu quả, doanh nghiệp cần quy định ai chịu trách nhiệm cập nhật và thời điểm ghi nhận. Có thể đo kết quả bằng tỷ lệ giao đủ đúng hạn và số lần phải sửa chứng từ."
  ],
  [
   "Kiểm soát tồn → MRP tính vật tư → MRP II xét năng lực → ERP nối toàn doanh nghiệp.",
   "Ban đầu, phần mềm quản lý tồn kho chủ yếu theo dõi nhập, xuất, tồn và báo đặt hàng khi lượng tồn xuống thấp. Cách này khó trả lời doanh nghiệp phải chuẩn bị những linh kiện nào cho một kế hoạch sản xuất cụ thể.",
   "Từ thập niên 1960–1970, MRP dùng lịch sản xuất chính, định mức nguyên vật liệu (BOM) và hồ sơ tồn kho để tính nhu cầu theo từng kỳ. Hệ thống phân rã thành phẩm thành linh kiện, trừ tồn khả dụng và lượng sẽ nhận đúng hạn, rồi tính lùi theo thời gian cung ứng để đề xuất ngày đặt hàng.",
   "Ví dụ, 10 kệ cần 20 tấm gỗ. Có sẵn 7 tấm và sẽ nhận 3 tấm đúng hạn thì cần mua thêm 10 tấm. Nếu cần gỗ đầu ngày 20 và giao mất 5 ngày, phải đặt chậm nhất ngày 15, giả sử ngày nào cũng làm việc.",
   "Trong thập niên 1980, MRP II mở rộng kế hoạch sang năng lực máy, nhân công và phản hồi từ sản xuất. Từ thập niên 1990, ERP tích hợp thêm bán hàng, tài chính, nhân sự và các chức năng khác. MRP là tiền thân quan trọng vì đã tạo cơ chế dùng dữ liệu chung để chuyển nhu cầu đầu ra thành kế hoạch phối hợp giữa sản xuất, kho và mua hàng."
  ],
  [
   "Giao diện nhận và hiện. Ứng dụng kiểm và tính. Dữ liệu lưu và bảo toàn.",
   "Kiến trúc ba lớp phân chia trách nhiệm xử lý giao dịch thành ba phần logic. Có thể minh họa bằng thao tác xác nhận một đơn bán hàng.",
   "Lớp giao diện là nơi nhân viên chọn khách hàng, nhập mã hàng, số lượng và gửi yêu cầu. Sau khi xử lý, lớp này hiển thị mã đơn, trạng thái hoặc lý do bị từ chối để người dùng sửa.",
   "Lớp ứng dụng tiếp nhận yêu cầu, kiểm tra quyền của nhân viên và áp dụng các quy tắc nghiệp vụ như bảng giá, hạn mức tín dụng và chính sách giữ hàng. Nếu đơn hợp lệ, lớp này điều phối việc tạo đơn và cập nhật các thông tin liên quan.",
   "Lớp dữ liệu quản lý việc đọc và ghi các bảng khách hàng, sản phẩm, đơn hàng và dòng hàng. Cơ chế giao dịch cho phép hoàn tất các thay đổi liên quan cùng nhau hoặc hoàn tác khi có lỗi, tránh lưu đầu đơn mà thiếu dòng hàng. Việc tách lớp giúp áp dụng cùng quy tắc nghiệp vụ cho nhiều giao diện và thuận tiện bảo trì."
  ],
  [
   "Lãnh đạo chốt mục tiêu, cấp nguồn lực, xử lý xung đột và theo dõi kết quả.",
   "ERP làm thay đổi cách nhiều phòng ban phối hợp, quyền phê duyệt và trách nhiệm đối với dữ liệu. Vì thế dự án cần người có thẩm quyền quyết định các vấn đề vượt phạm vi của từng bộ phận. Nếu lãnh đạo chỉ phê duyệt kinh phí ban đầu, dự án vẫn có thể đình trệ khi gặp xung đột.",
   "Trước hết, ban lãnh đạo xác định mục tiêu có thể đo được, chẳng hạn giảm thời gian từ nhận đơn đến giao hàng. Mục tiêu này giúp nhóm dự án ưu tiên chức năng và kiểm soát yêu cầu tùy chỉnh. Lãnh đạo cũng phải bố trí ngân sách, người am hiểu nghiệp vụ và thời gian để làm sạch dữ liệu, kiểm thử, đào tạo.",
   "Ví dụ, phòng bán hàng muốn xác nhận đơn ngay, còn kế toán muốn chặn khách quá hạn. Lãnh đạo có thể thống nhất hạn mức, người được duyệt ngoại lệ và thời gian xử lý. Nhóm triển khai dựa vào đó để cấu hình và kiểm thử.",
   "Sau khi vận hành, lãnh đạo theo dõi tỷ lệ giao đúng hạn và số đơn xử lý ngoài hệ thống. Sự tham gia liên tục này giúp quy trình mới được thực hiện thống nhất và tạo ra lợi ích thực tế."
  ],
  [
   "Tổ chức xác định ở đâu. Dữ liệu gốc xác định ai, cái gì. Giao dịch ghi việc gì, khi nào, bao nhiêu.",
   "Dữ liệu tổ chức mô tả cơ cấu và phạm vi hoạt động của doanh nghiệp. Ví dụ, mã công ty xác định đơn vị hạch toán, nhà máy xác định nơi sản xuất hoặc quản lý vật tư, còn địa điểm lưu kho cho biết hàng được quản lý ở đâu trong nhà máy.",
   "Dữ liệu gốc mô tả các đối tượng được dùng lại trong nhiều giao dịch. Chẳng hạn, hồ sơ nhà cung cấp lưu tên và điều khoản thanh toán, còn hồ sơ tấm gỗ lưu mã vật tư và đơn vị tính. Những thuộc tính này có thể thay đổi nhưng thường ổn định qua nhiều đơn hàng.",
   "Dữ liệu giao dịch ghi nhận một sự kiện nghiệp vụ cụ thể, có số chứng từ, ngày, lượng, giá trị hoặc trạng thái. Đơn mua, phiếu nhập và hóa đơn là ba chứng từ riêng trong cùng một quy trình.",
   "Ví dụ, ngày 12/5, nhà máy A đặt mua 30 tấm gỗ của nhà cung cấp Minh An. Nhà máy A thuộc dữ liệu tổ chức. Hồ sơ Minh An và mã gỗ thuộc dữ liệu gốc. Số đơn, ngày đặt và lượng 30 tấm là dữ liệu giao dịch. Nhờ tham chiếu các mã dùng chung, doanh nghiệp có thể tổng hợp lượng mua theo nhà máy hoặc nhà cung cấp."
  ],
  [
   "Một Client có nhiều Company Code. Một Company Code có nhiều Plant. Mỗi Plant chỉ về một đơn vị hạch toán.",
   "Trong SAP, Client là cấp cao nhất trong ba cấp đang xét. Đây là môi trường dữ liệu logic, trong đó các đơn vị có thể dùng chung một số dữ liệu như thông tin cơ bản của vật tư. Một Client có thể bao gồm nhiều Company Code.",
   "Company Code là đơn vị tổ chức có thể lập bộ báo cáo tài chính độc lập, bao gồm bảng cân đối kế toán và báo cáo kết quả kinh doanh. Plant là đơn vị phục vụ các hoạt động logistics như sản xuất, mua và quản lý tồn kho. Một Company Code có thể quản lý nhiều Plant.",
   "Mỗi Plant được gán cho một Company Code duy nhất để khi nhập hoặc xuất vật tư, hệ thống xác định rõ đơn vị nào phải ghi nhận giá trị tồn kho và các khoản liên quan. Nếu cùng một mã Plant đồng thời thuộc hai Company Code thì việc xác định phạm vi hạch toán sẽ không còn duy nhất.",
   "Ví dụ, công ty A có nhà máy A1 và A2, công ty B có nhà máy B1. Chuyển vật tư từ A1 sang A2 diễn ra trong cùng Company Code. Chuyển từ A1 sang B1 đi qua hai Company Code nên hệ thống phải phản ánh quan hệ giữa hai đơn vị."
  ],
  [
   "Một mã vật tư, nhiều góc nhìn. Nhớ năm nhóm cơ bản, mua, kế hoạch, bán và kế toán.",
   "Material Master phức tạp vì một vật tư được sử dụng xuyên suốt nhiều nghiệp vụ. Có thuộc tính dùng chung toàn Client, có thuộc tính phụ thuộc nhà máy, tổ chức bán hàng hoặc phạm vi định giá. Ví dụ, một loại gỗ có cùng đơn vị tính cơ sở nhưng thời gian bổ sung khác nhau ở hai nhà máy.",
   "Góc nhìn Basic Data do bộ phận quản trị dữ liệu phối hợp với kỹ thuật quản lý, gồm mô tả, đơn vị cơ sở và trọng lượng. Góc nhìn Purchasing do phòng mua phụ trách, gồm nhóm mua và đơn vị đặt hàng. Góc nhìn MRP do bộ phận kế hoạch quản lý, gồm phương pháp hoạch định, cỡ lô và tồn an toàn.",
   "Góc nhìn Sales do phòng kinh doanh quản lý, gồm đơn vị bán và các thuộc tính phục vụ xử lý bán hàng. Góc nhìn Accounting do kế toán vật tư quản lý, gồm lớp định giá, phương pháp kiểm soát giá và giá trị tương ứng. Việc phân công cụ thể tùy doanh nghiệp.",
   "Các góc nhìn liên kết qua cùng mã vật tư. Nếu phòng mua dùng đơn vị kiện còn kho dùng chiếc, tỷ lệ quy đổi sai sẽ ảnh hưởng cả nhu cầu mua, số tồn và giá trị hạch toán. Vì vậy cần phân quyền cập nhật và kiểm tra tính nhất quán giữa các góc nhìn."
  ],
  [
   "Header ghi phần chung của đơn. Line Items ghi từng mặt hàng. Một đầu đơn có thể có nhiều dòng.",
   "Header là phần thông tin áp dụng cho toàn chứng từ, giúp xác định giao dịch và các điều kiện chung. Đối với đơn bán hàng, phần này thường có số đơn, ngày đặt, khách hàng, đồng tiền và điều khoản thanh toán chung.",
   "Line Items là tập hợp các dòng chi tiết. Mỗi dòng có số thứ tự để phân biệt, mã sản phẩm, số lượng, đơn vị tính, đơn giá và thành tiền. Các dòng cùng tham chiếu về một số đơn, nhờ đó có thể xử lý và theo dõi từng mặt hàng riêng biệt.",
   "Ví dụ, đơn SO01 ngày 12/5 bán cho Mộc An, thanh toán bằng VND trong 30 ngày. Đây là dữ liệu Header. Dòng 10 bán 4 kệ với giá 500.000 đồng mỗi kệ, thành tiền 2.000.000 đồng. Dòng 20 bán 2 ghế với giá 300.000 đồng mỗi ghế, thành tiền 600.000 đồng. Tổng trước thuế và chiết khấu là 2.600.000 đồng.",
   "Nếu kho mới giao 4 kệ thì dòng 10 đã giao đủ, dòng 20 còn chờ giao. Cách tổ chức này tránh nhập lặp thông tin khách hàng, đồng thời giúp truy vết lượng đã giao và còn phải giao của từng dòng."
  ],
  [
   "Cần → đề nghị → chọn nguồn → đặt → nhận → hóa đơn → trả. Ba mốc ghi sổ là nhận, hóa đơn và trả tiền.",
   "Quy trình Procure-to-Pay bắt đầu khi bộ phận sử dụng hoặc hệ thống MRP xác định nhu cầu. Bộ phận yêu cầu lập đề nghị mua (PR). Sau khi được duyệt, phòng mua có thể gửi yêu cầu báo giá, so sánh giá, chất lượng và thời gian giao, rồi chọn nhà cung cấp và phát hành đơn mua (PO). Trong mô hình mua hàng tồn kho thông thường, PR và PO chưa tạo bút toán sổ cái.",
   "Giả sử mua 30 tấm gỗ giá 100.000 đồng mỗi tấm, bỏ qua thuế và nhận đủ trước khi hóa đơn đến. Kho kiểm đếm, kiểm tra chất lượng và ghi nhận nhập hàng (GR). Với hàng nhập có định giá, hệ thống tăng tồn và ghi Nợ Nguyên vật liệu 3 triệu đồng, Có GR/IR 3 triệu đồng. GR/IR là tài khoản trung gian theo dõi chênh lệch thời điểm nhận hàng và nhận hóa đơn.",
   "Khi nhận hóa đơn, kế toán đối chiếu PO, phiếu nhập và hóa đơn. Nếu khớp, việc vào sổ hóa đơn (IR) ghi Nợ GR/IR 3 triệu đồng, Có Phải trả nhà cung cấp 3 triệu đồng. Lúc này GR/IR của lô hàng được tất toán và công nợ nhà cung cấp được ghi nhận.",
   "Đến hạn, doanh nghiệp duyệt và thực hiện chuyển khoản. Khi ghi nhận tiền đã chi qua ngân hàng, bút toán là Nợ Phải trả nhà cung cấp 3 triệu đồng, Có Tiền gửi ngân hàng 3 triệu đồng. Kế toán đối chiếu khoản trả với hóa đơn để xác nhận hết nợ."
  ],
  [
   "PO cho biết đã đặt gì. GR cho biết đã nhận gì. Hóa đơn cho biết bị tính tiền gì.",
   "Kiểm tra ba bên là cơ chế đối chiếu ba chứng từ độc lập trước khi chấp nhận thanh toán. PO thể hiện mã hàng, số lượng, đơn giá và điều kiện mua đã được phê duyệt. Phiếu nhập GR xác nhận lượng hàng thực nhận. Hóa đơn nhà cung cấp thể hiện lượng tính tiền, đơn giá và tổng số tiền yêu cầu thanh toán.",
   "Kế toán đối chiếu theo từng dòng hàng, kiểm tra đúng nhà cung cấp và đơn vị tính, so lượng lập hóa đơn với lượng đã nhận sau khi trừ phần đã lập hóa đơn trước đó, đồng thời so giá hóa đơn với giá trên PO. Sai lệch vượt dung sai phải được xác minh theo quy định.",
   "Ví dụ, PO đặt 30 tấm giá 100.000 đồng, kho nhận 20 nhưng hóa đơn tính đủ 30. Chứng từ nhận hàng mới chứng minh 2 triệu đồng, còn 1 triệu đồng chưa có căn cứ nhận hàng. Nếu chỉ so PO với hóa đơn, kế toán sẽ bỏ sót chênh lệch này.",
   "Kế toán cần giữ thanh toán theo quy định, kiểm tra với kho và phòng mua, yêu cầu giao bù hoặc điều chỉnh hóa đơn rồi đối chiếu lại. Cơ chế này giảm rủi ro trả thừa, mua sai giá và ghi nhận công nợ thiếu căn cứ."
  ],
  [
   "O2C đi từ yêu cầu đến thu tiền. Bán từ kho kiểm hàng sẵn có. CTO xác định cấu hình trước khi đáp ứng đơn.",
   "Order-to-Cash bắt đầu khi khách gửi yêu cầu. Nhân viên tư vấn, báo giá và lập đơn bán (SO) khi khách chấp nhận. Doanh nghiệp kiểm tra điều kiện thanh toán, tín dụng và khả năng đáp ứng, sau đó xác nhận ngày giao. Kho chuẩn bị hàng, đóng gói và ghi xuất giao. Kế toán lập hóa đơn, theo dõi phải thu, ghi nhận tiền khách trả và đối chiếu công nợ.",
   "Với Sell-from-stock, khách chọn mã thành phẩm tiêu chuẩn đã có. SO cung cấp mã, lượng và ngày cần hàng để hệ thống kiểm tra lượng khả dụng. Nếu đủ, hệ thống có thể giữ hàng và chuyển yêu cầu cho kho lấy hàng. Chẳng hạn, khách mua 4 kệ mẫu K01 đang có sẵn thì kho có thể giao trực tiếp.",
   "Với Configure-to-order, khách chọn các đặc tính như kích thước, màu và loại gỗ trong phạm vi cho phép. Hệ thống kiểm tra tính tương thích, xác định giá, linh kiện và công đoạn phù hợp. Dữ liệu cấu hình đi từ đơn bán sang kế hoạch vật tư và sản xuất hoặc lắp ráp, sau đó thành phẩm mới được giao.",
   "Điểm khác biệt là đơn thứ nhất chủ yếu dùng dữ liệu tồn thành phẩm, còn đơn thứ hai cần truyền thêm lựa chọn kỹ thuật để xác định sản phẩm phải đáp ứng. Make-to-order nhấn mạnh việc sản xuất theo đơn, kể cả khi khách đặt một mẫu tiêu chuẩn không cần cấu hình."
  ],
  [
   "BOM tính vật tư. Routing tính công đoạn. Lượng × giá cộng thời gian × đơn giá nguồn lực và chi phí chung.",
   "BOM là danh sách các thành phần và số lượng cần thiết để tạo ra một lượng thành phẩm xác định. Từ BOM, ERP tính lượng nguyên liệu cần cấp cho lệnh sản xuất. Nếu có nhiều cấp, hệ thống tiếp tục phân rã bán thành phẩm thành linh kiện tương ứng.",
   "Routing mô tả cách chế tạo sản phẩm qua các công đoạn theo thứ tự, nơi thực hiện và thời gian chuẩn. Ví dụ, tấm gỗ đi qua cắt, lắp ráp và hoàn thiện. Dữ liệu về trung tâm làm việc và đơn giá hoạt động giúp quy đổi thời gian sử dụng máy, nhân công thành chi phí.",
   "ERP nhân số lượng từng vật tư với đơn giá tương ứng rồi cộng lại. Với từng công đoạn, hệ thống nhân thời gian chuẩn với đơn giá nguồn lực. Sau đó cộng các khoản chi phí chung được phân bổ mà đơn giá trên chưa bao gồm. Chi phí thiết lập theo lô cần được phân bổ cho các sản phẩm trong lô.",
   "Ví dụ, một kệ cần 2 tấm gỗ giá 100.000 đồng mỗi tấm và 0,5 giờ gia công giá 80.000 đồng mỗi giờ. Nếu không phát sinh khoản khác, giá thành kế hoạch là 200.000 + 40.000 = 240.000 đồng. Khi hoàn tất, doanh nghiệp so sánh lượng tiêu hao và thời gian thực tế với định mức để tìm nguyên nhân chênh lệch."
  ],
  [
   "Giữ hàng giảm khả dụng. GI giảm tồn và tăng giá vốn. Hóa đơn bán chịu ghi doanh thu và phải thu trong mô hình bài tập.",
   "Goods Issue (GI) là bước ghi nhận hàng đã xuất khỏi kho để giao cho khách. Khi giữ hàng cho đơn, lượng có thể hứa cho khách khác giảm nhưng hàng vẫn nằm trong kho. Khi ghi GI, hệ thống cập nhật lượng tồn thực tế tại vị trí xuất và trạng thái thực hiện của chứng từ giao hàng.",
   "Ví dụ, kho có 10 kệ, giữ 4 kệ cho một đơn và chưa có cam kết khác. Trước khi giao, kho vẫn có 10 kệ nhưng chỉ còn 6 kệ khả dụng. Sau khi xuất đủ 4 kệ, tồn thực tế còn 6 và phần giữ cho đơn đó được giải phóng. Lượng khả dụng vẫn là 6 vì không được trừ hai lần.",
   "Trong mô hình kê khai thường xuyên ghi giá vốn tại GI, mỗi kệ có giá vốn 240.000 đồng nên tổng giá trị xuất là 960.000 đồng. Kế toán ghi Nợ Giá vốn hàng bán 960.000 đồng, Có Thành phẩm 960.000 đồng. Tài sản tồn kho giảm và chi phí giá vốn tăng cùng số tiền.",
   "Nếu bán chịu với giá 500.000 đồng mỗi kệ và lập hóa đơn sau giao, bước hóa đơn mới ghi Nợ Phải thu khách hàng và Có Doanh thu 2 triệu đồng, bỏ qua thuế. Tách hai bước giúp phân biệt giá vốn của hàng xuất với giá bán cho khách."
  ],
  [
   "Bán chịu tạo AR, thu tiền giảm AR. Mua chịu tạo AP, trả tiền giảm AP. Truy ngược bằng số chứng từ.",
   "ERP liên kết nghiệp vụ logistics với kế toán bằng mã vật tư, đối tác, đơn vị hạch toán và tham chiếu giữa các chứng từ. Khi người dùng ghi nhận một nghiệp vụ có giá trị tài chính, hệ thống căn cứ vào loại giao dịch và cấu hình tài khoản để tạo bút toán. Dữ liệu chi tiết theo đối tác được phản ánh vào tài khoản tổng hợp tương ứng.",
   "Ở chiều bán, giả sử doanh nghiệp giao hàng và lập hóa đơn bán chịu 5 triệu đồng, bỏ qua thuế. Bước xuất kho ghi nhận giảm hàng và tăng giá vốn theo mô hình kê khai thường xuyên. Khi vào sổ hóa đơn, hệ thống ghi Nợ Phải thu khách hàng (AR) 5 triệu đồng, Có Doanh thu 5 triệu đồng. Nếu khách trả 3 triệu đồng qua ngân hàng, ghi Nợ Tiền gửi ngân hàng, Có AR 3 triệu đồng. Khách còn nợ 2 triệu đồng.",
   "Ở chiều mua, khi nhận vật tư trị giá 4 triệu đồng trước hóa đơn, hệ thống ghi Nợ Nguyên vật liệu, Có GR/IR 4 triệu đồng. Khi ghi hóa đơn khớp với phiếu nhập, ghi Nợ GR/IR, Có Phải trả nhà cung cấp (AP) 4 triệu đồng. Khi thanh toán đủ, ghi Nợ AP, Có Tiền gửi ngân hàng 4 triệu đồng.",
   "Đối chiếu khoản thanh toán với đúng hóa đơn giúp báo cáo công nợ thể hiện số còn mở của từng đối tác. Kế toán có thể truy từ số dư về hóa đơn, phiếu kho và đơn hàng để xác minh sai lệch."
  ],
  [
   "Standard giữ giá chuẩn. AVCO bình quân theo lượng. FIFO xuất giá cũ trước nên tồn cuối thường gần giá mua mới.",
   "Standard Price định giá hàng theo mức chuẩn doanh nghiệp thiết lập và duy trì cho sản phẩm. Cách này thuận tiện để lập kế hoạch và phân tích chênh lệch so với thực tế, nhưng nếu chậm cập nhật khi giá biến động thì giá trị tồn có thể cách xa giá mua gần đây.",
   "Average Price (AVCO) dùng giá bình quân gia quyền. Trong trường hợp nhập mua thông thường, đơn giá mới bằng tổng giá trị tồn cũ và giá trị hàng nhập chia cho tổng số lượng sau nhập. Cách này làm dịu ảnh hưởng của một lần tăng hoặc giảm giá đột ngột.",
   "FIFO phân bổ chi phí của lượng hàng nhập trước cho hàng xuất trước. Phần tồn cuối do đó thường mang chi phí của các lần nhập gần nhất. Đây là thứ tự tính giá trị, còn thứ tự lấy hàng vật lý phụ thuộc quy tắc kho.",
   "Giả sử nhập 10 tấm giá 100.000 đồng và 10 tấm giá 140.000 đồng, rồi xuất 10 tấm. Nếu giá chuẩn là 110.000 đồng, tồn cuối theo Standard là 1,1 triệu đồng. Theo AVCO, đơn giá là 120.000 đồng nên tồn cuối là 1,2 triệu đồng. Theo FIFO, tồn cuối là 1,4 triệu đồng.",
   "Nếu mục tiêu là phản ánh tồn cuối gần giá mua mới nhất, FIFO phù hợp nhất trong ví dụ này. Nếu cần ổn định giá vốn, AVCO có lợi thế. Khi giá thay đổi sau lần mua cuối, không phương pháp nào bảo đảm giá trị ghi sổ bằng giá thị trường hiện tại."
  ],
  [
   "Thấy tồn toàn mạng → trừ cam kết → so thừa thiếu → điều chuyển → kiểm tra kết quả.",
   "Khi mỗi chi nhánh sử dụng bảng tồn riêng, trụ sở khó biết cùng một mặt hàng đang nằm ở đâu và có thể bán được bao nhiêu. Mã hàng khác nhau hoặc cập nhật chậm còn khiến số liệu tổng hợp bị sai. Chi nhánh thiếu có thể đặt mua thêm trong khi nơi khác tồn lâu, vừa tăng vốn bị giữ trong kho vừa làm mất cơ hội bán hàng.",
   "ERP thống nhất mã sản phẩm và đơn vị tính, đồng thời theo dõi từng kho, lượng đã giữ cho đơn, hàng đang vận chuyển và thời điểm dự kiến nhận. Doanh nghiệp so sánh lượng có thể sử dụng với nhu cầu và tồn an toàn của từng nơi để xác định lượng có thể điều chuyển.",
   "Ví dụ, A có 30 kệ và cần giữ 10 nên dư tối đa 20. B có 2 kệ nhưng cần 12 nên thiếu 10. Nếu không có hàng đang về và chuyển kịp hạn với chi phí hợp lý, doanh nghiệp chỉ cần chuyển 10 kệ. Sau khi nhận đủ, A còn 20 và B có 12. Tổng hai nơi vẫn là 32.",
   "ERP liên kết phiếu xuất của A với phiếu nhận của B, theo dõi hàng đang đi để tránh tính hai lần. Sau điều chuyển, doanh nghiệp đánh giá tỷ lệ hết hàng, vòng quay tồn và chi phí vận chuyển để điều chỉnh mức dự trữ."
  ],
  [
   "Tròn là sự kiện. Chữ nhật bo góc là việc. Thoi là cổng. Vẽ hiện trạng rồi thiết kế quy trình mới.",
   "BPMN là ngôn ngữ mô hình hóa giúp người dùng nghiệp vụ và chuyên viên ERP cùng hiểu một quy trình. Khi vẽ hiện trạng (As-Is), chuyên viên làm rõ ai làm việc gì, sử dụng chứng từ nào và khi nào chuyển trách nhiệm. Nhờ đó có thể phát hiện thao tác nhập lặp, bước phê duyệt gây chờ hoặc tình huống chưa có người xử lý.",
   "Trong sơ đồ, hình tròn biểu diễn sự kiện như bắt đầu, trung gian hoặc kết thúc. Hình chữ nhật bo góc biểu diễn hoạt động như kiểm đếm hàng. Hình thoi là cổng điều khiển việc tách hoặc hợp nhất luồng. Cổng XOR chọn một phương án theo điều kiện, còn cổng AND khi tách sẽ kích hoạt các nhánh song song.",
   "Ví dụ, quy trình nhận hàng bắt đầu khi hàng đến. Nhân viên kho kiểm đếm rồi đi qua cổng XOR với câu hỏi “Đủ số lượng chưa?”. Nếu đủ thì xác nhận nhận đủ. Nếu thiếu thì ghi nhận lượng thực nhận, lập yêu cầu giao bù và quay lại kiểm đếm khi phần còn lại đến. Hai nhánh có điều kiện rõ ràng để người đọc biết phải xử lý thế nào.",
   "Khi thiết kế quy trình tương lai (To-Be), chuyên viên gắn các hoạt động với chức năng ERP, phân quyền theo vai trò và chuyển từng nhánh thành tình huống kiểm thử. Như vậy, sơ đồ cũng là cơ sở nghiệm thu và đào tạo."
  ],
  [
   "Cloud giảm gánh vận hành, trả phí định kỳ. Tại chỗ tăng quyền kiểm soát, tăng trách nhiệm. Chọn theo tổng chi phí và nhu cầu.",
   "Với Cloud ERP dạng dịch vụ thuê bao, nhà cung cấp vận hành nền tảng và thường phụ trách cập nhật phần mềm. Doanh nghiệp vừa và nhỏ có thể giảm vốn đầu tư máy chủ ban đầu, triển khai nhanh hơn khi dùng quy trình chuẩn và mở rộng số người dùng theo nhu cầu. Đây là lợi thế khi đội kỹ thuật nội bộ còn mỏng.",
   "Đổi lại, doanh nghiệp phải dự trù phí thuê bao dài hạn, phụ thuộc vào kết nối và mức dịch vụ của nhà cung cấp. Một số gói hạn chế tùy chỉnh sâu hoặc tích hợp hệ thống cũ. Doanh nghiệp vẫn phải quản lý quyền truy cập, chất lượng dữ liệu và khả năng xuất dữ liệu khi đổi dịch vụ.",
   "Với On-premise, doanh nghiệp chủ động quản lý máy chủ, vị trí lưu trữ, lịch nâng cấp và các tích hợp đặc thù. Tuy nhiên, doanh nghiệp phải tự bố trí ngân sách cho hạ tầng, nhân sự vận hành, vá lỗi, sao lưu và khôi phục khi xảy ra sự cố.",
   "Ví dụ, một chuỗi cửa hàng nhỏ có quy trình chuẩn, mạng ổn định và ít nhân viên IT nên ưu tiên Cloud. Một xưởng có tích hợp máy móc đặc thù và đội kỹ thuật đủ năng lực có thể cân nhắc tại chỗ. Quyết định cần dựa trên tổng chi phí trong cùng thời hạn, chẳng hạn 5 năm, cùng yêu cầu vận hành và kiểm soát dữ liệu."
  ],
  [
   "Hai dự báo, hai quyết định. Dự báo nhu cầu để mua đúng lượng. Dự báo giao trễ để can thiệp sớm.",
   "Ý tưởng thứ nhất là dự báo nhu cầu theo mã hàng, chi nhánh và tuần. Doanh nghiệp kết hợp lịch sử bán hàng, giá, khuyến mại, mùa vụ và thời gian hết hàng. Cần đánh dấu những ngày hết hàng vì doanh số bằng không có thể do kho trống dù khách vẫn muốn mua.",
   "Mô hình dự báo lượng bán cho các tuần tới. Bộ phận kế hoạch kết hợp kết quả với tồn khả dụng, hàng sắp nhận và thời gian cung ứng để đề xuất lượng bổ sung. Ví dụ, nếu cần 100 sản phẩm, có 60 khả dụng và 15 sắp về đúng hạn, lượng cần bổ sung là 25 trước khi xét tồn an toàn. Có thể đo sai số tuyệt đối trung bình của dự báo và tỷ lệ thiếu hàng.",
   "Ý tưởng thứ hai là cảnh báo nguy cơ nhà cung cấp giao trễ. Từ các PO và phiếu nhận cũ, doanh nghiệp so ngày hẹn với ngày thực nhận để xác định đơn nào đã trễ. Mô hình học từ lịch sử đúng hạn của nhà cung cấp, loại hàng, quy mô đơn và tuyến vận chuyển để ước tính rủi ro cho đơn đang mở.",
   "Khi rủi ro cao, nhân viên mua liên hệ xác nhận lịch, chia đơn hoặc tìm nguồn thay thế. Doanh nghiệp theo dõi tỷ lệ cảnh báo đúng và số lần dừng sản xuất vì thiếu vật tư. Cả hai mô hình cần được kiểm thử trên giai đoạn sau giai đoạn huấn luyện, chỉ sử dụng thông tin có sẵn tại thời điểm dự báo."
  ],
  [
   "Sai một mã có thể làm sai cả chuỗi. Chuẩn hóa → loại trùng → kiểm tra → nhập thử → đối chiếu trước khi chuyển.",
   "Làm sạch dữ liệu là quá trình phát hiện và xử lý dữ liệu trùng, thiếu, không hợp lệ hoặc mâu thuẫn trước khi chuyển sang ERP mới. Vì các phòng ban dùng lại cùng hồ sơ vật tư, khách hàng và nhà cung cấp, một lỗi dữ liệu gốc có thể lặp trong nhiều chứng từ và làm sai cả báo cáo quản trị.",
   "Ví dụ, một hộp chứa 6 vít nhưng hệ thống khai báo 1 hộp bằng 1 vít. Khi nhận 10 hộp, kho thực có 60 vít còn hệ thống chỉ ghi 10. Nếu lệnh sản xuất cần 36 vít, hệ thống báo thiếu 26 dù thực tế vẫn đủ. Bộ phận mua có thể đặt thừa, số tồn sai và chi phí trên mỗi vít cũng có thể bị tính sai.",
   "Trước khi chuyển, doanh nghiệp cần lập danh mục nguồn, thống nhất quy tắc đặt mã, chuẩn hóa đơn vị và tỷ lệ quy đổi. Sau đó đối chiếu các bản ghi nghi trùng, bổ sung trường bắt buộc, kiểm tra tính tồn tại của mã vật tư trong BOM và giao người phụ trách từng nhóm dữ liệu xác nhận.",
   "Cuối cùng, doanh nghiệp nhập thử, đối chiếu số bản ghi sau khi gộp trùng, tổng lượng và giá trị tồn, số dư công nợ với nguồn đã được duyệt. Nên chạy thử một chu trình mua, nhập và xuất để phát hiện lỗi liên kết trước khi chuyển chính thức. Việc này giảm chi phí sửa sai và giúp người dùng tin vào hệ thống."
  ]
 ],
 "q": [
  [
   0,
   "Sales báo còn 8 kệ, kho báo còn 5 vì hai bên giữ hai bảng riêng. Giải pháp xử lý gốc rễ?",
   "Dùng chung mã và cập nhật giao dịch vào hệ thống tích hợp",
   "Gửi bảng mỗi tuần",
   "Tăng tồn an toàn gấp đôi",
   "Thêm một bảng tổng hợp cuối tháng",
   "Đồng bộ tại nguồn giúp tránh nhiều phiên bản cùng tồn tại. Tồn an toàn không sửa dữ liệu lệch."
  ],
  [
   0,
   "Đâu là thứ tự mở rộng phạm vi đúng?",
   "MRP → MRP II → ERP",
   "ERP → MRP II → MRP",
   "MRP II → MRP → ERP",
   "MRP → ERP → MRP II",
   "Từ nhu cầu vật tư sang nguồn lực sản xuất rồi toàn doanh nghiệp."
  ],
  [
   0,
   "Lớp nào thực thi quy tắc duyệt đơn vượt hạn mức trong kiến trúc ba lớp điển hình?",
   "Ứng dụng",
   "Giao diện",
   "Lưu trữ vật lý",
   "Mạng truyền dẫn",
   "Giao diện nhận yêu cầu, ứng dụng áp quy tắc, lớp dữ liệu lưu trạng thái."
  ],
  [
   0,
   "Hai phòng tranh cãi về người chịu trách nhiệm mã hàng. Nhà tài trợ cấp cao nên làm gì?",
   "Chốt người sở hữu dữ liệu và quy tắc phê duyệt chung",
   "Giao mỗi phòng tạo mã riêng",
   "Chỉ nâng RAM máy chủ",
   "Chờ sau khi vận hành mới xử lý",
   "Vấn đề liên phòng cần quyết định về quyền hạn và trách nhiệm."
  ],
  [
   1,
   "Bộ nào theo thứ tự tổ chức → gốc → giao dịch?",
   "Plant → mã vật tư → phiếu nhập",
   "BOM → Plant → PO",
   "PO → khách hàng → kho",
   "Plant → SO → BOM",
   "Đơn vị vận hành, đối tượng tái sử dụng rồi sự kiện cụ thể."
  ],
  [
   1,
   "Đơn vị SAP nào có thể lập một bộ báo cáo tài chính độc lập trong mô hình chuẩn?",
   "Company Code",
   "Storage Location",
   "Work Center",
   "Purchasing Group",
   "Plant được gán về Company Code để xác định trách nhiệm kế toán."
  ],
  [
   1,
   "Một nhà máy tách tồn ván tại kho A và B trong cùng Plant. Cấp phù hợp?",
   "Storage Location",
   "Client",
   "Company Code",
   "Sales Organization",
   "Địa điểm lưu kho tách lượng hàng trong một Plant."
  ],
  [
   1,
   "Trên Material Master, cỡ lô bổ sung chủ yếu thuộc góc nhìn nào?",
   "MRP",
   "Sales",
   "Accounting",
   "Basic Data",
   "Cỡ lô phục vụ kế hoạch. Accounting liên quan định giá."
  ],
  [
   1,
   "Cặp nào thường nằm ở từng dòng SO?",
   "Mã hàng và số lượng",
   "Số đơn và ngày lập",
   "Bên đặt hàng và tiền tệ chung",
   "Số đơn và bên đặt hàng",
   "Một SO có nhiều dòng với lượng và mã khác nhau."
  ],
  [
   2,
   "Chứng từ nào thể hiện nhu cầu mua nội bộ trước khi đặt với nhà cung cấp?",
   "PR",
   "PO",
   "GR",
   "IR",
   "Purchase Requisition là đề nghị mua. PO là đơn mua."
  ],
  [
   2,
   "Đã phát hành PO, chưa nhận hàng, chưa nhận hóa đơn, không ứng trước. Điều gì đúng?",
   "Có cam kết mua, chưa tăng tồn thực và AP",
   "Đã tăng tồn",
   "Đã ghi Có AP",
   "Đã giảm tiền",
   "PO có thể tác động kế hoạch và cam kết, chưa phải nhận hàng hay hóa đơn."
  ],
  [
   2,
   "Nhận vật tư nhập kho có định giá trước hóa đơn theo mô hình GR/IR. Ghi gì?",
   "Nợ NVL, Có GR/IR",
   "Nợ GR/IR, Có AP",
   "Nợ AP, Có tiền",
   "Nợ giá vốn, Có NVL",
   "Tài sản tăng khi nhận. GR/IR là trung gian chờ hóa đơn."
  ],
  [
   2,
   "Hóa đơn đến sau GR, giá và lượng khớp. Bút toán nào đúng?",
   "Nợ GR/IR, Có AP",
   "Nợ NVL, Có GR/IR",
   "Nợ AP, Có GR/IR",
   "Nợ AR, Có doanh thu",
   "Xóa khoản trung gian và ghi nghĩa vụ với nhà cung cấp, không nhập kho lần hai."
  ],
  [
   2,
   "Đặt 30, nhận 20, hóa đơn 30 tấm cùng giá 100.000 đ. Không có dung sai. Giá trị chưa được GR hỗ trợ?",
   "1.000.000 đ",
   "2.000.000 đ",
   "3.000.000 đ",
   "0 đ",
   "Chênh 10 tấm × 100.000 đ. Giữ phần chênh để xử lý."
  ],
  [
   2,
   "Chứng từ nào không thuộc bộ đối chiếu ba bên cho hàng nhập kho?",
   "Phiếu chi",
   "Đơn mua",
   "Phiếu nhập",
   "Hóa đơn mua",
   "Đối chiếu đặt, nhận và yêu cầu thanh toán trước khi chi."
  ],
  [
   4,
   "Cần 12 kệ, mỗi kệ 2 tấm. Còn 5 tấm khả dụng, sắp nhận đúng hạn 7. Không tồn an toàn, mua đúng nhu cầu. Cần mua thêm?",
   "12 tấm",
   "19 tấm",
   "24 tấm",
   "17 tấm",
   "12 × 2 − 5 − 7 = 12. Không trừ lượng đã giữ cho đơn khác hai lần."
  ],
  [
   4,
   "Tài liệu nào xác định cắt trước, chà nhám sau và thời gian mỗi bước?",
   "Routing",
   "BOM",
   "Material Document",
   "Customer Master",
   "BOM cho thành phần và lượng. Routing cho trình tự và thời gian."
  ],
  [
   4,
   "Hai tấm giá 100.000 đ mỗi tấm, máy chạy 30 phút giá 80.000 đ/giờ. Không có khoản khác. Chi phí một kệ?",
   "240.000 đ",
   "280.000 đ",
   "180.000 đ",
   "200.000 đ",
   "30 phút là nửa giờ. 200.000 + 40.000 = 240.000."
  ],
  [
   4,
   "Xuất ván để chế tạo kệ đang làm dở theo mô hình chi phí giản lược, ghi gì?",
   "Nợ sản xuất dở dang, Có NVL",
   "Nợ giá vốn hàng bán, Có thành phẩm",
   "Nợ NVL, Có dở dang",
   "Nợ thành phẩm, Có phải trả",
   "Chi phí chuyển vào sản xuất, chưa có giao hàng cho khách."
  ],
  [
   4,
   "Dữ liệu nào cần xem để biết năng lực máy cắt còn đủ cho ca chiều?",
   "Lịch và công suất Work Center cùng tải đã xếp",
   "Đơn giá trong BOM",
   "Hạn mức nợ khách hàng",
   "Điều khoản trả tiền",
   "Cần so năng lực khả dụng với tải đã phân bổ."
  ],
  [
   3,
   "Bước nào trực tiếp làm giảm tồn thực khi giao hàng theo quy trình chuẩn?",
   "Ghi nhận xuất hàng GI",
   "Tạo báo giá",
   "Đặt giữ hàng",
   "Tạo SO",
   "Giữ hàng làm giảm khả dụng, GI ghi giảm lượng thực."
  ],
  [
   3,
   "Giao 4 kệ, giá bán 500.000 đ, giá vốn 240.000 đ mỗi kệ. Giá trị ghi Có thành phẩm khi GI?",
   "960.000 đ",
   "2.000.000 đ",
   "1.040.000 đ",
   "240.000 đ",
   "Xuất theo giá vốn 4 × 240.000 đ. Không dùng giá bán."
  ],
  [
   3,
   "Bán chịu, đã GI, nay ghi hóa đơn bán 2 triệu. Bút toán tại bước hóa đơn?",
   "Nợ AR, Có doanh thu",
   "Nợ tiền, Có doanh thu",
   "Nợ giá vốn, Có thành phẩm",
   "Nợ doanh thu, Có AR",
   "Khách còn nợ. Giá vốn đã ghi tại GI theo giả định."
  ],
  [
   3,
   "Khách chuyển khoản trả đủ khoản phải thu đã ghi. Chỉ tiêu nào thay đổi?",
   "Tiền tăng, AR giảm",
   "Tiền tăng, doanh thu tăng lần nữa",
   "AR tăng, doanh thu giảm",
   "Tiền tăng, AP giảm",
   "Thu nợ là chuyển đổi giữa hai tài sản."
  ],
  [
   3,
   "Dấu hiệu rõ nhất của Configure-to-order?",
   "Khách chọn thông số hợp lệ để xác định cấu hình và linh kiện",
   "Mọi đơn giao từ tồn có sẵn",
   "Chỉ sản xuất sau khi nhận đơn dù sản phẩm hoàn toàn tiêu chuẩn",
   "Đợi khách trả tiền mới giao",
   "CTO nhấn vào cấu hình. Phương án chỉ nêu thời điểm sản xuất mô tả MTO."
  ],
  [
   3,
   "Khách trả 1 kệ còn bán được sau khi xuất hóa đơn. Cần xử lý cả hai mặt nào?",
   "Nhập lại hàng và lập chứng từ giảm hóa đơn tương ứng",
   "Chỉ nhập hàng",
   "Chỉ giảm công nợ",
   "Xóa SO và hóa đơn đã ghi sổ",
   "Kho và khoản phải thu cần chứng từ riêng có liên kết."
  ],
  [
   5,
   "Đầu kỳ 10 tấm giá 100, nhập thêm 20 giá 130. AVCO sau nhập là bao nhiêu?",
   "120",
   "115",
   "130",
   "110",
   "Tổng giá trị 3.600 chia 30. Không lấy trung bình đơn giản hai đơn giá."
  ],
  [
   5,
   "Đầu kỳ 10 tấm giá 100, nhập 20 giá 130, xuất 12 theo FIFO. Giá trị tồn cuối?",
   "2.340",
   "1.260",
   "2.160",
   "1.440",
   "Xuất 10 × 100 + 2 × 130 = 1.260. Còn 18 × 130."
  ],
  [
   5,
   "Giá mua tăng liên tục, xuất chưa hết hàng. Cách nào thường để tồn cuối mang chi phí các lô gần nhất?",
   "FIFO",
   "AVCO",
   "Giá chuẩn cố định từ đầu năm",
   "Định giá bằng giá bán",
   "FIFO xuất lớp giá cũ trước. Giá mua gần đây vẫn có thể khác giá thị trường hôm nay."
  ],
  [
   5,
   "Phương trình nào đúng trên bảng cân đối tại một thời điểm?",
   "Tài sản = Nợ phải trả + Vốn chủ sở hữu",
   "Tài sản = Doanh thu − Chi phí",
   "Tài sản = Nợ phải trả − Vốn chủ",
   "Tiền = Lợi nhuận",
   "Báo cáo kết quả kinh doanh phản ánh doanh thu và chi phí trong một kỳ."
  ],
  [
   5,
   "Bán 4 kệ, khách trả lại 1 được nhập lại nguyên giá vốn. Đơn giá bán 500, vốn 240. Lợi nhuận gộp sau trả?",
   "780",
   "1.040",
   "1.500",
   "720",
   "Còn 3 kệ. Doanh thu thuần 1.500 trừ giá vốn thuần 720."
  ],
  [
   6,
   "Nhà cung cấp và Wood Style thuộc hai pool. Dùng gì để thể hiện gửi PO?",
   "Message Flow",
   "Sequence Flow",
   "Data Association",
   "Lane",
   "Luồng thông điệp nối hai bên. Luồng tuần tự không vượt ranh giới pool."
  ],
  [
   6,
   "Điều kiện nhận đủ hoặc nhận thiếu chỉ được chọn một nhánh. Dùng cổng nào?",
   "XOR",
   "AND",
   "Sự kiện bắt đầu",
   "Tác vụ người dùng",
   "XOR chọn một đường. AND mở mọi nhánh đi ra."
  ],
  [
   6,
   "Doanh nghiệp ít IT, cần triển khai nhanh, quy trình chuẩn. Đề xuất nào hợp lý nhất?",
   "Xem xét Cloud, so chi phí dài hạn và kết nối",
   "Chọn Cloud vì không cần quản trị dữ liệu",
   "Chọn tại chỗ vì không tốn nhân lực bảo trì",
   "Chọn theo phí tháng đầu",
   "Đánh giá tổng chi phí, yêu cầu tích hợp, tùy chỉnh, dữ liệu và vận hành."
  ],
  [
   6,
   "Dự báo nhà cung cấp giao trễ tại ngày phát hành PO. Biến nào gây lộ kết quả tương lai?",
   "Ngày nhận thực tế của chính PO đang dự báo",
   "Số lượng trên PO",
   "Tỷ lệ trễ các đơn đã hoàn tất trước đó",
   "Hạn giao đã cam kết",
   "Chỉ dùng dữ liệu đã biết khi ra quyết định. Ngày nhận thật dùng để xác định nhãn sau này."
  ],
  [
   0,
   "Đâu là quy trình xuyên phòng ban?",
   "Từ nhận đơn qua giao hàng đến thu tiền",
   "Danh sách nhân viên phòng bán",
   "Cơ cấu phòng kế toán",
   "Tập hợp máy móc của xưởng",
   "Quy trình tạo kết quả cho khách qua nhiều chức năng. Phòng ban chỉ là đơn vị chịu trách nhiệm."
  ],
  [
   0,
   "Marketing chuẩn bị khuyến mại lớn. Bộ phận nào cần nhận dự báo để lập kế hoạch vật tư?",
   "SCM",
   "Pháp chế",
   "Kiểm toán nội bộ",
   "Bảo vệ",
   "Nhu cầu dự kiến ảnh hưởng trực tiếp mua và sản xuất. Thiếu chia sẻ có thể gây đứt hàng."
  ],
  [
   0,
   "Để hứa ngày giao có căn cứ, M&S nên lấy dữ liệu nào từ kho và sản xuất?",
   "Hàng còn khả dụng cùng lịch hoàn thành",
   "Doanh thu tháng trước",
   "Tổng tài sản",
   "Số nhân viên phòng bán",
   "Ngày cam kết phụ thuộc lượng có thể đáp ứng theo thời gian."
  ],
  [
   0,
   "Sales cần kiểm tra khách có nợ quá hạn trước khi chốt đơn. Nguồn phù hợp?",
   "Sổ chi tiết phải thu",
   "BOM",
   "Lịch bảo trì",
   "Đơn mua của nhà cung cấp",
   "Kế toán cung cấp dư nợ, hạn trả và tình trạng thanh toán của khách."
  ],
  [
   0,
   "HR cung cấp dữ liệu gì để lên lịch xưởng sát thực tế?",
   "Kỹ năng và lịch ca",
   "Giá bán trước thuế",
   "Bảng tuổi nợ",
   "Hạn mức khách hàng",
   "Kế hoạch cần cả máy sẵn sàng và người có kỹ năng vận hành."
  ],
  [
   0,
   "Đặt một cơ sở dữ liệu dùng chung nhưng mỗi phòng tạo mã riêng cho cùng sản phẩm. Rủi ro còn lại?",
   "Tổng tồn bị phân mảnh theo mã",
   "Mất toàn bộ lịch sử kế toán ngay",
   "Không thể tạo PO",
   "Tự động hợp nhất tồn",
   "Tích hợp cần chuẩn hóa mã và chủ sở hữu dữ liệu."
  ],
  [
   0,
   "Chỉ tiêu nào đánh giá toàn quy trình bán tốt hơn tốc độ nhập liệu riêng của Sales?",
   "Thời gian từ nhận đơn đến giao đủ",
   "Số lần đăng nhập",
   "Số ô trên SO",
   "Số tài khoản đã tạo",
   "KPI toàn luồng đo kết quả qua các khâu thay vì tối ưu một phòng."
  ],
  [
   0,
   "Nếu giao diện web bị thay bằng ứng dụng di động, nên tái sử dụng phần nào để quy tắc duyệt nhất quán?",
   "Logic nghiệp vụ ở lớp ứng dụng",
   "Màu nút duyệt",
   "Kích thước cửa sổ",
   "Bản Excel riêng trên máy",
   "Tách lớp giúp nhiều giao diện dùng cùng một quy tắc."
  ],
  [
   0,
   "Điểm mở rộng quan trọng từ MRP sang MRP II?",
   "Xét thêm năng lực và nguồn lực sản xuất",
   "Thay BOM bằng hóa đơn",
   "Bỏ kế hoạch vật tư",
   "Chỉ tăng số kho",
   "Ngoài lượng vật tư, kế hoạch còn phải khả thi về năng lực sản xuất."
  ],
  [
   1,
   "Mã khách hàng xuất hiện trên nhiều hóa đơn. Đối tượng được tham chiếu là gì?",
   "Dữ liệu gốc",
   "Chứng từ thanh toán",
   "Cấu trúc công ty",
   "Bút toán kết chuyển",
   "Hồ sơ khách được tái sử dụng. Từng hóa đơn là giao dịch riêng."
  ],
  [
   1,
   "Một SO có ba sản phẩm khác giá. Thiết kế hợp lý nhất?",
   "Một đầu đơn, ba dòng hàng",
   "Ba cơ sở dữ liệu",
   "Ba đầu đơn không có dòng",
   "Ghi cả ba đơn giá vào mã khách",
   "Dòng chi tiết cho phép tính và theo dõi giao riêng từng mã."
  ],
  [
   1,
   "Dữ liệu nào thuộc Transaction Data dù tham chiếu BOM chuẩn?",
   "Lệnh sản xuất 50 xe ngày 12/5",
   "Mã vật tư xe",
   "BOM chuẩn",
   "Mã nhà máy",
   "MO có số lượng và thời điểm riêng cho một lần sản xuất."
  ],
  [
   1,
   "Trong ví dụ GBI, cùng xe đạp bán ở hai thị trường khác giá. Cách tổ chức nào hợp lý?",
   "Một mã cơ sở và thông tin bán theo phạm vi phù hợp",
   "Hai mã vật tư chỉ vì khác giá",
   "Đặt giá ngay trong tên xe",
   "Thay mã khách bằng giá bán",
   "Dữ liệu chung tách khỏi thông tin phụ thuộc tổ chức hay bảng giá."
  ],
  [
   1,
   "Khi chuyển dữ liệu, bước nào phải làm trước nhập hàng loạt?",
   "Chuẩn hóa mã và kiểm tra quan hệ tham chiếu",
   "Xóa mã gốc ngay",
   "Cho phép trùng mã đối tác",
   "Bỏ qua quy đổi đơn vị",
   "Mã gốc sai lan sang đơn, BOM, tồn và công nợ."
  ],
  [
   1,
   "Giá kiểm soát và lớp định giá của vật tư thuộc góc nhìn nào?",
   "Accounting",
   "Purchasing",
   "Sales",
   "MRP",
   "Đây là dữ liệu phục vụ hạch toán và xác định giá trị."
  ],
  [
   1,
   "Hai kho đã có dữ liệu sạch. Làm sao kiểm tra việc chuyển đổi đáng tin hơn chỉ đếm số dòng?",
   "Đối chiếu số lượng và giá trị từng kho, từng mã",
   "So tên file",
   "Xem ngày tạo",
   "Chỉ mở dòng đầu",
   "Số dòng bằng nhau vẫn có thể sai đơn vị hoặc đổi nhầm kho."
  ],
  [
   1,
   "Dữ liệu nào mô tả nơi giao dịch được ghi nhận thay vì bản thân giao dịch?",
   "Mã Plant trên đơn",
   "Số lượng nhận hôm nay",
   "Số phiếu nhận",
   "Thời điểm ghi sổ",
   "Mã tổ chức xuất hiện trên chứng từ vẫn tham chiếu cấu trúc tổ chức."
  ],
  [
   2,
   "Khi nào dùng RFQ trước PO?",
   "Cần hỏi giá và điều kiện giao của nhiều nhà cung cấp",
   "Đã thu đủ nợ khách",
   "Đã xuất hóa đơn bán",
   "Cần ghi giảm thành phẩm",
   "RFQ lấy báo giá đầu vào để so sánh trước khi cam kết mua."
  ],
  [
   2,
   "Nhận 18 trong 25 tấm, nhà cung cấp hẹn giao 7 sau. Kho nên làm gì?",
   "Ghi 18 thực nhận và theo dõi 7 bằng backorder",
   "Ghi nhận đủ 25",
   "Nhập 18 rồi hủy mọi nghĩa vụ còn lại",
   "Ghi 7 vào hàng hỏng",
   "Backorder duy trì nghĩa vụ còn mở mà không thổi phồng tồn."
  ],
  [
   2,
   "Đã nhận 10 kiện, 2 bị lỗi phải chờ xử lý. Làm gì để không bán nhầm?",
   "Tách 2 kiện sang khu kiểm tra và giữ chứng từ",
   "Cho cả 10 vào lượng khả dụng",
   "Xóa PO",
   "Giảm giá bán của 10 kiện",
   "Hàng đã có mặt có thể chưa đủ điều kiện để bán."
  ],
  [
   2,
   "PO 10 tấm giá 100, GR đủ, hóa đơn 10 tấm giá 120. Không dung sai. Vướng gì?",
   "Sai đơn giá dù đủ số lượng",
   "Chênh lượng 2 tấm",
   "Thiếu phiếu thu khách",
   "Không còn chênh nào",
   "Đối chiếu ba bên cần kiểm cả giá và lượng. Tổng chênh là 200."
  ],
  [
   2,
   "Cách kiểm soát nào giảm rủi ro tự mua rồi tự duyệt đơn lớn?",
   "Tách người lập và người có thẩm quyền duyệt",
   "Dùng chung tài khoản",
   "Xóa nhật ký",
   "Cho phép bỏ qua mọi hạn mức",
   "Phân tách nhiệm vụ tạo kiểm soát độc lập và truy vết."
  ],
  [
   2,
   "Khi trả nhà cung cấp bằng chuyển khoản sau mua chịu, cặp nào giảm?",
   "Tiền và phải trả",
   "Tồn và doanh thu",
   "Tiền và vốn góp",
   "Phải thu và tiền",
   "Nợ AP làm giảm nghĩa vụ. Có ngân hàng làm giảm tài sản."
  ],
  [
   2,
   "Chính sách lập hóa đơn theo lượng đã nhận có tác dụng nào?",
   "Dựa lượng có thể lập hóa đơn vào hàng đã nhận",
   "Đảm bảo đơn giá luôn đúng",
   "Thay mọi bước duyệt thanh toán",
   "Tự xác nhận hàng chưa giao",
   "Chính sách lượng không thay thế kiểm soát giá hay chất lượng."
  ],
  [
   2,
   "Chuỗi nào hợp lý với vật tư thiếu do lệnh sản xuất?",
   "Tính thiếu → PR → PO → GR → IR → trả tiền",
   "GR → PR → PO → trả → IR",
   "PO → SO → hóa đơn bán → GR",
   "PR → IR → SO → thu tiền",
   "Luồng mua bắt đầu từ nhu cầu, theo dõi nhận và nghĩa vụ nhà cung cấp."
  ],
  [
   2,
   "So sánh hai NCC cùng đơn giá cho đơn khẩn. Thông tin nào hữu ích nhất?",
   "Khả năng giao đúng hạn và chất lượng",
   "Số chữ trong tên",
   "Màu biểu tượng hệ thống",
   "Mã tài khoản ngân hàng của khách",
   "Giá bằng nhau nhưng thời gian và độ tin cậy ảnh hưởng nguy cơ thiếu vật tư."
  ],
  [
   3,
   "Trước khi cam kết ngày giao, ATP chủ yếu trả lời gì?",
   "Có thể hứa bao nhiêu vào ngày nào",
   "Giá vốn kỳ trước",
   "Số tiền đã thu",
   "Tỷ lệ khấu hao",
   "ATP xét khả dụng theo thời gian gồm nguồn cung và các cam kết liên quan."
  ],
  [
   3,
   "Khách từ chối báo giá khi chưa có SO. Xử lý phù hợp?",
   "Đóng báo giá và lưu lý do",
   "Lập hóa đơn bán",
   "Xuất kho",
   "Ghi nhận doanh thu",
   "Chưa có nghiệp vụ giao hoặc bán để ghi sổ."
  ],
  [
   3,
   "Sai lệch chiết khấu giữa báo giá và hóa đơn ở Fitter Snacker nên giảm bằng cách nào?",
   "Dùng quy tắc giá chung và kế thừa điều kiện đã duyệt",
   "Nhập lại giá thủ công ở từng bước",
   "Thay đổi BOM",
   "Bỏ lưu lịch sử báo giá",
   "Điều kiện giá cần xuyên suốt từ chào hàng tới lập hóa đơn."
  ],
  [
   3,
   "Khách hủy trước giao khi đã giữ 4 kệ. Đâu là tác động nếu giải phóng giữ hàng?",
   "Khả dụng tăng, tồn thực không đổi",
   "Tồn thực tăng 4",
   "Doanh thu tăng",
   "Giá vốn tăng",
   "Giữ chỗ không xuất hàng nên giải phóng chỉ thay đổi khả dụng."
  ],
  [
   3,
   "Khách đã trả đủ nhưng yêu cầu trả hàng được chấp nhận. Ngoài nhập lại và giảm hóa đơn, cần xem gì?",
   "Hoàn tiền hoặc cấn trừ số dư khách",
   "Tự tăng doanh thu",
   "Hủy toàn bộ lịch sử khách",
   "Chuyển sang phải trả NCC",
   "Khách có thể còn số dư được hoàn hoặc dùng cho lần mua sau."
  ],
  [
   3,
   "CRM khác việc chỉ lưu SO ở điểm nào?",
   "Theo dõi tương tác, cơ hội và chăm sóc trước sau bán",
   "Chỉ tính giá vốn",
   "Chỉ ghi nhập kho",
   "Chỉ phân bổ giờ máy",
   "CRM quản trị quan hệ khách trong cả vòng đời."
  ],
  [
   3,
   "Khách đặt 12, đã giao 8. Lập hóa đơn theo lượng giao, chưa lập lần nào. Lượng có thể lập hiện tại?",
   "8",
   "12",
   "4",
   "20",
   "Theo lượng giao, 4 còn lại chờ giao. Không suy từ số đã đặt."
  ],
  [
   3,
   "Bán từ kho đủ hàng. Bước nào thường không bắt buộc cho chính SO này?",
   "Tạo MO riêng theo từng đơn",
   "Kiểm tra hàng có thể giao",
   "Ghi nhận giao hàng",
   "Lập hóa đơn theo quy trình bán chịu",
   "Thành phẩm đã sẵn, không cần sản xuất riêng để giao."
  ],
  [
   3,
   "Tại sao nên nối phiếu trả với phiếu xuất gốc?",
   "Truy đúng mã, lượng và nguồn giao cần đảo",
   "Đổi cấu trúc Company Code",
   "Tự tạo nhà máy mới",
   "Đổi mọi giá chuẩn",
   "Liên kết gốc giúp chặn trả trùng và truy vết sau bán."
  ],
  [
   4,
   "S&OP cân đối những gì trước khi lập lịch chi tiết?",
   "Nhu cầu dự kiến với năng lực cung ứng tổng hợp",
   "Mã khách và mật khẩu",
   "Hai tài khoản ngân hàng",
   "VAT đầu vào và đầu ra",
   "S&OP thống nhất kế hoạch tổng thể giữa bán, vận hành và nguồn lực."
  ],
  [
   4,
   "Khi nào nhu cầu một linh kiện là phụ thuộc?",
   "Số bánh xe suy ra từ số xe cần lắp và BOM",
   "Người mua đặt bánh rời làm phụ tùng",
   "Dự báo đơn hàng trực tiếp của khách",
   "Nhu cầu mua bánh thay thế của khách lẻ",
   "Nhu cầu phụ thuộc tính từ kế hoạch sản phẩm cấp trên."
  ],
  [
   4,
   "MRP báo đủ gỗ nhưng máy cắt quá tải. Bước hợp lý?",
   "Kiểm tra tải và điều chỉnh lịch hoặc năng lực",
   "Mua thêm gỗ ngay",
   "Tăng doanh thu dự kiến",
   "Xóa định mức",
   "Đủ vật tư không đồng nghĩa đủ công suất."
  ],
  [
   4,
   "Cần vật tư đầu ngày 18, thời gian cung ứng 4 ngày lịch. Không có dự phòng. Ngày đặt muộn nhất?",
   "Ngày 14",
   "Ngày 18",
   "Ngày 22",
   "Ngày 16",
   "Lập lịch ngược lấy ngày cần trừ lead time."
  ],
  [
   4,
   "Yếu tố nào giải thích chênh lệch chi phí thực tế so với BOM chuẩn?",
   "Hao hụt vượt định mức khi cắt",
   "Đổi tên khách",
   "In lại báo giá",
   "Đổi kiểu hiển thị ngày",
   "Tiêu hao và thời gian thực khác chuẩn tạo chênh lệch."
  ],
  [
   4,
   "DC phản ứng quá mức với biến động bán lẻ khiến đơn hàng lên nhà máy dao động mạnh hơn. Đó là gì?",
   "Hiệu ứng roi da",
   "Đối chiếu ba bên",
   "Khấu hao tuyến tính",
   "Kết chuyển",
   "Chia sẻ số bán thực, tồn và kế hoạch bổ sung giúp giảm khuếch đại nhu cầu."
  ],
  [
   4,
   "Routing có công đoạn cắt 10 phút và sơn 20 phút nối tiếp. Dữ liệu nào giúp xác định nơi thực hiện?",
   "Work Center của từng công đoạn",
   "Số hóa đơn khách",
   "Client của người dùng",
   "Giá chuẩn nguyên liệu",
   "Work Center gắn công đoạn với nguồn lực và lịch công suất."
  ],
  [
   4,
   "Khi nhập kho thành phẩm hoàn thành theo mô hình dở dang giản lược, ghi gì?",
   "Nợ thành phẩm, Có dở dang",
   "Nợ giá vốn, Có thành phẩm",
   "Nợ dở dang, Có nguyên liệu",
   "Nợ tiền, Có doanh thu",
   "Kết chuyển chi phí đã tập hợp sang thành phẩm. Chưa bán nên chưa ghi giá vốn bán."
  ],
  [
   4,
   "Dùng dự báo và đơn thực cùng kỳ cho cùng nhu cầu. Cách tránh tính trùng?",
   "Cho đơn thực tiêu thụ phần dự báo tương ứng theo quy tắc",
   "Luôn cộng cả hai",
   "Xóa toàn bộ đơn đã chốt",
   "Bỏ qua mọi dự báo",
   "Quản trị nhu cầu phối hợp đơn và dự báo theo chiến lược kế hoạch."
  ],
  [
   4,
   "Nhà máy cần quyết định lệnh nào chạy trên máy nào trong ca sáng. Hoạt động nào phù hợp?",
   "Lập lịch chi tiết",
   "Lập báo cáo kết quả kinh doanh",
   "Quản trị công nợ",
   "Chốt vốn chủ",
   "Lịch chi tiết phân bổ lệnh theo nguồn lực, thứ tự và thời điểm."
  ],
  [
   5,
   "Chủ sở hữu chuyển tiền góp vốn vào ngân hàng. Cặp định khoản theo bài ABC?",
   "Nợ 112, Có 411",
   "Nợ 111, Có 511",
   "Nợ 411, Có 112",
   "Nợ 112, Có 131",
   "Tiền gửi và vốn góp tăng. Không hình thành doanh thu."
  ],
  [
   5,
   "ABC mua hàng hóa chịu, VAT đầu vào được khấu trừ. Tài khoản thuế nào ghi Nợ?",
   "1331",
   "33311",
   "511",
   "632",
   "VAT đầu vào được khấu trừ tách khỏi giá mua theo bài học."
  ],
  [
   5,
   "Khi xuất bán hàng hóa thương mại, định khoản giá vốn theo slide kế toán?",
   "Nợ 632, Có 156",
   "Nợ 156, Có 632",
   "Nợ 131, Có 511",
   "Nợ 112, Có 131",
   "Giá vốn là chi phí tăng, hàng hóa là tài sản giảm."
  ],
  [
   5,
   "Khách chuyển trước 20 triệu cho tuần sau, chưa giao gì. Ghi theo bài nhà trên tài khoản khách?",
   "Nợ 112, Có 131 chi tiết khách",
   "Nợ 112, Có 511",
   "Nợ 131, Có 112",
   "Nợ 632, Có 156",
   "Khoản ứng trước tạo số dư Có chi tiết khách, chưa phải doanh thu."
  ],
  [
   5,
   "Phát hiện số dư phải thu cao, muốn xem khách nào quá hạn lâu nhất. Mở gì?",
   "Aged Receivable",
   "Aged Payable",
   "BOM Overview",
   "Sổ tài sản cố định",
   "Bảng tuổi nợ phải thu nhóm khoản khách còn nợ theo thời gian."
  ],
  [
   5,
   "Muốn truy số dư TK 156 đến chứng từ phát sinh, nên bắt đầu ở đâu?",
   "Sổ Cái TK 156",
   "Danh sách nhân sự",
   "Bảng giá bán",
   "Báo cáo cơ hội",
   "Lọc dòng sổ theo tài khoản và kỳ rồi lần về bút toán gốc."
  ],
  [
   5,
   "Trial Balance cân bằng có chứng minh mọi giao dịch đều đúng?",
   "Không, vẫn có thể bỏ sót cả bút toán",
   "Có, vì tổng Nợ bằng tổng Có",
   "Có, vì đã ghi nhận tiền",
   "Có, vì đã khóa hệ thống",
   "Ghi sai tài khoản hoặc bỏ hẳn nghiệp vụ vẫn có thể cân."
  ],
  [
   5,
   "Sau kết chuyển, lợi nhuận giữ lại theo sơ đồ bài học nằm ở đâu?",
   "421",
   "911",
   "511",
   "632",
   "911 tập hợp xác định kết quả, lãi hoặc lỗ sau đó chuyển sang 421."
  ],
  [
   5,
   "Giá bán chưa thuế 150 triệu, VAT 10%. Phần doanh thu trên 511 là bao nhiêu triệu?",
   "150",
   "165",
   "15",
   "135",
   "VAT đầu ra 15 tách khỏi doanh thu, khách nợ tổng 165."
  ],
  [
   5,
   "Mua máy bằng tiền gửi, bỏ qua thuế, ghi tăng tài sản máy ngay. Tổng tài sản thế nào?",
   "Không đổi",
   "Tăng bằng giá máy",
   "Giảm bằng giá máy",
   "Tăng gấp đôi giá máy",
   "Một loại tài sản tăng và loại khác giảm cùng giá trị."
  ],
  [
   5,
   "Phương pháp nào dùng mức chi phí được thiết lập trước thay vì tính lại bình quân sau mỗi lần mua?",
   "Standard Price",
   "FIFO",
   "AVCO",
   "Giá bán lẻ",
   "Giá chuẩn cần rà soát và phân tích chênh lệch với thực tế."
  ],
  [
   5,
   "Chi nhánh A chuyển 6 kệ sang B trong cùng công ty, đã nhận đủ, không mất mát. Tổng lượng hai kho thay đổi thế nào?",
   "Không đổi",
   "Tăng 6",
   "Giảm 6",
   "Giảm 12",
   "A giảm đúng lượng B tăng, không phát sinh bán ra ngoài."
  ],
  [
   6,
   "Khi hai công việc bắt buộc cùng được kích hoạt, cổng tách nào phù hợp?",
   "AND",
   "XOR",
   "End Event",
   "Message Flow",
   "AND mở tất cả nhánh, XOR chọn một."
  ],
  [
   6,
   "Hai lane Kho và Kế toán trong cùng pool bàn giao bước xử lý. Dùng gì để nối tác vụ?",
   "Sequence Flow",
   "Message Flow",
   "Pool mới",
   "Chỉ chú thích",
   "Luồng tuần tự được phép cắt ranh giới lane trong cùng pool."
  ],
  [
   6,
   "Trước khi cấu hình ERP, vì sao cần vẽ As-Is?",
   "Nhận diện điểm nghẽn và trách nhiệm hiện tại",
   "Cố định mọi sai sót vào hệ thống mới",
   "Thay thế kiểm thử",
   "Tạo bút toán tự động",
   "To-Be mới là quy trình mục tiêu sau cải tiến."
  ],
  [
   6,
   "UAT phù hợp nhất với việc nào?",
   "Người dùng nghiệp vụ thử kịch bản và nghiệm thu",
   "Chỉ kiểm tra máy chủ khởi động",
   "Chọn màu logo",
   "Chỉ chạy sao lưu",
   "Cần xác minh nghiệp vụ thực, cả trường hợp ngoại lệ."
  ],
  [
   6,
   "Sau triển khai nhân viên vẫn ghi Excel riêng. Ưu tiên nào phù hợp?",
   "Tìm vướng mắc, đào tạo theo vai trò và theo dõi sử dụng",
   "Cài thêm cơ sở dữ liệu rời",
   "Chỉ mua máy mạnh hơn",
   "Tắt lịch sử giao dịch",
   "Đây là rủi ro quản trị thay đổi và mức chấp nhận của người dùng."
  ],
  [
   6,
   "Ưu điểm khả dĩ của triển khai từng giai đoạn so với chuyển đồng loạt?",
   "Giới hạn phạm vi ảnh hưởng của lỗi từng đợt",
   "Không cần tích hợp chuyển tiếp",
   "Chắc chắn rẻ hơn",
   "Không cần đào tạo",
   "Đổi lại có thể phải duy trì liên kết cũ và mới lâu hơn."
  ],
  [
   6,
   "Đánh giá mô hình dự báo theo thời gian một cách hợp lý nhất?",
   "Huấn luyện kỳ trước và kiểm thử kỳ sau",
   "Dùng doanh số tương lai làm đầu vào",
   "Chỉ báo cáo lỗi trên tập học",
   "Bỏ mọi tuần bán kém",
   "Giả lập đúng lúc ra quyết định để hạn chế rò rỉ dữ liệu."
  ],
  [
   6,
   "Khách đặt hàng không được đáp ứng vì hết kho. Chỉ dùng doanh số quan sát để dự báo có thể làm gì?",
   "Đánh giá thấp nhu cầu thật",
   "Đo chính xác mọi nhu cầu bị mất",
   "Loại hoàn toàn mùa vụ",
   "Tự động tăng tồn thực",
   "Nên bổ sung ngày hết hàng, đơn bị hủy và yêu cầu chưa đáp ứng."
  ],
  [
   6,
   "Chọn phần mềm theo tổng chi phí sở hữu cần tính thêm khoản nào ngoài giấy phép?",
   "Chuyển dữ liệu, đào tạo, vận hành và nâng cấp",
   "Chỉ giá mua năm đầu",
   "Chỉ tiền quảng cáo của nhà cung cấp",
   "Chỉ giá trị tồn kho",
   "TCO xét toàn vòng đời và chi phí thực thi."
  ],
  [
   6,
   "Điểm yếu chính khi tùy biến quá sâu quy trình chuẩn ERP?",
   "Nâng cấp và bảo trì có thể khó hơn",
   "Tự tăng chất lượng dữ liệu",
   "Loại bỏ mọi nhu cầu kiểm thử",
   "Giảm tuyệt đối mọi rủi ro",
   "Cần cân đối mức phù hợp và chi phí duy trì tùy biến."
  ],
  [
   6,
   "Ký hiệu nào thể hiện bên tham gia độc lập trong sơ đồ cộng tác BPMN?",
   "Pool",
   "Lane trong cùng pool",
   "Tác vụ",
   "Cổng độc quyền",
   "Doanh nghiệp và nhà cung cấp là hai bên, mỗi bên có thể có các lane nội bộ."
  ],
  [
   6,
   "Muốn đo giải pháp giảm thiếu hàng, nên so gì trước và sau trên cùng phạm vi?",
   "Tỷ lệ dòng đơn không đủ lượng đúng hạn",
   "Số màn hình phần mềm",
   "Số slide đào tạo",
   "Số nhân sự có email",
   "Đo kết quả vận hành trên các kỳ tương đương để tránh kết luận do mùa vụ."
  ],
  [
   0,
   "Một nhân viên làm tốt phần việc riêng có đảm bảo quy trình toàn công ty tối ưu không?",
   "Không, điểm nghẽn có thể ở khâu bàn giao",
   "Có nếu họ nhập liệu nhanh",
   "Có nếu phòng đạt chỉ tiêu cục bộ",
   "Có nếu có quyền quản trị",
   "Đơn lập nhanh vẫn có thể giao chậm khi thông tin tồn kho không được cập nhật."
  ],
  [
   7,
   "Quét barcode khi nhận hàng nhằm mục đích chính nào?",
   "Giảm nhập tay mã và đối chiếu dòng cần nhận",
   "Tự động xác nhận chất lượng",
   "Tự động trả tiền",
   "Bảo đảm số lượng luôn đúng",
   "Quét mã hỗ trợ nhận dạng. Vẫn cần kiểm lượng, đơn vị và tình trạng."
  ],
  [
   7,
   "Một mã đại diện một thùng 12 chiếc. Nhận 3 thùng nhưng ERP tăng 3 chiếc. Cần kiểm tra gì?",
   "Quy đổi đơn vị đóng gói",
   "Cấu trúc vốn chủ",
   "Ngày lập SO",
   "Nhật ký lương",
   "Cần tăng 36 chiếc. Kiểm tra liên kết mã thùng với đơn vị cơ sở."
  ],
  [
   7,
   "Theo dõi bảo hành từng thiết bị riêng biệt nên ưu tiên gì?",
   "Số sê-ri riêng từng chiếc",
   "Một mã chung cho cả loại",
   "Mỗi năm một mã",
   "Mã nhà cung cấp",
   "Sê-ri phân biệt từng chiếc. Số lô thường nhận diện cả nhóm."
  ],
  [
   7,
   "Khi nào RFID có lợi hơn mã vạch in?",
   "Cần đọc nhiều thẻ tương thích mà không nhìn trực tiếp từng nhãn",
   "Chỉ cần in một tờ giấy rẻ nhất",
   "Không có đầu đọc phù hợp",
   "Chỉ muốn hạch toán lãi lỗ",
   "RFID dùng sóng vô tuyến và cần hạ tầng phù hợp."
  ],
  [
   7,
   "Bộ phận HR cần làm gì khi nhân viên nghỉ việc để hạn chế rủi ro ERP?",
   "Phối hợp thu hồi quyền và chuyển giao việc",
   "Xóa lịch sử giao dịch đã ghi sổ",
   "Chia sẻ mật khẩu cũ",
   "Giữ toàn quyền vĩnh viễn",
   "Giữ dấu vết lịch sử, khóa quyền không còn phù hợp."
  ],
  [
   7,
   "Phân biệt API chủ động truy vấn và webhook theo sự kiện?",
   "Webhook đẩy thông báo khi sự kiện xảy ra",
   "Webhook luôn là tệp Excel",
   "API chỉ dùng để in",
   "Cả hai bắt buộc thao tác tay",
   "Ví dụ Odoo gọi n8n khi cơ hội chuyển sang Won."
  ],
  [
   7,
   "Trong bài CRM, chỉ gửi một lần khi cơ hội chuyển sang Won. Nên kiểm điều kiện nào?",
   "Trước chưa Won, sau là Won và chống xử lý trùng",
   "Chỉ cần tên khách có chữ W",
   "Bất cứ lần sửa nào khi đang Won",
   "Khi xem báo cáo",
   "Cần phát hiện chuyển trạng thái và lưu khóa sự kiện đã xử lý khi có retry."
  ],
  [
   7,
   "Webhook n8n báo thành công nhưng Telegram không có tin. Nên kiểm gì tiếp?",
   "Đầu ra nút gửi, đúng nhóm đích và phản hồi dịch vụ",
   "Chuyển tất cả đơn sang Done lại",
   "Xóa dữ liệu cũ",
   "Chỉ đổi tên workflow",
   "Đối chiếu mã chứng từ từ đầu vào tới từng nút và nơi nhận."
  ],
  [
   7,
   "Khi minh họa API trong báo cáo, thông tin nào cần ẩn?",
   "API key và token",
   "Tên mô hình nghiệp vụ",
   "Tên phương thức",
   "Số dòng kết quả",
   "Có thể minh họa yêu cầu đã che bí mật và kết quả mẫu."
  ],
  [
   7,
   "Dashboard doanh số theo tháng bị cao do cộng đơn hủy. Cần sửa gì?",
   "Bộ lọc trạng thái và định nghĩa chỉ tiêu",
   "Màu cột",
   "Logo công ty",
   "Ngày sinh nhân viên",
   "Cần xác định rõ đo đơn xác nhận hay hóa đơn đã ghi sổ."
  ],
  [
   7,
   "Trong Odoo, quantity là 30 và reserved_quantity là 12 tại cùng vị trí nội bộ, không có ràng buộc khác. Lượng tự do?",
   "18",
   "30",
   "42",
   "12",
   "30 − 12 = 18. Cần lọc đúng vị trí và đơn vị."
  ],
  [
   7,
   "Đánh giá bảo trì định kỳ máy CNC bằng dữ liệu nào phù hợp?",
   "Giờ dừng máy ngoài kế hoạch trên cùng số giờ vận hành",
   "Tổng số nhân viên phòng bán",
   "Tổng hóa đơn mua không lọc",
   "Số lượt mở dashboard",
   "So các kỳ cùng phạm vi và loại phiếu demo khỏi dữ liệu thật."
  ],
  [
   0,
   "Chọn thuật ngữ phù hợp nhất với mô tả “tích hợp dữ liệu và quy trình toàn doanh nghiệp”.",
   "ERP",
   "MRP II",
   "SCM",
   "Information silo",
   "ERP — Tích hợp dữ liệu và quy trình toàn doanh nghiệp. MRP II — Lập kế hoạch nguồn lực sản xuất gồm cả năng lực."
  ],
  [
   0,
   "Chọn thuật ngữ phù hợp nhất với mô tả “thông tin bị cô lập theo bộ phận”.",
   "Information silo",
   "MRP",
   "SCM",
   "MRP II",
   "Information silo — Thông tin bị cô lập theo bộ phận. MRP — Tính nhu cầu vật tư theo số lượng và thời điểm."
  ],
  [
   0,
   "Chọn thuật ngữ phù hợp nhất với mô tả “tính nhu cầu vật tư theo số lượng và thời điểm”.",
   "MRP",
   "ERP",
   "Information silo",
   "SCM",
   "MRP — Tính nhu cầu vật tư theo số lượng và thời điểm. ERP — Tích hợp dữ liệu và quy trình toàn doanh nghiệp."
  ],
  [
   1,
   "Chọn thuật ngữ phù hợp nhất với mô tả “dòng chi tiết cho từng mặt hàng của chứng từ”.",
   "Line Item",
   "Storage Location",
   "Transaction Data",
   "Header",
   "Line Item — Dòng chi tiết cho từng mặt hàng của chứng từ. Storage Location — Cấp phân chia nơi lưu vật tư bên trong một Plant."
  ],
  [
   1,
   "Chọn thuật ngữ phù hợp nhất với mô tả “cấp bao trùm nhiều đơn vị kế toán trong mô hình phân cấp sap đang học”.",
   "Client",
   "Transaction Data",
   "Storage Location",
   "Plant",
   "Client — Cấp bao trùm nhiều đơn vị kế toán trong mô hình phân cấp SAP đang học. Transaction Data — Dữ liệu của sự kiện cụ thể như phiếu nhập."
  ],
  [
   1,
   "Chọn thuật ngữ phù hợp nhất với mô tả “cấp phân chia nơi lưu vật tư bên trong một plant”.",
   "Storage Location",
   "Material Master",
   "Plant",
   "Transaction Data",
   "Storage Location — Cấp phân chia nơi lưu vật tư bên trong một Plant. Material Master — Hồ sơ vật tư dùng lại qua nhiều nghiệp vụ."
  ],
  [
   1,
   "Chọn thuật ngữ phù hợp nhất với mô tả “hồ sơ vật tư dùng lại qua nhiều nghiệp vụ”.",
   "Material Master",
   "Transaction Data",
   "Company Code",
   "Plant",
   "Material Master — Hồ sơ vật tư dùng lại qua nhiều nghiệp vụ. Transaction Data — Dữ liệu của sự kiện cụ thể như phiếu nhập."
  ],
  [
   2,
   "Chọn thuật ngữ phù hợp nhất với mô tả “ghi nhận hóa đơn mua trong luồng mua hàng”.",
   "IR",
   "RFQ",
   "Backorder",
   "GR",
   "IR — Ghi nhận hóa đơn mua trong luồng mua hàng. RFQ — Yêu cầu nhà cung cấp chào giá."
  ],
  [
   2,
   "Chọn thuật ngữ phù hợp nhất với mô tả “phần nghĩa vụ giao nhận còn lại sau khi xử lý một phần”.",
   "Backorder",
   "PR",
   "GR",
   "IR",
   "Backorder — Phần nghĩa vụ giao nhận còn lại sau khi xử lý một phần. PR — Đề nghị mua nội bộ."
  ],
  [
   2,
   "Chọn thuật ngữ phù hợp nhất với mô tả “đề nghị mua nội bộ”.",
   "PR",
   "IR",
   "PO",
   "GR",
   "PR — Đề nghị mua nội bộ. IR — Ghi nhận hóa đơn mua trong luồng mua hàng."
  ],
  [
   3,
   "Chọn thuật ngữ phù hợp nhất với mô tả “quản lý tương tác, cơ hội và quan hệ khách hàng”.",
   "CRM",
   "Credit Note",
   "MTO",
   "CTO",
   "CRM — Quản lý tương tác, cơ hội và quan hệ khách hàng. Credit Note — Chứng từ điều chỉnh giảm giá trị hóa đơn."
  ],
  [
   3,
   "Chọn thuật ngữ phù hợp nhất với mô tả “nghiệp vụ ghi nhận xuất hàng khỏi kho”.",
   "GI",
   "CRM",
   "Credit Note",
   "ATP",
   "GI — Nghiệp vụ ghi nhận xuất hàng khỏi kho. CRM — Quản lý tương tác, cơ hội và quan hệ khách hàng."
  ],
  [
   4,
   "Chọn thuật ngữ phù hợp nhất với mô tả “lệnh thực thi một đợt sản xuất”.",
   "MO",
   "S&OP",
   "MPS",
   "Routing",
   "MO — Lệnh thực thi một đợt sản xuất. S&OP — Cân đối tổng hợp kế hoạch bán hàng và vận hành."
  ],
  [
   4,
   "Chọn thuật ngữ phù hợp nhất với mô tả “khoảng thời gian từ khi khởi tạo nhu cầu cung ứng đến khi đáp ứng theo phạm vi đang xét”.",
   "Lead time",
   "MO",
   "MPS",
   "Routing",
   "Lead time — Khoảng thời gian từ khi khởi tạo nhu cầu cung ứng đến khi đáp ứng theo phạm vi đang xét. MO — Lệnh thực thi một đợt sản xuất."
  ],
  [
   5,
   "Chọn thuật ngữ phù hợp nhất với mô tả “chi phí sản xuất còn dở dang”.",
   "WIP",
   "Partner Ledger",
   "COGS",
   "AP",
   "WIP — Chi phí sản xuất còn dở dang. Partner Ledger — Sổ chi tiết giao dịch theo đối tác."
  ],
  [
   5,
   "Chọn thuật ngữ phù hợp nhất với mô tả “khoản phải trả nhà cung cấp”.",
   "AP",
   "Trial Balance",
   "Partner Ledger",
   "FIFO",
   "AP — Khoản phải trả nhà cung cấp. Trial Balance — Bảng kiểm tra cân đối số liệu Nợ và Có các tài khoản."
  ],
  [
   5,
   "Chọn thuật ngữ phù hợp nhất với mô tả “bảng kiểm tra cân đối số liệu nợ và có các tài khoản”.",
   "Trial Balance",
   "AVCO",
   "AR",
   "FIFO",
   "Trial Balance — Bảng kiểm tra cân đối số liệu Nợ và Có các tài khoản. AVCO — Đơn giá bình quân tính theo trọng số số lượng."
  ],
  [
   5,
   "Chọn thuật ngữ phù hợp nhất với mô tả “đơn giá bình quân tính theo trọng số số lượng”.",
   "AVCO",
   "COGS",
   "WIP",
   "Partner Ledger",
   "AVCO — Đơn giá bình quân tính theo trọng số số lượng. COGS — Chi phí của lượng hàng đã bán."
  ],
  [
   6,
   "Chọn thuật ngữ phù hợp nhất với mô tả “yếu tố then chốt ảnh hưởng thành công dự án”.",
   "CSF",
   "AND",
   "TCO",
   "Message Flow",
   "CSF — Yếu tố then chốt ảnh hưởng thành công dự án. AND — Cổng tách song song mọi nhánh."
  ],
  [
   6,
   "Chọn thuật ngữ phù hợp nhất với mô tả “cổng tách song song mọi nhánh”.",
   "AND",
   "CSF",
   "Message Flow",
   "UAT",
   "AND — Cổng tách song song mọi nhánh. CSF — Yếu tố then chốt ảnh hưởng thành công dự án."
  ],
  [
   2,
   "PO 80 kiện, GR 52, đã lập hóa đơn 40. Theo lượng nhận, còn lập thêm tối đa bao nhiêu kiện ngay lúc này?",
   "12",
   "28",
   "40",
   "52",
   "52 đã nhận trừ 40 đã lập, còn 12. 28 là phần chưa nhận."
  ],
  [
   2,
   "Điểm đặt hàng theo nhu cầu đều 6 hộp/ngày, lead time 5 ngày, dự phòng 8 hộp là bao nhiêu?",
   "38",
   "30",
   "22",
   "48",
   "Nhu cầu trong thời gian chờ cộng tồn an toàn = 6 × 5 + 8."
  ],
  [
   3,
   "Khách đặt 30 chiếc, giao 18 và hủy 4 chiếc chưa giao. Còn phải giao bao nhiêu?",
   "8",
   "12",
   "16",
   "22",
   "30 − 18 − 4 = 8."
  ],
  [
   3,
   "Kho có 40 chiếc, 12 đã giữ. Ngày mai nhận chắc chắn 8 trước giờ giao. Không dự phòng. Có thể hứa thêm tối đa bao nhiêu chiếc cho ngày mai?",
   "36",
   "28",
   "48",
   "20",
   "40 − 12 + 8 = 36 nếu không có cam kết khác."
  ],
  [
   3,
   "Giá gốc 200 nghìn, giảm lần lượt 10% rồi 5% trên giá đã giảm. Giá cuối bằng bao nhiêu nghìn?",
   "171",
   "170",
   "180",
   "190",
   "200 × 0,9 × 0,95 = 171."
  ],
  [
   3,
   "Có 120 đơn đã xác nhận, 90 đơn giao đủ đúng hạn, 15 đơn giao đủ nhưng trễ. Tỷ lệ giao đủ đúng hạn trên toàn bộ đơn là bao nhiêu?",
   "75%",
   "87,5%",
   "12,5%",
   "85,7%",
   "90 / 120 = 75%. Không tính đơn trễ."
  ],
  [
   4,
   "Mỗi xe cần 2 bánh, mỗi bánh cần 16 nan hoa. Sản xuất 5 xe, có sẵn 2 bánh hoàn chỉnh và không có nan rời. Cần bao nhiêu nan?",
   "128",
   "160",
   "158",
   "96",
   "Cần làm thêm 10 − 2 = 8 bánh. Mỗi bánh 16 nan."
  ],
  [
   4,
   "Một ca dài 8 giờ, dừng bảo trì 60 phút. Mỗi sản phẩm tốn 20 phút máy. Tối đa bao nhiêu chiếc hoàn chỉnh?",
   "21",
   "24",
   "20",
   "18",
   "(480 − 60) / 20 = 21."
  ],
  [
   4,
   "Thiếu 23 tấm. Nhà cung cấp chỉ bán gói 6, cần mua tối thiểu bao nhiêu tấm?",
   "24",
   "23",
   "18",
   "30",
   "Làm tròn lên 4 gói nguyên, nhận 24."
  ],
  [
   4,
   "Chi phí dở dang đầu kỳ 20, phát sinh 90, cuối kỳ 15. Không hao hụt bất thường. Giá thành hoàn thành?",
   "95",
   "110",
   "105",
   "85",
   "20 + 90 − 15 = 95."
  ],
  [
   5,
   "ABC góp 500, trả NCC 110, thu nợ 165 qua ngân hàng. TK 112 ban đầu bằng 0. Số dư cuối?",
   "555",
   "550",
   "775",
   "445",
   "500 − 110 + 165 = 555. Lãi không đồng nghĩa tiền tăng."
  ],
  [
   5,
   "ABC nhận 20 triệu khách ứng trước và trả 4,4 triệu tiền điện văn phòng gồm VAT 10% được khấu trừ. Lợi nhuận trước thuế thay đổi thế nào?",
   "Giảm 4 triệu",
   "Tăng 15,6 triệu",
   "Giảm 4,4 triệu",
   "Tăng 16 triệu",
   "Điện trước thuế là 4. Ứng trước chưa phải doanh thu."
  ],
  [
   5,
   "Doanh thu 150, giá vốn 100, chi phí quản lý 4. Không có khoản khác. Lãi gộp?",
   "50",
   "46",
   "150",
   "54",
   "Lãi gộp chỉ lấy doanh thu thuần trừ giá vốn. 46 là lãi trước thuế."
  ],
  [
   5,
   "Tổng tài sản 780, vốn chủ sở hữu 520. Nợ phải trả?",
   "260",
   "1300",
   "520",
   "780",
   "Nợ phải trả = 780 − 520."
  ],
  [
   6,
   "Dự báo hai tuần là 100 và 80, thực tế là 90 và 100. Sai số tuyệt đối trung bình MAE?",
   "15",
   "5",
   "30",
   "10",
   "(|100 − 90| + |80 − 100|) / 2 = 15."
  ]
 ],
 "t": [
  "Nền tảng ERP",
  "Dữ liệu và SAP",
  "Mua hàng",
  "Bán hàng",
  "Sản xuất",
  "Kế toán và kho",
  "BPMN và triển khai",
  "Thực hành mở rộng"
 ],
 "e": [
  [
   "Câu 1: Phân tích hiện tượng \"ốc đảo thông tin\" (Information Silos) trong các doanh nghiệp chưa ứng dụng ERP. Hệ thống ERP giải quyết vấn đề này như thế nào để tối ưu hóa quy trình nghiệp vụ?",
   "Mỗi phòng lưu một bản dữ liệu riêng, mã và thời điểm cập nhật lệch nhau. Sales hứa bán 8 kệ trong khi kho chỉ còn 5, kế toán lại phải nhập tay. ERP dùng mã chung, liên kết đơn bán với dự trữ, giao và hóa đơn. Đo hiệu quả bằng tỷ lệ giao thiếu hoặc số lần nhập lại. Phải thống nhất quy trình và phân quyền để dữ liệu chung đáng tin."
  ],
  [
   "Câu 2: Trình bày lịch sử tiến hóa của phần mềm ERP. Tại sao hệ thống Lập kế hoạch nhu cầu nguyên vật liệu (MRP) được coi là tiền thân quan trọng nhất của ERP trong lĩnh vực sản xuất?",
   "MRP lấy lịch sản xuất, BOM, tồn khả dụng, hàng sắp về và thời gian cung ứng để tính cần gì, bao nhiêu, khi nào. MRP II mở rộng sang năng lực máy, nhân công và kế hoạch sản xuất có phản hồi. ERP nối tiếp sang mua, bán, tài chính và nhân sự. MRP là tiền thân vì biến nhu cầu thành phẩm thành kế hoạch vật tư có thời hạn. Ví dụ 10 kệ × 2 tấm, có 7 và sắp nhận 3 đúng hạn thì cần thêm 10 tấm."
  ],
  [
   "Câu 3: Giải thích kiến trúc 3 lớp (3-tier client-server) của một hệ thống ERP điển hình (lớp giao diện, lớp ứng dụng và lớp dữ liệu). Vai trò của từng lớp trong việc xử lý giao dịch là gì?",
   "Giao diện nhận thông tin và hiển thị kết quả. Lớp ứng dụng kiểm quyền, kiểm tra nghiệp vụ, tính tiền và điều phối giao dịch. Lớp dữ liệu lưu đơn, các dòng hàng và ràng buộc toàn vẹn. Khi lưu SO, người dùng chọn khách và sản phẩm, ứng dụng áp bảng giá, cơ sở dữ liệu lưu cả đầu đơn và chi tiết. Ba lớp logic có thể cùng chạy trên một máy."
  ],
  [
   "Câu 4: Tại sao sự ủng hộ của ban lãnh đạo cấp cao lại được coi là yếu tố thành công cốt lõi (Critical Success Factor) hàng đầu trong một dự án triển khai ERP?",
   "ERP thay đổi cách nhiều phòng ban phối hợp nên trưởng một phòng khó giải quyết xung đột liên phòng. Lãnh đạo chốt mục tiêu và phạm vi, cấp ngân sách, phân công người chịu trách nhiệm dữ liệu và xử lý bất đồng. Ví dụ mua hàng và kho phải thống nhất đơn vị tấm hay gói. Kết hợp đào tạo, kiểm thử người dùng và đo tỷ lệ nghiệp vụ thực hiện đúng trên ERP."
  ],
  [
   "Câu 5: Phân biệt 3 loại dữ liệu chính trong hệ thống ERP: Dữ liệu tổ chức (Organizational Data), Dữ liệu gốc (Master Data) và Dữ liệu giao dịch (Transaction Data). Cho ví dụ minh họa cho mỗi loại dữ liệu.",
   "Dữ liệu tổ chức cho biết giao dịch thuộc đơn vị nào, như Company Code, Plant và Storage Location. Dữ liệu gốc mô tả đối tượng dùng nhiều lần, như mã ván, khách, BOM và trung tâm làm việc. Dữ liệu giao dịch ghi một sự kiện cụ thể, như PO mua 30 tấm hoặc phiếu nhận 20 tấm. Một dòng PO có thể tham chiếu cả mã vật tư và mã nhà máy."
  ],
  [
   "Câu 6: Giải thích mối quan hệ phân cấp giữa Client, Company Code và Plant trong hệ thống SAP. Tại sao một Plant chỉ có thể thuộc về một Company Code duy nhất?",
   "Trong mô hình SAP chuẩn, một Client có thể chứa nhiều Company Code. Mỗi Company Code là đơn vị kế toán có thể lập bộ báo cáo tài chính riêng và có thể có nhiều Plant. Mỗi Plant được gán cho một Company Code để xác định đơn vị chịu trách nhiệm kế toán về tồn và nghiệp vụ. Một Plant có thể có nhiều Storage Location để tách nơi giữ hàng. Client ở đây không phải khách mua hàng."
  ],
  [
   "Câu 7: Tại sao Material Master (Dữ liệu gốc vật tư) được coi là loại dữ liệu phức tạp nhất trong hệ thống? Hãy liệt kê ít nhất 4 \"góc nhìn\" (views) khác nhau của Material Master và cho biết bộ phận nào chịu trách nhiệm quản lý chúng.",
   "Một mã vật tư phục vụ nhiều phòng và có thuộc tính khác nhau theo cấp tổ chức. Basic Data do bộ phận quản trị dữ liệu giữ tên và đơn vị cơ sở. Purchasing do mua hàng quản lý thông tin mua. MRP do kế hoạch giữ tham số bổ sung và cỡ lô. Sales do kinh doanh giữ thông tin bán. Accounting do kế toán giữ lớp định giá và kiểm soát giá. Cùng mã ván có thể có cách bổ sung khác nhau ở hai Plant."
  ],
  [
   "Câu 8: Cấu trúc của một chứng từ giao dịch (Transaction Document) thường bao gồm phần Header và Line Items. Hãy giải thích ý nghĩa của cách phân chia này và cho ví dụ cụ thể đối với một Đơn bán hàng (Sales Order).",
   "Header giữ dữ liệu chung như số SO, bên đặt hàng, ngày và tiền tệ. Line Items giữ từng mã hàng, số lượng, đơn giá và thông tin giao từng dòng. Ví dụ SO cho Mộc An bằng VND có dòng 10 gồm 4 kệ × 500.000 và dòng 20 gồm 2 ghế × 300.000. Tổng trước thuế 2.600.000 đồng. Tách như vậy tránh lặp và cho phép theo dõi giao từng mặt hàng."
  ],
  [
   "Câu 9: Mô tả chi tiết quy trình Mua hàng (Procure-to-Pay) từ khâu phát sinh nhu cầu đến khi thanh toán. Những bước nào trong quy trình này sẽ tạo ra bút toán kế toán tự động?",
   "Nhu cầu → đề nghị mua PR → hỏi giá, chọn nhà cung cấp → duyệt và phát hành PO → nhận hàng GR → kiểm tra và ghi hóa đơn IR → thanh toán. Trong ví dụ mua vật tư nhập kho có định giá, PR và PO chưa ghi sổ cái. GR ghi Nợ nguyên liệu, Có GR/IR. IR ghi Nợ GR/IR, Có phải trả. Trả tiền ghi Nợ phải trả, Có ngân hàng. GR/IR là tài khoản trung gian hàng nhận và hóa đơn. Giả sử không thuế và giá khớp."
  ],
  [
   "Câu 10: Giải thích cơ chế \"Kiểm tra 3 bước\" (3-way match) trong quy trình mua hàng. Tại sao kế toán cần phải so khớp giữa Đơn mua hàng (PO), Phiếu nhập kho (Goods Receipt) và Hóa đơn (Vendor Invoice) trước khi thanh toán?",
   "PO cho biết cam kết về mã, lượng và giá. GR cho biết thực nhận. Hóa đơn cho biết số tiền nhà cung cấp đòi. Đặt 30, nhận 20, hóa đơn 30 ở giá 100.000 đồng thì 10 tấm tương đương 1 triệu chưa được chứng minh đã nhận. Nếu không có dung sai, chặn thanh toán phần chênh hoặc giữ hóa đơn để xác minh, yêu cầu giao bù hay sửa hóa đơn. Không tự ghi nhận thêm tồn."
  ],
  [
   "Câu 11: Trình bày quy trình Bán hàng (Order-to-Cash) cơ bản. Phân biệt sự khác biệt về mặt nghiệp vụ và dòng dữ liệu giữa chiến lược Bán hàng từ kho (Sell-from-stock) và Sản xuất theo đơn đặt hàng (Configure-to-order).",
   "Yêu cầu → báo giá → SO → chuẩn bị hàng → giao và ghi xuất GI → lập hóa đơn → thu tiền. Bán từ kho kiểm tra khả dụng rồi lấy hàng có sẵn. Configure-to-order nhận lựa chọn như kích thước, màu và loại gỗ để xác định cấu hình, linh kiện, giá và kế hoạch đáp ứng. Make-to-order nói về thời điểm sản xuất theo đơn. Một kệ tiêu chuẩn vẫn có thể được làm theo đơn mà không cần cấu hình riêng."
  ],
  [
   "Câu 12: Trong quy trình thực thi sản xuất, hãy phân biệt vai trò của Định mức nguyên vật liệu (BOM) và Quy trình công nghệ (Routing). Cách hệ thống ERP kết hợp hai loại dữ liệu này để tính toán chi phí sản xuất?",
   "BOM trả lời cần vật tư gì và bao nhiêu. Routing chỉ thứ tự công đoạn, nơi làm và thời gian. Work Center cung cấp năng lực và dữ liệu tính chi phí. ERP tính chi phí kế hoạch từ lượng vật tư nhân đơn giá cộng thời gian công đoạn nhân đơn giá nguồn lực và chi phí chung phù hợp. Hai tấm × 100.000 cộng 0,5 giờ × 80.000 bằng 240.000 đồng nếu bỏ qua khoản khác. So với thực tế để tìm chênh lệch."
  ],
  [
   "Câu 13: Phân tích tác động của bước Xuất kho giao hàng (Goods Issue) trong quy trình bán hàng đối với phân hệ Quản lý kho và phân hệ Tài chính kế toán.",
   "Khi ghi xuất giao hàng có định giá theo mô hình kê khai thường xuyên trong bài, tồn thực tế và giá trị thành phẩm giảm. Nợ giá vốn, Có thành phẩm theo giá vốn của lượng đã giao. Giao 4 kệ giá vốn 240.000 thì ghi 960.000 đồng. Với quy trình lập hóa đơn sau giao, doanh thu và phải thu phát sinh ở bước hóa đơn. Đặt giữ hàng trước đó chỉ làm giảm lượng khả dụng."
  ],
  [
   "Câu 14: Hệ thống ERP giúp tích hợp giữa Logistics và Tài chính như thế nào? Giải thích cách hệ thống tự động cập nhật các tài khoản Phải thu (Accounts Receivable) và Phải trả (Accounts Payable) khi phát sinh giao dịch.",
   "Chứng từ nghiệp vụ mang mã hàng, đối tác và đơn vị tổ chức. Cấu hình xác định tài khoản để cập nhật sổ chi tiết và sổ cái liên quan. Hóa đơn bán chịu ghi Nợ phải thu khách hàng (AR), Có doanh thu. Thu tiền ghi Nợ ngân hàng, Có AR. Hóa đơn mua chịu sau GR ghi Nợ GR/IR, Có phải trả nhà cung cấp (AP). Trả tiền ghi Nợ AP, Có ngân hàng. Đối soát khoản trả với đúng hóa đơn."
  ],
  [
   "Câu 15: Trình bày các phương pháp định giá hàng tồn kho phổ biến trên Odoo (Standard Price, Average Price, FIFO). Trong trường hợp giá thị trường biến động mạnh, phương pháp nào sẽ phản ánh giá trị tồn kho sát thực tế nhất?",
   "Standard dùng giá chuẩn được thiết lập, chênh lệch cần theo dõi. AVCO tính lại bình quân gia quyền khi nhập trong ví dụ mua thông thường. FIFO xuất giá trị lô cũ trước, nên tồn cuối thường gồm chi phí mua gần đây. Khi giá tăng liên tục, nếu muốn tồn cuối gần giá mua mới thì FIFO thường phù hợp, còn AVCO làm dịu biến động. Không phương pháp nào luôn bằng giá thị trường. Phân biệt luồng giá trị và thứ tự nhặt hàng vật lý."
  ],
  [
   "Câu 16: \"Hiệu ứng Silo\" ảnh hưởng như thế nào đến khả năng kiểm soát tồn kho của một doanh nghiệp bán lẻ đa chi nhánh? ERP giúp giải quyết tình trạng \"nơi thừa, nơi thiếu\" như thế nào?",
   "Chi nhánh A có 30 kệ, cần giữ 10. B có 2, cần 12. Báo cáo riêng khiến B mua thêm trong khi A dư. ERP dùng chung mã, theo dõi tồn thực, lượng đã giữ và hàng đang đi theo địa điểm. Nếu không có ràng buộc khác và kịp hạn, chuyển 10 từ A sang B. Xác nhận xuất và nhận, theo dõi tỷ lệ hết hàng, chi phí điều chuyển và vòng quay tồn."
  ],
  [
   "Câu 17: Tại sao kỹ năng mô hình hóa quy trình bằng ngôn ngữ BPMN lại quan trọng đối với một chuyên viên triển khai ERP? Hãy nêu ý nghĩa của các ký hiệu: Hình tròn, Hình chữ nhật và Hình thoi trong sơ đồ BPMN.",
   "BPMN giúp thống nhất quy trình hiện tại, phát hiện điểm chờ và thiết kế quy trình mới gắn với chứng từ ERP. Tròn là sự kiện, chữ nhật bo góc là hoạt động, thoi là cổng điều khiển luồng. XOR chọn một nhánh, AND mở các nhánh song song. Lane chia trách nhiệm, pool phân biệt bên tham gia. Luồng tuần tự ở trong một pool, luồng thông điệp giữa các pool. Ví dụ thiếu hàng thì tạo phiếu giao bù và kiểm đếm lại."
  ],
  [
   "Câu 18: Phân tích ưu và nhược điểm của việc triển khai ERP theo mô hình Điện toán đám mây (Cloud ERP) so với mô hình cài đặt tại chỗ (On-premise) đối với một doanh nghiệp vừa và nhỏ (SME).",
   "Cloud giảm đầu tư hạ tầng ban đầu, thường triển khai nhanh và nhà cung cấp vận hành nền tảng. Đổi lại cần xét phí định kỳ, kết nối, giới hạn tùy chỉnh và khả năng chuyển dữ liệu. On-premise cho phép tự kiểm soát hạ tầng và lịch nâng cấp nhưng cần vốn, nhân sự, bảo mật và sao lưu. SME ít IT, quy trình chuẩn có thể chọn Cloud sau khi so tổng chi phí, yêu cầu dữ liệu và tích hợp."
  ],
  [
   "Câu 19: Giả sử một doanh nghiệp đã vận hành ERP thành công và có nguồn dữ liệu tập trung dồi dào. Hãy đề xuất 02 ý tưởng ứng dụng Trí tuệ nhân tạo (AI) để tối ưu hóa quy trình chuỗi cung ứng dựa trên dữ liệu ERP đó.",
   "Một là dự báo nhu cầu theo mã và tuần từ lịch sử bán, mùa vụ, khuyến mại và ngày hết hàng. Dùng dự báo để đề xuất lượng mua, kiểm bằng MAE và tỷ lệ thiếu hàng. Hai là dự báo nhà cung cấp trễ từ ngày hứa, ngày nhận lịch sử, từng tuyến và quy mô đơn. Cảnh báo trước hạn để nhân viên tìm nguồn thay thế, đo tỷ lệ giao đúng hạn. Chỉ dùng dữ liệu có tại lúc dự báo và kiểm thử trên kỳ sau."
  ],
  [
   "Câu 20: Phân tích tầm quan trọng của việc \"Làm sạch dữ liệu\" (Data Cleaning) trước khi đưa dữ liệu vào hệ thống ERP mới. Điều gì sẽ xảy ra nếu dữ liệu gốc (Master Data) bị sai lệch ngay từ đầu?",
   "Sai dữ liệu gốc lan qua mọi giao dịch. Ví dụ nhầm 1 gói 6 vít thành 1 chiếc khiến tính nhu cầu, mua, tồn và giá thành cùng sai. Trước nhập cần chuẩn hóa đơn vị và quy đổi, loại trùng, xác thực mã, kiểm tra BOM và ràng buộc tham chiếu. Nhập thử, đối chiếu số bản ghi, tổng lượng và giá trị với nguồn, giao người phụ trách xác nhận rồi mới chuyển chính thức."
  ]
 ],
 "term": [
  [
   0,
   "ERP",
   "Tích hợp dữ liệu và quy trình toàn doanh nghiệp"
  ],
  [
   0,
   "MRP",
   "Tính nhu cầu vật tư theo số lượng và thời điểm"
  ],
  [
   0,
   "MRP II",
   "Lập kế hoạch nguồn lực sản xuất gồm cả năng lực"
  ],
  [
   0,
   "SCM",
   "Điều phối cung ứng từ nguồn đầu vào đến khách hàng"
  ],
  [
   0,
   "Information silo",
   "Thông tin bị cô lập theo bộ phận"
  ],
  [
   0,
   "M&S",
   "Phụ trách tiếp thị, tìm khách và bán hàng"
  ],
  [
   1,
   "Client",
   "Cấp bao trùm nhiều đơn vị kế toán trong mô hình phân cấp SAP đang học"
  ],
  [
   1,
   "Company Code",
   "Đơn vị kế toán có thể lập bộ báo cáo tài chính riêng"
  ],
  [
   1,
   "Plant",
   "Đơn vị vận hành như nhà máy hoặc trung tâm phân phối trong SAP"
  ],
  [
   1,
   "Storage Location",
   "Cấp phân chia nơi lưu vật tư bên trong một Plant"
  ],
  [
   1,
   "Header",
   "Phần thông tin chung của chứng từ"
  ],
  [
   1,
   "Line Item",
   "Dòng chi tiết cho từng mặt hàng của chứng từ"
  ],
  [
   1,
   "Material Master",
   "Hồ sơ vật tư dùng lại qua nhiều nghiệp vụ"
  ],
  [
   1,
   "Transaction Data",
   "Dữ liệu của sự kiện cụ thể như phiếu nhập"
  ],
  [
   2,
   "PR",
   "Đề nghị mua nội bộ"
  ],
  [
   2,
   "RFQ",
   "Yêu cầu nhà cung cấp chào giá"
  ],
  [
   2,
   "PO",
   "Đơn mua phát hành cho nhà cung cấp"
  ],
  [
   2,
   "GR",
   "Nghiệp vụ ghi nhận hàng vào kho"
  ],
  [
   2,
   "IR",
   "Ghi nhận hóa đơn mua trong luồng mua hàng"
  ],
  [
   2,
   "GR/IR",
   "Tài khoản trung gian giữa nhận hàng và hóa đơn"
  ],
  [
   2,
   "Backorder",
   "Phần nghĩa vụ giao nhận còn lại sau khi xử lý một phần"
  ],
  [
   3,
   "CRM",
   "Quản lý tương tác, cơ hội và quan hệ khách hàng"
  ],
  [
   3,
   "ATP",
   "Kiểm tra lượng có thể cam kết theo ngày"
  ],
  [
   3,
   "SO",
   "Đơn bán xác nhận nhu cầu của khách"
  ],
  [
   3,
   "GI",
   "Nghiệp vụ ghi nhận xuất hàng khỏi kho"
  ],
  [
   3,
   "Credit Note",
   "Chứng từ điều chỉnh giảm giá trị hóa đơn"
  ],
  [
   3,
   "CTO",
   "Chọn cấu hình sản phẩm theo yêu cầu đơn hàng"
  ],
  [
   3,
   "MTO",
   "Tổ chức sản xuất theo đơn cụ thể"
  ],
  [
   3,
   "MTS",
   "Sản xuất để dự trữ trước khi có đơn cụ thể"
  ],
  [
   4,
   "BOM",
   "Danh sách thành phần và định lượng cho sản phẩm"
  ],
  [
   4,
   "Routing",
   "Trình tự công đoạn và thời gian thực hiện"
  ],
  [
   4,
   "Work Center",
   "Nguồn lực hoặc nơi thực hiện một công đoạn"
  ],
  [
   4,
   "MO",
   "Lệnh thực thi một đợt sản xuất"
  ],
  [
   4,
   "S&OP",
   "Cân đối tổng hợp kế hoạch bán hàng và vận hành"
  ],
  [
   4,
   "MPS",
   "Lịch sản xuất chính cho từng thành phẩm theo kỳ"
  ],
  [
   4,
   "Lead time",
   "Khoảng thời gian từ khi khởi tạo nhu cầu cung ứng đến khi đáp ứng theo phạm vi đang xét"
  ],
  [
   5,
   "AR",
   "Khoản phải thu khách hàng"
  ],
  [
   5,
   "AP",
   "Khoản phải trả nhà cung cấp"
  ],
  [
   5,
   "COGS",
   "Chi phí của lượng hàng đã bán"
  ],
  [
   5,
   "AVCO",
   "Đơn giá bình quân tính theo trọng số số lượng"
  ],
  [
   5,
   "FIFO",
   "Phương pháp xuất lớp giá cũ nhất trước"
  ],
  [
   5,
   "Trial Balance",
   "Bảng kiểm tra cân đối số liệu Nợ và Có các tài khoản"
  ],
  [
   5,
   "Partner Ledger",
   "Sổ chi tiết giao dịch theo đối tác"
  ],
  [
   5,
   "WIP",
   "Chi phí sản xuất còn dở dang"
  ],
  [
   6,
   "As-Is",
   "Quy trình đang vận hành trước cải tiến"
  ],
  [
   6,
   "To-Be",
   "Quy trình mục tiêu sau cải tiến"
  ],
  [
   6,
   "XOR",
   "Cổng chỉ chọn một nhánh khi tách luồng"
  ],
  [
   6,
   "AND",
   "Cổng tách song song mọi nhánh"
  ],
  [
   6,
   "UAT",
   "Kiểm thử nghiệm thu do người dùng nghiệp vụ thực hiện"
  ],
  [
   6,
   "TCO",
   "Tổng chi phí sở hữu trong vòng đời"
  ],
  [
   6,
   "CSF",
   "Yếu tố then chốt ảnh hưởng thành công dự án"
  ],
  [
   6,
   "Message Flow",
   "Luồng thông điệp trao đổi giữa hai bên tham gia"
  ]
 ],
 "cases": [
  [
   "Wood Style mua ván",
   "Sales dùng bảng riêng để hứa giao 5 kệ. Một kệ cần 2 tấm. Kho còn 3 khả dụng, không có hàng đang về. Mua vừa đủ với giá 100.000 đ mỗi tấm. Lần đầu nhận 5, nhà cung cấp gửi hóa đơn đủ PO. Bỏ VAT.",
   "Tìm lỗi và phân hệ cần nối. Tính nhu cầu mua và lượng thiếu. Đối chiếu ba bên, định khoản GR có định giá. Vẽ đoạn nhận hàng và đề xuất một ứng dụng AI.",
   "Dữ liệu bị cô lập. Nối Sales, Inventory, Manufacturing và Purchase.",
   "Cần 10, mua 7, nhận 5 nên còn thiếu 2.",
   "PO 7, GR 5, hóa đơn 7. Giữ xử lý chênh 200.000 đ và yêu cầu giao bù hoặc sửa hóa đơn.",
   "Nợ nguyên liệu 500.000, Có GR/IR 500.000.",
   "Bắt đầu → kiểm đếm → XOR. Thiếu thì theo dõi giao bù và quay lại kiểm, đủ thì đối chiếu rồi kết thúc.",
   "Dùng lịch sử hứa và nhận dự báo trễ, báo mua hàng, đo tỷ lệ giao đúng hạn."
  ],
  [
   "Công ty ABC và hai loại thuế",
   "Đơn vị triệu đồng. ABC bắt đầu từ 0, chủ chuyển khoản góp 500. Nhập hàng 100, bán toàn bộ 150, cả hai giá chưa VAT 10%, thuế đầu vào khấu trừ. Đã thu và trả đủ qua ngân hàng. Bỏ qua thuế thu nhập và khoản khác.",
   "Ghi bút toán góp vốn, mua gộp, bán và giá vốn, thanh toán. Tính số dư ngân hàng, lãi gộp và chênh lệch thuế đầu ra với đầu vào.",
   "Nợ 112 và Có 411 cùng 500.",
   "Nợ 156 là 100, Nợ 1331 là 10, Có 331 là 110.",
   "Nợ 131 là 165, Có 511 là 150 và Có 33311 là 15.",
   "Nợ 632 và Có 156 cùng 100.",
   "Nợ 112 Có 131 là 165. Nợ 331 Có 112 là 110. Hết công nợ.",
   "112 còn 555. Lãi gộp 50. Chênh VAT 5, không cộng vào doanh thu."
  ],
  [
   "Đơn xe đạp GBI",
   "Ví dụ giả định. Khách đặt 10 xe tiêu chuẩn giá bán 5 triệu, giá vốn 3 triệu mỗi xe. Chỉ có 6 xe khả dụng. Khách nhận trước 6, sau đó trả 1 xe nguyên vẹn. Đã lập hóa đơn theo lượng giao, chưa thu tiền, không VAT.",
   "Nêu cấu trúc SO, cách xử lý thiếu, bút toán giao và bán, điều chỉnh hàng trả rồi tính phải thu và lãi gộp.",
   "Header ghi khách, ngày, tiền tệ. Dòng ghi mã xe, 10 chiếc và giá 5 triệu.",
   "Kiểm ATP, giao 6, giữ 4 trên backorder. Thống nhất lịch giao tiếp.",
   "GI ghi Nợ giá vốn, Có thành phẩm 18 triệu.",
   "Hóa đơn ghi Nợ AR, Có doanh thu 30 triệu.",
   "Nhận lại 1 ghi Nợ thành phẩm, Có giá vốn 3. Lập giảm trừ doanh thu và giảm AR 5.",
   "Phải thu còn 25. Giá vốn thuần 15. Lãi gộp 10 triệu."
  ],
  [
   "Tải máy ở xưởng",
   "Cần 24 bàn. Mỗi bàn dùng 3 thanh gỗ giá 40.000 đ và 20 phút máy giá 90.000 đ mỗi giờ. Có 18 thanh dùng được và 12 sắp về đúng hạn. Máy chỉ còn 6 giờ rảnh. Không tính phí khác.",
   "Phân biệt BOM, Routing, Work Center. Tính mua ròng, tải, chênh lệch năng lực, giá thành đơn vị và tổng. Đề xuất cách điều chỉnh.",
   "BOM quy định 3 thanh. Routing nêu công đoạn và 20 phút. Work Center là máy có lịch và chi phí.",
   "Cần 72, mua 72 − 18 − 12 = 42 thanh.",
   "Tải 480 phút = 8 giờ. Thiếu 2 giờ.",
   "6 giờ làm tối đa 18 bàn. Chuyển 6 bàn qua máy khác hoặc bố trí thêm ca phù hợp.",
   "Một bàn tốn 120.000 vật tư và 30.000 tiền máy, tổng 150.000.",
   "Tổng chi phí 3.600.000 đ. Vật tư đã có vẫn tính vào chi phí sử dụng."
  ],
  [
   "Bán lẻ nhiều chi nhánh",
   "A có 40 chiếc, đã giữ 8, cần duy trì thêm 12 chiếc. B có 3 chiếc chưa giữ, cần 15 chiếc. Có thể chuyển kịp trong ngày. Có trường hợp khách hủy sau khi cửa hàng đã giữ hàng.",
   "Tính điều chuyển tối thiểu, mô tả luồng BPMN cả hủy và mua bổ sung. Chọn dữ liệu, phân hệ và KPI.",
   "A còn khả dụng 32, có thể chuyển tối đa 20.",
   "B thiếu 12, chuyển 12. Sau nhận A có 28 thực, 20 khả dụng, B có 15.",
   "Sales nhận yêu cầu, Inventory kiểm tồn toàn chuỗi. Kho lập chuyển, xác nhận xuất và nhận.",
   "XOR đủ hàng tại chỗ hoặc phải chuyển. Nếu toàn chuỗi thiếu, Purchase khởi tạo yêu cầu bổ sung.",
   "Nếu khách hủy trước giao, giải phóng hàng đã giữ. Không ghi nhận bán hàng.",
   "Đồng nhất mã SKU và đơn vị. Đo tỷ lệ thiếu hàng hoặc tỷ lệ giao đủ đúng hẹn."
  ],
  [
   "Chuyển hệ thống cho SME",
   "Một công ty có 150 nhân sự, ít nhân viên IT. Mua hàng dùng đơn vị thùng, kho đếm chiếc, tồn bị nhân sai 12 lần. Phòng kinh doanh vẫn dùng bảng riêng. Lãnh đạo muốn triển khai trong ba tháng.",
   "Chọn mô hình triển khai, phân tích rủi ro, mô tả cách làm sạch, kiểm thử và đo hiệu quả.",
   "Ưu tiên xem xét Cloud do ít IT, kiểm tra kết nối, bảo mật, chi phí dài hạn và tích hợp.",
   "On-premise cho nhiều quyền kiểm soát nhưng cần nhân lực duy trì và sao lưu.",
   "Thống nhất SKU và đơn vị gốc, cấu hình 1 thùng = 12 chiếc, loại trùng và gán người quản lý dữ liệu.",
   "Nhập thử, đối chiếu tổng lượng và giá trị theo kho. UAT cả nhận thiếu và trả hàng.",
   "Lãnh đạo chốt chủ sở hữu, giải quyết xung đột và đào tạo theo vai trò.",
   "So tỷ lệ lệch kho và tỷ lệ đơn còn lập ngoài hệ thống trước và sau vận hành."
  ],
  [
   "Fitter Snacker và bán hàng",
   "Ví dụ luyện tập. Báo giá đã duyệt chiết khấu 10% cho 100 hộp giá 50.000 đ mỗi hộp. Kho chỉ giao được 80. Nhân viên nhập lại hóa đơn cho 100 hộp theo giá gốc. Lập hóa đơn theo số giao, giữ chiết khấu, bỏ thuế.",
   "Chỉ ra hai lỗi, tính số đúng và chênh lệch, mô tả quy trình mới và cách đo.",
   "Sai cả lượng lẫn điều kiện giá. Nguyên nhân có thể là nhập lại thủ công.",
   "Giá sau giảm 45.000. Số tiền đúng 3.600.000.",
   "Đã lập 5.000.000. Chênh 1.400.000. Xử lý bằng chứng từ điều chỉnh theo trạng thái hóa đơn.",
   "Liên kết báo giá, SO, giao hàng, hóa đơn và thu tiền. Kiểm tra tín dụng và ATP.",
   "20 hộp còn lại theo dõi giao sau. Chỉ lập tiếp cho lượng thực giao thêm.",
   "CRM lưu trao đổi. Đo tỷ lệ sai giá, sai lượng và thời gian giải quyết khiếu nại."
  ],
  [
   "Dự báo và rủi ro",
   "Một chuỗi bán lẻ có lịch sử đơn, tồn, khuyến mại, ngày hứa và ngày nhận. Cửa hàng thường hết hàng cuối tuần, đơn lên nhà máy biến động mạnh hơn bán lẻ.",
   "Đề xuất hai ứng dụng AI, nêu đầu vào, đầu ra và cách kiểm chứng. Phân tích nguyên nhân sai lệch và cách hạn chế.",
   "Nhận diện hiệu ứng roi da. Chia sẻ dữ liệu bán thực, tồn và lịch bổ sung.",
   "Dự báo lượng theo SKU, tuần và điểm bán bằng lịch sử bán, khuyến mại, mùa và ngày hết hàng.",
   "Đề xuất bổ sung theo dự báo, đo MAE và tỷ lệ hết hàng.",
   "Dự báo nguy cơ giao trễ bằng lịch sử nhà cung cấp, quy mô và ngày cam kết.",
   "Cảnh báo người mua chọn nguồn dự phòng, đo tỷ lệ giao đúng hạn và số cảnh báo sai.",
   "Chia tập theo thời gian. Ngày nhận thực của đơn đang dự báo là dữ liệu tương lai. Bổ sung đơn mất vì hết hàng."
  ]
 ],
 "seq": [
  [
   "Mua hàng theo yêu cầu nội bộ",
   "Lập PR",
   "Gửi RFQ",
   "Chọn nhà cung cấp",
   "Phát hành PO",
   "Nhận hàng GR",
   "Kiểm tra hóa đơn IR",
   "Thanh toán"
  ],
  [
   "Bán chịu từ kho",
   "Gửi báo giá",
   "Xác nhận SO",
   "Soạn hàng",
   "Ghi xuất giao hàng",
   "Lập hóa đơn",
   "Thu công nợ"
  ],
  [
   "Kế hoạch theo nhu cầu",
   "Dự báo bán",
   "Cân đối S&OP",
   "Lập lịch sản xuất chính",
   "Chạy MRP",
   "Lập lịch chi tiết",
   "Thực thi và ghi nhận"
  ],
  [
   "Thực hiện lệnh sản xuất",
   "Tạo MO",
   "Cho phép thực hiện lệnh",
   "Xuất nguyên liệu trước gia công",
   "Xác nhận hoàn tất công đoạn",
   "Nhập thành phẩm",
   "Đối chiếu chi phí thực tế"
  ],
  [
   "Giao thiếu và giao bù",
   "Nhận lô đầu",
   "Đếm và phát hiện thiếu",
   "Ghi thực nhận và tạo backorder",
   "Nhận phần còn lại",
   "Đóng phiếu giao bù"
  ],
  [
   "Trả hàng sau bán theo quy trình Wood Style",
   "Tìm phiếu xuất gốc",
   "Tạo yêu cầu trả",
   "Xác nhận nhập lại",
   "Lập credit note từ hóa đơn gốc",
   "Ghi sổ giảm trừ"
  ],
  [
   "Triển khai theo giai đoạn",
   "Khảo sát As-Is",
   "Chốt To-Be",
   "Cấu hình thử",
   "Kiểm thử nghiệm thu",
   "Chuyển sang vận hành chính thức",
   "Hỗ trợ sau triển khai"
  ],
  [
   "Chuyển dữ liệu theo từng đợt",
   "Xác định nguồn",
   "Chuẩn hóa và loại trùng",
   "Nhập thử",
   "Đối chiếu thử",
   "Phê duyệt chuyển chính thức",
   "Đối chiếu sau chuyển"
  ],
  [
   "Phân cấp SAP từ rộng đến hẹp",
   "Client",
   "Company Code",
   "Plant",
   "Storage Location"
  ],
  [
   "Bổ sung hàng giữa hai chi nhánh",
   "Phát hiện thiếu",
   "Tìm kho có dư",
   "Lập phiếu chuyển",
   "Xuất tại kho nguồn",
   "Xác nhận nhận ở kho đích"
  ],
  [
   "Báo cáo kế toán cuối kỳ giản lược",
   "Tập hợp chứng từ",
   "Ghi nhật ký",
   "Lên sổ cái",
   "Kiểm tra cân đối trước kết chuyển",
   "Kết chuyển xác định kết quả",
   "Lập báo cáo tài chính"
  ],
  [
   "Luồng tích hợp của nhóm 14",
   "Hoàn tất MO",
   "Odoo kích hoạt quy tắc",
   "Webhook tới n8n",
   "Gửi thông báo Telegram",
   "Ghi chú kết quả vào Odoo"
  ]
 ],
 "papers": [
  [
   122,
   66,
   149,
   93,
   86,
   69,
   24,
   58,
   91,
   32,
   28,
   46,
   9,
   53,
   16,
   137,
   118,
   65,
   61,
   19,
   39,
   147,
   41,
   70,
   76,
   2,
   121,
   97,
   45,
   145,
   13,
   40,
   133,
   135,
   89
  ],
  [
   119,
   125,
   136,
   120,
   37,
   47,
   141,
   129,
   8,
   0,
   77,
   144,
   64,
   130,
   101,
   124,
   33,
   95,
   138,
   15,
   148,
   27,
   14,
   134,
   103,
   62,
   87,
   48,
   10,
   117,
   25,
   50,
   26,
   29,
   67
  ],
  [
   142,
   96,
   5,
   82,
   20,
   102,
   78,
   85,
   140,
   54,
   75,
   3,
   52,
   63,
   126,
   104,
   49,
   55,
   131,
   74,
   30,
   12,
   90,
   94,
   42,
   7,
   99,
   68,
   73,
   71,
   35,
   92,
   44,
   150,
   127
  ],
  [
   72,
   123,
   21,
   36,
   132,
   79,
   128,
   17,
   18,
   57,
   31,
   151,
   80,
   51,
   60,
   6,
   56,
   22,
   100,
   143,
   4,
   98,
   88,
   139,
   146,
   59,
   81,
   38,
   84,
   1,
   83,
   11,
   23,
   34,
   43
  ]
 ],
 "guide": "<article><h2>Một bảng để nhớ ba quy trình</h2><p>Tài sản và chi phí tăng bên Nợ. Nợ phải trả, vốn chủ và doanh thu tăng bên Có. Giảm thì ghi ngược lại. Tổng Nợ bằng tổng Có.</p>\n<aside>Giả định bài tập dùng hàng tồn kho có định giá, kê khai thường xuyên, GR trước hóa đơn, bán chịu, không VAT hoặc chênh lệch giá. Sản xuất dùng tài khoản dở dang giản lược. Nếu đề nêu cấu hình khác, dùng giả định của đề.</aside>\n<table><tr><th>Sự kiện</th><th>Nợ</th><th>Có</th></tr>\n<tr><td>PR, PO, báo giá, SO</td><td colspan=2>Chưa ghi sổ cái, chưa đổi tồn thực</td></tr>\n<tr><td>Nhận ván GR</td><td>Nguyên liệu</td><td>GR/IR</td></tr>\n<tr><td>Hóa đơn mua IR</td><td>GR/IR</td><td>Phải trả AP</td></tr>\n<tr><td>Trả nhà cung cấp</td><td>AP</td><td>Ngân hàng</td></tr>\n<tr><td>Xuất ván sản xuất</td><td>Dở dang</td><td>Nguyên liệu</td></tr>\n<tr><td>Nhập kệ hoàn tất</td><td>Thành phẩm</td><td>Dở dang</td></tr>\n<tr><td>Xuất giao GI</td><td>Giá vốn</td><td>Thành phẩm</td></tr>\n<tr><td>Hóa đơn bán</td><td>Phải thu AR</td><td>Doanh thu</td></tr>\n<tr><td>Khách trả tiền</td><td>Ngân hàng</td><td>AR</td></tr></table>\n<p><b>GR/IR</b> là tài khoản trung gian giữa nhận hàng và nhận hóa đơn. Đối chiếu ba bên dựa trên PO, phiếu nhận và hóa đơn. Đừng nhầm chi tiền với ghi chi phí hay thu tiền với ghi doanh thu.</p>\n<p><b>Bảng cân đối</b> phản ánh tài sản, nợ phải trả và vốn chủ tại một thời điểm. <b>Kết quả kinh doanh</b> phản ánh doanh thu, chi phí và lãi lỗ trong kỳ.</p></article>\n<article><h2>Tính tay trước khi xem đáp án</h2><p>Đầu kỳ 10 tấm giá 100, nhập 20 tấm giá 130 rồi xuất 12. Đơn vị nghìn đồng. Tính chi phí xuất và tồn cuối.</p>\n<details><summary>So sánh AVCO, FIFO và Standard</summary>AVCO = (10 × 100 + 20 × 130) / 30 = 120. Xuất 1.440, còn 2.160. FIFO xuất 10 × 100 + 2 × 130 = 1.260, còn 18 × 130 = 2.340. Cả hai đều có tổng xuất và tồn là 3.600. Nếu giá chuẩn cố định 110 thì xuất 1.320, còn 1.980 và cần theo dõi chênh lệch giá riêng.</details>\n<p>Đơn 5 kệ. Mỗi kệ dùng 2 tấm giá 100 nghìn và 30 phút máy giá 80 nghìn/giờ. Tồn khả dụng 3 tấm, sẽ nhận 2 đúng hạn. Bán 4 kệ giá 500 nghìn mỗi chiếc. Bỏ qua các chi phí khác.</p>\n<details><summary>Tính nhu cầu ròng, giá thành và lãi gộp</summary>Cần mua 5 × 2 − 3 − 2 = 5 tấm. Giá thành một kệ là 2 × 100 + 0,5 × 80 = 240 nghìn. Sản xuất 5 chiếc tốn 1.200 nghìn, chỉ 4 chiếc đã bán vào giá vốn 960 nghìn. Lãi gộp 2.000 − 960 = 1.040 nghìn. Còn một kệ trị giá 240 nghìn.</details></article>\n<article><h2>Vẽ BPMN từ trí nhớ</h2><p>Vẽ pool Wood Style với ba lane Mua hàng, Kho, Kế toán. Nhà cung cấp là pool riêng. Trong doanh nghiệp dùng mũi tên liền, giữa hai pool dùng thông điệp nét đứt.</p>\n<svg viewBox=\"0 0 760 262\" style=\"width:100%\" role=\"img\" aria-label=\"Cổng XOR nhận đủ hàng. Thiếu thì yêu cầu giao bù và quay lại kiểm đếm. Đủ thì đối chiếu hóa đơn.\"><defs><marker id=\"arr\" orient=\"auto\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3\"><path d=\"M0 0L6 3L0 6Z\" fill=\"#20564f\"/></marker></defs><g fill=\"#e8f6ef\" stroke=\"#20564f\" stroke-width=\"2\"><circle cx=\"33\" cy=\"87\" r=\"17\"/><rect x=\"99\" y=\"57\" width=\"149\" height=\"60\" rx=\"9\"/><path d=\"M355 51L391 87L355 123L319 87Z\"/><rect x=\"479\" y=\"57\" width=\"173\" height=\"60\" rx=\"9\"/><circle cx=\"720\" cy=\"87\" r=\"17\" stroke-width=\"5\"/><rect x=\"268\" y=\"184\" width=\"174\" height=\"54\" rx=\"9\"/><g fill=\"none\" marker-end=\"url(#arr)\"><path d=\"M50 87H99\"/><path d=\"M248 87H319\"/><path d=\"M391 87H479\"/><path d=\"M652 87H702\"/><path d=\"M355 123V184\"/><path d=\"M268 211H173V117\"/></g></g><g font-size=\"17\" text-anchor=\"middle\" fill=\"#103d39\"><text x=\"173\" y=\"93\">Kiểm đếm hàng</text><text x=\"355\" y=\"31\">Nhận đủ hàng?</text><text x=\"355\" y=\"94\">×</text><text x=\"433\" y=\"74\">Đủ</text><text x=\"395\" y=\"157\">Thiếu</text><text x=\"355\" y=\"217\">Yêu cầu giao bù</text><text x=\"565\" y=\"93\">Đối chiếu hóa đơn</text></g></svg>\n<p>Đây là đoạn minh họa cổng XOR. Khi thi, bổ sung các lane, pool và thông điệp theo đề. Cổng AND dùng khi mọi nhánh cùng được thực hiện.</p></article>\n<article><h2>Viết tình huống có căn cứ</h2><p>Chọn một vấn đề, nêu nguyên nhân, phân hệ xử lý, dữ liệu đầu vào, hành động và chỉ số đo. Ví dụ hai chi nhánh thừa thiếu trái ngược nhau. Inventory so tồn khả dụng và mức tối thiểu, lập điều chuyển trước khi Purchasing đặt hàng. Đo tỷ lệ hết hàng trước và sau.</p><p>Ôn lần một bằng cách che đáp án và nói thành lời. Hôm sau làm lại các câu sai, sau ba ngày vẽ ba luồng từ giấy trắng. Mục tiêu luyện tập là 35/35 và giải thích được mọi đáp án.</p><small>Đọc thêm về <a href=\"https://learning.sap.com/courses/configuring-the-financial-closing-in-sap-s-4hana/managing-closing-activities-in-materials-management\">GR/IR trong SAP</a> và <a href=\"https://www.odoo.com/documentation/19.0/applications/finance/accounting/get_started/inventory_valuation.html\">định giá kho trong Odoo</a>.</small></article>",
 "img": [
  "assets/is336/purchase.png",
  "assets/is336/sales.png"
 ]
},$=s=>document.querySelector(s),app=$('#app'),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),mix=a=>{a=[...a];for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},range=n=>Array.from({length:n},(_,i)=>i),rand=n=>Math.floor(Math.random()*n),fmt=x=>Number(x.toFixed(3)).toLocaleString('vi-VN'),key='IS336-full-24',names=['Tổng quan','Sổ tay','Trắc nghiệm','Bài tính & Nợ Có','Thực hành','Tự luận','Thi thử','Sổ sai','Nguồn học'];
const paths=['M3 10L12 3L21 10V21H15V14H9V21H3Z','M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21','M4 5H20V21H4ZM8 12L11 15L17 9','M5 2H19V22H5ZM8 6H16M9 12H10M14 12H15M9 17H10M14 17H15','M8 3H16V9H8ZM12 9V13M5 17V13H19V17M2 17H8V22H2ZM16 17H22V22H16Z','M4 16L17 3L21 7L8 20L3 21ZM14 6L18 10','M12 6A8 8 0 1 0 12.1 6M12 6V2M9 2H15M12 10V15L16 17','M6 3H18V21L12 16L6 21Z','M4 5H20V19H4ZM8 10H16M8 14H14'];
let S={seen:{},wrong:{},notes:{},history:[],stars:{},essay:{},case:{},known:{}},memory=false;try{Object.assign(S,JSON.parse(studyStore.getItem(key)||'{}'))}catch{memory=true}
function save(){try{studyStore.setItem(key,JSON.stringify(S))}catch{memory=true;$('#crumb').textContent='Bộ nhớ tạm · Giữ tab này mở'}}
const btn=(txt,fn,c='')=>'<button class="'+c+'" onclick="'+fn+'">'+txt+'</button>',tile=(h,p,fn)=>btn(h+'<small>'+p+'</small>',fn,'tile'),sum=o=>Object.keys(o).length,tag=s=>'<span class=tag>'+s+'</span>',row=(a,b)=>'<div class=row>'+a+b+'</div>',note=s=>'<div class=note>'+s+'</div>',box=s=>'<article>'+s+'</article>',opts=s=>'<div class=opts>'+s+'</div>',select=(id,a,fn='')=>'<select id="'+id+'" onchange="'+fn+'">'+a.map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')+'</select>',head=s=>'<h2>'+s+'</h2>',ids=k=>D.q.flatMap((v,i)=>v[0]===k?[i]:[]);
let page=0,practice,mode='',deck,pos,round,timer,caseId;
function frame(n,html){page=n;document.body.classList.toggle('lock',!!S.live);$('#menu').innerHTML=names.map((t,i)=>btn(UIT.icon(['home','book','mc','calc','layers','pen','clock','wrong','paper'][i])+t,'go('+i+')',i===n?'current':'')).join('');$('#crumb').textContent='IS336.R12　/　'+names[n];$('#clock').textContent=S.live?'':memory?'Chỉ lưu trong phiên':'Lưu trên trình duyệt này';app.innerHTML=html;scrollTo(0,0)}
function go(n){if(S.live)return run();[home,book,quiz,calc,lab,essay,exams,errors,source][n]()}
function home(){
 const num=sum(S.seen),miss=sum(S.wrong),best=S.history.filter(x=>x.checked).map(x=>x.total)
 const right=D.q.filter((_,i)=>S.seen[i]&&!S.wrong[i]).length
 const rows=D.t.map((t,i)=>{
   const list=ids(i),n=list.filter(k=>S.seen[k]&&!S.wrong[k]).length
   const active=list.some(k=>S.seen[k]||S.wrong[k]),done=n===list.length
   return UIT.entry({i,title:t,meta:[['mc',list.length+' câu trắc nghiệm'],['check',n+' câu đúng']],
     action:`onclick="startQ(ids(${i}))"`,status:done?'Đã đúng hết':active?'Đang ôn':'Chưa làm',
     kind:done?'done':active?'active':'new',label:active?'Luyện lại':'Bắt đầu'})
 })
 const progress=UIT.progress(num,D.q.length,'Câu đã làm','Trả lời đúng',right+' / '+D.q.length,
   UIT.quick('Sổ sai','wrong',4,'onclick="errors()"',miss)+
   UIT.quick('Câu đã lưu','save',3,sum(S.stars)?'onclick="startQ(Object.keys(S.stars).map(Number))"':'onclick="quiz()"',sum(S.stars)))
 const more=UIT.panel('Ôn tập trọng tâm',
   UIT.quick('Tự luận và tình huống','pen',1,'onclick="essay()"',D.e.length+D.cases.length)+
   UIT.quick('Bài tính và định khoản','calc',2,'onclick="calc()"')+
   UIT.quick('Luyện nghiệp vụ','layers',3,'onclick="lab()"')+
   UIT.quick('Kế toán ABC','paper',4,'onclick="book(1)"')+
   UIT.quick('Thẻ ghi nhớ','cards',0,'onclick="book(3)"',D.term.length)+
   UIT.quick('Bám sát đề cương','book',5,'onclick="courseMap()"'))
 const exam=UIT.panel('Thi thử 75 phút','<p>4 đề cố định gồm 140 câu trắc nghiệm không lặp. Trắc nghiệm 7 điểm, tự luận và tình huống 3 điểm. Không dùng tài liệu.</p>'+
   (best.length?'<p>Điểm cao nhất <b>'+Math.max(...best).toFixed(1)+'/10</b></p>':''))
 frame(0,UIT.cover('IS336','Hoạch định nguồn lực doanh nghiệp','Ôn thi cuối kỳ ERP',
   '4 đề thi thử · '+D.q.length+' câu trắc nghiệm · '+D.e.length+' câu tự luận',
   [['Luyện 10 câu','zap','onclick="startQ(core(),10)"'],['Chọn đề thi','paper','onclick="exams()"']])+
   UIT.overview('Luyện theo chủ đề',rows,progress+more+exam))
}
const core=()=>D.papers.flat();
function book(i=0){frame(1,head('Sổ tay ERP')+opts(['Ba quy trình','Kế toán ABC','Bản đồ kiến thức','Thẻ nhớ'].map((x,k)=>btn(x,'book('+k+')',k===i?'sel':'')).join(''))+'<div id=reader></div>');if(i===3){deck=mix(range(D.term.length));pos=0;return flash()}
let intro='<article><h3>Từ nhu cầu đến thu tiền</h3><p><b>Mua</b>　Nhu cầu → PR → RFQ → PO → GR → IR → trả tiền. Nhà cung cấp giao thiếu thì ghi thực nhận, theo dõi lượng giao bù, đối chiếu lượng và giá trước khi chi.</p><p><b>Sản xuất</b>　Dự báo → S&OP → lịch sản xuất chính → MRP → lập lịch → MO → xuất vật tư → công đoạn → nhập thành phẩm. BOM trả lời cần gì, Routing trả lời làm thế nào, Work Center cho biết làm ở đâu và đủ công suất không.</p><p><b>Bán</b>　Chào giá → SO → kiểm tra khả dụng → giao và GI → hóa đơn → thu tiền. Nếu trả hàng, liên kết phiếu xuất gốc với phiếu nhập trả và điều chỉnh hóa đơn.</p></article>';
intro+=box('<h3>Đo hiệu quả chuỗi cung ứng</h3><b>Initial fill rate</b> là lượng đáp ứng ở lần giao đầu chia lượng đặt. <b>On-time performance</b> đo tỷ lệ đúng hạn. Giao đủ chưa chắc đúng hạn. <b>Cash-to-cash</b> trong ví dụ một lô là khoảng từ ngày chi tiền vật tư đến ngày thu tiền khách. <p>Đặt 100 hộp, lần đầu nhận 80 đúng ngày, 20 còn lại đến trễ. Tỷ lệ đáp ứng lần đầu là 80%. Nếu chỉ tính đơn giao đủ đúng hạn thì đơn này không đạt.</p>');
let abc=box('<h3>Công ty ABC · Đơn vị triệu đồng</h3>Chủ góp 500 qua ngân hàng, mua chịu 100 rồi bán hết 150. Giá chưa VAT 10%, đầu vào được khấu trừ. Thu và trả đủ bằng chuyển khoản. Hãy định khoản rồi nhấn từng dòng để kiểm tra.')+[
['1. Góp vốn','Nợ 112 / Có 411 cùng 500. Tài sản và vốn chủ tăng.'],['2. Mua chịu đã nhập kho','Bút toán gộp của cả khâu mua là Nợ 156 giá 100, Nợ 1331 thuế 10, Có 331 tổng 110. Nếu tách GR/IR, lúc nhận ghi Nợ 156 Có GR/IR 100. Hóa đơn ghi Nợ GR/IR 100, Nợ 1331 là 10, Có 331 là 110. Chỉ dùng một cách cho cùng nghiệp vụ.'],['3. Bán chịu và giao hàng','Theo slide 20, ghi Nợ 632 Có 156 cùng 100 khi giao. Hóa đơn ghi Nợ 131 là 165, Có 511 là 150, Có 33311 là 15.'],['4. Thanh toán hai chiều','Thu của X ghi Nợ 112 Có 131 là 165. Trả cho Y ghi Nợ 331 Có 112 là 110. Đối soát xong, 131 và 331 đều bằng 0.'],['5. Khớp sổ và báo cáo','112 còn 555. Hàng hóa bằng 0. Lãi gộp 50. Trước bù trừ VAT và trước thuế thu nhập, tài sản 555 + 10 = 565, nợ 15 và vốn gồm 500 + 50. Nếu đã bù trừ VAT hợp lệ, hai vế còn 555.'],['6. Điện văn phòng và khách ứng trước','Điện 4 chưa VAT 10% ghi Nợ 642 là 4, Nợ 1331 là 0,4 và Có 112 là 4,4. Ứng trước 20 ghi Nợ 112 Có 131 chi tiết khách. Tiền còn 570,6. Lãi gộp vẫn 50, lợi nhuận trước thuế còn 46 nếu không có khoản khác.'],['7. Tra cứu trên Odoo','Sổ nhật ký xem trình tự. Sổ Cái xem từng tài khoản. Partner Ledger xem đối tác. Aged Receivable và Aged Payable xem tuổi nợ. Trial Balance cân vẫn có thể bỏ sót cả giao dịch. Từ báo cáo, mở chi tiết, đối chiếu chứng từ và trạng thái ghi sổ.']
].map(x=>'<details><summary>'+x[0]+'</summary><p>'+x[1]+'</p></details>').join('');
$('#reader').innerHTML=[intro+D.guide.replaceAll('aside','div').replace('<div>Giả','<div class=note>Giả'),abc,D.t.map((t,k)=>box('<h3>'+t+'</h3>'+['M&S gửi dự báo cho SCM, nhận tồn và lịch giao. Kế toán cung cấp tín dụng và công nợ. HR cung cấp người, ca và năng lực. MRP → MRP II → ERP. Ba lớp là giao diện, ứng dụng, dữ liệu.','Client → Company Code → Plant → Storage Location. Master dùng lặp, Transaction ghi từng lần, Organizational định bối cảnh. Ôn các góc nhìn vật tư ở câu 7.','Luôn phân biệt đặt, nhận, ghi hóa đơn và trả tiền. Bill Control theo lượng nhận kiểm lượng, không đảm bảo giá đúng.','Fitter Snacker cho thấy nhập lại chiết khấu và cập nhật tồn chậm dễ gây sai hóa đơn. Kiểm tín dụng, ATP, giá và trường hợp giao thiếu. CTO là cấu hình theo yêu cầu, MTO là sản xuất theo đơn.','Nhu cầu ròng = max(0, nhu cầu gộp + dự phòng − lượng sẵn dùng − lượng về đúng hạn). Điều chỉnh cỡ lô rồi lùi thời gian cung ứng. Kiểm tra tải so với năng lực.','Tài sản = nợ phải trả + vốn chủ. Lãi gộp = doanh thu thuần − giá vốn. Phân biệt tiền, lãi, thuế, ứng trước. Đọc bài ABC.','As-Is → To-Be → cấu hình → UAT → vận hành. Xác định người chịu trách nhiệm, kiểm dữ liệu và đào tạo. Chọn Cloud hoặc tại chỗ theo tổng chi phí và ràng buộc. Đề xuất AI phải có dữ liệu, hành động, KPI.','Barcode hỗ trợ nhận dạng. RFID đọc thẻ qua vô tuyến. BI biến giao dịch thành chỉ số. API dùng để gọi chức năng, webhook đẩy tin theo sự kiện. Theo dõi quyền, khóa bí mật, lỗi và trùng lặp.'][k]+'<p>'+btn('Luyện phần này','startQ(ids('+k+'))')+'</p>')).join('')][i]}
function flash(){let k=deck[pos],v=D.term[k];$('#reader').innerHTML=row(tag(D.t[v[0]]),'<b>'+(pos+1)+' / '+deck.length+'　·　Nhớ '+sum(S.known)+'</b>')+'<p>'+btn(v[1],"this.textContent=this.textContent===D.term[deck[pos]][1]?D.term[deck[pos]][2]:D.term[deck[pos]][1]",'flash')+'</p>Nhấn vào thẻ để lật.'+opts(btn('Xem lại sau','memo(false)')+btn('Đã nhớ','memo(true)','primary')+btn('Chỉ học thẻ chưa nhớ','redoCards()'))}
function redoCards(){let d=mix(range(D.term.length).filter(i=>!S.known[i]));if(!d.length)return alert('Bạn đã đánh dấu nhớ tất cả thẻ.');deck=d;pos=0;flash()}
function memo(ok){if(ok)S.known[deck[pos]]=1;else delete S.known[deck[pos]];save();pos=(pos+1)%deck.length;flash()}
function quiz(){frame(2,head('Trắc nghiệm')+opts(btn('Luyện ngẫu nhiên 15 câu','startQ(core(),15)','primary')+btn('Câu chưa làm','startQ(core().filter(i=>!S.seen[i]))')+btn('Câu đã đánh dấu','startQ(Object.keys(S.stars).map(Number))'))+D.t.map((x,i)=>tile(x,ids(i).length+' câu · '+ids(i).filter(j=>S.seen[j]).length+' đã làm','startQ(ids('+i+'))')).join(''))}
function startQ(list,n=list.length){if(!list.length)return alert('Không có câu nào trong mục này.');practice={ids:mix(list).slice(0,n),i:0,ans:{},opts:{}};practice.ids.forEach(i=>practice.opts[i]=mix([2,3,4,5]));drawQ()}
function remember(i,j){S.seen[i]=1;if(j===2)delete S.wrong[i];else S.wrong[i]=j||0}
function card(i,st,done,live=false){let q=D.q[i],v=st.ans[i];return box(row(tag(q[0]===7?'Mở rộng':D.t[q[0]]),live?btn(st.flags[i]?'Bỏ cờ':'Gắn cờ','flag('+i+')'):btn(S.stars[i]?'★ Đã lưu':'☆ Lưu câu','star('+i+',this)'))+'<h3>'+q[1]+'</h3>'+st.opts[i].map((j,k)=>'<label class="'+(done?(j===2?'good':j===v?'bad':''):'')+'"><input type=radio name=a'+i+' '+(v===j?'checked ':'')+(done?'disabled':'')+' onchange="pick('+i+','+j+','+live+')"> '+('ABCD'[k])+'. '+q[j]+'</label>').join('')+(done?'<div class="'+(v===2?'good':'bad')+'"><b>'+(v===2?'Đúng':v?'Chưa đúng':'Bỏ trống')+'</b> · '+q[6]+'</div>':''))}
function star(i,b){if(S.stars[i])delete S.stars[i];else S.stars[i]=1;save();b.textContent=S.stars[i]?'★ Đã lưu':'☆ Lưu câu'}
function pick(i,j,l){if(l){S.live.ans[i]=j;save();mapUpdate()}else{practice.ans[i]=j;remember(i,j);save();drawQ()}}
function drawQ(){let p=practice,k=p.ids[p.i];frame(2,'<div class=panel>'+row(head('Câu '+(p.i+1)+' / '+p.ids.length),btn('Chọn chủ đề','quiz()'))+card(k,p,!!p.ans[k])+row(p.i?btn('← Trước','practice.i--;drawQ()'):'',p.i<p.ids.length-1?btn('Tiếp theo →','practice.i++;drawQ()','primary'):btn('Xem kết quả','endQ()','primary'))+'</div>')}
function endQ(){let p=practice,w=p.ids.filter(i=>p.ans[i]!==2);w.forEach(i=>remember(i,p.ans[i]));save();p.redo=w;frame(2,head('Đúng '+(p.ids.length-w.length)+' / '+p.ids.length)+opts(btn('Chọn chủ đề','quiz()')+(w.length?btn('Làm lại phần chưa đúng','startQ(practice.redo)'):''))+w.map(i=>card(i,p,true)).join(''))}
function errors(){let a=Object.keys(S.wrong).map(Number);frame(7,head('Sổ sai')+box('Gồm câu trắc nghiệm trả lời sai hoặc bỏ trống khi chấm. Trả lời đúng để đưa câu ra khỏi sổ.'+opts(btn('Luyện lại '+a.length+' câu','startQ(Object.keys(S.wrong).map(Number))','primary')+btn('Đã lưu · '+sum(S.stars),'startQ(Object.keys(S.stars).map(Number))')))+a.map(i=>'<details><summary>'+D.q[i][1]+'</summary><p>Bạn chọn '+(D.q[i][S.wrong[i]]&&S.wrong[i]?D.q[i][S.wrong[i]]:'bỏ trống')+'</p><strong>'+D.q[i][2]+'</strong><p>'+D.q[i][6]+'</p></details>').join(''))}

const sums=['AVCO sau nhập','Giá vốn FIFO','Tồn cuối FIFO','Giá chuẩn','MRP có dự phòng','Cỡ lô mua','Tải máy','Giá thành đơn vị','Lợi nhuận gộp','Công nợ có VAT','Đặt lại Min/Max','Sai số dự báo','Dở dang cuối kỳ','Chi phí máy','Giá xuất bình quân','Lãi sau hàng trả','Tỷ lệ đáp ứng lần đầu','Chu kỳ tiền mặt','Giao đúng hạn','Sản lượng cần làm','Đơn hàng trễ'];
function math(i){
let a=rand(8)+2,b=rand(7)+3,c=rand(5)+1,p=(rand(5)+3)*10,z=p+10*c,u=2*a,v=3*a,k=u+a,ave=(u*p+v*z)/(u+v),cost=u*p+a*z,base='Tồn đầu '+u+' chiếc giá '+p+', nhập '+v+' chiếc giá '+z+'. ',sold=base+'Sau đó xuất '+k+' chiếc. ',x=a*b;
return [
[base+'Đơn giá bình quân mới?',ave,'('+u+' × '+p+' + '+v+' × '+z+') / '+(u+v)],
[sold+'Trị giá xuất FIFO?',cost,u+' × '+p+' + '+a+' × '+z],
[sold+'Trị giá tồn cuối FIFO?',(v-a)*z,(v-a)+' chiếc lô mới × '+z],
[base+'Giá chuẩn vẫn là '+(p+5)+'. Xuất '+a+' chiếc trị giá bao nhiêu?',a*(p+5),a+' × '+(p+5)],
['Cần làm '+x+' bàn, mỗi bàn 3 tấm, sẵn có '+u+', sắp về đúng hạn '+b+', cần giữ dự phòng '+c+'. Mua bao nhiêu tấm?',3*x+c-u-b, x+' × 3 + '+c+' − '+u+' − '+b],
['Thiếu '+(x+1)+' chiếc. Gói '+b+' chiếc, mua tròn gói tối thiểu bao nhiêu chiếc?',x+b,'Làm tròn lên '+(a+1)+' gói × '+b],
['Có '+b+' giờ máy. Mỗi chi tiết cần '+(5*c)+' phút. Tối đa bao nhiêu chi tiết hoàn chỉnh?',Math.floor(12*b/c),'Lấy phần nguyên của '+b+' × 60 / '+(5*c)],
['Một kệ dùng '+c+' tấm giá '+p+' mỗi tấm, '+(15*a)+' phút máy giá '+(4*b)+' mỗi giờ. Giá thành nếu chỉ có hai khoản?',c*p+a*b,c+' × '+p+' + '+(15*a)+' / 60 × '+4*b],
['Bán '+x+' chiếc giá '+z+', vốn '+p+' mỗi chiếc. Chi phí quản lý '+a+'. Lãi gộp?',x*(z-p),x+' × ('+z+' − '+p+'), chưa trừ quản lý'],
['Bán chịu giá chưa thuế '+p*10+', VAT 10%. Khách đã trả '+p*3+'. Còn phải thu?',8*p,p*10+' × 1,1 − '+p*3],
['Tồn dự báo '+a+', Min '+(a+b)+', Max '+(3*x)+'. Bổ sung lên Max, bội số 1. Cần bao nhiêu?',3*x-a,'Dưới Min nên lấy '+3*x+' − '+a],
['Dự báo hai kỳ đều '+z+'. Thực tế '+(z-a)+' và '+(z+b)+'. Tính MAE.',(a+b)/2,'('+a+' + '+b+') / 2'],
['Dở dang đầu kỳ '+u+', chi phí phát sinh '+z+', hoàn thành chuyển kho '+p+'. Dở dang cuối kỳ?',u+z-p,u+' + '+z+' − '+p],
['Chuẩn bị máy '+a*10+' phút một lần, chạy '+b+' chiếc × 10 phút. Đơn giá 60 mỗi giờ. Tổng chi phí máy?',(a+b)*10,'('+a*10+' + '+b+' × 10) / 60 × 60'],
[sold+'Trị giá xuất theo AVCO?',k*ave,'Đơn giá '+ave+' × '+k],
['Bán '+x+' chiếc giá '+z+' vốn '+p+'. Khách trả '+a+' chiếc nhập lại toàn giá vốn. Lãi gộp còn bao nhiêu?',(x-a)*(z-p),'('+x+' − '+a+') × ('+z+' − '+p+')']
,['Đặt 100 sản phẩm, lần đầu nhận '+(50+a*5)+' chiếc. Tỷ lệ đáp ứng lần đầu là bao nhiêu phần trăm? Nhập số.',50+a*5,'Lượng giao lần đầu / lượng đặt × 100'],
['Ngày '+a+' trả tiền nguyên liệu. Ngày '+(a+b+10)+' cùng tháng thu tiền khách. Chu kỳ cash-to-cash giản lược bao nhiêu ngày?',b+10,(a+b+10)+' − '+a],
['Trong 50 đơn, '+a+' đơn trễ, còn lại đúng hạn. Tỷ lệ giao đúng hạn theo phần trăm? Nhập số.',100-a*2,'(50 − '+a+') / 50 × 100'],
['Dự kiến bán '+z+' hộp, đầu kỳ có '+a+', muốn cuối kỳ còn '+b+' hộp. Không có nguồn nhập khác. Cần sản xuất bao nhiêu?',z+b-a,z+' + '+b+' − '+a],
['Hạn giao ngày '+a+', thực nhận ngày '+(a+c)+' cùng tháng. Trễ bao nhiêu ngày lịch?',c,(a+c)+' − '+a]
][i]}
const ledger=['111 Tiền mặt','112 Tiền gửi','131 Phải thu','1331 VAT đầu vào','152 Nguyên liệu','154 Dở dang','155 Thành phẩm','156 Hàng hóa','331 Phải trả','33311 VAT đầu ra','411 Vốn góp','511 Doanh thu','632 Giá vốn','642 Quản lý','911 Xác định kết quả','421 Lợi nhuận chưa phân phối'];
const journal=[['Chủ góp vốn bằng chuyển khoản',1,10],['Rút tiền gửi về quỹ tiền mặt',0,1],['Nộp tiền mặt vào ngân hàng',1,0],['Mua chịu hàng hóa nhập kho, bút toán gộp chưa xét thuế',7,8],['Phần VAT đầu vào được khấu trừ của hóa đơn mua chịu',3,8],['Trả công nợ nhà cung cấp qua ngân hàng',8,1],['Giá vốn khi xuất bán hàng hóa thương mại',12,7],['Doanh thu chưa thuế của đơn bán chịu',2,11],['Riêng phần VAT đầu ra khi bán chịu',2,9],['Khách trả đủ nợ qua ngân hàng',1,2],['Xuất nguyên liệu sản xuất, ghi thẳng vào dở dang theo mô hình giản lược',5,4],['Hoàn tất sản xuất, nhập kho thành phẩm',6,5],['Xuất bán thành phẩm tự sản xuất, ghi giá vốn',12,6],['Trả điện quản lý văn phòng bằng tiền mặt, chỉ xét phần chi phí',13,0],['Nhận khách ứng trước qua ngân hàng theo bài ABC',1,2],['Kết chuyển doanh thu thuần từ 511',11,14],['Kết chuyển giá vốn',14,12],['Kết chuyển lãi từ 911',14,15]];
function calc(){frame(3,head('Bài tính & định khoản')+box('<h3>Nhập kết quả</h3>Mỗi lần đổi số là một bộ dữ kiện mới. Chọn dạng cần luyện.'+opts(sums.map((s,i)=>btn(s,'numberQ('+i+')')).join('')))+box('<h3>Ghi Nợ và Có</h3>18 nghiệp vụ theo cách học trên lớp. Mỗi lượt chọn một cặp tài khoản cho đúng phần được hỏi.<p>'+btn('Luyện 18 bút toán','journalQ(0)','primary')+' '+btn('Xem bài ABC','book(1)')+'</p>'))}
function numberQ(i){round=math(i);frame(3,head(sums[i])+box('<small>Đơn vị tiền là nghìn đồng. Nhập số không phân cách hàng nghìn, dấu phẩy hoặc chấm để nhập thập phân.</small><h3>'+round[0]+'</h3><input id=res inputmode=decimal aria-label="Kết quả" placeholder="Kết quả" onkeydown="if(event.key===\'Enter\')numCheck()">'+btn('Kiểm tra','numCheck()','primary')+'<div id=reply></div>')+opts(btn('Đổi số','numberQ('+i+')')+btn('Dạng tiếp','numberQ('+(i+1)%sums.length+')')+btn('Danh sách','calc()')))}
function feedback(b,s){$('#reply').innerHTML='<div class="'+(b?'good':'bad')+'"><b>'+(b?'Chính xác':'Xem lại')+'</b>　'+s+'</div>'}
function numCheck(){let v=$('#res').value.trim().replace(',','.');if(!v||!Number.isFinite(+v))return feedback(false,'Hãy nhập một số.');feedback(Math.abs(+v-round[1])<.0001,round[2]+' = '+fmt(round[1]))}
function journalQ(i){let q=journal[i],a=['Chọn tài khoản',...ledger];frame(3,head('Định khoản '+(i+1)+' / 18')+box('<h3>'+q[0]+'</h3>'+opts('Nợ '+select('debit',a)+' Có '+select('credit',a))+btn('Đối chiếu','checkJ('+i+')','primary')+'<div id=reply></div>')+opts(btn('Bút toán tiếp','journalQ('+(i+1)%18+')')+btn('Tất cả dạng','calc()')))}
function checkJ(i){let [_,d,c]=journal[i];feedback(+$('#debit').value===d+1&&+$('#credit').value===c+1,'Nợ '+ledger[d]+' / Có '+ledger[c]+'. '+['Tiền và vốn cùng tăng.','Quỹ tăng, ngân hàng giảm.','Ngân hàng tăng, quỹ giảm.','Tài sản tăng và phát sinh nghĩa vụ trả.','Thuế được khấu trừ tăng và nợ người bán tăng.','Nợ giảm, tiền giảm.','Chi phí tăng, tồn hàng hóa giảm.','Quyền thu tiền tăng cùng doanh thu.','Tổng khách nợ bao gồm VAT phải nộp.','Tiền tăng, khoản phải thu giảm.','Vật tư chuyển sang chi phí sản xuất.','Dở dang chuyển sang thành phẩm.','Dùng 155 cho thành phẩm tự làm.','Chi phí tăng, quỹ giảm.','Theo dõi bên Có chi tiết khách, chưa ghi doanh thu.','Đưa doanh thu về 0.','Xóa số dư chi phí để tính kết quả.','Lãi làm tăng vốn chủ.'][i])}
const tf=[['Một SO có thể tham chiếu cả dữ liệu tổ chức lẫn dữ liệu gốc.',1,'Plant và khách hàng là ví dụ.'],['Đặt giữ hàng làm giảm ngay tồn thực tế.',0,'Chỉ lượng sẵn sàng cấp cho yêu cầu khác giảm.'],['MRP bảo đảm kế hoạch máy luôn khả thi.',0,'Cần kiểm công suất và lịch.'],['BOM là giao dịch của riêng từng MO.',0,'BOM chuẩn là dữ liệu gốc dùng lại.'],['Có thể dùng Sequence Flow giữa hai lane của cùng một pool.',1,'Hai lane vẫn cùng quy trình.'],['Quét đúng mã hàng chứng minh lô hàng đạt chất lượng.',0,'Nhận dạng và QC là hai việc khác nhau.'],['Chi nhánh A có dư hàng thì luôn phải chuyển ngay cho B.',0,'Kiểm tra lượng đã giữ, hạn giao và chi phí trước.'],['Một đơn tiêu chuẩn vẫn có thể vận hành theo MTO.',1,'Sản xuất theo đơn không đòi hỏi cấu hình riêng.'],['Ghi một bút toán cân nhưng sai tài khoản có thể lọt qua bước kiểm tổng Nợ Có.',1,'Phải truy chứng từ gốc.'],['Hàng trả lại làm giảm doanh thu thuần nếu đã ghi giảm hóa đơn tương ứng.',1,'Xem riêng việc hoàn nhập giá vốn nếu nhận lại hàng.'],['Thu tiền của hóa đơn kỳ trước làm tăng doanh thu kỳ này lần nữa.',0,'Đó là thu hồi công nợ.'],['Hai lô cùng số lượng thì trung bình đơn giá đơn giản bằng bình quân gia quyền của hai lô.',1,'Trọng số bằng nhau, không có tồn khác.'],['Cloud khiến doanh nghiệp không còn phải phân quyền.',0,'Doanh nghiệp vẫn chịu trách nhiệm về quyền người dùng.'],['Lượng bán quan sát có thể thấp hơn nhu cầu khi hết hàng.',1,'Cần xem nhu cầu không được đáp ứng.'],['Đơn hàng trễ 5 ngày là dữ liệu đầu vào hợp lệ để dự báo chính nó lúc mới lập.',0,'Kết quả tương lai gây rò rỉ dữ liệu.'],['Cần bảo vệ API key dù chỉ đang quay bài demo.',1,'Thông tin truy cập không nên xuất hiện trong video.']];
function lab(){frame(4,head('Thực hành theo dạng')+'<div class=two>'+tile('Đọc sơ đồ mua hàng P2P','6 câu trên sơ đồ Camunda của nhóm','diagram(0)')+tile('Đọc sơ đồ bán hàng O2C','6 câu về giao, trả và giảm công nợ','diagram(1)')+tile('Ghép thuật ngữ','5 cặp ngẫu nhiên mỗi lượt','matching()')+tile('Đúng hay sai','16 nhận định và lý do','truth(0)')+tile('Bài tính đổi số','21 dạng, có lời giải theo dữ kiện','calc()')+tile('BPMN trên giấy','Hai đề vẽ từ giấy trắng','drawing()')+'</div>'+head('Xếp đúng thứ tự')+opts(D.seq.map((s,i)=>btn(s[0],'sortQ('+i+')')).join('')))}
function truth(i){round=tf[i];frame(4,head('Đúng hay sai · '+(i+1)+'/16')+box('<h3>'+round[0]+'</h3>'+opts([1,0].map(b=>btn(b?'Đúng':'Sai','feedback('+b+'===round[1],round[2])')).join(''))+'<div id=reply></div>')+opts(btn('Tiếp theo','truth('+(i+1)%16+')')+btn('Chọn dạng','lab()')))}
function matching(){let a=mix(D.term).slice(0,5),b=mix(a);round=a.map(x=>b.indexOf(x)+1);frame(4,head('Ghép thuật ngữ')+box(a.map((x,i)=>'<p>'+x[2]+'</p>'+select('m'+i,['Chọn thuật ngữ',...b.map(y=>y[1])])).join('')+'<div id=reply></div>')+opts(btn('Kiểm tra','checkMatch()','primary')+btn('Bộ khác','matching()')+btn('Chọn dạng','lab()')))}
function checkMatch(){let n=0;round.forEach((v,i)=>{let f=$('#m'+i),ok=+f.value===v;n+=+ok;f.style.borderColor=ok?'#108261':'#cd5020'});feedback(n===5,n+'/5. Thứ tự đúng là '+round.map(v=>$('#m0').options[v].text).join(' → '))}
function sortQ(i){round={i,a:mix(D.seq[i].slice(1)),b:[]};orderDraw()}
function orderDraw(){let {i,a,b}=round;frame(4,head(D.seq[i][0])+box('Nhấn từng bước theo thứ tự. Nhấn vào bước đã chọn để trả lại.'+opts(a.map((x,k)=>btn(x,'moveStep('+k+',true)')).join(''))+'<hr>'+b.map((x,k)=>'<p>'+btn((k+1)+'. '+x,'moveStep('+k+',false)')+'</p>').join('')+'<div id=reply></div>')+opts(btn('Đối chiếu','checkSteps()','primary')+btn('Luồng kế tiếp','sortQ('+(i+1)%12+')')+btn('Chọn dạng','lab()')))}
function moveStep(k,f){let {a,b}=round;(f?b:a).push((f?a:b).splice(k,1)[0]);orderDraw()}
function checkSteps(){let r=D.seq[round.i].slice(1);feedback(r.join()==round.b.join(),r.join(' → '))}
function essay(){frame(5,head('Tự luận và tình huống')+note('20 câu hỏi giữ nguyên theo đề cương. Bài mẫu do người soạn biên soạn để luyện thi. Hãy thử viết trước, sau đó mở từng phần để đối chiếu.')+head('8 tình huống')+opts(D.cases.map((x,i)=>btn(x[0],'solo('+i+')')).join(''))+head('20 câu trọng tâm · Tóm tắt và bài mẫu')+'<input style="width:100%" placeholder="Tìm theo từ khóa hoặc số câu" oninput="filterEssay(this.value)">'+D.e.map(([q,a],i)=>{
const [memo,...paras]=D.models[i]
return '<details class="essay"><summary>'+esc(q)+'</summary><div class="reader"><details class="recall"><summary>Tóm tắt dễ nhớ</summary><p>'+esc(memo)+'</p></details><details class="sample"><summary>Bài mẫu đầy đủ</summary>'+paras.map(p=>'<p>'+esc(p)+'</p>').join('')+'</details><label>Tự viết câu '+(i+1)+'<textarea placeholder="Thử trình bày bằng lời của bạn…" oninput="S.essay['+i+']=this.value;save()">'+esc(S.essay[i])+'</textarea></label><details><summary>So với gợi ý ngắn</summary><p>'+esc(a)+'</p></details></div></details>'}).join(''))}
function filterEssay(v){const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');document.querySelectorAll('.essay').forEach((e,i)=>e.hidden=v.trim()&&(/^[0-9]+$/.test(v.trim())?i+1!==Number(v.trim()):!clean([...D.e[i],...D.models[i]].join(' ')).includes(clean(v))))}
function promptCase(i){let v=D.cases[i];return '<h3>'+v[0]+'</h3><p>'+v[1]+'</p><b>'+v[2]+'</b>'}
function solo(i){frame(5,box(promptCase(i)+'<p><textarea oninput="S.case['+i+']=this.value;save()" placeholder="Tự viết hoặc vẽ BPMN trên giấy">'+esc(S.case[i])+'</textarea></p><details><summary>Xem và đánh dấu từng ý đạt</summary>'+D.cases[i].slice(3).map(x=>'<label><input type=checkbox onchange="document.querySelector(\'#grade\').textContent=document.querySelectorAll(\'input:checked\').length/2+\' / 3\'"> '+x+'</label>').join('')+'<b id=grade>0 / 3</b></details>')+opts(btn('Tình huống khác','solo('+(i+1)%8+')')+btn('Tất cả tự luận','essay()')))}

function exams(){frame(6,head('Thi thử 75 phút')+box('<label>Phần tự luận 3 điểm <select style="max-width:100%" id="split"><option value="1">Lý thuyết 1 điểm + tình huống 2 điểm</option><option value="0">Tình huống tổng hợp 3 điểm</option></select></label><small>Đề cương không ấn định số câu tự luận hay điểm mỗi ý. Đây là hai phương án luyện tập.</small>')+box('<b>35 câu × 0,2 điểm và phần viết 3 điểm</b><p>Bốn đề cố định không trùng câu trắc nghiệm. Đề trộn lấy lại câu từ ngân hàng này. Mỗi lượt đảo vị trí đáp án. Dành 35 phút cho trắc nghiệm, 30 phút cho phần viết và 10 phút soát bài.</p><p>Không dùng tài liệu. Đồng hồ tiếp tục chạy khi đóng trang. Hết giờ sẽ tự chấm khi trang hoạt động trở lại. Lịch sử lưu tối đa 15 lượt.</p>')+'<div class=two>'+D.papers.map((p,i)=>tile('Đề '+(i+1),D.cases[i][0]+' · 35 câu','begin('+i+')')).join('')+'</div>'+tile('Đề trộn có phân bổ chủ đề','Tình huống ngẫu nhiên từ bộ 8 bài','begin(4)')+head('Lịch sử thi')+(S.history.map((x,i)=>tile(x.name+' · '+x.date,x.checked?'Tổng '+x.total.toFixed(1)+'/10':'Đúng '+x.n+'/35 · Cần tự chấm tự luận','result('+i+')')).join('')||'Bạn chưa hoàn thành đề nào.'))}
function begin(i){if(!confirm('Bắt đầu tính giờ 75 phút?'))return;let a=i===4?mix([4,4,5,5,5,7,5].flatMap((n,k)=>mix(ids(k)).slice(0,n))):D.papers[i];S.live={split:document.getElementById("split")?.value!=="0",ids:a,i:0,end:Date.now()+4500000,name:i===4?'Đề trộn':'Đề '+(i+1),c:i===4?rand(8):i,ans:{},opts:{},flags:{},text:'',marks:[]};for(let j of a)S.live.opts[j]=mix([2,3,4,5]);save();run();tick()}
function jump(i){S.live.i=i;save();run()}
function flag(i){let x=S.live;if(x.flags[i])delete x.flags[i];else x.flags[i]=true;save();run()}
function mapUpdate(){let x=S.live;$('#status').textContent=sum(x.ans)+'/35 đã chọn · '+sum(x.flags)+' cờ';$('#map').innerHTML=x.ids.map((v,k)=>btn(k+1,'jump('+k+')',(k===x.i?'primary':x.ans[v]?'mark':'')+(x.flags[v]?' flag':''))).join('')+btn('TL','jump(35)',x.i===35?'primary':x.text?'mark':'')}
function run(){let x=S.live,k=x.i;frame(6,'<div class=panel>'+row('<b>'+x.name+'　/　'+(k===35?'Tự luận • 3 điểm':'Câu '+(k+1))+'</b>','<small id=status></small>')+(k===35?box(examPrompt(x)+'<p><textarea placeholder="Trả lời tại đây hoặc viết trên giấy" oninput="S.live.text=this.value;save();mapUpdate()">'+esc(x.text)+'</textarea></p>'):card(x.ids[k],x,false,true))+row(k?btn('← Trước','jump('+(k-1)+')'):'',k<35?btn(k===34?'Sang tự luận →':'Tiếp →','jump('+(k+1)+')','primary'):btn('Rà lại từ đầu','jump(0)'))+box('<div id=map class=map></div><p><small>TL là tự luận. Vạch cam là câu đã gắn cờ.</small></p>'+btn('Nộp bài luyện tập','finish(false)','primary'))+'<small>Trừ khi đề nêu khác, bài kế toán giả định không VAT, nhận trước hóa đơn theo GR/IR, ghi giá vốn khi xuất giao. Nếu làm trên giấy, giữ lại bài để tự chấm.</small></div>');mapUpdate();tick()}
function finish(auto){let x=S.live;if(!x)return;if(!auto&&!confirm('Còn '+(35-sum(x.ans))+' câu trống. '+(x.text?'':'Nếu làm tự luận trên giấy, giữ bài để đối chiếu. ')+'Nộp ngay?'))return;x.ids.forEach(i=>remember(i,x.ans[i]));x.n=x.ids.filter(i=>x.ans[i]===2).length;x.total=x.n*.2;x.date=new Date().toLocaleString('vi-VN');x.auto=auto;S.history.unshift(x);S.history=S.history.slice(0,15);delete S.live;save();result(0)}
function tick(){if(!S.live)return;let s=Math.ceil((S.live.end-Date.now())/1000);if(s<=0)return finish(true);$('#clock').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function result(i){let x=S.history[i];frame(6,'<div class=panel>'+row(head(x.name+(x.auto?' · Hết giờ':' · Kết quả')),btn('Danh sách đề','exams()'))+box('<div id=points></div><p>'+D.t.slice(0,7).map((v,k)=>{let a=x.ids.filter(j=>D.q[j][0]===k);return v+' '+a.filter(j=>x.ans[j]===2).length+'/'+a.length}).join('　·　')+'</p>')+box(examPrompt(x)+'<p style="white-space:pre-wrap">'+(esc(x.text)||'Đối chiếu với bài viết tay của bạn.')+'</p><h3>Tự chấm 0,5 điểm mỗi ý</h3>'+rubricFor(x).map((s,j)=>'<label><input type=checkbox '+(x.marks[j]?'checked':'')+' onchange="S.history['+i+'].marks['+j+']=this.checked;grade('+i+',true)"> '+s+'</label>').join('')+btn('Lưu điểm tự luận','grade('+i+',true);scrollTo(0,0)','primary'))+head('Xem lại từng câu')+x.ids.map((j,k)=>'<details><summary>'+(x.ans[j]===2?'✓ ':'✗ ')+(k+1)+'. '+D.q[j][1]+'</summary>'+card(j,x,true)+'</details>').join('')+'</div>');grade(i,false)}
function grade(i,mark){let x=S.history[i],p=x.marks.filter(Boolean).length*.5;x.total=x.n*.2+p;if(mark)x.checked=true;save();$('#points').innerHTML='<div class=amount>'+(x.checked?x.total.toFixed(1)+' / 10':x.n+' / 35 câu đúng')+'</div>Trắc nghiệm '+(x.n*.2).toFixed(1)+'/7　·　'+(x.checked?'Tự chấm '+p+'/3':'Chưa chấm tự luận')}
function source(){frame(8,btn('Đối chiếu đề cương','courseMap()','primary')+head('Phạm vi ôn tập')+box('<h3>Ưu tiên theo đề cương</h3><p>Đề cương IS336.R12 ghi khoảng 35 câu trắc nghiệm (7 điểm), tự luận và tình huống (3 điểm), 75 phút, không tài liệu. 20 câu hỏi tự luận trong sổ ôn được giữ từ đề cương. Gợi ý, dữ kiện luyện tập và cách chia điểm tình huống do người soạn đề xuất. Số câu theo từng chủ đề không phải phân bổ chính thức.</p><a href="https://courses.uit.edu.vn/course/view.php?id=1199" target="_blank" rel="noopener">Courses IS336.R12</a>')+box('<h3>Tài liệu đã đối chiếu</h3><p>Chương 1–4 của Concepts in Enterprise Resource Planning trên Drive lớp về chức năng và quy trình, sự phát triển ERP, bán hàng và CRM, kế hoạch sản xuất và chuỗi cung ứng. Bài Kế toán trong ERP gồm 33 trang, đặc biệt trang 20 và bài ABC ở trang 27–32.</p><p>Bài tập BPMN 3, khảo sát As-Is của nhóm 14 và luồng kho Wood Style trên máy. Ví dụ GBI và Fitter Snacker trong bài tập được đặt số liệu để luyện.</p><a href="https://drive.google.com/drive/folders/1GH07TeNOeXAh7nOITcdC7cB1V5aVDiUS" target="_blank" rel="noopener">Thư mục học liệu của lớp</a>')+box('<h3>Phần mở rộng</h3>Danh mục học liệu và hoạt động lớp còn có HR, RFID, BI, Barcode, API Odoo 20. Tin nhắn nhóm ngày 22/12 nhắc bài từ lead đến Won với API và n8n. Các bài liên quan dùng để ôn thêm, không suy ra đề thi sẽ hỏi. Không sao chép hội thoại vào trang.')+box('<h3>Lưu tiến độ</h3>Dữ liệu học nằm trong bộ nhớ của trình duyệt trên máy. Dùng lại cùng tệp và cùng hồ sơ Chrome. Di chuyển tệp, xóa dữ liệu trình duyệt hay dùng cửa sổ riêng tư có thể làm mất tiến độ. Không có dữ liệu bài làm gửi tới máy chủ.'))}
const diagrams=[
[['Đơn 8 triệu vượt ngưỡng minh họa. Sau P03 phải làm bước nào trước P05?','P04','P04 là bước duyệt đơn vượt ngưỡng. Dùng ngưỡng 5 triệu trên hình, không coi đây là ngưỡng mặc định của ERP.'],['Đơn 3 triệu đi thẳng tới tác vụ nào sau cổng đầu?','P05','Nhánh không vượt ngưỡng bỏ qua P04 và tới xác nhận PO.'],['Đặt 40, nhà cung cấp giao 32. Bước nào ghi nhận nghĩa vụ giao bù?','P07','Còn 8 tấm. Tỷ lệ đáp ứng lần đầu là 32 / 40 = 80%.'],['Nhà cung cấp giao nốt phần còn thiếu. Từ P07 quay lại đâu?','P06','Quay lại nhận và kiểm đếm trước khi kết luận đủ hàng.'],['Tác vụ nào cần PO, phiếu nhập và hóa đơn nhà cung cấp?','P09','Đối chiếu ba bên rồi mới thanh toán. P08 chỉ hoàn tất nhập kho.'],['Thông điệp thanh toán rời doanh nghiệp từ đâu?','P10','Nét đứt đi từ Kế toán sang pool nhà cung cấp.']],
[['Tác vụ cuối cùng trước cổng khách chấp nhận báo giá là gì?','O03','Sau khi tiếp nhận phản hồi, nếu khách từ chối thì đóng báo giá.'],['Tác vụ nào phát sinh sau khi khách chấp nhận và trước khi rẽ nhánh tồn kho?','O04','Xác nhận đơn bán, sau đó chọn giao ngay hay sản xuất.'],['Nếu hàng chưa đủ, cổng tồn kho dẫn đến tác vụ nào?','O05','Kích hoạt sản xuất theo đơn rồi chờ hoàn tất.'],['Hai đường đủ hàng và sản xuất xong cùng đi vào đâu?','O06','Cùng tới bước xuất giao hàng. Không dùng AND chờ cả hai đường loại trừ nhau.'],['Sau khi đã thu tiền, khách báo trả lại một kệ. Thủ kho xử lý tác vụ nào?','O09','Thủ kho nhận hàng trả. Kế toán xử lý giảm trừ ở bước tiếp theo.'],['Tác vụ nào xử lý phần tài chính của hàng trả?','O10','Giấy báo có giảm giá trị hóa đơn. Nếu đã thu thì xử lý hoàn tiền hoặc cấn trừ.']]];
function diagram(i,n=0){let q=diagrams[i][n],p=i?'O':'P';frame(4,row(head(i?'Đọc sơ đồ O2C':'Đọc sơ đồ P2P'),btn('Chọn dạng','lab()'))+row(tag('Câu '+(n+1)+' / 6'),btn('Phóng to hoặc thu nhỏ','zoomD()'))+'<p><small>Nhấn ảnh để phóng to rồi cuộn ngang. Dùng mã trên sơ đồ của nhóm 14.</small></p><div style="overflow:auto;max-height:53vh;background:white;border:1px solid #ccd5ce;border-radius:10px"><img id=diagram tabindex=0 alt="Sơ đồ nghiệp vụ Wood Style" style="display:block;width:100%;cursor:zoom-in" onclick="zoomD()" onkeydown="if(event.key===\'Enter\')zoomD()" src="'+D.img[i]+'"></div>'+box('<h3>'+q[0]+'</h3>'+opts(range(10).map(k=>btn(p+String(k+1).padStart(2,'0'),'checkD('+i+','+n+',this)')).join(''))+'<div id=reply></div>')+row(btn('Đổi sơ đồ','diagram('+(1-i)+')'),btn('Câu tiếp →','diagram('+(n===5?1-i:i)+','+(n+1)%6+')','primary')))}
function checkD(i,n,b){let q=diagrams[i][n];feedback(b.textContent===q[1],q[1]+' · '+q[2])}
function zoomD(){let im=$('#diagram');im.style.width=im.style.width==='100%'?'1940px':'100%'}


const shortAnswers=[
['Tại sao dữ liệu dùng chung vẫn có thể gây sai tồn?','Cùng một đối tượng bị tách thành nhiều mã hoặc cập nhật lệch thời điểm khiến tồn khả dụng sai.','Thống nhất mã, đơn vị, người chịu trách nhiệm và thời điểm ghi nhận. Đối chiếu với tồn thực.'],
['Phân biệt tài khoản tài sản và nợ phải trả khi tăng. Nêu ví dụ.','Tài sản tăng bên Nợ. Ví dụ góp vốn qua ngân hàng làm tăng 112.','Nợ phải trả tăng bên Có. Ví dụ mua chịu làm tăng 331. Phân biệt chữ Nợ trong bút toán và nghĩa vụ phải trả.'],
['Dùng đơn xe để phân biệt ba loại dữ liệu ERP.','Mã nhà máy hoặc địa điểm lưu kho là dữ liệu tổ chức. Mã xe và hồ sơ khách là dữ liệu gốc.','Đơn đặt 10 xe là dữ liệu giao dịch, tham chiếu mã xe và mã khách.'],
['BOM và Routing khác nhau thế nào khi lập kế hoạch?','BOM mô tả thành phần và định lượng, dùng để tính nhu cầu vật tư.','Routing mô tả trình tự, nơi thực hiện và thời gian, dùng để tính tải và chi phí công đoạn.'],
['Phân biệt luồng tuần tự và luồng thông điệp trong BPMN.','Sequence Flow chỉ trình tự trong một pool, được qua lane. Ví dụ bán hàng chuyển việc sang kho.','Message Flow trao đổi giữa hai pool. Ví dụ khách gửi yêu cầu đến cửa hàng.'],
['Vì sao cần lãnh đạo và quản trị thay đổi khi triển khai?','Lãnh đạo quyết định phạm vi, ngân sách và trách nhiệm khi các phòng mâu thuẫn.','Truyền thông, đào tạo theo vai trò và hỗ trợ sau vận hành để nhân viên áp dụng cách làm mới.'],
['Phân biệt bán từ tồn và cấu hình theo đơn.','Bán từ tồn chọn mã có sẵn, kiểm lượng có thể hứa và lập giao hàng.','CTO ghi nhận tùy chọn và kiểm cấu hình hợp lệ để xác định sản phẩm, giá hoặc thành phần. MTO riêng chỉ nói về cách đáp ứng theo đơn.'],
['Big Data và AI đóng vai trò gì trong quản lý rủi ro giao trễ?','Kết hợp nhiều nguồn, nhiều thời điểm, chuẩn hóa mã và kiểm chất lượng để có bộ lịch sử đủ tin cậy.','Dùng mô hình dự báo từ dữ liệu đã biết lúc đặt hàng, cảnh báo người mua và kiểm soát báo động sai.']];
const mini=[
['Tính lượng mua và phần còn thiếu. Đối chiếu ba bên và định khoản GR lần đầu.',[0,1,2,3]],
['Ghi bút toán gộp khi mua, bút toán khi giao và xuất hóa đơn. Tính tồn tiền cuối, lãi gộp và chênh lệch VAT.',[1,2,3,5]],
['Ghi bút toán khi giao và lập hóa đơn. Điều chỉnh hàng trả và tính số phải thu, lãi gộp còn lại.',[2,3,4,5]],
['Tính nhu cầu ròng, tải và phần vượt công suất. Đề xuất cách xử lý và tính giá thành một bàn.',[1,2,3,4]],
['Tính lượng có thể chuyển và lượng cần chuyển. Vẽ luồng chuyển hàng có nhánh thiếu nguồn cung.',[0,1,2,3]],
['So sánh Cloud với tại chỗ, chọn phương án. Đề xuất làm sạch và kiểm thử trước vận hành.',[0,1,2,3]],
['Chỉ ra sai sót, tính lại số tiền, chênh lệch và đề xuất kiểm soát từ báo giá đến hóa đơn.',[0,1,2,3]],
['Đề xuất hai mô hình dự báo. Nêu dữ liệu, cách dùng kết quả và KPI cho mỗi mô hình.',[1,2,3,4]]];
mini[0][0]='Nêu vấn đề dữ liệu và phân hệ cần nối. Tính lượng mua và phần còn thiếu. Đối chiếu ba bên và định khoản GR lần đầu.';
function examPrompt(x){
if(!x.split)return promptCase(x.c);
let c=D.cases[x.c];return '<h3>Phần A · Lý thuyết (1 điểm)</h3><p>'+shortAnswers[x.c][0]+'</p><h3>Phần B · '+c[0]+' (2 điểm)</h3><p>'+c[1]+'</p><b>'+mini[x.c][0]+'</b>'}
function rubricFor(x){let r=D.cases[x.c].slice(3);return x.split?[...shortAnswers[x.c].slice(1).map(s=>'A · '+s),...mini[x.c][1].map(k=>'B · '+r[k])]:r}
const drills=[
['Khách bỏ dở báo giá vì không có ai theo dõi lần liên hệ tiếp theo.','CRM','Phân công người phụ trách, hạn và hoạt động tiếp theo cho cơ hội. Đo tỷ lệ cơ hội quá hạn.'],
['Báo giá ghi mức giảm 10% nhưng khi lập đơn nhân viên gõ lại thành 15%. Cần kiểm soát chính ở đâu?','Sales','Lưu bảng giá và duyệt chiết khấu, kế thừa điều kiện từ báo giá sang SO. Đo số đơn sai giá.'],
['Hai cửa hàng cùng hứa giao chiếc xe cuối cùng trong kho chung.','Inventory','Nối Sales với lượng khả dụng, giữ hàng theo giao dịch và giải phóng khi hủy. Đo số đơn hứa vượt tồn.'],
['Nhân viên đặt lại hàng bằng email, không lưu giá chào hoặc ngày giao nhà cung cấp cam kết.','Purchasing','Lập RFQ, so sánh và duyệt PO. Đo tỷ lệ giao đúng hạn theo nhà cung cấp.'],
['Khách đã chuyển tiền nhưng hóa đơn vẫn xuất hiện ở danh sách quá hạn.','Accounting','Kiểm tra giao dịch ngân hàng, đối tác và việc đối soát với hóa đơn. Không tự tạo lần thu thứ hai.'],
['Xưởng thiếu nan hoa do định mức và lịch máy lưu ở hai tệp khác nhau.','Manufacturing','Kết nối BOM, Routing, Work Center và lịch sản xuất. Đo tỷ lệ lệnh chậm do thiếu vật tư.']];
function courseMap(){
frame(8,head('Đối chiếu đề cương IS336.R12')+note('Thầy ghi 75 phút, không tài liệu, khoảng 35 câu trắc nghiệm chiếm 7 điểm. Tự luận và tình huống chiếm 3 điểm. Số tình huống, tỷ lệ từng chủ đề và cách chia nhỏ điểm dưới đây là phương án luyện tập.')+
'<div class=two>'+[
['Nền tảng ERP','Silo, MRP, MRP II, kiến trúc ba lớp, tổ chức SAP. Ôn câu 1–4 và 6.',[0,1]],
['Dữ liệu','Phân loại dữ liệu, Material Master, đầu và dòng chứng từ, làm sạch. Ôn câu 5–8 và 20.',[1]],
['Quy trình tích hợp','Mua, bán, sản xuất và ảnh hưởng lên kho, sổ kế toán. Ôn câu 9–14.',[2,3,4]],
['Kế toán và tồn kho','Nợ/Có, hai báo cáo, Standard Price, AVCO, FIFO, tồn đa chi nhánh. Ôn câu 13–16.',[5]],
['Dự án ERP','Lãnh đạo, đào tạo, thay đổi, chất lượng dữ liệu, Cloud và tại chỗ. Ôn câu 4, 18 và 20.',[6]],
['Kỹ năng vận dụng','Vẽ BPMN, nhận diện vấn đề, chọn phân hệ và đề xuất AI, Big Data. Ôn câu 16, 17 và 19.',[]]
].map(([t,p,k])=>box('<h3>'+t+'</h3><p>'+p+'</p>'+(k.length?btn('Luyện chủ đề','startQ(['+k.join(',')+'].flatMap(ids),12)','primary'):btn('Tập vẽ BPMN','drawing()','primary')))).join('')+'</div>'+head('Chọn phân hệ cho đúng vấn đề')+box('Chọn nơi kiểm soát chính, sau đó giải thích cần kết nối với phòng nào và dùng KPI nào.'+drills.map(([q],i)=>'<p><b>'+(i+1)+'. '+q+'</b></p>'+select('mod'+i,['Chọn phân hệ','Manufacturing','Sales','Inventory','Accounting','Purchasing','CRM'],'moduleCheck('+i+',this)')+'<div id="why'+i+'"></div>').join(''))+
head('Dữ liệu lớn và dự báo')+box('<h3>Chuỗi bán lẻ có nhiều nguồn dữ liệu</h3><p>Ứng dụng Big Data bắt đầu bằng tập hợp dữ liệu có khối lượng lớn, tốc độ cập nhật cao và nhiều định dạng. Ví dụ, nối dòng đơn hàng, sự kiện quét mã, lịch khuyến mại và tồn theo giờ bằng mã SKU, cửa hàng và mốc thời gian. Loại trùng, chuẩn hóa quy đổi và đánh dấu lúc hết hàng.</p><p>Dùng BI để trả lời nơi nào thường hết hàng. Dùng AI để dự báo lượng bán tuần tới. So với dự báo đơn giản của tuần trước, đo MAE và tỷ lệ hết hàng. Việc dự báo không bắt buộc phải có Big Data.</p><details><summary>Tự kiểm tra · Mô hình có MAE thấp nhưng kho vẫn thiếu, vì sao?</summary><p>Khi cửa hàng hết hàng, doanh số đã ghi thấp hơn nhu cầu thật. Có thể mô hình dự báo doanh số thấp rất chính xác nhưng không nhận ra nhu cầu bị mất. Bổ sung thông tin thời gian hết hàng, đơn không đáp ứng và kiểm tra cả tỷ lệ phục vụ.</p></details>')+
head('GBI, SAP và Odoo')+box('<h3>Truy dấu một đơn xe đạp giả định</h3><p>Trong ví dụ học theo GBI, khách đặt 10 xe. Kho giao 6 rồi giao nốt 4. Hãy chỉ ra dữ liệu nào tồn tại trước giao dịch, dữ liệu nào phát sinh và lúc nào kho thực giảm.</p><details><summary>Đối chiếu câu trả lời</summary><p>Client, Company Code, Plant và Storage Location mô tả tổ chức trong SAP S/4HANA. Hồ sơ khách (Customer Master), nhà cung cấp (Vendor Master), mã xe và BOM là dữ liệu gốc. SO và từng lần giao là dữ liệu giao dịch. Hai lần GI giảm lần lượt 6 và 4 xe. Không suy ra số hóa đơn chỉ từ số lần giao.</p></details><p>Đề cương khuyến nghị SAP S/4HANA hoặc SAP Business One. Sơ đồ phân cấp trên được ôn theo S/4HANA. Tên đơn vị và màn hình giữa các hệ thống có thể khác nhau.</p><h3>Hai bài kiểm tra cấu hình Odoo</h3><p><b>Mua hàng.</b> Ở hồ sơ sản phẩm, thẻ Purchase, kiểm tra Control Policy. Đặt 10, nhận 6 và chưa có hóa đơn. Theo lượng đặt, cơ sở lập là 10. Theo lượng nhận, cơ sở là 6. Phải đối chiếu thêm giá.</p><p><b>Kho và kế toán.</b> Trong cấu hình kế toán, tìm Inventory Valuation và kiểm tra phương pháp tính giá áp dụng cho nhóm sản phẩm. Nhập 10 chiếc giá 100 và 10 chiếc giá 140, xuất 5. Theo FIFO xuất 500, AVCO xuất 600, giá chuẩn 110 thì xuất 550. Không đồng nhất cách tính giá với thời điểm ghi sổ. Tên menu minh họa theo Odoo 19, có thể khác ở bản lớp.</p><p><a target="_blank" rel="noopener" href="https://learning.sap.com/courses/exploring-basic-data-for-manufacturing-and-product-management-in-sap-s-4hana/customizing-storage-location_d9713879-2959-4d45-aff0-8a2a36e48fd2">Tổ chức SAP</a> · <a target="_blank" rel="noopener" href="https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/purchase/manage_deals/control_bills.html">Chính sách hóa đơn</a> · <a target="_blank" rel="noopener" href="https://www.odoo.com/documentation/19.0/applications/finance/accounting/get_started/inventory_valuation.html">Định giá Odoo</a></p>')+opts(btn('Mở 20 câu','essay()')+btn('Nguồn học','source()')))}
function moduleCheck(i,e){let d=drills[i],b=$('#why'+i);b.className=e.selectedIndex?(e.value&&e.selectedOptions[0].text===d[1]?'good':'bad'):'';b.textContent=e.selectedIndex?d[1]+' · '+d[2]:''}
function drawing(){frame(4,head('Vẽ từ đề bài trên giấy')+box('<h3>Giao thiếu nguyên liệu</h3>Wood Style gửi đơn mua. Nhà cung cấp giao 7 trong 10 tấm. Kho kiểm đếm, mua hàng liên hệ giao bù khi thiếu. Chỉ chuyển cho kế toán đối chiếu khi nhận đủ. Hãy tự vẽ trước khi mở gợi ý.<details><summary>Kiểm tra sơ đồ</summary><ol><li>Hai pool cho doanh nghiệp và nhà cung cấp. Ba lane nội bộ cho mua hàng, kho và kế toán.</li><li>Sự kiện bắt đầu và kết thúc là vòng tròn, tác vụ là chữ nhật bo góc có tên động từ và đối tượng.</li><li>Cổng XOR nhận đủ có nhãn Đủ và Thiếu. Thiếu quay lại kiểm đếm sau giao bù. Đủ đi đến đối chiếu.</li><li>Luồng tuần tự trong doanh nghiệp. Gửi đơn và giao bù dùng thông điệp giữa hai bên.</li></ol></details>'+btn('Đối chiếu sơ đồ nhóm','diagram(0)'))+box('<h3>Khách từ chối hoặc trả hàng</h3>Vẽ luồng từ gửi báo giá đến thu tiền. Khách có thể từ chối. Nếu đồng ý nhưng thiếu tồn, phải sản xuất xong mới giao. Sau thu tiền có thể phát sinh trả hàng.<details><summary>Kiểm tra sơ đồ</summary>Kiểm tra ba quyết định riêng. Từ chối phải có điểm kết thúc. Thiếu hàng phải đi qua sản xuất rồi mới nhập lại luồng giao. Trả hàng cần cả bước nhận lại và điều chỉnh tài chính. Không dùng cổng AND đồng bộ hai nhánh loại trừ nhau.</details>'+btn('Đối chiếu sơ đồ nhóm','diagram(1)')))}


setInterval(tick,1000);

;
(() => {
 const id='IS336'
 const pick=()=>document.querySelector('details.uit-pick')
 const menu=()=>document.querySelector('.uit-bar .uit-nav')
 document.addEventListener('click',e=>{if(!e.target.closest('details.uit-pick')&&pick())pick().open=false})
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&pick()?.open){pick().open=false;pick().querySelector('summary').focus()}
 })
 document.addEventListener('focusin',e=>{if(!e.target.closest('.uit-pick')&&pick())pick().open=false})
 const remember=path=>{
   try{studyStore.setItem('uit.last-subject',JSON.stringify({id,path}))}catch{}
   const nav=menu(),active=nav?.querySelector('.current,.on,.active')
   if(nav&&active&&nav.scrollWidth>nav.clientWidth)nav.scrollLeft=active.offsetLeft-nav.offsetLeft-(nav.clientWidth-active.offsetWidth)/2
 }
 const path=()=>location.hash.slice(1)
 const route=()=>path().split('/')
 const valid=(n,max)=>Number.isInteger(n)&&n>=0&&n<max

 const navigation=UIT.courseHistory(remember,p=>{
   const kind=p.split('/')[0]
   return ['practice','q'].includes(kind)?'practice':p
 })
 // Record the specific screen once, even when a subview uses frame()
 // to render the same top-level tab as its parent.
 let destination
 const within=(next,render)=>{
   const parent=destination
   destination=next
   try{return render()}finally{destination=parent}
 }
 const originalFrame=frame
 frame=function(n,html){
   originalFrame(n,html)
   document.body.classList.toggle('memory',memory)
   const menu=document.querySelector('#menu')
   const alt=document.createElement('select')
   alt.setAttribute('aria-label','Các mục ôn tập ERP')
   alt.className='erp-more'
   alt.innerHTML='<option value="" disabled>Thêm</option>'+names.map((name,i)=>[0,2,6].includes(i)?'':'<option value="'+i+'">'+(i===3?"Bài tính":name)+'</option>').join('')
   alt.value=[0,2,6].includes(n)?'':String(n)
   if(alt.value!=='')alt.classList.add('selected')
   alt.addEventListener('change',()=>go(+alt.value))
   menu.append(alt)
   navigation.record(destination||'page/'+n)
 }
 const originalBook=book
 book=function(i=0){within('book/'+i,()=>originalBook(i))}
 const originalSolo=solo
 solo=function(i){within('case/'+i,()=>originalSolo(i))}
 const originalDraw=drawQ
 drawQ=function(){
   const num=practice.ids[practice.i]
   let target='practice/'+num
   try{studyStore.setItem('uit.is336.practice',JSON.stringify(practice))}
   catch{target='q/'+num}
   within(target,originalDraw)
 }
 const courseOutline=courseMap
 courseMap=function(){within('outline/0',courseOutline)}
 const showResult=result
 result=function(i){within('result/'+S.history[i].end,()=>showResult(i))}
 const open=()=>{
   const [kind,arg]=route(),n=Number(arg)
   if(S.live){
     // Keep materials locked during the test and keep its original deadline.
     if(path()==='page/0'){
       frame(0,head('Đề thi đang tính giờ')+box('<h3>'+esc(S.live.name)+'</h3><p>Bài làm đã lưu trên máy. Đồng hồ vẫn chạy khi bạn rời đề.</p>'+btn('Tiếp tục làm bài','run()','primary')))
       tick()
       return
     }
     run()
     return
   }
   if(kind==='result'){
     const i=S.history.findIndex(item=>item.end===n)
     return i<0?exams():result(i)
   }
   if(kind==='practice'&&valid(n,D.q.length)){
     try{
       const last=JSON.parse(studyStore.getItem('uit.is336.practice'))
       if(last?.ids?.[last.i]===n&&last.ids.every(i=>valid(i,D.q.length))){practice=last;drawQ();return}
     }catch{}
     startQ([n])
   }
   else if(kind==='outline')courseMap()
   else if(kind==='q'&&valid(n,D.q.length))startQ([n])
   else if(kind==='topic'&&valid(n,D.t.length))startQ(ids(n))
   else if(kind==='case'&&valid(n,D.cases.length))solo(n)
   else if(kind==='book'&&valid(n,4))book(n)
   else if(kind==='essay'&&valid(n,D.e.length)){
     essay()
     const el=document.querySelectorAll('details.essay')[n]
     if(el){el.open=true;el.scrollIntoView({block:'start'});navigation.record('essay/'+n)}
   }else go(kind==='page'&&valid(n,9)?n:0)
 }
 navigation.start(open)

 addEventListener('pageshow',e=>{if(e.persisted)remember(path())})
})()
