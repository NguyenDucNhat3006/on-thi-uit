const bank=[
 ["1","Theo quan điểm quản trị, mục tiêu cốt lõi của CRM là gì?","Xây dựng quan hệ sinh lợi bằng cách tạo giá trị cho khách hàng","Tối đa số liên hệ thu thập được từ mọi kênh","Tăng số giao dịch ngắn hạn bằng giảm giá đồng loạt","Đồng nhất quy trình nội bộ ở mọi phân khúc","CRM dùng hiểu biết về khách để tạo giá trị cho cả hai bên qua thời gian. Số liên hệ chỉ là đầu vào."],
 ["1","Trình tự nào đúng với mô hình IDIC?","Nhận diện → Phân biệt → Tương tác → Cá nhân hóa","Nhận diện → Tương tác → Phân biệt → Cá nhân hóa","Phân biệt → Nhận diện → Cá nhân hóa → Tương tác","Tương tác → Cá nhân hóa → Nhận diện → Phân biệt","Identify, Differentiate, Interact, Customize. Cần biết khách là ai và khác nhau thế nào để điều chỉnh đề xuất."],
 ["2","Trong mô hình ABI, khách tin rằng kỹ thuật viên đủ chuyên môn sửa máy. Đây là thành phần nào?","Năng lực","Thiện chí","Chính trực","Cam kết cảm xúc","Ability liên quan khả năng thực hiện. Thiện chí xét động cơ, chính trực xét độ tin cậy của lời hứa."],
 ["2","Khách mua lặp lại vì khu vực chỉ có một cửa hàng. Kết luận nào chặt chẽ nhất?","Có hành vi mua lặp lại, chưa rõ mức yêu thích","Khách đã có cam kết cảm xúc cao","Khách chắc chắn sẽ giới thiệu cửa hàng","Khách đánh giá chất lượng vượt kỳ vọng","Trung thành hành vi có thể do thiếu lựa chọn. Muốn kết luận về thái độ phải đo thêm sự ưu thích."],
 ["2","Trong 100 người chấm khả năng giới thiệu, 56 người cho 9–10, 24 người cho 7–8, còn lại cho 0–6. NPS bằng bao nhiêu?","36","32","56","80","Có 20 người phản đối. NPS = 56% − 20% = 36 điểm. Nhóm trung lập vẫn nằm trong mẫu số."],
 ["3","Cách chia nào mô tả ba nhiệm vụ chính khi quản trị vòng đời khách hàng?","Thu hút → Giữ chân → Phát triển","Nhận biết → Cân nhắc → Mua lần đầu","Tiếp cận → Chào giá → Chốt đơn","Phân nhóm → Định vị → Truyền thông","Vòng đời quan hệ còn tiếp tục sau lần mua đầu. Doanh nghiệp cần duy trì quan hệ và gia tăng giá trị."],
 ["3","Mai từng mua máy lọc nước hãng A. Nay cô mua máy lọc nước của B và đây là giao dịch đầu tiên của cô với B. Với B, Mai thuộc nhóm nào?","Mới với doanh nghiệp, cũ với ngành hàng","Mới với ngành hàng, cũ với doanh nghiệp","Mới với cả doanh nghiệp và ngành hàng","Cũ với cả hai","Mai đã sử dụng loại sản phẩm này. Yếu tố mới là nhà cung cấp B."],
 ["3","Mô hình chuyển đổi của Hofmeyr chủ yếu giúp đánh giá điều gì?","Mức cam kết và khả năng đổi nhà cung cấp","Thời gian trung bình xử lý một đơn hàng","Giá trị hiện tại của toàn bộ dòng tiền","Số lượt hiển thị trên mỗi khách tiềm năng","Cam kết yếu gợi ý khả năng rời đi. Với người chưa là khách, mô hình xem xét mức sẵn sàng chuyển sang."],
 ["3","Bộ ba quyết định nào trực tiếp hình thành kế hoạch thu hút khách hàng?","Nhắm ai, tiếp cận bằng cách nào, đề xuất gì","Bán gì, thu tiền lúc nào, ghi nhận doanh thu ở đâu","Giữ ai, kết thúc với ai, bán chéo gì","Lưu gì, lưu bao lâu, ai quản trị dữ liệu","Xác định đúng đối tượng, kênh giao tiếp và đề xuất giá trị giúp phối hợp hoạt động tìm khách."],
 ["3","Chi 24 triệu đồng để thu hút 120 khách mua lần đầu từ 600 liên hệ. CAC bình quân là bao nhiêu?","200.000 đồng","40.000 đồng","120.000 đồng","160.000 đồng","CAC = tổng chi phí thu hút / số khách mới = 24.000.000 / 120. Chia cho 600 sẽ ra chi phí mỗi liên hệ."],
 ["4","Cửa hàng có 500 khách đầu kỳ và 530 khách cuối kỳ, trong đó 80 người mới. Tỷ lệ giữ chân thô là bao nhiêu?","90%","106%","84,9%","94%","Cuối kỳ còn 530 − 80 = 450 khách cũ. Lấy 450 chia cho 500 được 90%."],
 ["4","Đâu là biện pháp giữ chân tích cực?","Chủ động theo dõi trải nghiệm sau sửa chữa","Tăng phí tất toán trước hạn","Buộc khách mua gói dài hơn để được hủy","Đặt thêm bước phê duyệt khi chuyển nhà cung cấp","Theo dõi sau sửa giúp giải quyết vấn đề và tạo lý do tự nguyện quay lại. Các biện pháp kia tăng rào cản rời đi."],
 ["4","Khách đã chọn điện thoại. Tư vấn viên gợi ý thêm ốp lưng tương thích. Đây là gì?","Bán chéo","Bán nâng cấp","Thu hồi khách đã mất","Tách gói dịch vụ","Bán chéo bổ sung sản phẩm liên quan. Bán nâng cấp sẽ gợi ý một phiên bản điện thoại cao hơn."],
 ["4","Khách chuyển từ gói lưu trữ 50 GB sang gói 200 GB giá cao hơn sau tư vấn. Kỹ thuật nào được áp dụng?","Up-selling","Cross-selling","Prospecting","Win-back","Khách thay gói cũ bằng phiên bản cao hơn của cùng dịch vụ, tức bán nâng cấp."],
 ["4","Khi nguồn lực giữ chân hạn chế, nên ưu tiên dựa trên tiêu chí nào?","Giá trị tương lai và vai trò chiến lược của quan hệ","Tổng số lần khách liên hệ trong quá khứ","Thời gian khách đã có tên trên hệ thống","Doanh số của đơn hàng đầu tiên","Giá trị dài hạn gồm đóng góp kinh tế và tác động như giới thiệu khách hoặc mở thị trường mới."],
 ["5","Khách nhận lợi ích quy đổi 900 nghìn đồng, trả giá 650 nghìn và tốn thời gian quy đổi 100 nghìn. Giá trị cảm nhận ròng là bao nhiêu?","150 nghìn","250 nghìn","350 nghìn","750 nghìn","Theo cách tiếp cận lợi ích trừ chi phí, cần trừ cả thời gian. 900 − 650 − 100 = 150."],
 ["5","Sau một tháng dùng phần mềm, cửa hàng thấy thời gian kiểm kho giảm một nửa. Đây là ví dụ về gì?","Giá trị khi sử dụng","Giá trị khi trao đổi","Chi phí chuyển đổi","Giá trị thanh lý","Value-in-use hình thành trong quá trình sử dụng để đạt mục tiêu, ở đây là kiểm kho nhanh hơn."],
 ["6","Mục tiêu của quản trị danh mục khách hàng (CPM) là gì?","Cân đối lợi ích và rủi ro dài hạn của tập khách hàng","Đưa mọi khách hàng về cùng mức chi phí chăm sóc","Tối đa số phân khúc có thể tạo từ dữ liệu","Ưu tiên các tài khoản có giá trị đơn gần nhất cao nhất","CPM xem xét cả danh mục để quyết định đầu tư, duy trì hay thu hẹp từng quan hệ theo mục tiêu và khẩu vị rủi ro."],
 ["6","Đâu là biến phân khúc đặc trưng cho thị trường B2B?","Ngành kinh doanh và quy mô doanh nghiệp","Độ tuổi và lối sống cá nhân","Giai đoạn trong chu kỳ gia đình","Sở thích giải trí của người tiêu dùng","B2B thường phân loại tổ chức theo ngành, quy mô, địa bàn và cách thức mua."],
 ["7","Hoạt động nào điển hình cho tự động hóa marketing (MA)?","Gửi chuỗi thư chào mừng theo hành vi đăng ký","Phân ca kỹ thuật viên sửa chữa tại nhà","Lập báo giá theo cấu hình thiết bị","Phê duyệt chi phí đi lại của nhân viên bán hàng","MA dùng quy tắc hoặc thuật toán để thực thi hoạt động tiếp thị theo dữ liệu và sự kiện."],
 ["7","Một chiến dịch sinh nhật chọn đúng ngày nhưng gửi cùng mã hết hạn cho 8.000 người. Rủi ro trực tiếp nào của MA thể hiện rõ nhất?","Sai sót về ưu đãi bị nhân rộng, ảnh hưởng thương hiệu","Tỷ lệ dự báo doanh số giảm do thiếu cơ hội","Hệ thống không thể phân nhóm theo nhân khẩu học","Giá vốn sản phẩm tăng theo quy mô chiến dịch","Tự động hóa khuếch đại cả lỗi. Cần thử mã, kiểm tra thời hạn và gửi thử trước khi mở rộng."],
 ["8","Trong tự động hóa lực lượng bán hàng (SFA), cơ hội bán hàng khác một liên hệ ban đầu ở điểm nào?","Đã xác định một khả năng giao dịch cụ thể cần theo đuổi","Đã chốt doanh thu và thu đủ tiền","Đã phát sinh yêu cầu bảo hành","Đã trở thành khách hàng trung thành","Lead là đầu mối ban đầu. Opportunity gắn với nhu cầu và giao dịch tiềm năng đã được đánh giá."],
 ["8","CPQ hỗ trợ chuỗi công việc nào?","Cấu hình sản phẩm, định giá, lập báo giá","Chấm điểm, phân tuyến, xử lý khiếu nại","Thu thập, phân tích, làm sạch dữ liệu","Lập chiến dịch, phân khúc, đo phản hồi","CPQ viết tắt của Configure, Price, Quote. Công cụ đặc biệt hữu ích khi sản phẩm có nhiều tùy chọn phụ thuộc nhau."],
 ["9","Theo Grönroos, việc máy được sửa đúng lỗi phản ánh thành phần nào của chất lượng dịch vụ?","Chất lượng kỹ thuật","Chất lượng chức năng","Hình ảnh nhà cung cấp","Chi phí cảm xúc","Kỹ thuật trả lời khách nhận được kết quả gì. Chức năng mô tả cách dịch vụ được thực hiện."],
 ["9","Một hệ thống tự tạo phiếu hỗ trợ từ email và phân cho nhóm phù hợp thuộc mảng nào?","Tự động hóa dịch vụ (SA)","Tự động hóa marketing (MA)","Tự động hóa bán hàng (SFA)","Quản trị danh mục khách hàng (CPM)","Đối tượng xử lý là yêu cầu hỗ trợ. SA quản lý phiếu, hàng đợi và điều phối phục vụ."],
 ["10","Muốn tự tìm các nhóm có hành vi giống nhau khi chưa có nhãn nhóm, nên dùng kỹ thuật nào?","Phân cụm","Hồi quy tuyến tính dự báo doanh thu","Phân loại có giám sát","Dự báo chuỗi thời gian","Phân cụm tìm cấu trúc tự nhiên trong dữ liệu. Phân loại có giám sát cần nhãn mục tiêu để huấn luyện."],
 ["10","Từ doanh thu toàn quốc, nhà quản trị mở chi tiết từng vùng rồi từng cửa hàng. Thao tác OLAP này là gì?","Drill-down","Roll-up","De-duplication","Merge-purge","Drill-down đi từ tổng hợp xuống chi tiết. Roll-up đi theo chiều ngược lại."],
 ["11","Trước khi thiết kế cơ sở dữ liệu CRM, câu hỏi nào cần trả lời đầu tiên?","Dữ liệu sẽ phục vụ quyết định và nghiệp vụ nào?","Phải mua thêm bao nhiêu ổ lưu trữ?","Sẽ nhập danh sách nào trước?","Dùng màu gì để hiển thị hồ sơ?","Chức năng và mục tiêu kinh doanh quyết định yêu cầu thông tin, nguồn và công nghệ cần thiết."],
 ["11","Một khách có hai hồ sơ do nhập số điện thoại theo hai định dạng. Nên làm gì?","Chuẩn hóa số, đối chiếu thêm định danh rồi hợp nhất","Giữ hai hồ sơ và cộng số khách ở cả hai kênh","Xóa hồ sơ cũ cùng lịch sử giao dịch","Đổi tên một hồ sơ để tránh trùng tên","Cần kiểm tra có đúng cùng một người rồi mới gộp và bảo toàn lịch sử, tránh cả đếm trùng lẫn gộp nhầm."],
 ["12","Một bản luận chứng đầu tư CRM (business case) cần làm rõ điều gì?","Lợi ích kỳ vọng, chi phí, rủi ro và cách đo kết quả","Danh mục màn hình và tên từng trường dữ liệu","Lịch trực của phòng hỗ trợ trong tuần đầu","Số lượng tính năng của phần mềm đứng đầu thị trường","Luận chứng kết nối mục tiêu đầu tư với thay đổi có thể đo và nguồn lực cần bỏ ra để ra quyết định."],
 ["13","Theo quy trình triển khai CRM năm giai đoạn, việc nào diễn ra trước bước xây dựng nền tảng dự án?","Phát triển chiến lược CRM","Chạy thử nguyên mẫu","Chọn nhà tích hợp","Đánh giá hiệu quả sau vận hành","Trước khi tổ chức đội dự án, cần thống nhất tầm nhìn, ưu tiên, mục tiêu và luận chứng kinh doanh."],
 ["13","Công ty thuê ứng dụng CRM do nhà cung cấp vận hành và truy cập qua trình duyệt. Đây là mô hình nào?","SaaS","Tự vận hành tại chỗ","Mua riêng máy chủ vật lý","Chỉ thuê hạ tầng IaaS","SaaS cung cấp ứng dụng như dịch vụ. Với IaaS, khách thuê hạ tầng và còn phải lo lớp ứng dụng."],
 ["14","Cảm biến báo máy sắp cần bảo trì và CRM tự tạo lịch liên hệ. Công nghệ nào thu tín hiệu từ thiết bị?","Internet vạn vật (IoT)","Phân cụm khách hàng","Xử lý phân tích trực tuyến","Quản trị tài khoản trọng yếu","IoT nối thiết bị vật lý với hệ thống dữ liệu để sự kiện sử dụng có thể kích hoạt chăm sóc chủ động."],
 ["15","Mục đích chính của quản trị quan hệ nhà cung cấp (SRM) là gì?","Quản lý hợp tác để nâng giá trị và kiểm soát rủi ro nguồn cung","Tối đa hóa số nhà cung cấp trong mỗi đơn hàng","Giảm đơn giá bất kể chi phí lỗi và giao trễ","Thiết kế chương trình tích điểm cho người tiêu dùng","SRM chú ý chất lượng, tổng chi phí, tính liên tục của nguồn hàng và cơ hội cải tiến chung."],
 ["15","Nhà cung cấp giao đúng hạn và đủ số lượng trong 92 trên 100 đơn. OTIF bằng bao nhiêu?","92%","8%","46%","Không đủ dữ kiện vì thiếu đơn giá","On Time In Full yêu cầu đồng thời đúng hạn và đủ hàng. Lấy 92 chia 100, không cần thông tin giá."],
 ["1","Ban giám đốc đổi cơ chế thưởng để cả bán hàng và hỗ trợ cùng chịu trách nhiệm giữ khách sinh lợi. Đây là quyết định CRM nào?","Chiến lược","Tác nghiệp","Phân tích","Quản lý phiếu hỗ trợ","Thay đổi văn hóa và định hướng toàn doanh nghiệp là CRM chiến lược."],
 ["1","Phòng phân tích tính xác suất mua lần đầu, rồi phần mềm tự gửi ưu đãi. Hai hoạt động lần lượt thuộc CRM nào?","Phân tích và tác nghiệp","Tác nghiệp và chiến lược","Chiến lược và phân tích","Tác nghiệp và phân tích","Dự báo tạo hiểu biết từ dữ liệu. Gửi thông điệp theo quy tắc là thực thi quy trình."],
 ["2","Hai doanh nghiệp đặt một lô thử nhỏ để kiểm tra năng lực trước khi ký dài hạn. Quan hệ đang ở giai đoạn nào?","Thăm dò","Nhận biết","Mở rộng","Cam kết","Exploration bao gồm kiểm chứng, thử mua và đánh giá khả năng đáp ứng."],
 ["2","Khách hàng chi 3 triệu tại A trên tổng 12 triệu mua cùng ngành hàng. Share of wallet của A với khách này là bao nhiêu?","25%","75%","4%","Không tính được nếu thiếu doanh số toàn thị trường","Tỷ trọng ví tiền đo phần chi tiêu của một khách mà A giành được. Thị phần mới cần tổng thị trường."],
 ["2","Nhà cung cấp chủ động khuyến nghị gói rẻ hơn vì gói đắt không giúp ích cho khách. Yếu tố niềm tin nào nổi bật?","Thiện chí","Năng lực","Cam kết tính toán","Chi phí chìm","Benevolence phản ánh động cơ quan tâm đến lợi ích của đối tác dù có thể giảm lợi ích riêng trước mắt."],
 ["3","Một chiến dịch có 60.000 lượt hiển thị tới 15.000 người khác nhau. Tần suất trung bình là bao nhiêu?","4 lần","15.000 lần","0,25 lần","45.000 lần","Frequency = impressions / reach = 60.000 / 15.000. Reach đếm người duy nhất."],
 ["3","Theo Conversion Model, nhóm khách hiện tại nào ít có khả năng chuyển đi nhất trong tương lai gần?","Entrenched","Average","Shallow","Convertible","Entrenched có cam kết bền vững nhất. Average ít đổi trong ngắn hạn nhưng có thể đổi trong trung hạn."],
 ["3","Khách của đối thủ thích đề xuất của ta hơn và sẵn sàng đổi nhưng chưa thực hiện. Theo Hofmeyr, họ thuộc nhóm nào?","Available","Ambivalent","Weakly unavailable","Strongly unavailable","Available đã nghiêng về lựa chọn mới. Ambivalent vẫn đánh giá hai lựa chọn ngang nhau."],
 ["3","Quán phát từng ly nhỏ miễn phí để người đi đường nếm vị trà mới. Công cụ nào được dùng?","Sampling","Rebate","Coupon","Bonus pack","Sampling cung cấp một lượng mẫu. Bonus pack tăng lượng hàng trong gói mua với cùng giá."],
 ["3","Có 2.000 lượt truy cập, 200 người đăng ký và 40 người đăng ký mua lần đầu. Tỷ lệ từ đăng ký sang mua là bao nhiêu?","20%","2%","10%","25%","Dùng mẫu số tại bước đầu được hỏi. 40/200 = 20%, còn 40/2.000 là tỷ lệ toàn phễu."],
 ["4","Đâu là dấu hiệu cảnh báo sớm phù hợp nhất về nguy cơ rời bỏ ứng dụng thuê bao?","Số ngày sử dụng giảm liên tục so với thói quen trước đây","Đã hoàn tất thủ tục hủy gói","Đã chuyển toàn bộ dữ liệu sang đối thủ và đóng tài khoản","Hợp đồng đã hết và quá hạn gia hạn một năm","Chỉ báo dẫn dắt xuất hiện trước kết quả, cho phép can thiệp khi khách còn sử dụng."],
 ["4","Giữ được 70 trong 100 khách cũ. Nhóm 70 khách này tạo 450 triệu kỳ này. Cả 100 khách tạo 500 triệu kỳ gốc. Tỷ lệ giữ chân theo doanh thu là bao nhiêu?","90%","70%","111,1%","63%","Doanh thu của 70 khách giữ được chia cho doanh thu nhóm gốc = 450/500. Tỷ lệ 70% là theo đầu người."],
 ["4","Doanh nghiệp tặng điểm đổi quà theo tổng số tiền khách đã mua. Đây là công cụ nào?","Chương trình khách hàng thân thiết","Quảng cáo so sánh","Phát mẫu đại trà","Ràng buộc hợp đồng","Lợi ích được tích lũy theo sự ủng hộ qua các kỳ mua, đặc trưng của loyalty programme."],
 ["4","Khách dùng cả ứng dụng và cửa hàng. Hệ thống báo mất khách tại quầy dù người ấy vẫn mua trên ứng dụng. Nguyên nhân gần nhất là gì?","Dữ liệu bị chia cắt theo kênh","Dữ liệu bị chia cắt theo dòng sản phẩm","Tỷ lệ bán chéo cao","Phân nhóm theo lợi nhuận","Cần đối chiếu định danh trên các kênh để phân biệt đổi kênh với rời doanh nghiệp."],
 ["4","Hành động nào giúp phát triển giá trị khách hàng mà doanh thu có thể vẫn giữ nguyên?","Cho khách tự tra cứu đơn để giảm chi phí phục vụ","Mua thêm danh sách khách tiềm năng","Tăng tần suất quảng cáo tới người chưa mua","Phát mẫu ở một thị trường hoàn toàn mới","Giảm chi phí phục vụ trong khi duy trì trải nghiệm làm tăng đóng góp ròng từ khách hiện hữu."],
 ["5","Hành khách chọn chuyến bay thẳng vì tránh được sáu giờ chờ. Thành phần chi phí nào giảm rõ nhất?","Thời gian","Giá vé danh nghĩa","Chi phí thanh lý","Chi phí học cách dùng","Thời gian chờ là phần hy sinh phi tiền tệ trong giá trị cảm nhận."],
 ["5","Khách mua đồng hồ vì muốn được nhóm đồng nghiệp công nhận. Lợi ích nào chi phối?","Xã hội","Chức năng","Tri thức","Có điều kiện","Lợi ích xã hội đến từ hình ảnh và sự ghi nhận trong nhóm tham chiếu."],
 ["6","Quản lý chia nhóm dựa vào kinh nghiệm cá nhân trước khi có bộ dữ liệu. Đây là phân khúc theo cách nào?","Trực giác","Phân cụm thống kê","Hồi quy có giám sát","Phân tích RFM định lượng","Phân khúc trực giác dựa vào nhận định của người ra quyết định và cần được kiểm chứng."],
 ["6","Ma trận xếp khách theo lợi nhuận hiện tại và tiềm năng tăng trưởng là mô hình mấy biến?","Hai","Một","Ba","Bốn","Đếm số chiều đánh giá, mỗi trục là một biến. Số ô của ma trận có thể lớn hơn hai."],
 ["7","Khách thêm hàng vào giỏ nhưng chưa mua sau 24 giờ. Điều kiện nào nên kiểm tra lại ngay trước khi gửi thư nhắc?","Giỏ còn hàng chưa mua và khách vẫn đồng ý nhận thư","Khách có mở thư trong chiến dịch năm trước","Tổng số sản phẩm của toàn cửa hàng","Doanh thu tháng trước của nhóm bán hàng","Kiểm tra lại trạng thái thực tế để tránh nhắc sau khi đã mua hoặc đã từ chối liên hệ."],
 ["7","Một nhóm ngẫu nhiên nhận email, nhóm đối chứng tương đương không nhận. Tỷ lệ mua lần lượt 8% và 5%. Mức tăng tuyệt đối là bao nhiêu?","3 điểm phần trăm","60 điểm phần trăm","13 điểm phần trăm","1,6 điểm phần trăm","8% − 5% = 3 điểm phần trăm. Mức tăng tương đối so với 5% mới là 60%."],
 ["8","Một đội có 30 cơ hội thắng, 20 thua và 50 còn mở. Tỷ lệ thắng trên cơ hội đã đóng là bao nhiêu?","60%","30%","50%","40%","Win rate trên cơ hội đóng = 30/(30 + 20). Chưa tính những cơ hội còn mở."],
 ["8","Công cụ SFA nào xử lý việc hai nhân viên cùng gọi một đầu mối do chưa có người phụ trách?","Quy tắc phân bổ lead và ghi nhận người sở hữu","Kho mẫu hợp đồng","Danh mục sản phẩm","Dự báo theo mùa","Quy tắc giao lead kết hợp kiểm tra trùng và lịch sử hoạt động giúp tránh chồng chéo."],
 ["9","Khách hỏi về tương thích sản phẩm trước khi đặt. Việc hỗ trợ này có phải dịch vụ khách hàng không?","Có, dịch vụ xuất hiện cả trước, trong và sau mua","Không, chỉ bảo hành mới là dịch vụ","Không, phải có hóa đơn mới tính","Chỉ khi khách mua thêm gói trả phí","Dịch vụ hỗ trợ khách đạt mục tiêu xuyên suốt hành trình, kể cả tư vấn trước giao dịch."],
 ["9","Trong 160 yêu cầu, 120 yêu cầu được giải quyết ngay trong lần liên hệ đầu. FCR bằng bao nhiêu?","75%","25%","40%","133,3%","First Contact Resolution = số yêu cầu xử lý xong lần đầu / tổng yêu cầu = 120/160."],
 ["10","Thuộc tính nào là dữ liệu định danh (nominal)?","Kênh tiếp cận như web, cửa hàng, điện thoại","Mức hài lòng từ rất thấp đến rất cao","Số lần mua tháng này","Thời gian chờ tính bằng phút","Các kênh là nhãn phân biệt không có trật tự tự nhiên. Mức hài lòng có thứ bậc."],
 ["10","Biết trước nhãn đã mua hoặc chưa mua của các lead cũ. Muốn ước tính xác suất mua của lead mới nên chọn gì?","Hồi quy logistic","Phân cụm K-means","Tổng hợp OLAP theo vùng","Đếm số giá trị bị thiếu","Mục tiêu nhị phân có nhãn phù hợp mô hình phân loại như hồi quy logistic."],
 ["11","Trong STARTS, dữ liệu hợp lệ nhưng tới sau lúc nhân viên cần quyết định vi phạm thuộc tính nào?","Timely","Accurate","Relevant","Secure","Timely đòi hỏi dữ liệu sẵn có đúng thời điểm cần dùng, dù dữ liệu đến muộn có thể vẫn chính xác."],
 ["11","Nguồn nào là dữ liệu bên ngoài của một cửa hàng?","Báo cáo thị trường do hiệp hội ngành cung cấp","Hóa đơn từ máy tính tiền của cửa hàng","Nhật ký chat của đội hỗ trợ","Lịch hẹn của nhân viên bán hàng","Nguồn ngoài hình thành ngoài nghiệp vụ nội bộ. Cần đối chiếu phạm vi và chất lượng trước khi dùng."],
 ["12","Mỗi vùng Bắc, Trung, Nam có đội bán và hỗ trợ riêng theo địa bàn. Cấu trúc tổ chức nào nổi bật?","Địa lý","Chức năng thuần túy","Thương hiệu","Tài khoản trọng yếu","Trục tổ chức chính ở đây là lãnh thổ phụ trách."],
 ["13","Nhóm dự án đã xác định nhu cầu và muốn mời đối tác gửi đề xuất giải pháp kèm chi phí. Tài liệu phù hợp là gì?","RFP","NPS","RFM","Biên bản nghiệm thu","Request for Proposal mô tả yêu cầu để so sánh đề xuất đối tác trong giai đoạn đặc tả và lựa chọn."],
 ["13","Cặp ví dụ nào phù hợp khi cân nhắc giải pháp CRM mã nguồn mở?","SuiteCRM và Odoo Community","Salesforce Sales Cloud và HubSpot CRM","HubSpot CRM và Salesforce Service Cloud","Salesforce Sales Cloud và Odoo Enterprise","SuiteCRM và bản Community của Odoo là ví dụ mã nguồn mở. Cần phân biệt phiên bản và cách vận hành."],
 ["14","Khách từ chối nhận quảng cáo qua email nhưng vẫn cần xác nhận đơn. Quy tắc nào phù hợp nhất?","Tách mục đích gửi và loại khách khỏi email quảng cáo","Chặn cả xác nhận đơn cần thiết","Gộp quảng cáo vào thư xác nhận để gửi tiếp","Tạo hồ sơ mới không có trạng thái từ chối","Quản trị tùy chọn theo mục đích và kênh giúp tôn trọng lựa chọn mà vẫn thực hiện giao dịch."],
 ["15","Khi so sánh nhà cung cấp, chi phí nào thường bị bỏ sót nếu chỉ nhìn đơn giá mua?","Kiểm tra, làm lại và xử lý hàng lỗi","Giá ghi trên báo giá","Chiết khấu trừ ngay trên hóa đơn","Đơn giá sau thương lượng","Tổng chi phí sở hữu tính cả hệ quả chất lượng trong quá trình sử dụng."],
 ["15","Nhà cung cấp đạt 80 điểm chất lượng và 90 điểm giao hàng. Trọng số lần lượt 60% và 40%. Điểm tổng là bao nhiêu?","84","85","86","82","Tổng có trọng số = 80 × 0,6 + 90 × 0,4 = 84. Không dùng trung bình cộng khi trọng số khác nhau."],
 ["1","Hoạt động nào thuộc bước Differentiate trong IDIC?","Xếp khách theo nhu cầu và giá trị tiềm năng","Cấp mã định danh cho từng khách","Phỏng vấn để hiểu kỳ vọng mới","Thay đổi gói chào bán cho từng khách","Phân biệt tạo các nhóm có giá trị hoặc nhu cầu khác nhau. Điều chỉnh gói là Customize."],
 ["1","Nhận định nào là ngộ nhận về CRM?","Có chương trình tích điểm là đã hoàn thành CRM","Dữ liệu dịch vụ có thể định hướng chiến lược","Lãnh đạo ảnh hưởng đến văn hóa hướng khách hàng","Tác nghiệp cần phối hợp nhiều bộ phận","Tích điểm chỉ là một công cụ giữ chân. CRM còn bao gồm chiến lược, quy trình, con người và dữ liệu."],
 ["2","Doanh nghiệp giữ nhà cung cấp chủ yếu vì thay hệ thống sẽ tốn sáu tháng đào tạo lại. Đây là gì?","Cam kết tính toán","Cam kết cảm xúc","Thiện chí","Gắn bó dựa trên giá trị chung","Cam kết tính toán xuất phát từ đánh đổi kinh tế, chẳng hạn chi phí chuyển đổi cao."],
 ["2","Theo Kano, khách rất bất mãn khi ứng dụng mất đơn nhưng thấy bình thường khi đơn được lưu chính xác. Lưu đúng đơn thuộc loại nào?","Yêu cầu cơ bản","Yếu tố gây thích thú","Yếu tố tỷ lệ thuận","Yếu tố thờ ơ","Thuộc tính cơ bản được mặc định phải có. Đáp ứng nó chủ yếu ngăn bất mãn."],
 ["2","Trong RFM, khách A mua gần nhất cách đây 3 ngày, khách B là 30 ngày. Nếu các yếu tố khác bằng nhau, ai mua gần đây hơn?","A, vì số ngày từ lần mua cuối nhỏ hơn","B, vì số ngày từ lần mua cuối lớn hơn","Cả hai vì tần suất bằng nhau","Phải biết giá trị hóa đơn mới so được","Recency thô là thời gian đã trôi qua. Điểm R có thể được mã hóa ngược để điểm cao biểu thị mua gần."],
 ["3","Đâu là ví dụ khách mới với ngành hàng nhưng đã quen doanh nghiệp?","Khách cũ của siêu thị lần đầu trong đời mua máy rửa bát tại đó","Người đang dùng máy rửa bát đổi sang siêu thị mới","Khách cũ mua lại đúng loại nước giặt tháng trước","Người chưa từng ghé siêu thị đến lần đầu mua loại sữa vẫn dùng","Cần tách lịch sử với doanh nghiệp khỏi kinh nghiệm sử dụng loại sản phẩm."],
 ["3","Khách hiện tại thuộc nhóm nào có nguy cơ chuyển nhà cung cấp cao nhất trong Conversion Model?","Convertible","Shallow","Average","Entrenched","Convertible có cam kết thấp nhất trong bốn nhóm khách hiện tại. Shallow cũng yếu nhưng ít cực đoan hơn."],
 ["3","Một người bạn tự kể trải nghiệm tốt và người nghe tin rằng bạn không được trả phí. Hình thức này là gì?","Truyền miệng (WOM)","Quảng cáo trả phí","Tiếp thị qua điện thoại","Đặt sản phẩm trong phim","WOM là trao đổi giữa người với người, trong đó nguồn được cảm nhận là độc lập với ảnh hưởng thương mại."],
 ["3","Đâu là ví dụ về rebate?","Khách gửi hóa đơn sau mua để được hoàn lại 50.000 đồng","Giảm giá trực tiếp trên kệ trước khi mua","Phát gói dùng thử cho khách qua đường","Thêm 20% dung tích với giá cũ","Rebate hoàn lại một phần tiền sau khi mua theo điều kiện. Coupon thường được dùng lúc mua."],
 ["3","Kênh A có CAC 100 nghìn và giá trị đóng góp trước CAC 300 nghìn mỗi khách. B lần lượt là 180 và 450 nghìn. Nếu chỉ xét đóng góp ròng mỗi khách, chọn kênh nào?","B, cao hơn 70 nghìn","A, cao hơn 80 nghìn","B, cao hơn 150 nghìn","A, cao hơn 20 nghìn","A còn 200, B còn 270 nghìn. So sánh cả giá trị và chi phí thay vì nhìn riêng CAC."],
 ["4","Từ 800 khách đầu kỳ, 120 người rời đi và có thêm 200 người mới. Tỷ lệ rời bỏ của nhóm đầu kỳ là bao nhiêu?","15%","10%","13,64%","25%","Churn của nhóm đầu kỳ = 120/800. Khách mới không bù vào số người đã rời nhóm gốc."],
 ["4","Khách giữ lại tạo lãi 180 triệu kỳ này, toàn nhóm gốc lãi 150 triệu kỳ trước. Tỷ lệ giữ chân điều chỉnh lợi nhuận là bao nhiêu?","120%","83,3%","20%","100% vì chỉ số có trần","180/150 = 120%. Khách còn lại có thể đóng góp nhiều hơn cả nhóm kỳ gốc nên tỷ lệ này có thể vượt 100%."],
 ["4","Một hãng buộc khách trả phí chấm dứt hợp đồng rất lớn. Cơ chế giữ chân chủ yếu là gì?","Tăng chi phí chuyển đổi","Tăng lợi ích xã hội","Tạo trải nghiệm vượt kỳ vọng","Gia tăng thiện chí","Rào cản tài chính có thể giữ hành vi mua mà không nâng sự gắn bó tự nguyện."],
 ["4","Một khách lỗ liên tục do cần nhiều lần hỗ trợ tại chỗ. Bước hợp lý trước khi kết thúc quan hệ là gì?","Đánh giá giá trị tương lai và thử tách gói hỗ trợ nâng cao","Chấm dứt ngay khi nhận thêm một khiếu nại","Tặng thêm lượt hỗ trợ tại chỗ vô điều kiện","Xếp khách vào nhóm sinh lợi theo doanh số","Tìm nguyên nhân lỗ và thử điều chỉnh cấu trúc phục vụ. Cần xét nghĩa vụ hiện tại và tác động lâu dài."],
 ["4","Doanh nghiệp giữ khách dù biên lợi nhuận trực tiếp thấp vì khách có thể giới thiệu công ty vào một mạng lưới mới. Đây là vai trò nào?","Người mở cửa (door opener)","Khách có sản lượng lớn","Khách có chi phí thấp nhất","Khách mua theo thời vụ","Door opener giúp tiếp cận bên mua hoặc thị trường mà trước đó công ty khó tiếp cận."],
 ["5","Khách trân trọng một nền tảng vì nó giúp hoàn thành khóa học đúng hạn. Cách nhìn giá trị nào thể hiện rõ nhất?","Đạt được mục tiêu","Tối thiểu hóa giá niêm yết","Gia tăng chi phí chuyển đổi","Định giá theo đối thủ","Theo góc nhìn mục tiêu, giá trị phụ thuộc mức độ giải pháp giúp khách đạt kết quả mong muốn."],
 ["5","Doanh nghiệp điều chỉnh sản phẩm và quy trình riêng cho từng khách trọng yếu. Định hướng giá trị nào nổi bật?","Thấu hiểu và gần gũi khách hàng","Dẫn đầu sản phẩm","Vận hành xuất sắc theo chuẩn chung","Phân phối đại trà","Customer intimacy dựa trên hiểu sâu và thích ứng với từng khách, khác với ưu tiên đổi mới hay tối ưu quy trình chuẩn."],
 ["6","Một khách chiếm 65% doanh thu toàn công ty. Rủi ro nổi bật nhất ở cấp danh mục là gì?","Tập trung quá lớn vào một quan hệ","Tần suất mua của mọi khách quá thấp","Chi phí thu hút luôn vượt CLV","Thiếu sản phẩm bán chéo","Nếu tài khoản này rời đi, phần lớn nguồn thu bị ảnh hưởng. Đa dạng hóa giúp giảm phụ thuộc."],
 ["6","Phân khúc tốt theo góc độ phản ứng với đề xuất cần đặc điểm nào?","Trong nhóm tương đồng, giữa các nhóm có khác biệt","Trong nhóm khác biệt, giữa các nhóm giống nhau","Mọi nhóm phải bằng nhau về số khách","Mỗi nhóm phải có cùng tổng doanh thu","Phản ứng tương đồng trong nhóm giúp dùng chung cách phục vụ, khác biệt giữa nhóm cho phép điều chỉnh đề xuất."],
 ["7","Đâu là chiến dịch kích hoạt theo sự kiện thay vì lịch đại trà?","Gửi hướng dẫn ngay sau lần kích hoạt thiết bị đầu tiên","Gửi bản tin toàn bộ tệp mỗi thứ hai","Đăng bài cố định vào ngày đầu tháng","Phát cùng quảng cáo TV lúc 19 giờ","Tín hiệu từ hành vi của từng khách quyết định thời điểm chạy chiến dịch."],
 ["7","Muốn tránh khách nhận quá nhiều thư từ nhiều quy trình MA khác nhau, nên thiết lập gì?","Giới hạn tần suất chung theo khách trên các chiến dịch","Tăng số mẫu thiết kế cho từng chiến dịch","Tách mỗi chiến dịch thành một cơ sở dữ liệu","Tăng điểm mọi lead từng mở thư","Frequency cap ở cấp khách giúp kiểm soát tổng số lần liên hệ, kể cả khi nhiều luồng chạy đồng thời."],
 ["8","Hai cơ hội bán trị giá 100 và 200 triệu có xác suất thắng tương ứng 60% và 25%. Giá trị kỳ vọng của pipeline là bao nhiêu?","110 triệu","127,5 triệu","300 triệu","85 triệu","Tính từng cơ hội rồi cộng. 100 × 0,6 + 200 × 0,25 = 110 triệu."],
 ["8","Nhân viên cho rằng SFA giúp chốt đơn tốt hơn nhưng phải nhập quá nhiều trường. Hai cảm nhận tương ứng là gì?","Hữu ích cao, dễ sử dụng thấp","Hữu ích thấp, dễ sử dụng cao","Cả hai đều cao","Cả hai đều thấp","Kết quả công việc tốt hơn phản ánh perceived usefulness. Công sức thao tác phản ánh perceived ease of use."],
 ["9","Máy được sửa đúng lỗi nhưng nhân viên trả lời cộc lốc. Theo Grönroos, nên cải thiện phần nào trước?","Chất lượng chức năng","Chất lượng kỹ thuật","Danh mục linh kiện","Độ chính xác chẩn đoán","Chất lượng chức năng liên quan cách nhân viên cung cấp dịch vụ và tương tác với khách."],
 ["9","Cam kết phản hồi đầu tiên trong 2 giờ. Có 90 phiếu phản hồi đúng hạn trong 100 phiếu thuộc phạm vi. Mức tuân thủ là bao nhiêu?","90%","10%","45%","Không tính được vì thiếu thời gian giải quyết xong","Chỉ tiêu này đo phản hồi đầu tiên. Mốc đóng phiếu là một cam kết khác."],
 ["10","Muốn biết các mặt hàng thường được mua cùng nhau để gợi ý bán chéo, nên phân tích gì?","Luật kết hợp trong giỏ hàng","Xu hướng doanh thu theo năm","Phân bổ thời lượng cuộc gọi","Thời gian trung bình giữa hai đơn","Phân tích kết hợp tìm mẫu đồng xuất hiện của các sản phẩm trong giao dịch."],
 ["10","Dữ liệu nào thường cần phân tích văn bản trước khi xác định nguyên nhân bất mãn?","Nội dung nhận xét tự do","Mã loại khiếu nại đã chuẩn hóa","Ngày tạo phiếu","Điểm đánh giá từ 1 đến 5","Văn bản tự do chưa có trường nguyên nhân có cấu trúc. Có thể mã hóa chủ đề để tổng hợp."],
 ["11","Hồ sơ có đúng định dạng email nhưng địa chỉ thuộc về người khác. Thuộc tính STARTS nào bị vi phạm rõ nhất?","Accurate","Transportable","Shareable","Timely","Đúng cú pháp chưa đảm bảo dữ liệu phản ánh đúng khách hàng."],
 ["11","Một khách có thể đặt nhiều đơn. Thiết kế quan hệ nào phù hợp?","Khóa khách hàng ở bảng khách được tham chiếu từ từng đơn","Mỗi khách chỉ có một trường để lưu mã đơn cuối","Dùng tên khách làm mã duy nhất cho mọi đơn","Ghi đè đơn cũ mỗi khi có đơn mới","Khóa ngoại ở bảng đơn thể hiện quan hệ một-nhiều và bảo toàn lịch sử giao dịch."],
 ["12","Một nhóm liên chức năng được giao phụ trách dài hạn vài khách hàng chiến lược. Đây là cấu trúc gì?","Quản trị khách hàng trọng yếu (KAM)","Tổ chức theo địa lý","Tổ chức thuần theo sản phẩm","Tổ chức thuần theo chức năng","KAM tập trung trách nhiệm điều phối nguồn lực vào một số tài khoản có tầm quan trọng đặc biệt."],
 ["13","Xác lập ban chỉ đạo, kế hoạch quản trị rủi ro và thay đổi thuộc giai đoạn nào?","Xây dựng nền tảng dự án","Đánh giá kết quả","Thiết kế nguyên mẫu","Chọn nhà cung cấp","Giai đoạn hai xác lập quản trị, vai trò và điều kiện để thực thi sau khi đã có chiến lược."],
 ["13","Công ty muốn vận hành CRM trên máy chủ nội bộ và có đội quản trị riêng. Cách triển khai nào sát nhất?","On-premise","SaaS do hãng vận hành","Thuê phần mềm dùng chung trên cloud công cộng","Dịch vụ ứng dụng trọn gói của bên thứ ba trên hạ tầng của họ","On-premise mô tả nơi vận hành. Công ty phải tính nguồn lực cập nhật, sao lưu và bảo trì."],
 ["14","Quy trình chỉ cần mã đơn và email để gửi xác nhận. Thiết kế nào thực hiện tối thiểu hóa dữ liệu?","Chỉ yêu cầu thông tin cần cho xác nhận","Bắt nhập thêm thu nhập và nghề nghiệp","Buộc cung cấp danh bạ điện thoại","Thu vị trí liên tục để dùng cho chiến dịch sau","Giới hạn thu thập theo mục đích đã xác định giúp giảm dữ liệu thừa và rủi ro."],
 ["15","Linh kiện khó thay thế, ảnh hưởng lớn tới hoạt động. Hướng quản trị nhà cung cấp phù hợp nhất là gì?","Lập kế hoạch chung và phương án duy trì nguồn cung","Chọn lại bên bán rẻ nhất sau mỗi đơn","Bỏ theo dõi thời gian giao để giảm chi phí","Chỉ đặt hàng sau khi hết sạch tồn kho","Tác động lớn và rủi ro nguồn cung cao đòi hỏi hợp tác sâu cùng kế hoạch dự phòng."],
 ["15","Nhà cung cấp giao 1.000 chi tiết, kiểm tra toàn bộ phát hiện 25 lỗi. Tỷ lệ chi tiết đạt yêu cầu là bao nhiêu?","97,5%","2,5%","95%","75%","Có 975 chi tiết đạt trên 1.000. 2,5% là tỷ lệ lỗi."],
 ["1","Trong chuỗi giá trị CRM của Buttle, bước nào giúp xác định nên xây quan hệ với những khách nào?","Phân tích danh mục khách hàng","Phát triển mạng lưới đối tác","Phát triển đề xuất giá trị","Quản lý vòng đời khách hàng","Phân tích danh mục định hướng chọn khách chiến lược trước khi tìm cách phục vụ họ."],
 ["1","Trong mô hình năm quy trình của Payne và Frow, việc giữ nhất quán trải nghiệm giữa cửa hàng, web và tổng đài thuộc quy trình nào?","Tích hợp đa kênh","Phát triển chiến lược","Đánh giá hiệu quả","Tạo giá trị","Tích hợp đa kênh phối hợp các điểm tiếp xúc để khách chuyển kênh liền mạch."],
 ["2","Đơn vị nào có phạm vi rộng nhất trong cấu trúc quan hệ với khách hàng?","Quan hệ qua nhiều đợt giao dịch","Một đợt bảo hành","Một tương tác hỏi và đáp","Một hành động gửi yêu cầu","Một quan hệ gồm nhiều episode. Mỗi episode gồm các tương tác có hành động và phản hồi."],
 ["2","Khách dùng thử dịch vụ, kỳ vọng giao trong 24 giờ nhưng nhận sau 48 giờ. Theo mô hình xác nhận kỳ vọng, điều gì xảy ra?","Bất xác nhận âm","Xác nhận đúng kỳ vọng","Bất xác nhận dương","Không thể so vì thiếu giá bán","Hiệu quả thực tế kém hơn kỳ vọng tạo khoảng cách âm và thường giảm hài lòng."],
 ["2","Trong kỳ có 200 phản hồi NPS, 80 người ủng hộ và 100 người phản đối. NPS là bao nhiêu?","−10","−20","10","40","Tỷ lệ ủng hộ 40%, phản đối 50%. NPS có thể âm, ở đây là −10."],
 ["3","Hai kênh tiếp cận lần lượt 8.000 và 6.000 người, có 2.000 người thấy cả hai. Reach hợp nhất bằng bao nhiêu?","12.000","14.000","10.000","16.000","Đếm người duy nhất bằng 8.000 + 6.000 − 2.000 để không đếm trùng nhóm giao."],
 ["3","Quảng cáo đặt thời lượng pin của sản phẩm bên cạnh hai mẫu cạnh tranh trong cùng điều kiện. Đây là dạng gì?","Quảng cáo so sánh","Quảng cáo phong cách sống","Chứng thực của người nổi tiếng","Tích hợp sản phẩm vào cốt truyện","Đặc trưng là đối chiếu trực tiếp sản phẩm với các lựa chọn khác trên một tiêu chí."],
 ["3","Biện pháp nào minh họa merchandising tại điểm bán?","Đặt kệ nổi bật và bảng hướng dẫn chọn sản phẩm tại quầy","Gửi thư mời hội thảo qua email","Gọi điện tìm khách doanh nghiệp","Đăng bài nghiên cứu thị trường","Merchandising sử dụng trưng bày và tác nhân tại điểm bán để ảnh hưởng hành vi mua."],
 ["3","Hai thương hiệu không cạnh tranh phối hợp tặng mã đặt xe khi mua vé phim. Đây là gì?","Khuyến mãi chéo","Bán nâng cấp","Hoàn tiền sau mua","Quảng cáo so sánh","Cross-promotion kết hợp các đối tác hoặc sản phẩm bổ trợ trong một chương trình."],
 ["3","Đợt quảng cáo có 50.000 lượt hiển thị, 1.500 lượt nhấp và 90 đơn. CTR là bao nhiêu?","3%","6%","0,18%","1,5%","CTR = số lượt nhấp / lượt hiển thị = 1.500/50.000. 6% là tỷ lệ đơn trên lượt nhấp."],
 ["4","Nền tảng bán vé máy bay đánh dấu khách rời đi sau 7 ngày không mua như với cửa hàng tạp hóa. Sai sót chính là gì?","Không xét chu kỳ mua tự nhiên của ngành","Thiếu dữ liệu giá vé đối thủ","Dùng quá nhiều chỉ tiêu lợi nhuận","Chưa áp dụng chiết khấu cho lần đầu","Khoảng thời gian hợp lý để xác định khách còn hoạt động phụ thuộc tần suất và bối cảnh mua."],
 ["4","Đầu năm có 1.200 khách, cuối năm còn 1.140 khách, gồm 180 khách mới. Churn của nhóm đầu năm là bao nhiêu?","20%","5%","15%","80%","Còn 960 khách cũ, mất 240. Churn = 240/1.200. Mức giảm ròng 5% bị ảnh hưởng bởi khách mới."],
 ["4","Hãng cung cấp cổng đặt hàng nối thẳng với hệ thống kho của bên mua. Liên kết nào hình thành rõ nhất?","Liên kết cấu trúc","Liên kết xã hội","Thưởng tài chính theo số lần mua","Gắn bó do đồng điệu giá trị","Tích hợp quy trình và công nghệ tạo giá trị vận hành, đồng thời có thể làm tăng chi phí thay đổi."],
 ["4","Khách lưu lại vì đồng tình với cam kết giảm rác thải của doanh nghiệp. Đây là kiểu gắn bó nào?","Dựa trên giá trị chung","Dựa trên phí hủy","Dựa trên khoảng cách địa lý","Dựa trên thiếu lựa chọn","Sự tương đồng giữa giá trị cá nhân và giá trị thương hiệu tạo gắn bó dựa trên giá trị."],
 ["4","Số khách giữ nguyên, doanh thu nhóm cũ tăng nhưng lợi nhuận giảm. Giả thuyết nào phù hợp nhất?","Chiết khấu và chi phí phục vụ đã tăng nhanh hơn phần đóng góp thêm","Mọi khách đều đem lại lợi nhuận cao hơn","Tỷ lệ giữ chân thô chắc chắn đã giảm","Dữ liệu doanh thu luôn phản ánh đúng lợi nhuận","Doanh số chưa trừ chi phí. Cần so biên đóng góp, chiết khấu và chi phí phục vụ theo khách."],
 ["5","Trong phối thức 7P, quy định đổi hàng qua ba bước thuộc yếu tố nào?","Process","People","Physical evidence","Place","Process là trình tự thực hiện dịch vụ. People liên quan người cung ứng, Place là kênh và nơi cung ứng."],
 ["5","Khách lần đầu thử kính thực tế ảo chủ yếu vì tò mò về công nghệ. Lợi ích nào chi phối?","Tri thức và khám phá","Xã hội","Tiết kiệm tiền","Giảm công sức thể chất","Epistemic value xuất phát từ sự mới lạ, kích thích tò mò và cơ hội học hỏi."],
 ["6","Ba trục nào được dùng trong phân tích RFM?","Độ gần lần mua cuối, tần suất mua, giá trị tiền mua","Doanh thu, phản hồi, biên lợi nhuận","Rủi ro, tần suất khiếu nại, thị phần","Độ phủ, số người theo dõi, giá trị thương hiệu","RFM lần lượt là Recency, Frequency và Monetary. Đây là tóm tắt lịch sử giao dịch."],
 ["6","Khách A mua 5 lần, mỗi lần 200 nghìn. B mua 2 lần, mỗi lần 600 nghìn trong cùng kỳ. Kết luận RFM nào đúng?","A có F cao hơn, B có M cao hơn","A có cả F và M cao hơn","B có cả F và M cao hơn","A có R tốt hơn vì mua nhiều lần hơn","A mua 5 lần với tổng 1 triệu. B mua 2 lần với tổng 1,2 triệu. Thiếu ngày mua nên chưa so được R."],
 ["7","Trong 5.000 thư gửi đi, 200 thư bị trả lại. Có 960 người mở duy nhất. Tỷ lệ mở trên thư phát thành công là bao nhiêu?","20%","19,2%","24%","4%","Có 4.800 thư phát thành công. 960/4.800 = 20%."],
 ["7","Thuật toán tự mua lượt quảng cáo theo tiêu chí đối tượng và giá thầu thuộc hình thức nào?","Programmatic buying","Tối ưu công cụ tìm kiếm tự nhiên","Bán hàng cá nhân","Quan hệ báo chí","Programmatic buying sử dụng phần mềm để tự động mua không gian hoặc lượt hiển thị quảng cáo."],
 ["8","Trưởng nhóm muốn biết giai đoạn nào khiến cơ hội bị mắc kẹt. Báo cáo SFA nào hữu ích nhất?","Thời gian ở từng giai đoạn và tỷ lệ chuyển bước","Số bản mẫu hợp đồng theo tác giả","Tổng lượt xem trang chủ","Số lần cập nhật mật khẩu","Thời gian lưu và tỷ lệ đi tiếp giúp xác định điểm nghẽn của pipeline."],
 ["8","Một cơ hội được đánh dấu đã thắng dù khách mới xin báo giá. Cách kiểm soát phù hợp nhất là gì?","Đặt tiêu chí ra khỏi từng giai đoạn và yêu cầu bằng chứng chốt","Đưa xác suất của mọi báo giá lên 100%","Gộp toàn bộ cơ hội mở với cơ hội đã thắng","Xóa lịch sử chuyển bước sau mỗi báo giá","Quy tắc chuyển bước bảo vệ độ tin cậy của dự báo. Yêu cầu báo giá chưa đồng nghĩa chấp thuận mua."],
 ["9","Kỹ thuật viên cần đến tận nhà thay linh kiện. Chức năng SA nào phù hợp nhất?","Điều phối dịch vụ hiện trường","Quản lý quảng cáo theo từ khóa","Chấm điểm đầu mối kinh doanh","Tính hoa hồng đại lý","Field service hỗ trợ phân lịch, tuyến đường, kỹ năng và linh kiện cho công việc tại chỗ."],
 ["9","Tổng đài muốn giảm thời gian sau cuộc gọi mà vẫn giữ được nội dung xử lý. Nên chọn biện pháp nào?","Điền sẵn thông tin từ hồ sơ và cho nhân viên xác nhận tóm tắt","Ngừng ghi nhận kết quả để giảm thời gian","Chuyển toàn bộ cuộc gọi thành cơ hội bán","Đo thời gian nhưng loại bỏ đánh giá chất lượng","Tự động hóa khâu nhập lặp lại giảm công việc hành chính và vẫn giữ dữ liệu cho lần sau."],
 ["10","Bộ dữ liệu gồm tệp âm thanh, ảnh, bảng giao dịch và bình luận. Yếu tố nào trong 3V thể hiện rõ nhất?","Variety","Volume","Velocity","Tần suất mua","Variety chỉ sự đa dạng định dạng. Volume là khối lượng, Velocity là tốc độ phát sinh và xử lý."],
 ["10","Dữ liệu xếp hạng bạc, vàng, bạch kim thuộc loại thang đo nào?","Thứ bậc","Định danh thuần túy","Khoảng","Tỷ lệ","Có thứ tự nhưng khoảng cách giữa các bậc không nhất thiết bằng nhau."],
 ["11","Đâu là trình tự hợp lý khi phát triển cơ sở dữ liệu khách hàng?","Xác định chức năng → Yêu cầu thông tin → Nguồn → Công nghệ → Nạp → Duy trì","Nạp → Công nghệ → Nguồn → Chức năng → Yêu cầu → Duy trì","Nguồn → Nạp → Duy trì → Chức năng → Công nghệ → Yêu cầu","Công nghệ → Nạp → Chức năng → Nguồn → Duy trì → Yêu cầu","Mục đích dẫn dắt dữ liệu cần có. Chỉ sau khi xác định nguồn và công nghệ mới nạp và duy trì dữ liệu."],
 ["11","Hai người trong một gia đình dùng chung số điện thoại. Gộp hồ sơ chỉ dựa vào số này sẽ gây lỗi nào?","Gộp nhầm hai thực thể khác nhau","Tạo thêm bản ghi trùng của cùng một người","Làm tăng số khách duy nhất","Làm mất thứ tự thời gian do múi giờ","Số liên hệ có thể dùng chung. Cần thêm thuộc tính phân biệt và quy trình xử lý trường hợp không chắc chắn."],
 ["12","Nhân viên báo cáo đồng thời cho trưởng dòng sản phẩm và trưởng phân khúc khách hàng. Đây là cấu trúc nào?","Ma trận","Địa lý thuần túy","Chức năng thuần túy","Theo nhãn hàng duy nhất","Cấu trúc ma trận kết hợp nhiều trục quản trị, do đó cần phân rõ quyền quyết định."],
 ["13","Quy trình từ marketing nhận lead, bán hàng chốt, kho giao và hỗ trợ sau bán thuộc dạng nào theo phạm vi chức năng?","Quy trình ngang","Quy trình dọc","Quy trình chỉ thuộc bán hàng","Quy trình nội bộ của kho","Quy trình ngang đi qua nhiều chức năng. Quy trình dọc nằm trọn trong một chức năng."],
 ["13","Đội dự án dựng bản mẫu cho nhân viên thử, sửa và triển khai dần. Họ đang ở giai đoạn nào trong mô hình năm pha?","Thực thi dự án","Xây dựng chiến lược","Xây dựng nền tảng dự án","Đánh giá kinh doanh sau triển khai","Thiết kế mẫu, thử nghiệm, chỉnh sửa và đưa vào sử dụng thuộc pha bốn."],
 ["14","Chatbot hỏi lại thông tin mà khách đã cung cấp khi chuyển sang nhân viên. Ưu tiên cải thiện nào phù hợp nhất?","Chuyển ngữ cảnh hội thoại cần thiết cho nhân viên được phân quyền","Tăng số câu chào mở đầu của bot","Đóng hội thoại ngay khi bot không hiểu","Tách mã khách theo từng lần chuyển tuyến","Giữ ngữ cảnh giúp trải nghiệm liền mạch và giảm công sức lặp lại của khách."],
 ["15","Trong 100 đơn có 92 đơn đúng hạn, 95 đơn đủ số lượng và 89 đơn thỏa cả hai. OTIF bằng bao nhiêu?","89%","92%","95%","93,5%","OTIF lấy giao của hai điều kiện. Trung bình hai tỷ lệ riêng không cho biết số đơn đạt đồng thời."],
 ["15","Nhà cung cấp thường giao trễ vì dự báo nhu cầu thay đổi mà bên mua không thông báo. Hành động nào giải quyết đúng nguyên nhân?","Chia sẻ dự báo cuốn chiếu và thống nhất mốc xác nhận đơn","Chỉ tăng mức phạt rồi giữ nguyên luồng thông tin","Mở thêm chương trình thưởng khách mua lẻ","Giảm tần suất gửi kế hoạch nhu cầu","Hai bên cần đồng bộ kế hoạch và thời điểm chốt để bên cung ứng sắp xếp năng lực."],
 ["1","Trong chuỗi giá trị CRM, doanh nghiệp liên kết đơn vị vận chuyển và đối tác bảo hành để thực hiện lời hứa giao nhanh. Đây là bước nào?","Phát triển mạng lưới","Phân tích danh mục khách","Tìm hiểu sâu từng khách","Phân loại chi phí khách hàng","Mạng lưới gồm các bên giúp công ty tạo và chuyển giao giá trị đến khách hàng."],
 ["1","Đặc điểm nào thể hiện sự chuyển dịch từ CRM truyền thống sang Social CRM?","Kết hợp dữ liệu nội bộ với đối thoại và nội dung khách tạo trên mạng xã hội","Chuyển mọi liên hệ về một kênh thư giấy","Chỉ lưu hóa đơn đã thanh toán thay cho phản hồi","Tách mọi cuộc trò chuyện khỏi hồ sơ khách","Social CRM mở rộng nguồn hiểu biết và tương tác hai chiều với cộng đồng."],
 ["2","Hai đối tác điều chỉnh quy trình cho nhau, cùng thống nhất mục tiêu dài hạn và tự động hóa đặt hàng. Đây là giai đoạn nào?","Cam kết","Nhận biết","Thăm dò","Chấm dứt","Ở giai đoạn cam kết, hai bên thích ứng sâu và có cách hiểu chung về vai trò, mục tiêu."],
 ["2","Khách tin lời hứa giao hàng vì đối tác luôn giữ lời dù giá thị trường biến động. Theo ABI, yếu tố nào nổi bật?","Integrity","Ability","Benevolence","Recency","Integrity là tính chính trực, thể hiện ở độ đáng tin của lời nói và cam kết."],
 ["2","Một quan hệ tạo dòng đóng góp ròng 110 triệu sau một năm và 121 triệu sau hai năm. Chiết khấu 10%/năm, chi phí thu hút trả ngay 30 triệu. CLV ròng bằng bao nhiêu?","170 triệu","201 triệu","200 triệu","180 triệu","Giá trị hiện tại = 110/1,1 + 121/1,1² = 200 triệu. Trừ chi phí thu hút một lần còn 170 triệu."],
 ["3","Một công ty B2B tìm đầu mối bằng cách xây dựng và duy trì các quan hệ cá nhân trong hiệp hội nghề nghiệp. Đây là gì?","Networking","Sampling","Rebate","Merchandising","Networking phát triển mạng lưới quan hệ kinh doanh cá nhân để tiếp cận cơ hội."],
 ["3","Một tờ báo tự đăng bài về sáng kiến của doanh nghiệp mà không bán vị trí cho doanh nghiệp. Đây là hình thức nào?","Publicity","Quảng cáo hiển thị trả phí","Tiếp thị trực tiếp","Bán hàng cá nhân","Publicity tạo độ phủ thông qua nội dung biên tập. Quyền quyết định đăng thuộc bên truyền thông."],
 ["3","Trong phim, nhân vật phải dùng tính năng đặc trưng của một ứng dụng để giải quyết nút thắt câu chuyện. Hình thức cụ thể nhất là gì?","Tích hợp sản phẩm vào cốt truyện","Đặt sản phẩm ở nền hình","Phát quảng cáo giữa hai tập","Quảng cáo so sánh trực tiếp","Product integration đưa sản phẩm vào diễn biến câu chuyện sâu hơn việc chỉ xuất hiện trên màn hình."],
 ["3","Giữa hai giải pháp, người chưa phải khách thấy cả hai hấp dẫn như nhau. Nhóm nào trong Conversion Model phù hợp?","Ambivalent","Available","Entrenched","Strongly unavailable","Ambivalent là nhóm chưa nghiêng về lựa chọn nào. Available đã thích lựa chọn thay thế hơn."],
 ["3","Chiến dịch có 400 lead, 100 lead đủ chuẩn và 25 khách mới với tổng chi 50 triệu. Chi phí mỗi lead đủ chuẩn là bao nhiêu?","500.000 đồng","125.000 đồng","2.000.000 đồng","250.000 đồng","50 triệu / 100 lead đủ chuẩn = 500 nghìn. Dùng 25 khách sẽ ra CAC, còn 400 là toàn bộ lead."],
 ["4","Doanh nghiệp định giữ mọi khách với cùng ngân sách. Phản biện nào hợp lý nhất?","Khách khác nhau về đóng góp tương lai và khả năng đáp ứng can thiệp","Mọi khách có cùng khả năng rời bỏ","Thời gian quan hệ dài đảm bảo sinh lợi","Khách hay phàn nàn đều phải bị loại","Cần xét giá trị tương lai, nguyên nhân rời bỏ và lợi ích tăng thêm có thể đạt được khi can thiệp."],
 ["4","Một chương trình giữ chân làm xác suất ở lại tăng từ 60% lên 75%. Mỗi khách được giữ thêm đem lại 2 triệu, chi phí chương trình 200 nghìn mỗi người được nhắm tới. Lợi ích ròng kỳ vọng mỗi người là bao nhiêu?","100 nghìn","300 nghìn","1,3 triệu","1 triệu","Lợi ích tăng thêm là (0,75 − 0,60) × 2 triệu = 300 nghìn. Trừ 200 nghìn còn 100 nghìn."],
 ["4","Khách lỗ vì thường dùng chuyển phát hỏa tốc miễn phí trong gói chung. Tách phí hỏa tốc thành lựa chọn riêng là gì?","Unbundling","Cross-selling","Thu hút khách mới","Tăng độ phủ","Unbundling tách thành phần dịch vụ khỏi gói chung để nhu cầu và chi phí được phản ánh riêng."],
 ["4","Công ty thường xuyên rà soát và dứt khoát kết thúc các quan hệ lỗ, ít ngại truyền miệng tiêu cực. Theo cách phân nhóm hành vi, công ty thuộc nhóm nào?","Hardliners","Appeasers","Undecided","Promoters","Hardliners chủ động cắt quan hệ không sinh lợi. Appeasers cân nhắc tác động chiến lược, Undecided lo chi phí thay khách."],
 ["4","Khách cũ từng ngừng mua đã quay lại sau chiến dịch riêng. Để đánh giá đúng giữ chân liên tục, nên làm gì?","Theo dõi tái kích hoạt riêng với nhóm duy trì liên tục","Tính người quay lại là khách mới chưa từng mua","Tự động coi họ hoạt động trong toàn thời gian vắng mặt","Ghi mỗi lần quay lại thành một khách duy nhất mới","Win-back khác duy trì không gián đoạn. Quy ước trạng thái rõ ràng giúp so sánh đúng các nhóm."],
 ["5","Một hãng chuẩn hóa ít loại sản phẩm, tối ưu tốc độ và chi phí để giao nhanh với giá hợp lý. Định hướng nào phù hợp?","Vận hành xuất sắc","Dẫn đầu sản phẩm","Cá biệt hóa sâu cho từng tài khoản","Đa dạng hóa tối đa danh mục","Operational excellence đặt trọng tâm vào hiệu quả vận hành, tính ổn định và giá trị theo thời gian hoặc chi phí."],
 ["5","Gói A có phí lắp đặt 20 triệu và vận hành 2 triệu/tháng. Gói B lần lượt là 5 và 3 triệu. Trong 24 tháng, bỏ qua chiết khấu và chi phí khác, lựa chọn nào đúng?","A thấp hơn 9 triệu","B thấp hơn 15 triệu","A thấp hơn 24 triệu","B thấp hơn 9 triệu","TCO của A = 20 + 48 = 68 triệu. B = 5 + 72 = 77 triệu. Chỉ nhìn phí đầu kỳ dễ chọn sai."],
 ["6","Khách có lợi nhuận hiện tại thấp nhưng tiềm năng tăng trưởng cao và phù hợp năng lực công ty. Chiến lược nào hợp lý nhất?","Đầu tư thử có mốc kiểm tra tiến độ và lợi nhuận","Áp mức phục vụ cao nhất vĩnh viễn","Chấm dứt ngay vì lợi nhuận hiện tại thấp","Phân bổ theo thứ tự chữ cái","Có thể phát triển có chọn lọc và kiểm tra giả định về lợi ích tương lai trước khi tăng đầu tư."],
 ["6","Công ty chuyển từ xếp hạng theo doanh thu sang theo lợi nhuận từng khách. Khoản nào cần bổ sung để tránh xếp hạng sai?","Giá vốn và chi phí phục vụ quy cho từng khách","Lượt hiển thị quảng cáo của toàn ngành","Số lượt truy cập trang chủ chung","Số nhân viên ở trụ sở đối thủ","Hai khách cùng doanh thu có thể cần số lần hỗ trợ và mức giao hàng khác nhau nên lợi nhuận khác nhau."],
 ["7","Trong quản trị chiến dịch, thao tác nào thuộc khâu lựa chọn mục tiêu thay vì cá nhân hóa nội dung?","Lọc khách có hợp đồng hết hạn trong 30 ngày","Chèn tên người nhận vào tiêu đề","Đổi hình minh họa theo dòng máy","Điều chỉnh lời xưng hô theo từng người","Targeting xác định ai nhận. Cá nhân hóa điều chỉnh thông điệp cho đối tượng đã chọn."],
 ["7","Thử nghiệm hai tiêu đề thư cần giữ điều kiện nào để dễ quy thay đổi tỷ lệ mở cho tiêu đề?","Chia ngẫu nhiên, giữ nội dung và thời điểm tương đương","Gửi tiêu đề A cho khách trung thành và B cho khách mới","Đổi đồng thời tiêu đề, giá và thời điểm","Chỉ gửi B cho người chưa mở A","Kiểm soát các biến khác và chia nhóm ngẫu nhiên giúp giảm sai lệch khi so sánh."],
 ["8","Đâu là chức năng SFA thiên về quản lý đội bán hàng hơn thao tác trên từng giao dịch?","Phân chia địa bàn và chỉ tiêu bán hàng","Ghi chú cuộc gọi của một khách","Cập nhật email một liên hệ","Soạn báo giá cho một yêu cầu","Quản lý lãnh thổ và chỉ tiêu phân bổ nguồn lực ở cấp đội."],
 ["8","Đội bán phải ghi cùng thông tin vào SFA và bảng tính của trưởng phòng. Biện pháp nào dễ tăng mức chấp nhận nhất?","Dùng báo cáo SFA thay bảng nhập trùng và hướng dẫn theo vai trò","Thêm biểu mẫu báo cáo cuối ngày","Chỉ tăng số lần nhắc nhập liệu","Ẩn báo cáo kết quả khỏi người bán","Loại thao tác trùng giúp giảm công sức và làm rõ lợi ích sử dụng hệ thống."],
 ["9","Khách tin trung tâm có dịch vụ tốt hơn do danh tiếng thương hiệu dù chưa trực tiếp sử dụng. Theo Grönroos, thành phần nào tác động?","Hình ảnh và danh tiếng","Kết quả kỹ thuật đã quan sát","Thời gian thực hiện đã đo","Tỷ lệ sửa đúng ngay lần đầu","Reputational quality liên quan ảnh hưởng của hình ảnh nhà cung cấp lên cảm nhận dịch vụ."],
 ["9","Khi phân tuyến phiếu theo kỹ năng, điều kiện nào giúp xử lý tốt nhất sự cố cần chuyên môn hiếm?","Ghép yêu cầu với kỹ năng, mức ưu tiên và năng lực còn trống","Chia đều lần lượt mà không xét nội dung","Luôn giao cho người vừa đóng phiếu gần nhất","Ưu tiên phiếu có tiêu đề ngắn","Định tuyến dựa trên kỹ năng cần xét độ phù hợp và tải để không tạo thêm hàng chờ."],
 ["10","Câu hỏi nào thuộc phân tích dự báo thay vì mô tả?","Khách nào có nguy cơ rời đi tháng tới?","Tháng trước mất bao nhiêu khách?","Quý trước nhóm nào mua nhiều nhất?","Tuần qua có bao nhiêu phiếu chưa đóng?","Dự báo ước lượng một kết quả chưa quan sát. Các câu khác tổng hợp dữ liệu đã có."],
 ["10","Khi xây mô hình dự báo rời bỏ đầu tháng, biến nào gây rò rỉ thông tin tương lai?","Ngày hủy thực tế ở cuối tháng cần dự báo","Số lần mua trong tháng trước","Số phiếu khiếu nại đã mở trước đầu tháng","Số ngày kể từ lần mua gần nhất tính đến đầu tháng","Ngày hủy trong tương lai tiết lộ trực tiếp kết quả và chưa sẵn có tại thời điểm ra quyết định."],
 ["11","Nhân viên được cấp quyền xem dữ liệu nhưng không thể chuyển dữ liệu từ kho đến ứng dụng cần dùng vì định dạng không tương thích. STARTS thiếu yếu tố nào?","Transportable","Accurate","Relevant","Timely theo nghĩa ngày cập nhật","Transportable nhấn mạnh khả năng đưa dữ liệu tới nơi sử dụng, bao gồm tương thích định dạng."],
 ["11","Hoạt động nào thuộc duy trì dữ liệu sau lần nạp ban đầu?","Định kỳ xác nhận liên hệ đã thay đổi và xử lý thư bị trả lại","Chọn mục tiêu kinh doanh lần đầu","Lập danh sách chức năng cần thiết ban đầu","Chọn nhà cung cấp hạ tầng trước dự án","Dữ liệu liên hệ suy giảm chất lượng theo thời gian nên cần quy trình cập nhật liên tục."],
 ["12","Trong mạng lưới phụ thuộc lợi ích, quan hệ nhân quả dự kiến nào hợp lý nhất?","Hồ sơ chung → giảm nhập lại → rút ngắn thời gian phục vụ","Mua giấy phép → tự động tăng lợi nhuận dù không đổi cách làm","Sửa giao diện → chắc chắn giữ mọi khách","Tăng số trường bắt buộc → tự động tăng hài lòng","Cần chỉ ra thay đổi nghiệp vụ kết nối năng lực công nghệ với lợi ích có thể đo."],
 ["13","Phương án nào phân biệt đúng kết quả dự án và kết quả kinh doanh?","Đúng tiến độ là kết quả dự án, giảm churn là kết quả kinh doanh","Giảm churn là kết quả dự án, đúng ngân sách là kết quả kinh doanh","Số màn hình bàn giao là tỷ lệ giữ khách","Hoàn thành đào tạo tự chứng minh doanh thu tăng","Đánh giá triển khai cần đo cả việc bàn giao lẫn tác động kinh doanh sau sử dụng."],
 ["13","Công ty có quy trình độc đáo chưa phần mềm sẵn có nào đáp ứng, đủ ngân sách và đội phát triển. Đánh đổi chính khi chọn viết riêng là gì?","Phù hợp sâu nhưng tốn thời gian phát triển và bảo trì","Ra mắt ngay nhưng không thể thay đổi quy trình","Không cần phân tích yêu cầu vì tự phát triển","Bắt buộc phụ thuộc thuê bao của một hãng SaaS","Custom-built tạo khả năng thiết kế theo nhu cầu, kèm trách nhiệm kiểm thử, bảo trì và phát triển lâu dài."],
 ["14","Hệ thống mới cho phép chia sẻ thông tin, nhưng các phòng vẫn giữ dữ liệu riêng vì thưởng theo doanh số cục bộ. Rào cản chính là gì?","Văn hóa và cơ chế quản trị","Thiếu dung lượng máy chủ","Độ phân giải màn hình","Tốc độ kết nối cảm biến","Thói quen và khuyến khích cũ có thể duy trì chia cắt ngay cả khi công nghệ cho phép cộng tác."],
 ["15","Bên mua muốn giảm phụ thuộc một nguồn linh kiện duy nhất. Phương án nào giảm rủi ro thực chất nhất?","Thẩm định nguồn thứ hai có năng lực và thử đơn dự phòng","Tăng số nhân viên duyệt cùng một nhà cung cấp","Đổi tên mã linh kiện trên hệ thống","Tăng số hợp đồng với cùng một nhà máy","Nguồn thay thế cần thực sự có khả năng đáp ứng khi nguồn chính gián đoạn."],
 ["15","Nhà cung cấp A báo 95 triệu kèm 12 triệu chi phí lỗi dự kiến. B báo 100 triệu và 3 triệu chi phí lỗi. Các yếu tố khác như nhau. Chọn phương án nào?","B, tiết kiệm 4 triệu","A, tiết kiệm 5 triệu","B, tiết kiệm 9 triệu","A, tiết kiệm 4 triệu","Chi phí dự kiến của A là 107 triệu, B là 103 triệu. Lợi thế đơn giá của A bị triệt tiêu bởi chi phí lỗi."],
 ["1","Một chuỗi bán lẻ có nhiều dữ liệu nhưng mọi nhóm đều tung cùng ưu đãi dù giá trị và nhu cầu khác nhau. Bước cuối nào của IDIC bị bỏ qua rõ nhất?","Customize","Identify","Interact","Differentiate","Đã nhận ra khác biệt nhưng chưa biến hiểu biết đó thành đề xuất phù hợp là thiếu cá nhân hóa."],
 ["1","Khách phản ánh lỗi trên mạng xã hội. Quy trình nào kết hợp tốt CRM tác nghiệp và phân tích?","Tạo phiếu xử lý và tổng hợp chủ đề lỗi để tìm nguyên nhân","Chỉ đếm lượt thích rồi xóa chủ đề","Tự gửi khuyến mãi và đánh dấu hết lỗi","Lưu phản hồi riêng ở từng kênh mà không chuyển xử lý","Phiếu hỗ trợ giúp xử lý từng trường hợp. Phân tích nhiều phản hồi giúp cải thiện quy trình chung."],
 ["2","Khách không kỳ vọng được cho mượn máy khi sửa. Khi có thì rất vui, khi thiếu cũng không phiền. Theo Kano, đây là thuộc tính nào?","Gây thích thú","Cơ bản bắt buộc","Hiệu năng tỷ lệ thuận","Thờ ơ","Delighter tạo bất ngờ tích cực khi có, còn thiếu nó thường không gây bất mãn tại thời điểm khảo sát."],
 ["2","Bên mua và bên bán thực hiện ngày càng nhiều giao dịch sau đợt thử, bắt đầu phụ thuộc nhau nhưng chưa cam kết dài hạn. Đây là giai đoạn nào?","Mở rộng","Nhận biết","Giải thể","Cam kết","Expansion là lúc giao dịch, niềm tin và sự phụ thuộc tăng sau thăm dò."],
 ["2","Khách thường chia sẻ hướng dẫn, góp ý tính năng và giúp người khác trong cộng đồng dù ít mua. Khái niệm nào giải thích phù hợp nhất?","Gắn kết khách hàng vượt ra ngoài hành vi mua","Tần suất mua hàng chắc chắn cao","Tỷ trọng ví tiền chắc chắn lớn","Mức sinh lợi trực tiếp cao nhất","Engagement gồm các tương tác, đóng góp và gắn bó tâm lý, không chỉ giao dịch."],
 ["3","Một khách của đối thủ vẫn nghiêng nhẹ về sản phẩm đang dùng. Trong bốn nhóm người chưa là khách của ta, nhóm nào sát nhất?","Weakly unavailable","Strongly unavailable","Available","Ambivalent","Ưu tiên nhẹ cho lựa chọn hiện tại khác với ưu tiên mạnh, cân bằng hoặc sẵn sàng đổi."],
 ["3","Hãng bán gói cà phê tăng từ 400 g lên 500 g mà giữ nguyên giá, cùng một sản phẩm. Đây là gì?","Bonus pack","Coupon","Rebate","Free trial","Bonus pack tăng lượng nhận được với giá cũ. Dùng thử là tiếp cận sản phẩm trong một thời gian giới hạn."],
 ["3","Khách nhập mã tại bước thanh toán để giảm ngay 10% giá đơn. Cơ chế ưu đãi nào được dùng?","Coupon điện tử","Hoàn tiền sau mua","Dùng thử miễn phí","Gói tăng dung lượng","Mã dùng khi mua thực hiện chức năng của phiếu ưu đãi. Rebate được hoàn sau giao dịch."],
 ["3","Chiến dịch X thu 80 khách với giá trị ròng sau CAC 250 nghìn/người, Y thu 120 khách với 180 nghìn/người. Xét tổng giá trị ròng, kết quả nào đúng?","Y hơn 1,6 triệu","X hơn 70 nghìn","X hơn 1,6 triệu","Y hơn 7,2 triệu","X tạo 20 triệu, Y tạo 21,6 triệu. Giá trị mỗi người thấp hơn vẫn có thể đem lại tổng cao hơn."],
 ["3","Một lead đã đặt lịch tư vấn qua web nhưng đội gọi điện lại mời đặt lần nữa. Cần ưu tiên kiểu tích hợp tìm khách nào?","Tích hợp theo khách, đồng bộ tương tác và bước kế tiếp","Tích hợp theo sản phẩm, đổi mẫu bao bì","Tích hợp chi phí, cộng ngân sách hai kênh","Tích hợp theo thời gian, gửi mọi thư cùng lúc","Thông tin trạng thái của cùng một người cần theo họ qua các kênh để tránh liên hệ trùng."],
 ["4","Đầu kỳ có 1.000 khách. Cuối kỳ gồm 760 khách thuộc nhóm gốc, 180 khách mới và 60 khách cũ tái kích hoạt vốn không thuộc nhóm gốc. Tỷ lệ giữ chân nhóm gốc là bao nhiêu?","76%","82%","94%","100%","Chỉ 760 người nằm trong cả hai tập. Công thức trừ riêng khách mới sai khi còn khách tái kích hoạt từ ngoài tập gốc."],
 ["4","Nhóm đầu kỳ có 100 khách và doanh số 1 tỷ. Cuối kỳ còn 80 người trong nhóm, tạo 1,1 tỷ. Nhận định nào đúng?","Giữ chân thô 80%, theo doanh thu 110%","Giữ chân thô 110%, theo doanh thu 80%","Cả hai đều bằng 80%","Theo doanh thu chỉ có thể đạt tối đa 100%","Đếm khách và so doanh số dùng hai mẫu số khác nhau. Nhóm ở lại đã tăng mức chi tiêu đủ bù khách mất."],
 ["4","Thương hiệu mở cộng đồng dành riêng cho hội viên với lớp học và hỗ trợ chuyên biệt, không tích điểm. Cơ chế nào nổi bật?","Câu lạc bộ khách hàng","Ràng buộc bằng phí chuyển đổi","Giảm giá đại trà","Quảng cáo nhắc nhớ","Câu lạc bộ cung cấp quyền lợi gia tăng theo tư cách thành viên, có thể hoạt động độc lập với tích điểm."],
 ["4","Một khách có giá trị cao, nguy cơ rời đi lớn nhưng nguyên nhân là chuyển đến nơi doanh nghiệp chưa phục vụ. Trước khi chi ưu đãi, cần ước tính gì?","Khả năng thay đổi quyết định nhờ biện pháp cụ thể","Thứ tự tên khách trong danh sách","Tổng ngân sách quảng cáo của năm trước","Số màu của thẻ thành viên","Rủi ro cao chưa đồng nghĩa với khả năng giữ được bằng giảm giá. Cần xét nguyên nhân và tác động tăng thêm."],
 ["4","Khi buộc phải kết thúc một quan hệ lỗ kéo dài, cách thực hiện nào hạn chế tổn hại tốt nhất?","Thông báo rõ, hoàn thành nghĩa vụ còn lại và hỗ trợ chuyển tiếp","Âm thầm từ chối mọi yêu cầu bảo hành","Đột ngột xóa toàn bộ lịch sử đơn đang xử lý","Tiếp tục hứa ưu đãi dù đã quyết định ngừng","Rời quan hệ có quản lý cần tính đến cam kết, trải nghiệm và tác động truyền miệng."],
 ["5","Khách chọn hãng quen dù giá cao hơn vì ít lo mua phải hàng kém chất lượng. Thương hiệu đã giảm thành phần nào?","Rủi ro cảm nhận","Giá tiền phải trả","Chi phí thanh lý thực tế","Số lần mua trong kỳ","Thương hiệu dễ nhận diện và đáng tin có thể giảm bất định khi quyết định mua."],
 ["5","Một hãng liên tục đưa công nghệ tốt hơn ra thị trường trước đối thủ và chấp nhận chi phí nghiên cứu cao. Đây là định hướng nào?","Dẫn đầu sản phẩm","Vận hành chi phí tối thiểu","Thân thiết từng khách hàng","Giữ chân bằng hợp đồng","Product leadership tập trung đổi mới liên tục để tạo giải pháp dẫn đầu."],
 ["6","Chọn mô hình danh mục đơn biến khi nào là chính xác nhất?","Xếp khách chỉ theo lợi nhuận ròng năm qua","Dùng ma trận mức hấp dẫn và sức mạnh quan hệ","Phân theo RFM đầy đủ","Xét doanh thu cùng rủi ro và tiềm năng","Đơn biến dùng một chiều đánh giá dù có thể chia thành nhiều hạng."],
 ["6","Doanh nghiệp dùng dữ liệu hóa đơn, chăm sóc và kênh số để tìm các cụm phản ứng giống nhau. Điểm khác cách chia theo trực giác là gì?","Dựa vào phân tích dữ liệu có thể kiểm tra lại","Phải có đúng bốn nhóm khách","Bỏ qua toàn bộ mục tiêu kinh doanh","Chỉ được áp dụng trong bán lẻ","Phân khúc phân tích dùng thông tin và phương pháp có hệ thống, vẫn cần đánh giá tính hữu ích kinh doanh."],
 ["7","Một chuỗi MA dừng gửi khuyến mãi khi khách có phiếu khiếu nại chưa giải quyết. Lợi ích chính là gì?","Tránh thông điệp thiếu phù hợp trong lúc khách cần hỗ trợ","Đảm bảo mọi khiếu nại tự biến mất","Tăng số lần gửi trên mỗi khách","Thay việc xử lý khiếu nại bằng bán chéo","Phối hợp thông tin dịch vụ và marketing giúp ưu tiên xử lý vấn đề trước khi tiếp tục quảng bá."],
 ["7","Chiến dịch tạo 90 triệu lãi đóng góp tăng thêm trước phí chiến dịch, chi phí 30 triệu. ROI ròng trên chi phí bằng bao nhiêu?","200%","300%","66,7%","33,3%","ROI = (90 − 30)/30 × 100% = 200%. Lấy 90/30 chưa trừ chi phí chiến dịch."],
 ["8","Một công ty cần quản lý các liên hệ thuộc cùng một khách hàng doanh nghiệp với nhiều người ra quyết định. Thiết kế SFA nào phù hợp?","Một tài khoản tổ chức liên kết nhiều liên hệ và vai trò","Một tài khoản độc lập cho mỗi số điện thoại","Một trường tên chung ghi đè khi đổi người liên hệ","Một cơ hội đã thắng cho mọi người trong danh bạ","Account đại diện tổ chức, contact đại diện cá nhân. Gắn vai trò giúp theo dõi nhóm ra quyết định."],
 ["8","Cơ hội trị giá 400 triệu ở bước đàm phán được gán xác suất thắng 70%. Phát biểu nào chính xác nhất?","Đóng góp kỳ vọng vào dự báo là 280 triệu","Đã ghi nhận doanh thu thực tế 280 triệu","Chắc chắn thu tối thiểu 280 triệu","Dự báo phải ghi nhận đủ 400 triệu đã thắng","Giá trị có trọng số là 400 × 0,7. Kỳ vọng thống kê không đảm bảo số tiền thực nhận."],
 ["9","Thời gian xử lý trung bình giảm nhưng số phiếu mở lại tăng mạnh. Cách đánh giá nào tránh kết luận vội?","Xem thêm FCR, tỷ lệ mở lại và hài lòng sau xử lý","Kết luận dịch vụ tốt hơn chỉ nhờ tốc độ","Loại các phiếu mở lại ra khỏi báo cáo","Chỉ thưởng theo số phiếu đóng trong ngày","Đóng nhanh có thể đẩy vấn đề sang lần liên hệ sau. Cần đo đồng thời hiệu quả giải quyết và hiệu suất."],
 ["9","Trong 250 phản hồi hợp lệ, 150 người chấm 5, 50 người chấm 4, còn lại dưới 4. Nếu hài lòng được định nghĩa từ 4/5, CSAT là bao nhiêu?","80%","60%","20%","40%","CSAT = (150 + 50)/250 = 80%. Không dùng công thức NPS cho thang hài lòng này."],
 ["10","Từ dữ liệu doanh số theo cửa hàng, giám đốc gộp thành tổng theo tỉnh rồi theo vùng. Thao tác nào được dùng?","Roll-up","Drill-down","Phân cụm","Lấy mẫu","Roll-up tổng hợp lên cấp cao hơn trong hệ phân cấp."],
 ["10","Chỉ 3% khách rời đi. Mô hình luôn dự báo mọi người ở lại đạt 97% chính xác. Vấn đề quan trọng nhất là gì?","Không phát hiện được người rời đi nào","Dự báo được đúng 97% người rời đi","Mô hình có độ bao phủ người rời đi hoàn hảo","Tệp khách quá cân bằng","Accuracy cao do nhóm ở lại chiếm đa số, nhưng recall của lớp rời đi bằng 0."],
 ["11","Bộ phận giao nhận thấy được cả ghi chú riêng của nhóm xử lý khiếu nại dù công việc không cần. Cần cải thiện gì trong STARTS?","Secure, giới hạn quyền theo nhiệm vụ","Shareable, mở toàn bộ dữ liệu cho mọi người","Timely, làm mới dữ liệu nhanh hơn","Accurate, tăng số ký tự cho ghi chú","Chia sẻ dữ liệu cần đi cùng phân quyền phù hợp nhu cầu nghiệp vụ."],
 ["11","Bộ dữ liệu đầy đủ, mới và chính xác về màu yêu thích được dùng để đánh giá giao hàng đúng hẹn. STARTS thiếu yếu tố nào?","Relevant","Accurate","Secure","Transportable","Cần mốc giao hẹn và giao thực tế. Dữ liệu chính xác vẫn có thể không phù hợp câu hỏi."],
 ["12","Dự án CRM tốn 300 triệu ban đầu, đem lại lợi ích ròng 25 triệu mỗi tháng từ tháng đầu. Bỏ qua chiết khấu, thời gian hoàn vốn là bao lâu?","12 tháng","15 tháng","10 tháng","24 tháng","Hoàn vốn đơn giản = vốn đầu tư / lợi ích ròng định kỳ = 300/25."],
 ["13","Lãnh đạo muốn so sánh SaaS với mã nguồn mở như hai lựa chọn luôn loại trừ nhau. Nhận xét nào đúng?","Một bên mô tả mô hình cung cấp, bên kia liên quan quyền sử dụng mã nguồn","Mọi mã nguồn mở bắt buộc cài tại trụ sở","Phần mềm thuê bao luôn được tự do sửa mã","Viết riêng và cài tại chỗ là hai khái niệm đồng nhất","Phân biệt mô hình cung cấp, giấy phép, nơi lưu trữ và cách phát triển. Phần mềm nguồn mở cũng có thể được cung cấp như dịch vụ."],
 ["13","Đội thiết kế phát hiện phần mềm mới không có trường ghi lý do mất cơ hội mà quy trình mục tiêu cần. Hoạt động nào vừa diễn ra?","Phân tích khoảng cách giữa hiện trạng và yêu cầu","Đánh giá tỷ lệ hoàn vốn sau ba năm","Đóng dự án sau nghiệm thu","Xác định mức hoa hồng bán hàng","Gap analysis phát hiện chênh lệch về dữ liệu hay chức năng để lập yêu cầu trước khi cấu hình."],
 ["14","Mô hình chấm điểm lead hoạt động tốt lúc ra mắt nhưng hành vi khách đã thay đổi. Biện pháp nào phù hợp nhất?","Theo dõi sai số theo thời gian và nhóm, kiểm định lại trước khi cập nhật","Giữ nguyên mô hình vì từng đạt kết quả tốt","Chỉ đánh giá trên tập huấn luyện cũ","Xóa các trường hợp dự báo sai khỏi dữ liệu đánh giá","Khi phân bố thay đổi, chất lượng dự báo có thể giảm. Cần đo lại trên dữ liệu mới và kiểm tra tác động từng nhóm."],
 ["15","Chi phí linh kiện thấp nhưng thiếu một chiếc là dây chuyền dừng, thị trường chỉ có một nguồn. Ưu tiên mua hàng nào phù hợp nhất?","Bảo đảm nguồn bằng dự trữ phù hợp và tìm phương án thay thế","Chỉ đàm phán giảm thêm vài phần trăm đơn giá","Bỏ theo dõi vì tỷ trọng chi tiêu thấp","Cắt toàn bộ tồn kho để tối ưu vốn","Giá mua thấp không phản ánh thiệt hại khi gián đoạn. Cần xét khả năng thay thế và tác động vận hành."],
 ["15","Xưởng liên tục hẹn trả máy sai do không biết tiến độ linh kiện. Cách kết nối SRM và CRM nào hữu ích nhất?","Đồng bộ ngày giao linh kiện dự kiến với phiếu sửa và báo khách khi thay đổi","Tăng số quảng cáo dịch vụ sửa chữa","Tách riêng lịch nhập hàng khỏi bộ phận chăm sóc","Đóng phiếu ngay khi đã đặt linh kiện","Tín hiệu từ nhà cung cấp giúp cập nhật lời hứa với khách và xử lý chậm trễ chủ động."],
 ["3","Một cửa hàng thiết bị học tập muốn biến sinh viên đến mua lần đầu thành khách hàng lâu dài. Trình bày khái niệm vòng đời khách hàng, phân tích ba giai đoạn chính. Với mỗi giai đoạn, đề xuất một hành động và một KPI.","Vòng đời mô tả diễn biến quan hệ theo thời gian. Góc nhìn quản trị gồm thu hút, duy trì và phát triển, có thể đan xen sau lần mua đầu.","Thu hút đúng đối tượng qua buổi trải nghiệm thiết bị cho tân sinh viên. Đo số người mua lần đầu hoặc CAC từ sự kiện.","Giữ chân bằng hướng dẫn sử dụng và hỏi thăm sau bảo hành. Đo tỷ lệ khách của nhóm đầu kỳ tiếp tục mua trong kỳ sau.","Phát triển bằng gợi ý phụ kiện tương thích hoặc nâng cấp đúng nhu cầu. Đo tỷ lệ mua kèm hoặc lợi nhuận tăng thêm trên khách cũ."],
 ["4","Một chuỗi bán lẻ dự định thu phí hủy rất cao để giữ khách. Phân biệt giữ chân tích cực và giữ chân bằng rào cản, đề xuất hai biện pháp thay thế và giải thích khi nào nên cân nhắc kết thúc quan hệ.","Giữ chân tích cực tạo lý do tự nguyện ở lại. Phí hủy tăng chi phí chuyển đổi, có thể giữ hành vi nhưng gây bất mãn và truyền miệng xấu.","Biện pháp thứ nhất là chủ động xử lý nguyên nhân khiếu nại, hẹn thời gian và kiểm tra sau xử lý. Đo tỷ lệ khiếu nại lặp.","Biện pháp thứ hai là quyền lợi hội viên phù hợp lịch sử mua, như kiểm tra máy định kỳ. So tỷ lệ quay lại và chi phí ưu đãi với nhóm tương đương.","Cân nhắc chấm dứt khi đóng góp ròng dài hạn âm, ít giá trị chiến lược và thử điều chỉnh vẫn thất bại. Xử lý cam kết còn lại, thông báo minh bạch. Khiếu nại riêng lẻ chưa đủ căn cứ."],
 ["13","Công ty 20 người cần CRM trong một tháng, ít nhân lực IT. So sánh thuê SaaS với tự vận hành CRM nguồn mở. Nêu hai ví dụ cho mỗi hướng, chọn giải pháp và giải thích cách kiểm soát rủi ro.","SaaS như Salesforce Sales Cloud và HubSpot CRM thường giảm khâu chuẩn bị hạ tầng, đổi lại có chi phí định kỳ và phụ thuộc dịch vụ đối tác.","Có thể tự vận hành Odoo Community hoặc SuiteCRM để chủ động tùy chỉnh. Phải tính công cài đặt, bảo trì, sao lưu, nâng cấp và hỗ trợ.","Ưu tiên thử SaaS với quy trình chuẩn vì thời gian ngắn, ít IT. So tổng chi phí theo số người dùng và khả năng tích hợp trước khi ký.","Thử xuất và nhập lại dữ liệu, phân quyền, kiểm tra hỗ trợ và điều kiện chuyển đổi. Giấy phép nguồn mở và cách cung cấp dịch vụ là hai chiều riêng."],
 ["3","Một hãng tai nghe muốn bán cho cả người chưa từng dùng tai nghe không dây và khách đang dùng hãng khác. Phân biệt hai kiểu khách mới, vận dụng Conversion Model để chọn đối tượng và thiết kế cách tiếp cận.","Mới với ngành hàng là lần đầu dùng loại giải pháp này. Mới với hãng có thể đã có kinh nghiệm ở hãng khác. Hai thuộc tính có thể cùng đúng.","Với người chưa dùng, giảm bất định bằng trải nghiệm tại quầy và hướng dẫn ghép nối. Đo tỷ lệ từ thử sang mua.","Trong nhóm của đối thủ, ưu tiên người sẵn sàng đổi (available) hoặc đang cân nhắc ngang nhau (ambivalent) nếu có tiềm năng sinh lợi.","Cho nhóm muốn đổi trải nghiệm so sánh phù hợp nhu cầu và đề nghị thu cũ đổi mới. Đo CAC, tỷ lệ chuyển đổi và đóng góp sau mua theo từng nhóm."],
 ["3","Kênh A tốn 36 triệu, tạo 900 lead và 90 khách mới. Kênh B tốn 40 triệu, tạo 500 lead và 100 khách mới. Đóng góp vòng đời trước CAC tương ứng 650 và 730 nghìn đồng/khách. Tính tỷ lệ chuyển đổi, CAC, giá trị ròng và đề xuất phân bổ ngân sách.","Tỷ lệ chuyển đổi A = 90/900 = 10%, B = 100/500 = 20%. Dùng số lead từng kênh làm mẫu số.","CAC của A = 36 triệu/90 = 400 nghìn. B = 40 triệu/100 = 400 nghìn. Hai kênh ngang nhau về CAC.","Đóng góp sau CAC của A = 250 nghìn/khách, tổng 22,5 triệu. B = 330 nghìn/khách, tổng 33 triệu.","Ưu tiên thử tăng ngân sách B do đóng góp trên khách và trên chi phí cao hơn. Kiểm tra độ bão hòa và chất lượng nhóm mới trước khi nhân rộng."],
 ["7","Trung tâm ngoại ngữ có lead từ hội thảo, web và mạng xã hội. Thiết kế quy trình từ thu thập lead đến khi tư vấn và nhập học, kết hợp MA và SFA. Nêu cách tránh gọi trùng và cách đo hiệu quả.","Ghi nguồn, khóa học quan tâm, kênh liên hệ được đồng ý. Chuẩn hóa thông tin và đối chiếu hồ sơ để gộp đúng một người.","MA gửi tài liệu đúng nhu cầu, ghi nhận hành vi và chấm điểm theo tín hiệu như đăng ký học thử. Dừng luồng khi đã nhập học hoặc từ chối.","SFA giao một người chịu trách nhiệm, đặt hạn gọi, lưu lịch sử chung và chuyển qua các bước tư vấn, học thử, đăng ký, thắng hoặc mất kèm lý do.","Đo thời gian phản hồi, tỷ lệ gọi trùng, tỷ lệ chuyển đổi qua từng bước và CAC theo nguồn. Dùng điểm rơi lớn nhất để chọn bước cải thiện."],
 ["4","Đầu kỳ có 1.000 khách, doanh số 2 tỷ và lợi nhuận 300 triệu. Cuối kỳ có 1.080 khách, gồm 230 khách mới và không có tái kích hoạt. Nhóm giữ lại tạo doanh số 2,1 tỷ và lãi 270 triệu kỳ này. Tính ba tỷ lệ giữ chân, giải thích và đề xuất hành động.","Giữ được 1.080 − 230 = 850 khách gốc. Tỷ lệ thô 850/1.000 = 85%, churn 15%.","Tỷ lệ theo doanh số = 2,1/2 = 105%. Doanh số nhóm ở lại tăng đủ bù phần khách đã mất.","Tỷ lệ theo lợi nhuận = 270/300 = 90%. Biên lãi của nhóm kỳ này khoảng 12,86%, thấp hơn 15% của nhóm gốc kỳ trước.","Kiểm tra chiết khấu, cơ cấu hàng và chi phí phục vụ theo nhóm. Thử điều chỉnh ưu đãi và đo lại cả lợi nhuận lẫn tỷ lệ ở lại, tránh kết luận chỉ từ doanh số."],
 ["2","Một dịch vụ giao hàng có 240 người chấm 9–10, 100 người chấm 7–8 và 60 người chấm 0–6 về khả năng giới thiệu. Tính NPS, giải thích vì sao mua lại chưa chứng minh trung thành và áp dụng Kano để nâng trải nghiệm.","Tổng mẫu 400. Tỷ lệ ủng hộ 60%, phản đối 15%, NPS = 45 điểm. Người trung lập vẫn thuộc mẫu số.","Có thể khách mua lại do thiếu lựa chọn hoặc chi phí đổi cao. Kết hợp hành vi mua, thái độ và phỏng vấn lý do để đánh giá.","Theo Kano, giao đúng hàng là yêu cầu cơ bản, tốc độ giao có thể là yếu tố hiệu năng. Ưu tiên xử lý sai hàng rồi cải thiện thời gian.","Ví dụ gây thích thú là chủ động đề xuất giờ nhận thuận tiện khi mưa. Kiểm chứng phân loại bằng phản hồi và theo dõi NPS, lỗi giao cùng tỷ lệ mua lại."],
 ["6","Doanh nghiệp có ba tài khoản. A lãi cao nhưng sắp hết hợp đồng. B mới có lãi thấp nhưng có khả năng mở thị trường mới. C doanh thu lớn song liên tục lỗ do hỗ trợ riêng. Dùng CPM để đề xuất chiến lược cho từng tài khoản và KPI theo dõi.","Phân tích đồng thời lợi nhuận sau phục vụ, giá trị tương lai, rủi ro và vai trò chiến lược. Không xếp hạng đơn thuần theo doanh thu.","A cần bảo vệ quan hệ. Họp trước kỳ gia hạn, xử lý vấn đề còn mở, đo tỷ lệ gia hạn và lợi nhuận giữ lại.","B có thể là người mở cửa. Thử đầu tư có giới hạn, đo số cơ hội được giới thiệu và giá trị chuyển đổi trong kỳ thử.","C cần bóc tách chi phí, thử hỗ trợ tự phục vụ hoặc báo giá gói riêng. Theo dõi lãi sau thay đổi rồi mới cân nhắc thu hẹp quan hệ."],
 ["11","Cửa hàng lưu một khách thành nhiều hồ sơ ở web, quầy và tổng đài. Trình bày sáu bước phát triển cơ sở dữ liệu CRM, cách xử lý trùng và cách dùng STARTS để kiểm tra kết quả.","Xác định chức năng như nhìn xuyên kênh, sau đó xác định yêu cầu thông tin gồm mã khách, giao dịch, yêu cầu hỗ trợ và lựa chọn liên hệ.","Xác định nguồn từ web, POS, tổng đài. Chọn công nghệ lưu trữ và tích hợp hỗ trợ khóa khách chung và lịch sử nhiều giao dịch.","Khi nạp, chuẩn hóa định dạng, xác minh và đối chiếu nhiều thuộc tính. Gộp bản ghi đã xác nhận, giữ liên kết nguồn và kiểm tra tay trường hợp nghi ngờ.","Duy trì định kỳ. Theo STARTS, kiểm tra khả năng chia sẻ, chuyển đến nơi dùng, độ chính xác, tính liên quan, kịp thời và an toàn. Đo tỷ lệ trùng còn lại."],
 ["9","Khách gửi máy sửa qua quầy, gọi tổng đài hai lần vẫn phải kể lại lỗi. Đề xuất quy trình tự động hóa dịch vụ từ nhận máy đến trả máy, có xử lý quá hạn và đánh giá chất lượng.","Mở một phiếu có mã máy, mô tả lỗi, hiện trạng, kênh liên hệ và ngày hẹn. Mọi điểm tiếp xúc dùng chung mã phiếu, truy cập theo vai trò.","Định tuyến theo kỹ năng, cập nhật các bước tiếp nhận, chẩn đoán, chờ duyệt, sửa, kiểm tra và sẵn sàng trả. Mỗi bước có người chịu trách nhiệm.","Đặt ngưỡng cảnh báo trước hạn, chuyển cấp khi có nguy cơ trễ, báo khách lý do cùng mốc hẹn mới và lưu lịch sử thông báo.","Khi bàn giao, xác nhận kết quả và khảo sát. Đo kỹ thuật qua lỗi tái diễn, chức năng qua trải nghiệm giao tiếp, bổ sung tỷ lệ đúng hẹn và CSAT."],
 ["10","Sàn bán lẻ muốn dự báo khách có nguy cơ rời đi trong 60 ngày tới. Phân biệt báo cáo, OLAP và khai phá dữ liệu, rồi thiết kế một quy trình dự báo và kiểm chứng hiệu quả can thiệp.","Báo cáo cho biết tình hình đã xảy ra. OLAP cho phép tách theo kênh, vùng hoặc nhóm. Khai phá dữ liệu tìm mẫu và dự báo từng khách.","Quy định khách còn hoạt động tại ngày chốt, gán nhãn không mua 60 ngày sau đó nếu phù hợp chu kỳ. Biến đầu vào chỉ dùng RFM và phản hồi trước ngày chốt.","Huấn luyện bộ phân loại, kiểm tra trên giai đoạn sau. Xem precision và recall của nhóm rời bỏ thay vì chỉ nhìn độ chính xác chung.","Chọn nhóm có giá trị và khả năng tác động, chia ngẫu nhiên can thiệp và đối chứng. So mức tăng giữ chân và lợi nhuận sau chi phí."],
 ["13","Lập lộ trình triển khai CRM cho chuỗi bán lẻ theo mô hình năm giai đoạn. Nêu sản phẩm đầu ra từng giai đoạn và phân biệt hai loại kết quả cần đánh giá.","Giai đoạn 1 phát triển chiến lược. Phân tích hiện trạng, xác định nhóm ưu tiên, tầm nhìn, KPI và luận chứng đầu tư được duyệt.","Giai đoạn 2 xây nền tảng dự án. Chỉ định chủ dự án, ban chỉ đạo, kế hoạch thay đổi, đào tạo và quản trị rủi ro.","Giai đoạn 3 đặc tả quy trình, khoảng trống dữ liệu và yêu cầu, lập RFP rồi chọn đối tác. Giai đoạn 4 cấu hình, làm mẫu, thử, sửa và triển khai theo đợt.","Giai đoạn 5 so kết quả dự án như phạm vi, thời hạn, ngân sách với kế hoạch. So kết quả kinh doanh như giữ chân, CAC và lợi nhuận với mốc ban đầu."],
 ["13","Phân biệt CRM tại chỗ, SaaS, nguồn mở và phát triển riêng. Một nhà sản xuất có đội IT, cần chạy trong mạng nội bộ và có quy trình báo giá đặc thù. Hãy đề xuất tổ hợp giải pháp có lý do.","Tại chỗ mô tả môi trường vận hành và tăng quyền chủ động hạ tầng, đổi lại cần tự bảo trì. SaaS là thuê ứng dụng do đối tác vận hành, thường nhanh nhưng phụ thuộc dịch vụ.","Nguồn mở nói về quyền theo giấy phép, ví dụ SuiteCRM. Phát triển riêng nói về cách xây hệ thống, bám sát yêu cầu nhưng phải tính chi phí vòng đời.","Có thể triển khai nền tảng mở tại chỗ, thử cấu hình báo giá và viết thêm mô-đun cho phần còn thiếu. Bốn khái niệm thuộc các chiều có thể kết hợp.","Thử trên bộ báo giá mẫu, so tổng chi phí với viết riêng toàn bộ. Kiểm tra điều kiện giấy phép, tích hợp, khả năng nâng cấp, sao lưu và nhân lực dài hạn."],
 ["12","Dự án cần 240 triệu đầu tư ban đầu và 10 triệu vận hành mỗi tháng. Dự kiến mỗi tháng tiết kiệm 18 triệu, tăng lãi đóng góp 12 triệu trước phí vận hành. Lập luận chứng đầu tư trong 24 tháng, bỏ qua chiết khấu và nêu rủi ro thực thi.","Xác định cơ chế tạo lợi ích. Hồ sơ chung giảm nhập lại, nhắc đúng lúc giảm bỏ sót cơ hội. Đo thời gian tiết kiệm và lãi tăng thêm so với mốc cũ.","Lợi ích ròng tháng = 18 + 12 − 10 = 20 triệu. Hoàn vốn đơn giản sau 240/20 = 12 tháng nếu đạt đều ngay từ đầu.","Lợi ích 24 tháng = 720 triệu, tổng chi = 240 + 240 = 480 triệu, ròng 240 triệu. ROI trên tổng chi = 240/480 = 50%.","Kiểm tra kịch bản nhân viên chậm dùng và lợi ích bị tính trùng. Chạy thử, đào tạo theo vai trò và giao người theo dõi từng lợi ích."],
 ["15","Một nhà cung cấp linh kiện giao trễ khiến xưởng thường thất hứa với khách. Phân tích vai trò SRM, đề xuất ba KPI có công thức, một kế hoạch cải tiến và cách nối thông tin với CRM.","SRM quản lý hợp tác, chất lượng, chi phí và rủi ro thiếu nguồn. Giao chậm kéo dài sửa chữa, tăng chi phí liên hệ và làm giảm niềm tin khách.","Đo OTIF = đơn đúng hạn và đủ / tổng đơn đến hạn. Tỷ lệ lỗi = linh kiện lỗi / linh kiện kiểm. Thời gian cung ứng bình quân = tổng thời gian từ đặt đến nhận / số đơn nhận.","Chia sẻ dự báo, phân tích nguyên nhân trễ với nhà cung cấp, thống nhất ngưỡng cảnh báo, người chịu trách nhiệm và kỳ rà soát. Chuẩn bị nguồn thay thế cho linh kiện trọng yếu.","Liên kết mã linh kiện, đơn mua và phiếu sửa. Nếu ngày nhận dự kiến thay đổi, cập nhật hẹn, thông báo khách và đo tỷ lệ trả máy đúng hẹn."],
 ["1","Một chuỗi cửa hàng có dữ liệu giao dịch nhưng ưu đãi đại trà, tỷ lệ mua lại thấp. Áp dụng đủ bốn bước IDIC, chỉ ra vai trò ba dạng CRM và một cách kiểm chứng tác động.","Identify bằng mã khách chung, kết nối lịch sử giao dịch và tùy chọn liên hệ đã ghi nhận tại các kênh.","Differentiate theo nhu cầu, RFM và giá trị kỳ vọng. CRM phân tích cung cấp phân nhóm, CRM chiến lược quyết định nhóm và mục tiêu ưu tiên.","Interact để hỏi đúng lý do chưa quay lại. Customize bằng gợi ý đúng thời điểm như bảo dưỡng theo thiết bị. CRM tác nghiệp thực thi và ghi nhận phản hồi.","Giữ một nhóm đối chứng ngẫu nhiên trong cùng phân khúc. So tỷ lệ mua lại, lãi tăng thêm sau ưu đãi và tỷ lệ từ chối liên hệ."],
 ["2","Khách đã mua bốn năm nhưng đang cân nhắc rời đi sau vài lần trễ hẹn. Dùng mô hình ABI và hai loại cam kết để phân tích, đề xuất phục hồi niềm tin và đo kết quả.","Ability là đủ năng lực thực hiện. Kiểm tra công suất, đào tạo và chỉ đưa mốc hẹn có thể đạt. Đo tỷ lệ hoàn thành đúng hạn.","Benevolence là quan tâm lợi ích của khách. Chủ động đưa phương án thay thế khi trễ, lắng nghe tổn thất và kiểm tra mức hài lòng sau xử lý.","Integrity là đáng tin trong lời hứa. Thừa nhận sai lệch, thống nhất mốc cập nhật và thực hiện đúng. Theo dõi tỷ lệ giữ lời hứa mới.","Bốn năm mua có thể do cam kết tính toán vì khó đổi hoặc do tình cảm. Phỏng vấn nguyên nhân, theo dõi gia hạn tự nguyện, giới thiệu và khiếu nại lặp thay vì dựa riêng vào thâm niên."]
], {topics,cards}={"topics":["Tổng quan về CRM","Quan hệ, niềm tin và lòng trung thành","Thu hút khách hàng","Giữ chân và phát triển khách hàng","Giá trị cảm nhận của khách hàng","Quản trị danh mục khách hàng","Tự động hóa marketing (MA)","Tự động hóa bán hàng (SFA)","Dịch vụ và tự động hóa dịch vụ (SA)","Phân tích khách hàng","Cơ sở dữ liệu khách hàng","Hoạch định và tổ chức CRM","Triển khai hệ thống CRM","Công nghệ và đạo đức trong CRM","Quan hệ nhà cung cấp (SRM)"],"cards":[[1,"Ba dạng CRM khác nhau ở đâu?","Chiến lược chọn khách và cách tạo giá trị. Tác nghiệp tổ chức, tự động hóa tiếp thị, bán hàng, dịch vụ. Phân tích biến dữ liệu thành hiểu biết để ra quyết định."],[1,"IDIC gồm bốn bước nào?","Identify nhận diện → Differentiate phân biệt theo nhu cầu và giá trị → Interact tương tác → Customize cá nhân hóa đề xuất và giao tiếp."],[1,"Chuỗi giá trị CRM và mô hình năm quy trình khác gì nhau?","Chuỗi giá trị đi từ danh mục, hiểu khách, mạng lưới, đề xuất giá trị đến vòng đời. Payne và Frow nhấn mạnh chiến lược, tạo giá trị, tích hợp đa kênh, quản lý thông tin và đánh giá."],[2,"ABI và hai loại cam kết là gì?","Ability là năng lực, Benevolence là thiện chí, Integrity là chính trực. Cam kết cảm xúc đến từ gắn bó, cam kết tính toán đến từ lợi ích và chi phí thay đổi."],[2,"Quan hệ tiến triển qua những giai đoạn nào?","Nhận biết → Thăm dò → Mở rộng → Cam kết → Chấm dứt. Quan hệ có thể kết thúc sớm. Mua lặp lại chưa đủ chứng minh khách yêu thích thương hiệu."],[2,"Theo Kano, có ba nhóm thuộc tính chính nào?","Cơ bản giúp tránh bất mãn. Hiệu năng càng tốt, khách càng hài lòng. Yếu tố gây thích thú tạo bất ngờ khi có. Kỳ vọng thay đổi nên điều gây thích thú có thể dần thành tiêu chuẩn."],[3,"Mới với ngành hàng và mới với công ty khác nhau thế nào?","Lần đầu dùng loại giải pháp đó là mới với ngành hàng. Lần đầu mua từ doanh nghiệp là mới với doanh nghiệp. Khách chuyển từ đối thủ thường thuộc trường hợp thứ hai."],[3,"Conversion Model phân khách như thế nào?","Khách hiện tại từ bền vững đến dễ rời là Entrenched, Average, Shallow, Convertible. Người chưa mua từ dễ thu hút đến khó là Available, Ambivalent, Weakly unavailable, Strongly unavailable."],[3,"Cần quyết định và đo gì khi tìm khách?","Chọn đối tượng, cách tiếp cận và đề xuất. Có thể phối hợp bán hàng cá nhân, networking, quảng cáo, truyền miệng và khuyến mãi. Đo lượng khách mới, CAC và giá trị dài hạn."],[4,"Ba cách đo giữ chân khác nhau ở đâu?","Cố định nhóm gốc rồi so theo số người, doanh thu hoặc lợi nhuận. Hai tỷ lệ giá trị có thể vượt 100%. Loại khách mới và người tái kích hoạt từ ngoài nhóm gốc."],[4,"Giữ chân tích cực và giữ bằng rào cản khác gì?","Dịch vụ tốt, câu lạc bộ, điểm thưởng tạo động lực ở lại. Ràng buộc hợp đồng và chi phí đổi cao làm rời đi khó hơn nhưng không bảo đảm thiện cảm."],[4,"Phát triển hay kết thúc quan hệ?","Thử bán bổ sung, nâng cấp hoặc giảm chi phí phục vụ. Với khách lỗ dài hạn, xét vai trò chiến lược, điều chỉnh giá, tách gói hoặc thiết kế lại dịch vụ trước khi kết thúc có trách nhiệm."],[5,"Khách đánh giá giá trị theo hai góc nhìn nào?","Lợi ích trừ mọi hy sinh như tiền, thời gian, công sức, rủi ro. Hoặc mức đạt mục tiêu của khách. Giá trị trao đổi xuất hiện lúc giao dịch, giá trị sử dụng thể hiện khi dùng."],[5,"Ba định hướng tạo giá trị là gì?","Vận hành xuất sắc ưu tiên hiệu quả và thời gian. Dẫn đầu sản phẩm dựa vào đổi mới. Gần gũi khách hàng dựa vào thấu hiểu và thích ứng sâu."],[5,"7P trong marketing dịch vụ gồm gì?","Product, Price, Place, Promotion là sản phẩm, giá, phân phối, xúc tiến. People, Process, Physical evidence bổ sung con người, quy trình và bằng chứng hữu hình."],[6,"Khi nào nên phát triển một phân khúc?","Đánh giá lợi ích dài hạn, rủi ro, tiềm năng và mức phù hợp năng lực. Chọn tăng đầu tư, bảo vệ, duy trì hay thu hẹp. Xem thêm vai trò tham chiếu và mở cửa thị trường."],[6,"RFM đọc như thế nào?","Recency là thời gian từ lần mua gần nhất, càng ngắn càng gần. Frequency là số lần mua, Monetary là tổng chi tiêu trong kỳ. Phân biệt dữ liệu thô với điểm đã xếp hạng."],[6,"Phân khúc trực giác và phân tích khác gì?","Trực giác dựa vào kinh nghiệm. Phân tích dùng dữ liệu để tìm nhóm tương đồng bên trong, khác biệt giữa nhóm. Mô hình có thể dùng một, hai hoặc ba chiều đánh giá."],[7,"MA vận hành bằng những thành phần nào?","Phần mềm thực thi quy tắc và thuật toán. Một luồng thường có đối tượng, điều kiện kích hoạt, nội dung, kênh, thời gian chờ và điều kiện dừng."],[7,"Phân biệt nhắm mục tiêu và cá nhân hóa?","Nhắm mục tiêu chọn người nhận. Cá nhân hóa điều chỉnh nội dung, thời điểm hoặc ưu đãi cho người đó. Kiểm tra quyền liên hệ, trạng thái giao dịch và giới hạn tần suất."],[7,"Đo tác động tăng thêm thế nào?","Chia ngẫu nhiên thành nhóm nhận tác động và đối chứng tương đương. So chênh lệch chuyển đổi, lãi tăng thêm sau chi phí và tác dụng phụ như hủy đăng ký."],[8,"Lead, opportunity, account và contact là gì?","Lead là đầu mối. Opportunity là cơ hội có giao dịch cụ thể. Trong B2B, account thường là tổ chức, contact là người liên hệ thuộc tổ chức đó."],[8,"SFA hỗ trợ ai và làm gì?","Người bán quản lý lịch hẹn, cơ hội, báo giá CPQ và hợp đồng. Quản lý theo dõi pipeline, dự báo, địa bàn và hiệu suất. CPQ là cấu hình, định giá, báo giá."],[8,"Làm sao tăng mức chấp nhận SFA?","Tăng tính hữu ích và mức dễ dùng cảm nhận. Loại nhập trùng, thiết kế theo vai trò, hướng dẫn bằng việc thật và theo dõi chất lượng cập nhật ngoài số lần đăng nhập."],[9,"Ba thành phần chất lượng theo Grönroos?","Kỹ thuật là kết quả khách nhận được. Chức năng là cách phục vụ. Danh tiếng là ảnh hưởng của hình ảnh nhà cung cấp đến cảm nhận chất lượng."],[9,"SA được dùng ở đâu?","Trung tâm tương tác, tổng đài, helpdesk và dịch vụ hiện trường. Quy trình điển hình gồm tiếp nhận, phân tuyến, xử lý, chuyển cấp khi cần, xác nhận và đóng phiếu."],[9,"SLA, FCR và CSAT khác nhau thế nào?","SLA đặt cam kết như hạn phản hồi. FCR đo giải quyết xong ngay lần liên hệ đầu. CSAT đo tỷ lệ hài lòng theo ngưỡng. Đọc thêm tỷ lệ mở lại để tránh chạy theo tốc độ."],[10,"Báo cáo, OLAP và khai phá dữ liệu khác gì?","Báo cáo theo dõi chỉ tiêu quen thuộc. OLAP phân tích nhiều chiều, đi xuống chi tiết hoặc gộp lên. Khai phá dữ liệu tìm mẫu, nhóm và dự báo."],[10,"Chọn kỹ thuật theo bài toán ra sao?","Có nhãn mua hay không thì phân loại. Dự báo số tiền có thể dùng hồi quy. Tìm nhóm chưa biết dùng phân cụm. Tìm mặt hàng hay đi cùng dùng luật kết hợp."],[10,"Bốn thang đo và 3V là gì?","Định danh chỉ phân loại. Thứ bậc có trật tự. Khoảng có chênh lệch đều. Tỷ lệ có mốc 0 tuyệt đối. Dữ liệu lớn thường xét Volume, Variety, Velocity."],[11,"Sáu bước xây dựng cơ sở dữ liệu CRM?","Xác định chức năng → xác định thông tin cần → tìm nguồn → chọn công nghệ → nạp dữ liệu → duy trì và cập nhật định kỳ."],[11,"STARTS là viết tắt của gì?","Shareable, Transportable, Accurate, Relevant, Timely, Secure. Dữ liệu cần chia sẻ được, chuyển được tới nơi dùng, chính xác, phù hợp, kịp thời và an toàn."],[11,"Làm sao tạo góc nhìn thống nhất về khách?","Chuẩn hóa dữ liệu, kiểm tra hợp lệ và đối chiếu định danh. Xác minh trường hợp dùng chung số liên hệ. Gộp có kiểm soát, giữ lịch sử giao dịch và nguồn bản ghi."],[12,"Một business case cần gì?","Nêu vấn đề, mục tiêu, chi phí, rủi ro, lợi ích, giả định, thời gian và người chịu trách nhiệm đo. Phân biệt lợi ích ngay với lợi ích phụ thuộc thay đổi sau này."],[12,"Có những cấu trúc tổ chức CRM nào?","Theo chức năng, địa lý, sản phẩm, thị trường hoặc khách hàng, và ma trận. KAM tổ chức nguồn lực chuyên trách cho khách trọng yếu. Ma trận cần làm rõ trách nhiệm khi báo cáo nhiều chiều."],[12,"Mạng lưới phụ thuộc lợi ích dùng để làm gì?","Nối năng lực công nghệ với thay đổi trong công việc, lợi ích và mục tiêu đầu tư. Ví dụ hồ sơ chung giảm nhập trùng, rút ngắn thời gian phục vụ, cải thiện trải nghiệm."],[13,"Năm giai đoạn dự án CRM là gì?","Phát triển chiến lược → xây nền tảng dự án → đặc tả nhu cầu và chọn đối tác → thực thi → đánh giá. Quản trị thay đổi cần xuyên suốt dự án."],[13,"Bốn cách gọi SaaS, tại chỗ, nguồn mở, viết riêng có loại trừ nhau?","SaaS mô tả cung cấp dịch vụ, tại chỗ mô tả nơi vận hành, nguồn mở liên quan giấy phép, viết riêng là cách phát triển. Ví dụ có thể tùy chỉnh phần mềm mở để chạy tại chỗ."],[13,"Đánh giá dự án và kinh doanh khác nhau ra sao?","Dự án xem thời hạn, chi phí, phạm vi, chất lượng bàn giao. Kinh doanh xem thay đổi giữ chân, doanh thu, chi phí phục vụ và trải nghiệm so với mốc ban đầu."],[14,"IoT và giao diện hội thoại góp gì cho CRM?","IoT chuyển tín hiệu sử dụng thành cảnh báo dịch vụ. Giao diện hội thoại hỗ trợ hỏi đáp, nên chuyển tiếp ngữ cảnh cho nhân viên khi cần."],[14,"Vì sao công nghệ mới chưa đủ thay đổi CRM?","Văn hóa, cấu trúc phòng ban, quản trị và hệ thống cũ có thể duy trì hành vi cục bộ. Điều chỉnh trách nhiệm và KPI cùng với phần mềm."],[14,"Các nguyên tắc thực hành dữ liệu có trách nhiệm?","Xác định mục đích, giới hạn dữ liệu cần thiết, tôn trọng tùy chọn liên hệ, phân quyền và kiểm tra chất lượng quyết định tự động ở từng nhóm khách."],[15,"SRM bổ trợ CRM như thế nào?","SRM quản trị chất lượng, nguồn cung, chi phí và đổi mới cùng nhà cung cấp. Tình trạng nguyên liệu ảnh hưởng trực tiếp đến lời hứa giao hàng, sửa chữa và trải nghiệm bên mua."],[15,"Phân bổ nỗ lực cho nhà cung cấp ra sao?","Xét ảnh hưởng kinh doanh và rủi ro nguồn cung. Với nguồn trọng yếu, phối hợp dự báo, rà soát định kỳ và chuẩn bị nguồn thay thế. Với hàng thông dụng, chuẩn hóa và giảm chi phí giao dịch."],[15,"Chọn nhà cung cấp theo những chỉ số nào?","Đánh giá chi phí toàn vòng đời, tỷ lệ lỗi, OTIF và thời gian cung ứng. Chuẩn hóa các điểm cùng chiều trước khi nhân trọng số. Theo dõi nguyên nhân sai lệch và kế hoạch cải tiến."]]}
, sources=["https://www.studocu.vn/vn/document/truong-dai-hoc-cong-nghe-thong-tin-dai-hoc-quoc-gia-thanh-pho-ho-chi-minh/quan-tri-quan-he-khach-hang-va-nha-cung-cap/tong-hop-on-thi-cuoi-ky-crm/115936850","https://www.studocu.vn/vn/document/truong-dai-hoc-cong-nghe-thong-tin-dai-hoc-quoc-gia-thanh-pho-ho-chi-minh/quan-tri-quan-he-khach-hang-va-nha-cung-cap/on-thi-crm-cuoi-ky/115409953"];

const icons={
paper:'M6 3h8l5 5v13H5V3h1M14 3v6h5M8 13h8M8 17h5',
book:'M12 6v15M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2Z',
cards:'M7 6V4q0-2 2-2h10q2 0 2 2v12q0 2-2 2h-1M5 6h10q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V8q0-2 2-2Zm2 5h6m-6 4h4',
history:'M3 5v5h5M3 10a9 9 0 1 1 1.5 7M12 7v5l3 2',
moon:'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z',
sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',
shuffle:'M3 5h2q3 0 5 4l4 7q2 3 5 3h2m-3-3 3 3-3 3M3 19h2q3 0 5-4M14 8q2-3 5-3h2m-3-3 3 3-3 3',
zap:'M13 2 4 14h7l-1 8 10-13h-8l1-7Z',
go:'M9 5l7 7-7 7',prev:'m15 5-7 7 7 7',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2',
check:'M4 12l5 5L20 6',x:'M6 6l12 12M18 6 6 18',
mc:'M10 6h11M10 12h11M10 18h11M2 5l2 2 3-4M2 12l2 2 3-4M2 19l2 2 3-4',
pen:'M4 16 17 3a1.6 1.6 0 0 1 2 0l2 2a1.6 1.6 0 0 1 0 2L8 20l-5 1 1-5ZM15 5l4 4M4 16l4 4',
save:'M6 3h12q1 0 1 1v17l-7-5-7 5V4q0-1 1-1Z',
wrong:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M9 9l6 6m0-6-6 6',
calc:'M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2ZM8 6h8v2H8zM8 12h.1m3.9 0h.1m3.9 0h.1M8 15h.1m3.9 0h.1m3.9 0v3M8 18h.1m3.9 0h.1',
info:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 11v5m0-9v.1',
chart:'M4 20v-6m6 6V9m6 11V4m5 16H2',flag:'M5 22V4q3-3 7-1t8 0v11q-4 2-8 0t-7 1',
repeat:'M3 11a9 9 0 1 1 2 7M3 4v7h6',
cap:'M1 9l11-6 11 6-11 6zM5 11v6q7 6 14 0v-6M22 10v7',layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5'
}
const $=id=>document.getElementById(id), D=$('dlg'), main=$('main')
const I=(k,fill=false)=>`<svg aria-hidden="true" class="i" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[k]}"/></svg>`
const btn=(txt,click,cls='',ico='')=>`<button class="btn ${cls}" onclick="${click}">${ico?I(ico):''}${txt}</button>`
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pad=n=>String(n).padStart(2,'0'), fmt=n=>Number(n.toFixed(2)).toLocaleString('vi-VN')
const rand=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
const series=(n,from=0)=>Array.from({length:n},(_,i)=>i+from)
const all=series(210),ess=series(18,210),codes=['Kiến thức nền tảng','Thu hút khách hàng','Giữ chân và giá trị','Dữ liệu và dịch vụ','Triển khai CRM','Tình huống tổng hợp']
const nameOf=i=>'Đề '+pad(i+1)+' · '+codes[i], colors=['#3766f7','#8a59e6','#00a384','#ec8b27','#dd588c','#378bce']
const key='ec213.crm.study.1'
let db={done:[],active:{},saved:[],errors:[],known:[],dark:false},volatile=false
try{Object.assign(db,JSON.parse(studyStore.getItem(key)||'{}'))}catch{volatile=true}
let page=0,filter='all',cur=null,review=false,idx=0,toastTime
function save(){try{studyStore.setItem(key,JSON.stringify(db))}catch{volatile=true;toast('Không thể lưu lâu dài. Hãy giữ trang này mở.')}}
function toast(msg){clearTimeout(toastTime);$('toast').textContent=msg;toastTime=setTimeout(()=>$('toast').textContent='',2900)}
function modal(title,body,actions=''){
 D.innerHTML=`<div class="modal"><div class="between"><h2 id="dialogTitle">${title}</h2><button class="icon" aria-label="Đóng" onclick="D.close()">${I('x')}</button></div><div class="body">${body}</div>${actions?'<div class="actions">'+actions+'</div>':''}</div>`
 if(!D.open)D.showModal();D.scrollTop=0
}
D.addEventListener("close",()=>{if(!D.open)D.innerHTML=""})
D.onclick=e=>{if(e.target===D)D.close()}
function header(){
 UIT.theme(db.dark)
 $('header').innerHTML=`<nav class="uit-nav" aria-label="Ôn thi CRM">${['Đề thi thử','Ôn theo chương','Flashcard','Lịch sử'].map((x,i)=>`<button class="navbtn ${page===i?'on':''}" ${page===i?'aria-current="page"':''} onclick="navTo(${i})">${I(['paper','book','cards','history'][i])}${x}</button>`).join('')}</nav>
 <div class="tools"><button onclick="formulas()" aria-label="Công thức">${I('calc')}<span>Công thức</span></button><b></b>${UIT.modeButton('onclick="db.dark=UIT.flip();save()"')}</div>`
}
function view(html,top=true){header();main.innerHTML=(volatile?'<p class="notice">Trình duyệt không cho lưu lâu dài. Dữ liệu chỉ được giữ khi trang còn mở.</p>':'')+html+`<footer><button onclick="sourcesInfo()">${I('info')} Tài liệu tham khảo và cách tính điểm</button></footer>`;if(top)window.scrollTo(0,0)}
function navTo(i){D.close();cur=null;review=false;page=i;[home,chapters,flash,historyView][i]()}
const fileIcon=i=>`<span class="file" style="--t:${colors[i]}"><svg viewBox="0 0 40 44" aria-hidden="true"><path d="M7 7Q7 3 11 3H25L34 12V37Q34 41 30 41H11Q7 41 7 37Z" fill="currentColor"/><path d="M24 3V10Q24 13 27 13H34Z" fill="white" opacity=".62"/><path d="M14 20h13m-13 6h13m-13 6h8" fill="none" stroke="white" stroke-linecap="round" stroke-width="2.4"/></svg></span>`
const meta=(n=35,m=3,time=60)=>`<div class="meta">${n?`<span>${I('mc')}${n} trắc nghiệm</span>`:''}${m?`<span>${I('pen')}${m} tự luận</span>`:''}${time?`<span>${I('clock')}${time} phút</span>`:''}</div>`
const line=(label,k,color,click,num)=>`<button class="line" onclick="${click}"><span class="sq tint" style="--t:${color}">${I(k)}</span>${label}<span class="end">${num!=null?`<span class="num">${num}</span>`:''}</span>${I('go')}</button>`
function home(){
 rememberCrm("home")
 let exams=db.done.filter(s=>s.exam),count=new Set(exams.filter(s=>s.code>=0).map(s=>s.code)).size,pct=Math.round(100*count/6)
 let graded=exams.filter(complete),avg=graded.length?fmt(graded.reduce((v,s)=>v+score(s),0)/graded.length):'—'
 view(`<section class="hero">${$('art').innerHTML}
 <div class="code"><em>EC213</em><span>Quản trị quan hệ khách hàng và nhà cung cấp</span></div>
 <h1>Ôn thi cuối kỳ CRM</h1>
 <p>6 đề thi thử · 210 câu trắc nghiệm · 18 câu tự luận</p>
 <div class="actions">${btn('Làm đề ngẫu nhiên',"prepare(-1)",'primary','shuffle')}${btn('Luyện nhanh',"quick()",'','zap')}</div></section>
 <div class="layout"><section><div class="between titlebar"><div class="flex"><h2>Danh sách đề thi</h2><span class="num" id="count">6</span></div>
 <select aria-label="Lọc đề thi" id="filter" onchange="filter=this.value;rows()"><option value="all">Tất cả trạng thái</option><option value="new">Chưa làm</option><option value="active">Đang làm</option><option value="done">Đã nộp</option></select></div><div class="stack" id="rows"></div></section>
 <aside class="stack"><section class="panel"><div class="between"><h3>Tiến độ của bạn</h3><span class="flexlabel blue">${I('chart')}</span></div>
 <div class="stat"><div class="ring" style="--pct:${pct}%"><div>${pct}%<small>Hoàn thành</small></div></div>
 <div class="lines"><span class="muted">Đề đã nộp</span><b>${count} / 6</b><span class="muted">Điểm trung bình</span><b>${avg} / 10</b></div></div>
 <hr>${line('Câu trả lời sai','wrong','var(--red)',"practice('errors')",db.errors.length)}${line('Câu đã lưu','save','var(--amber)',"practice('saved')",db.saved.length)}</section>
 <section class="panel"><h3>Ôn tập trọng tâm</h3><div class="topgap">${line('Luyện tự luận','pen','#9361ef',"practice('essay')",18)}${line('Bài tập tính toán','calc','#00a587',"practice('calc')",calculations.length)}${line('Ghép thuật ngữ','layers','#d97515',"extra('pairs')",30)}${line('Tình huống đúng / sai','mc','#cc5096',"extra('situations')",16)}${line('Thẻ ghi nhớ','cards','var(--blue)',"navTo(2)",45)}</div></section>
 ${Object.keys(db.active).length?`<section class="panel"><h3>Bài làm dở</h3>${Object.values(db.active).map(s=>line(esc(s.title),'history','var(--blue)',`resume('${safeCrmKey(s.key)}')`)).join('')}</section>`:''}
 </aside></div>`)
 $('filter').value=filter;rows()
}
function rows(){
 let n=0
 $('rows').innerHTML=codes.map((x,i)=>{
 let active=db.active['exam'+i],done=db.done.find(s=>s.code===i&&s.exam),state=active?'active':done?'done':'new'
 if(filter!='all'&&state!==filter)return ''
 n++
 let badge=active?'Đang làm':done?(complete(done)?fmt(score(done))+' / 10':'Đã nộp'):'Chưa làm'
 return `<article class="row">${fileIcon(i)}<div class="grow"><div class="rowtitle"><h3>${nameOf(i)}</h3><span class="pill tint" style="--t:${active?'var(--blue)':done?'var(--green)':'var(--soft)'}">${badge}</span></div>${meta(35,3,active?active.minutes:60)}</div>${btn((active?'Tiếp tục':done?'Làm lại':'Bắt đầu')+I('go'),'prepare('+i+')')}</article>`
 }).join('')||empty('Chưa có đề phù hợp','Bạn có thể đổi bộ lọc để xem các đề khác.','Xem tất cả',"filter='all';$('filter').value=filter;rows()")
 $('count').textContent=n
}
const empty=(title,txt,label,action)=>`<div class="panel empty">${I('book')}<h3>${title}</h3><p class="muted">${txt}</p>${btn(label,action,'primary')}</div>`
function sourcesInfo(){
 modal('Tài liệu và cách chấm',`<p>Đề luyện tự soạn cho EC213. Phạm vi dựa trên 14 chương slide, giáo trình <i>Customer Relationship Management</i> (Prior, Buttle và Maklan, ấn bản 5), phần SRM bổ sung và hai bản xem trước trên Studocu.</p>
 <p><a class="blue" target="_blank" rel="noopener noreferrer" href="${sources[0]}">Tổng hợp ôn thi Cuối kỳ CRM ↗</a><br><a class="blue" target="_blank" rel="noopener noreferrer" href="${sources[1]}">Ôn thi CRM Cuối kỳ ↗</a></p>
 <hr><p>Quy ước luyện tập, không phải thang điểm chính thức. Mỗi câu trắc nghiệm đúng được 0,2 điểm. Mỗi câu tự luận có 4 ý tham khảo, mỗi ý đạt được 0,25 điểm. Thời gian mặc định 60 phút, có thể đổi trước khi thi.</p>
 <p>Tiến độ tính trên 6 đề cố định đã nộp. Điểm trung bình tính các lần thi đã tự chấm xong, kể cả đề ngẫu nhiên. Lịch sử được lưu trên máy và đồng bộ khi bạn đăng nhập Google. Đồng hồ thi vẫn chạy khi rời bài.</p>`)
}
function formulas(){
 const list=[
 ['CAC · Chi phí thu hút','Tổng chi phí thu hút / số khách mới. Không dùng số lead thay khách.'],
 ['Chuyển đổi, CTR và tần suất','Chuyển đổi = số đạt bước đích / số ở bước đầu. CTR = số lượt nhấp / lượt hiển thị. Tần suất = lượt hiển thị / số người tiếp cận duy nhất.'],
 ['Giữ chân và rời bỏ','CRR = khách trong nhóm đầu kỳ còn ở cuối kỳ / số đầu kỳ. Có thể lấy cuối kỳ trừ khách mới nếu không có người tái kích hoạt ngoài nhóm gốc. Churn = 1 − CRR.'],
 ['Giữ chân theo doanh số hoặc lợi nhuận','Giá trị kỳ này từ khách giữ lại / giá trị kỳ gốc của toàn nhóm đầu kỳ. Cùng dùng doanh số hoặc cùng dùng lãi. Có thể vượt 100%.'],
 ['CLV ròng có chiết khấu','Cộng từng khoản đóng góp ròng kỳ vọng ở kỳ t chia cho (1 + r)ᵗ, sau đó trừ CAC một lần. r là tỷ lệ chiết khấu mỗi kỳ.'],
 ['NPS và CSAT','NPS = % chấm 9–10 trừ % chấm 0–6, lấy mẫu số là mọi phản hồi hợp lệ. CSAT = số phản hồi hài lòng theo ngưỡng / tổng phản hồi hợp lệ.'],
 ['RFM và tỷ trọng ví','R = thời gian từ lần mua cuối, F = số lần mua, M = tổng chi trong kỳ. Tỷ trọng ví = chi tại hãng / tổng chi cùng ngành hàng của một khách.'],
 ['Bán hàng','Win rate = thắng / (thắng + thua). Pipeline kỳ vọng = tổng của giá trị từng cơ hội nhân xác suất thắng tương ứng.'],
 ['Hiệu quả đầu tư','ROI = (lợi ích − chi phí) / chi phí. Hoàn vốn đơn giản = vốn ban đầu / lợi ích ròng mỗi kỳ nếu dòng tiền đều.'],
 ['Dịch vụ và nhà cung cấp','FCR = yêu cầu giải quyết ngay lần đầu / tổng yêu cầu. OTIF = đơn vừa đúng hạn vừa đủ / tổng đơn đến hạn. Điểm tổng = tổng các điểm tiêu chí nhân trọng số tương ứng.']]
 modal('Sổ tay công thức','<p class="muted">Nhân tỷ lệ với 100 khi viết dưới dạng phần trăm. NPS báo theo điểm.</p><br>'+list.map(r=>`<div class="formula"><b>${r[0]}</b><span>${r[1]}</span></div>`).join(''))
}

const calculations=[4,9,10,15,34,38,40,44,46,55,56,59,69,79,80,81,91,94,104,109,110,114,116,123,124,138,144,149,151,156,174,183,185,186,195,197,199,204]
const chapterName=i=>i===15?'Bổ sung':'Chương '+pad(i)
const tagged=(arr,t)=>arr.filter(id=>+bank[id][0]===t)
function chapters(){
 rememberCrm("chapters")
 view(`<div class="between page wrapline"><div><h1>Ôn theo chương</h1><p class="muted">14 chương CRM và chuyên đề nhà cung cấp. Chọn một mục để xem tóm tắt hoặc luyện câu hỏi.</p></div>${btn('Sổ tay công thức','formulas()','','calc')}</div>
 <section class="topics">${topics.map((x,j)=>{
 const i=j+1,m=tagged(all,i).length,e=tagged(ess,i).length
 return `<article class="panel"><button class="topicHead" onclick="topic(${i})"><div><small>${chapterName(i)}</small><h3>${x}</h3>${meta(m,e,0)}</div>${I('go')}</button></article>`
 }).join('')}</section>`)
}
function topic(t){
 rememberCrm("topic/"+t)
 view(`<div class="slim"><button class="muted" onclick="chapters()">${I('prev')}Các chương</button><div class="page topgap"><span class="blue">${chapterName(t)}</span><h1>${topics[t-1]}</h1></div><div class="panel">
 ${cards.filter(r=>r[0]===t).map(r=>`<details open><summary>${r[1]}</summary><p>${r[2]}</p></details>`).join('')}
 <div class="actions">${btn('Luyện '+tagged(all,t).length+' câu trắc nghiệm',`practice('ch',${t})`,'primary','mc')}${tagged(ess,t).length?btn('Luyện tự luận',`practice('tl',${t})`,'','pen'):''}${btn('Học thẻ','page=2;flash('+t+')','','cards')}</div></div></div>`)
}
let deck=[],pos=0,back=false,topicNo=0
function flash(t=0){
 topicNo=Number(t);deck=series(cards.length).filter(i=>!topicNo||cards[i][0]===topicNo);pos=0;back=false;renderCard(true)
}
function renderCard(top=false){
 const id=deck[pos], c=cards[id], known=db.known.includes(id)
 rememberCrm("card/"+id+"/"+topicNo)
 view(`<div class="slim"><div class="page between wrapline"><div><h1>Thẻ ghi nhớ</h1><p class="muted">Đã thuộc ${db.known.length} / 45 thẻ</p></div>
 <select aria-label="Chọn chương" onchange="flash(this.value)"><option value="0">Tất cả chương</option>${topics.map((x,i)=>`<option value="${i+1}" ${topicNo===i+1?'selected':''}>${chapterName(i+1)} · ${x}</option>`).join('')}</select></div>
 <div class="between"><b>Thẻ ${pos+1} / ${deck.length}</b><button class="blue" onclick="deck=rand(deck);pos=0;back=false;renderCard()">${I('shuffle')} Trộn thẻ</button></div>
 <button class="panel card" onclick="back=!back;renderCard()"><span class="blue">${topics[c[0]-1]}</span><strong class="${back?'back':''}">${c[back?2:1]}</strong><span class="muted flexlabel">${I('repeat')}Chạm để xem ${back?'câu hỏi':'đáp án'}</span></button>
 <div class="between">${btn('Trước','moveCard(-1)','','prev')}${btn(known?'Đã thuộc':'Đánh dấu thuộc',`toggle('known',${id});renderCard()`,known?'green':'primary','check')}${btn('Sau'+I('go'),'moveCard(1)')}</div></div>`,top)
}
function moveCard(n){pos=(pos+n+deck.length)%deck.length;back=false;renderCard()}
function toggle(k,id){if(db[k].includes(id))db[k]=db[k].filter(x=>x!==id);else db[k].push(id);save()}
function quick(){
 modal('Luyện nhanh',`<p>Chọn số câu trắc nghiệm ngẫu nhiên. Bạn có thể xem giải thích sau từng câu, không giới hạn thời gian.</p><label><b>Số câu</b><select id="qty"><option>10</option><option>15</option><option>20</option><option>35</option></select></label>`,btn('Bắt đầu luyện',`practice('fast',+$('qty').value)`,'primary','zap'))
}
function prepare(i){
 let title=i<0?'Đề ngẫu nhiên':nameOf(i),key='exam'+i
 if(db.active[key])return resume(key)
 modal(title,`<div class="notice">${i<0?'Trộn câu từ 6 đề, giữ đủ 14 chương và phần SRM.':'Trọng tâm tự luận theo tên đề. Trắc nghiệm bao quát toàn môn.'}${meta(35,3,0)}</div>
 <p class="topgap">Trắc nghiệm chấm tự động 7 điểm. Tự luận tự chấm 3 điểm theo gợi ý sau khi nộp.</p><br><label><b>Thời gian thi thử</b><select id="minutes"><option value="60">60 phút</option><option value="90">90 phút</option><option value="120">120 phút</option><option value="0">Không giới hạn</option></select></label>
 <p class="muted topgap">Đồng hồ vẫn chạy nếu bạn rời bài. Hết giờ, hệ thống sẽ tự nộp.</p>`,btn('Vào làm bài','beginExam('+i+')','primary','clock'))
}
function beginExam(i){
 let ids=i<0?rand(series(15,1).flatMap(t=>rand(tagged(all,t)).slice(0,tagged(series(35),t).length))):series(35,35*i)
 ids.push(...(i<0?rand(ess).slice(0,3):series(3,210+3*i)))
 start('exam'+i,i<0?'Đề ngẫu nhiên':nameOf(i),ids,true,+$('minutes').value,i)
}
function practice(k,t=0){
 let key=k+t
 if(db.active[key])return resume(key)
 const modes={errors:['Ôn câu sai',db.errors],saved:['Câu đã lưu',db.saved],essay:['Luyện tự luận',ess],calc:['Bài tập tính toán',calculations],fast:['Luyện nhanh',rand(all).slice(0,t)],ch:[topics[t-1],tagged(all,t)],tl:['Tự luận · '+topics[t-1],tagged(ess,t)]}
 const [title,ids]=modes[k]
 if(!ids.length)return modal(title,`<p>${k==='errors'?'Khi bạn nộp bài, các câu trắc nghiệm trả lời sai sẽ có ở đây. Làm đúng trong lần nộp tiếp theo để xóa câu khỏi danh sách.':'Chọn biểu tượng dấu trang trên câu hỏi để lưu vào đây.'}</p>`,btn('Đã hiểu','D.close()','primary'))
 start(key,title,k==='essay'||k==='tl'?[...ids]:rand(ids))
}
function start(key,title,ids,exam=false,minutes=0,code=null){
 const now=Date.now()
 let s={key,title,ids,exam,minutes,code,start:now,end:minutes?now+minutes*60000:0,answers:{},rubric:{},rated:[],shown:[],orders:ids.map(id=>id<210?rand([0,1,2,3]):[]),at:0}
 db.active[key]=s;if(!key.startsWith("q"))save();resume(key)
}
function resume(key){
 D.close();let s=db.active[key]
 if(!s){navTo(3);return}
 cur=s;idx=s.at;review=false;page=s.exam?0:page;draw();tick()
}
const multiple=s=>s.ids.filter(id=>id<210),written=s=>s.ids.filter(id=>id>=210)
const answered=(s,id)=>id<210?s.answers[id]!=null:!!s.answers[id]?.trim()
const right=(s,id)=>s.answers[id]===0
const correct=s=>multiple(s).filter(id=>right(s,id)).length
const totalDone=s=>s.ids.filter(id=>answered(s,id)).length
const complete=s=>written(s).every(id=>s.rated.includes(id))
const pts=(s,id)=>(s.rubric[id]||[]).length*.25
const essayScore=s=>written(s).reduce((v,id)=>v+pts(s,id),0)
const score=s=>correct(s)*.2+essayScore(s)
const duration=n=>pad(Math.floor(n/60))+':'+pad(n%60)
function tick(){
 let changed=false,auto=false
 for(let s of Object.values(db.active)){
  if(s.end&&Date.now()>=s.end){
   finish(s,true);changed=true
   if(s===cur){auto=true;D.close();result(s)}else toast('Đã hết giờ và nộp '+s.title)
  }
 }
 if(changed&&!auto&&!cur&&!D.open){if(page===0)home();if(page===3)historyView()}
 if(cur&&!review&&cur.end&&$('time')){
  let secs=Math.max(0,Math.ceil((cur.end-Date.now())/1000))
  $('time').textContent=duration(secs);$('time').classList.toggle('red',secs<300)
 }
}
function leave(){
 if(!review && cur.key.startsWith("q") && !totalDone(cur) && !cur.shown.length){delete db.active[cur.key];save();return navTo(0)}
 if(review)return result(cur)
 navTo(cur.exam?0:3)
}
function go(i){if(!cur||i<0||i>=cur.ids.length)return;idx=i;if(!review){cur.at=i;save()}draw();tick()}
function pins(s){
 const group=essay=>s.ids.map((id,i)=>{
 if(essay!==(id>=210))return ''
 let filled=answered(s,id),mark=db.saved.includes(id)
 let state=(review||s.shown.includes(id))&&!essay&&filled?(right(s,id)?'right':'wrong'):filled?'filled':''
 return `<button aria-label="Câu ${i+1}${mark?', đã lưu':''}${filled?', đã trả lời':''}" class="square ${state} ${idx===i?'here':''} ${mark?'mark':''}" onclick="go(${i})">${i+1}</button>`
 }).join('')
 return [false,true].map(x=>{let p=group(x);return p?`<p class="muted" style="margin:13px 0 8px">${x?'Tự luận':'Trắc nghiệm'}</p><div class="pins">${p}</div>`:''}).join('')
}
function side(){
 const s=cur,n=totalDone(s)
 $('side').innerHTML=`<div class="between"><b>${review?'Đã trả lời':'Tiến độ làm bài'}</b><b class="blue">${n}/${s.ids.length}</b></div><div class="meter"><div style="width:${100*n/s.ids.length}%"></div></div>
 ${pins(s)}<small class="topgap flexlabel">Viền kép là câu hiện tại. Chấm vàng là câu đã lưu.</small><div class="topgap">${btn(review?'Về kết quả':'Nộp bài',review?'result(cur)':'submitPrompt()','primary wide',review?'chart':'check')}</div>`
}

function draw(top=true){
 rememberCrm(review?"result/"+cur.start+"/"+idx:"resume/"+cur.key)
 let s=cur,id=s.ids[idx],q=bank[id],isE=id>=210,show=review||s.shown.includes(id),order=s.orders[idx],a=s.answers[id],mark=db.saved.includes(id)
 let body=''
 if(!isE){
 body=`<div class="stack">${order.map((v,j)=>{
 let state=show?(v===0?'right':a===v?'wrong':''):v===a?'chosen':''
 return `<button class="opt ${state}" aria-pressed="${v===a}" onclick="choose(${v})" ${show?'disabled':''}><b>${'ABCD'[j]}</b><span>${q[2+v]}</span>${show&&v===a?'<small class="push">Bạn chọn</small>':''}</button>`
 }).join('')}</div>`
 if(show)body+=`<div class="explain"><b class="${a===0?'green':'red'}">${a===0?'Chính xác':a==null?'Chưa trả lời':'Chưa đúng'} · Đáp án ${'ABCD'[order.indexOf(0)]}</b><p>${q[6]}</p><small>${chapterName(+q[0])} · ${topics[q[0]-1]}</small></div>`
 }else{
 body=review?`<p class="muted">Bài của bạn</p><div class="answer">${esc(a||'Chưa viết câu trả lời.')}</div>`:
 `<textarea id="essay" aria-label="Bài tự luận" maxlength="12000" oninput="typeEssay(this.value)" placeholder="Viết bài tự luận của bạn ở đây…">${esc(a)}</textarea><small id="length">${(a||'').length} / 12.000 ký tự · Tự động lưu</small>`
 if(show)body+=`<div class="explain"><h3>Gợi ý trả lời</h3><p class="muted">${review?!answered(s,id)?'Câu bỏ trống được 0 điểm. Bạn có thể đọc các ý tham khảo bên dưới.':'Đánh dấu mỗi ý bạn đã trình bày đúng, sau đó lưu điểm. Mỗi ý được 0,25 điểm.':'Đối chiếu từng ý. Bạn có thể tự chấm sau khi nộp bài.'}</p>
 ${q.slice(2).map((x,k)=>review?`<label class="check"><input type="checkbox" ${s.rubric[id]?.includes(k)?'checked':''} ${answered(s,id)?'':'disabled'} onchange="rate(${k})" ><span>${x}</span></label>`:`<p><b>${k+1}.</b> ${x}</p>`).join('')}
 ${review?`<div class="between wrapline"><b class="blue" id="points">${fmt(pts(s,id))} / 1 điểm</b>${s.rated.includes(id)?'<span class="green">Đã lưu điểm</span>':btn('Lưu điểm','confirmRate()','primary','check')}</div>`:''}</div>`
 }
 view(`<div class="between wrapline quizhead"><button class="muted" onclick="leave()">${I('prev')}${review?'Kết quả':'Lưu và thoát'}</button><b>${esc(s.title)}</b>
 <div class="timer flexlabel">${review?'Xem lại':s.end?I('clock')+`<span id="time">${duration(Math.max(0,Math.ceil((s.end-Date.now())/1000)))}</span>`:s.exam?'Không giới hạn':'Luyện tập'}</div></div>
 <div class="layout quiz"><section class="panel question">
 <div class="between"><div class="flex"><b class="blue">Câu ${idx+1} / ${s.ids.length}</b><span class="pill">${isE?'Tự luận':'Trắc nghiệm'}</span></div>
 <button class="flexlabel ${mark?'amber':'muted'}" aria-pressed="${mark}" onclick="toggle('saved',${id});draw(false)">${I('save',mark)}${mark?'Đã lưu':'Lưu câu'}</button></div>
 <h2>${esc(q[1])}</h2>${body}
 <div class="actions between">
 <button class="btn" onclick="go(idx-1)" ${!idx?'disabled':''}>${I('prev')} Trước</button>
 ${!show&&!s.exam?btn(isE?'Xem gợi ý':'Giải thích','reveal()','blue'):''}
 ${idx===s.ids.length-1?btn(review?'Kết quả':'Nộp bài',review?'result(cur)':'submitPrompt()','primary'):btn('Câu sau'+I('go'),'go(idx+1)','primary')}</div>
 </section><aside class="panel sticky" id="side"></aside></div>`,top)
 side()
}
function choose(v){
 if(review||cur.shown.includes(cur.ids[idx]))return
 if(cur.end&&Date.now()>=cur.end)return tick()
 cur.answers[cur.ids[idx]]=v;save();draw(false)
}
function typeEssay(value){
 if(cur.end&&Date.now()>=cur.end)return tick()
 cur.answers[cur.ids[idx]]=value;save();$('length').textContent=value.length+' / 12.000 ký tự · Tự động lưu';side()
}
function reveal(){
 let id=cur.ids[idx]
 if(id<210&&!answered(cur,id))return toast('Chọn một đáp án trước khi xem giải thích.')
 cur.shown.push(id);save();draw(false)
}
function submitPrompt(){
 let s=cur,missing=s.ids.length-totalDone(s)
 modal('Nộp bài làm?',`<p>Đã trả lời <b>${totalDone(s)}/${s.ids.length}</b> câu. ${missing?'Còn '+missing+' câu bỏ trống.':'Bạn đã trả lời tất cả các câu.'}</p><p class="muted">Sau khi nộp, bạn có thể xem lời giải${written(s).length?' và tự chấm tự luận':''}. Bạn sẽ không thể sửa đáp án.</p>`,btn('Làm tiếp','D.close()')+btn('Xác nhận nộp','submitNow()','primary'))
}
function submitNow(){D.close();let s=cur;finish(s,!!s.end&&Date.now()>=s.end);result(s)}
function finish(s,auto){
 if(!db.active[s.key])return
 s.date=auto?s.end:Date.now();s.auto=auto
 for(let id of multiple(s)){
  if(right(s,id))db.errors=db.errors.filter(x=>x!==id)
  else if(answered(s,id)&&!db.errors.includes(id))db.errors.push(id)
 }
 for(let id of written(s))if(!answered(s,id))s.rated.push(id)
 delete db.active[s.key];db.done.unshift(s);db.done.sort((a,b)=>b.date-a.date);save()
}
function rate(k){
 const id=cur.ids[idx],r=cur.rubric[id]||[]
 cur.rubric[id]=r.includes(k)?r.filter(v=>v!==k):r.concat(k)
 cur.rated=cur.rated.filter(x=>x!==id);save();draw(false)
}
function confirmRate(){
 const s=cur,id=s.ids[idx]
 if(!s.rated.includes(id))s.rated.push(id);save()
 const next=written(s).find(x=>!s.rated.includes(x))
 if(next!==undefined)go(s.ids.indexOf(next));else result(s)
}
function reviewAt(i){review=true;idx=i;draw()}
const pending=s=>written(s).find(id=>!s.rated.includes(id))
function summary(s){
 let m=multiple(s).length,e=written(s).length
 let parts=[]
 if(m)parts.push('Trắc nghiệm '+correct(s)+'/'+m+' câu đúng')
 if(e)parts.push('Tự luận '+(complete(s)?fmt(essayScore(s))+'/'+e+' điểm':'chưa chấm xong'))
 return parts.join(' · ')
}
function result(s){
 rememberCrm("result/"+s.start)
 cur=s;page=3;review=true
 let m=multiple(s),e=written(s),n=correct(s),blank=m.filter(id=>!answered(s,id)).length,ready=complete(s),wrong=m.filter(id=>!right(s,id)),t=s.ids.indexOf(pending(s))
 let status=s.exam?(ready?fmt(score(s))+' / 10 điểm':fmt(n*.2)+' / 7 điểm trắc nghiệm'):m.length?Math.round(100*n/m.length)+'% trắc nghiệm đúng':ready?fmt(essayScore(s))+' / '+e.length+' điểm tự luận':'Chờ tự chấm'
 view(`<div class="slim"><div class="between wrapline"><button class="muted" onclick="navTo(3)">${I('prev')} Lịch sử</button><button class="blue" onclick="navTo(0)">Danh sách đề thi</button></div>
 <div class="panel topgap"><div class="between wrapline"><h3>${esc(s.title)}</h3><span class="muted flexlabel">${I('clock')}${duration(Math.floor((s.date-s.start)/1000))}</span></div>
 ${s.auto?'<p class="notice topgap">Đã hết giờ. Bài đã được nộp tự động.</p>':''}
 <h1 class="topgap blue">${status}</h1><p class="muted">${summary(s)}</p>
 ${m.length?`<div class="kpi"><div><b class="green">${n}</b>Đúng</div><div><b class="red">${m.length-n-blank}</b>Sai</div><div><b>${blank}</b>Bỏ trống</div></div>`:''}
 ${e.length?`<div class="notice topgap"><b>Tự luận</b><p>${!ready?'Chọn từng ý đạt được rồi lưu điểm để hoàn tất kết quả.':'Chọn câu để xem lại gợi ý và điều chỉnh điểm.'} Câu bỏ trống được 0 điểm.</p><div class="flex wrapline topgap">${e.map(id=>btn('Câu '+(s.ids.indexOf(id)+1)+' · '+(s.rated.includes(id)?fmt(pts(s,id))+' đ':'Tự chấm'),'reviewAt('+s.ids.indexOf(id)+')',s.rated.includes(id)?'':'primary')).join('')}</div></div>`:''}
 <div class="actions">${btn('Xem lại bài','reviewAt(0)',ready?'primary':'','paper')}${wrong.length?btn('Đến câu sai hoặc trống đầu tiên','reviewAt('+s.ids.indexOf(wrong[0])+')'):''}
 ${s.exam?btn('Thi lại','prepare('+s.code+')','','repeat'):''}</div></div>
 ${m.length?`<section class="panel topgap"><h3>Kết quả theo chủ đề</h3><p class="muted">Chọn một chủ đề để xem lại câu sai hoặc câu đầu tiên của chủ đề.</p>${topics.map((x,j)=>{
 let a=tagged(m,j+1);if(!a.length)return ''
 let v=a.filter(id=>right(s,id)).length,first=a.find(id=>!right(s,id))??a[0]
 return `<button class="line" onclick="reviewAt(${s.ids.indexOf(first)})">${x}<span class="push ${v===a.length?'green':'red'}">${v}/${a.length}</span>${I('go')}</button>`
 }).join('')}</section>`:''}</div>`)
}
function historyView(){
 rememberCrm("history")
 const active=Object.values(db.active)
 view(`<section class="slim"><div class="page"><h1>Lịch sử làm bài</h1><p class="muted">${studyStore.uid?"Tiến độ và kết quả theo tài khoản Google.":"Tiến độ và kết quả lưu trên trình duyệt này."}</p></div>
 <div class="stack">${active.length?'<h3>Đang làm</h3>':''}${active.map(s=>`<div class="panel between wrapline"><div><b>${esc(s.title)}</b><p class="muted">${totalDone(s)}/${s.ids.length} câu đã trả lời</p></div>${btn('Tiếp tục',`resume('${safeCrmKey(s.key)}')`,'primary')}</div>`).join('')}
 ${db.done.length?'<h3>Đã nộp</h3>':''}
 ${db.done.map((s,i)=>`<div class="panel between wrapline"><div><small>${new Date(s.date).toLocaleString('vi-VN')} · ${s.exam?'Thi thử':'Luyện tập'}${s.auto?' · Hết giờ':''}</small><h3>${esc(s.title)} ${s.exam&&complete(s)?' · '+fmt(score(s))+'/10':''}</h3><p class="muted">${summary(s)}</p></div>${btn(complete(s)?'Kết quả':'Tự chấm','result(db.done['+i+'])','','go')}</div>`).join('')}
 ${!active.length&&!db.done.length?empty('Bạn chưa làm bài nào','Làm một đề thi thử để theo dõi kết quả tại đây.','Chọn đề thi','navTo(0)'):''}</div></section>`)
}
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open],.uit-pick[open]')||e.altKey||e.metaKey||e.ctrlKey||['TEXTAREA','INPUT','SELECT'].includes(e.target.tagName))return
 if(cur&&$('side')){
 if(e.key==='ArrowRight')go(idx+1)
 if(e.key==='ArrowLeft')go(idx-1)
 let letter='abcd'.indexOf(e.key.toLowerCase())
 if(letter>=0&&cur.ids[idx]<210)choose(cur.orders[idx][letter])
 }else if(page===2&&document.querySelector('.card')){
 if(e.key==='ArrowRight')moveCard(1)
 if(e.key==='ArrowLeft')moveCard(-1)
 }
})
setInterval(tick,1000);document.addEventListener('visibilitychange',tick)

const sets=[
['Vòng đời và giá trị',['Acquisition','Thu hút khách hàng mới'],['Retention','Duy trì quan hệ với khách hiện tại'],['Development','Tăng giá trị từ quan hệ hiện có'],['Win-back','Tái thu hút người đã rời đi'],['Dissolution','Kết thúc quan hệ']],
['Niềm tin và cam kết',['Ability','Đủ chuyên môn, nguồn lực để thực hiện'],['Benevolence','Quan tâm đến lợi ích của đối tác'],['Integrity','Lời nói và hành động nhất quán'],['Affective commitment','Muốn gắn bó vì tình cảm'],['Calculative commitment','Ở lại vì đổi nhà cung cấp quá tốn kém']],
['Thu hút khách hàng',['Reach','Số người khác nhau đã thấy quảng cáo'],['Frequency','Số lần thấy trung bình trên mỗi người đã tiếp cận'],['Sampling','Cung cấp mẫu sản phẩm'],['Rebate','Hoàn lại một phần tiền sau mua'],['Bonus pack','Tăng lượng sản phẩm với cùng giá']],
['Kinh doanh và dịch vụ',['Lead','Đầu mối bán hàng ban đầu'],['Opportunity','Khả năng giao dịch cụ thể đã được xác định'],['Account','Tổ chức khách hàng trong B2B'],['Contact','Cá nhân liên hệ thuộc tổ chức'],['Ticket','Phiếu ghi nhận và theo dõi yêu cầu hỗ trợ']],
['Phân tích dữ liệu',['Clustering','Tìm nhóm tương đồng chưa có nhãn trước'],['Classification','Gán vào nhóm đã biết dựa trên mẫu có nhãn'],['Drill-down','Xem chi tiết hơn từ số liệu tổng hợp'],['Roll-up','Gộp số liệu lên cấp cao hơn'],['Association rules','Tìm những sản phẩm hay xuất hiện cùng nhau']],
['Chỉ số đánh giá',['CAC','Chi phí bình quân để có một khách mới'],['CLV','Giá trị đóng góp trong vòng đời khách hàng'],['NPS','Chênh lệch tỷ lệ người ủng hộ và người phản đối'],['FCR','Tỷ lệ giải quyết ngay lần liên hệ đầu'],['OTIF','Tỷ lệ đơn giao đúng hạn và đủ số lượng']]
]
const cases=[
['Phễu bán hàng','Hãng thiết bị chi 30 triệu đồng cho chiến dịch. Có 12.000 người thấy tổng cộng 36.000 lượt quảng cáo, tạo 600 lead và 120 khách mới.',[
['Tần suất trung bình là 3 lần.',true,'36.000 lượt hiển thị / 12.000 người = 3 lần.'],
['Tỷ lệ chuyển đổi từ lead sang khách mới là 1%.',false,'120/600 = 20%. Mức 1% dùng số người đã tiếp cận làm mẫu số.'],
['Chi phí thu hút một khách mới là 50.000 đồng.',false,'50.000 đồng là chi phí mỗi lead. CAC = 30 triệu / 120 = 250.000 đồng.'],
['Chưa thể kết luận chiến dịch sinh lợi chỉ từ các số trên.',true,'Cần thêm đóng góp từ khách mới, theo cùng khoảng đánh giá với chi phí.']]],
['Giữ chân thuê bao','Đầu tháng ứng dụng có 500 thuê bao hoạt động, cuối tháng có 540. Trong số cuối tháng có 90 khách mới và 20 khách tái kích hoạt từ ngoài nhóm gốc. Không có thay đổi nào khác.',[
['Nhóm gốc còn 450 khách hoạt động.',false,'Cần trừ cả 20 khách tái kích hoạt. Còn 540 − 90 − 20 = 430.'],
['Tỷ lệ giữ chân của nhóm gốc là 86%.',true,'430/500 = 86%.'],
['Tổng số thuê bao tăng 8% nên có thể khẳng định không có khách rời đi.',false,'Tổng tăng 40 nhưng 70 người trong nhóm đầu tháng đã rời.'],
['Muốn tính giữ chân theo doanh thu, cần thêm dữ liệu về nhóm khách giữ lại.',true,'Cần doanh thu kỳ này từ nhóm giữ lại và doanh thu kỳ gốc của tập khách ban đầu.']]],
['Quy trình bảo hành','Một trung tâm ghi nhận 200 yêu cầu. Có 160 yêu cầu được phản hồi trong hai giờ theo cam kết, 120 yêu cầu được giải quyết ngay lần đầu. Khảo sát sau dịch vụ có 80 phản hồi, 68 người hài lòng.',[
['Mức đáp ứng cam kết phản hồi là 80%.',true,'160/200 = 80%.'],
['FCR là 75% vì có 120 yêu cầu được giải quyết trong số 160 phản hồi đúng hạn.',false,'Hai chỉ số khác nhau. FCR tính trên tổng yêu cầu, bằng 120/200 = 60%.'],
['CSAT trên phản hồi hợp lệ đạt 85%.',true,'68/80 = 85%. Nên xem thêm sai lệch do người không phản hồi.'],
['Có thể khẳng định 85% của toàn bộ 200 khách đều hài lòng.',false,'Chỉ 80 người phản hồi. Chưa biết thái độ của số còn lại.']]],
['Giao hàng của đối tác','Nhà cung cấp nhận 100 đơn đến hạn, có 92 đơn đúng giờ và 96 đơn đủ số lượng. Có 90 đơn thỏa cả hai điều kiện. Một số đơn trễ làm xưởng phải dời lịch trả máy.',[
['OTIF bằng trung bình của 92% và 96%, tức 94%.',false,'OTIF đếm đơn đáp ứng đồng thời, bằng 90/100 = 90%.'],
['Có 2 đơn giao đúng giờ nhưng thiếu hàng.',true,'Trong 92 đơn đúng giờ có 90 đơn cũng đủ hàng.'],
['Có 6 đơn giao đủ hàng nhưng trễ.',true,'96 đơn đủ hàng trừ 90 đơn vừa đúng giờ vừa đủ hàng.'],
['Không có đơn nào vừa trễ vừa thiếu hàng.',false,'Có 92 + 96 − 90 = 98 đơn đạt ít nhất một tiêu chí. Hai đơn còn lại không đạt cả hai.']]]
]
let extraMode='',round=0,left=null,solved=[],rightOrder=[],attempts=0,responses=[]
function extra(mode,n=0){
 cur=null;review=false;page=-1;extraMode=mode;round=Number(n);left=null;solved=[];rightOrder=rand(series(5));attempts=0;responses=[]
 renderExtra(true)
}
function renderExtra(top=false){
 rememberCrm(extraMode+"/"+round)
 const match=extraMode==='pairs',pool=match?sets:cases,group=pool[round],title=match?'Ghép thuật ngữ':'Tình huống đúng / sai',results=db[extraMode]||{}
 let content='',ended=false,total=0
 if(match){
 const terms=group.slice(1)
 ended=solved.length===terms.length;total=attempts
 const cell=(i,isLeft)=>`<button class="pair ${isLeft&&left===i?'pick':''} ${solved.includes(i)?'valid':''}" onclick="${isLeft?'pickTerm':'pickDef'}(${i})" ${solved.includes(i)?'disabled':''}>${solved.includes(i)?I('check'):''}${terms[i][isLeft?0:1]}</button>`
 content=`<p class="muted">Chọn thuật ngữ bên trái, sau đó chọn nghĩa tương ứng bên phải.</p>
 <div class="between topgap"><b class="blue">Đã ghép ${solved.length}/5</b><span>Số lần thử · ${attempts}</span></div><div class="pairGrid topgap">${terms.map((t,i)=>cell(i,true)+cell(rightOrder[i],false)).join('')}</div>`
 }else{
 ended=responses.filter(x=>x!==undefined).length===4
 total=responses.filter((v,i)=>v===group[2][i][1]).length
 content=`<div class="notice">${group[1]}</div>${group[2].map(([q,v,why],i)=>`<div class="topgap"><b>${i+1}. ${q}</b>
 <div class="flex topgap">${[true,false].map(k=>`<button class="btn ${responses[i]===k?(v===k?'green':'red'):''}" onclick="answerCase(${i},${k})" ${responses[i]!==undefined?'disabled':''}>${responses[i]===k?I(k===v?'check':'x'):''}${k?'Đúng':'Sai'}</button>`).join('')}</div>
 ${responses[i]===undefined?'':`<p class="topgap"><b class="${v===responses[i]?'green':'red'}">${v===responses[i]?'Chính xác.':'Chưa đúng.'}</b> ${why}</p>`}</div>${i<3?'<hr>':''}`).join('')}`
 }
 if(ended){
 results[round]=results[round]===undefined?total:(match?Math.min:Math.max)(total,results[round])
 db[extraMode]=results;save()
 }
 view(`<div class="slim"><button class="muted" onclick="navTo(0)">${I('prev')}Trang chủ</button><div class="page topgap"><h1>${title}</h1>
 <div class="between topgap wrapline"><select aria-label="Chọn bài" onchange="extra(extraMode,this.value)">${pool.map((item,i)=>`<option value="${i}" ${i===round?'selected':''}>${i+1}. ${item[0]} ${results[i]!==undefined?'✓':''}</option>`).join('')}</select>
 <span class="muted">Đã xong ${Object.keys(results).length}/${pool.length} bài</span></div></div>
 <section class="panel">${content}
 ${ended?`<div class="explain"><b class="green">${match?'Đã ghép đúng 5 cặp sau '+total+' lần thử.':'Bạn trả lời đúng '+total+'/4 nhận định.'}</b> Tốt nhất · ${results[round]}${match?' lần thử':'/4'}</div>`:''}
 <div class="between actions">${btn('Làm lại','extra(extraMode,round)','','repeat')}${btn('Bài tiếp'+I('go'),'extra(extraMode,(round+1)%'+pool.length+')','primary')}</div>
 </section></div>`,top)
}
function pickTerm(i){left=left===i?null:i;renderExtra()}
function pickDef(i){
 if(left==null)return toast('Chọn thuật ngữ bên trái trước.')
 attempts++
 if(i===left){const j=rightOrder.indexOf(i);[rightOrder[i],rightOrder[j]]=[rightOrder[j],rightOrder[i]];solved.push(i);left=null}else toast('Chưa khớp. Hãy chọn nghĩa khác.')
 renderExtra()
}
function answerCase(i,v){responses[i]=v;renderExtra()}


function safeCrmKey(value){
 return /^(?:exam(?:-1|[0-5])|(?:q|ch|tl|calc|fast|saved|essay|errors)\d{1,3})$/.test(value)?value:''
}
;
(() => {
 const id='EC213'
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
   const [kind,id,question]=p.split('/')
   if(kind==='result')return 'result/'+id+(question===undefined?'':'/review')
   return ['card','pairs','situations'].includes(kind)?kind:p
 })
 window.rememberCrm=next=>{
   // Finishing replaces the running test. Back cannot reopen a submitted attempt.
   const finished=next.startsWith('result/') && path().startsWith('resume/')
   navigation.record(next,finished)
 }
 function openRoute(){
   D.close()
   cur=null
   review=false
   const [view,arg,detail]=route()
   const i=/^\d+$/.test(arg)?Number(arg):-1
   tick()
   if(view==='chapters')return navTo(1)
   if(view==='topic'&&valid(i-1,topics.length)){page=1;return topic(i)}
   if(view==='history')return navTo(3)
   if(view==='card'&&valid(i,cards.length)){
     page=2
     flash(+detail===cards[i][0]?+detail:0)
     pos=deck.indexOf(i)
     return renderCard()
   }
   if(view==='flash')return navTo(2)
   if(view==='result'){
     const s=db.done.find(x=>x.start===i)
     if(!s)return navTo(3)
     result(s)
     if(valid(+detail,s.ids.length))reviewAt(+detail)
     return
   }
   if(view==='resume'&&safeCrmKey(arg)){
     if(db.active[arg])return resume(arg)
     if(/^q\d+$/.test(arg))return question(Number(arg.slice(1)))
     const s=db.done.find(x=>x.key===arg)
     return s?result(s):navTo(3)
   }
   if(view==='q'&&valid(i,bank.length))return question(i)
   if(view==='pairs'&&valid(i,sets.length))return extra(view,i)
   if(view==='situations'&&valid(i,cases.length))return extra(view,i)
   navTo(0)
   if(view==='exam'&&valid(i,codes.length))prepare(i)
   if(view==='formulas')formulas()
 }
 function question(i){
   if(!valid(i,bank.length))return navTo(0)
   const key='q'+i
   if(db.active[key])return resume(key)
   start(key,chapterName(+bank[i][0])+' · '+topics[+bank[i][0]-1],[i])
 }
 navigation.start(openRoute)

 addEventListener('pageshow',e=>{if(e.persisted)remember(path())})
})()
