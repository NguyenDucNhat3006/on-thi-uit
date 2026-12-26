const images={
 "arch": "assets/ec312/arch.png",
 "bpmn_checkout": "assets/ec312/bpmn_checkout.png",
 "bpmn_fulfill": "assets/ec312/bpmn_fulfill.png",
 "class": "assets/ec312/class.png",
 "erd_order": "assets/ec312/erd_order.png",
 "erd_product": "assets/ec312/erd_product.png",
 "seq_baby": "assets/ec312/seq_baby.png",
 "seq_checkout": "assets/ec312/seq_checkout.png",
 "seq_fulfill": "assets/ec312/seq_fulfill.png",
 "state_batch": "assets/ec312/state_batch.png",
 "state_order": "assets/ec312/state_order.png",
 "uc": "assets/ec312/uc.png",
 "bt5_0": "assets/ec312/bt5_0.png",
 "bt5_1": "assets/ec312/bt5_1.png",
 "bt5_2": "assets/ec312/bt5_2.png",
 "bt5_3": "assets/ec312/bt5_3.png",
 "bt6_0": "assets/ec312/bt6_0.jpg",
 "bt6_1": "assets/ec312/bt6_1.jpg",
 "bt6_2": "assets/ec312/bt6_2.jpg",
 "bt6_3": "assets/ec312/bt6_3.jpg",
 "bt6_4": "assets/ec312/bt6_4.jpg",
 "bt6_5": "assets/ec312/bt6_5.png"
};
const types=['Kiến trúc hệ thống','Use Case','Class Diagram','Sequence Diagram','Tự luận','Nền tảng','Tìm lỗi sai'], en=['System Architecture','Use Case Diagram','Class Diagram','Sequence Diagram','Design discussion'],icons=['layers','users','classes','seq','pen','book','bug'];
const cases=[], list=s=>s?s.split('|'):[], rows=s=>list(s).map(x=>x.split(';'));
function paper(title,icon,story,english,theme,layers,external,actors,uc,relations,cl,links,model,seq,parts,flow,desc,detail,essay){
 cases.push({title,icon,story,english,theme,layers:rows(layers),external:rows(external),actors:list(actors),uc:rows(uc),rel:list(relations),cl:rows(cl),links:list(links),model,seq,parts:list(parts),flow:list(flow),desc,detail,essay})
}
// Các thông số giữ riêng cho từng tình huống. Mỗi lớp có vị trí cột, hàng để vẽ lại khi ngoại tuyến.
paper('Bán lẻ đa kênh','store',
'Chuỗi bán lẻ cho phép khách xem sản phẩm, mua và theo dõi đơn qua website, ứng dụng và cửa hàng. Bộ phận hỗ trợ cần xem được lịch sử mua hàng.',
'Connect stores, web and mobile so customers can shop, track orders and ask for help across channels.','Tìm kiếm theo MVC',
'Presentation;Web UI;Mobile App|Application;E-commerce + CRM;Payment Integration;Customer Support;Integration Services|Data;Product DB;Customer DB;Order DB;Analytics DB','',
'Customer|Store Staff|Customer Support|Website User|Mobile App User',
'0;Xem sản phẩm|0;Thêm vào giỏ|0;Mua hàng|0;Theo dõi đơn|0;Liên hệ hỗ trợ|1;Quản lý tồn|1;Sửa sản phẩm|2;Hỗ trợ khách','',
'00;Website;;browseProducts(),makePurchase()|10;Customer;customerID:int,name,email;register(),login(),logout()|20;MobileApp;;browseProducts(),makePurchase()|01;ShoppingCart;cartID:int;addProduct(),removeProduct(),calculateTotal()|11;Order;orderID:int,date;placeOrder(),cancelOrder(),trackOrder()|21;Payment;;processPayment(),generateReceipt()|02;Product;productID:int,name,price;checkAvailability(),getDetails()|12;Inventory;productID:int,quantity;updateQuantity(),checkAvailability()|22;Store;storeID:int,location;getStoreDetails()|30;CustomerSupport;;contactSupport(),resolveIssue()',
'10d00|10d20|10d30^|10-01 1 1..*|10-11 1 1..*|01-02 0..* 0..*|11-02 0..* 1..*|11d21|02-12 1 0..*|22-12 1 0..*',
'Giữ đúng “một hoặc nhiều” giỏ và đơn trong bảng 3. Website, MobileApp và CustomerSupport là đối tượng tương tác. Giả định mỗi bản ghi Inventory ứng với một cửa hàng và một sản phẩm. Theo mẫu này có thể vẽ liên kết sản phẩm trực tiếp. Nếu cần lưu số lượng hoặc giá mua, thêm lớp dòng hàng.',
'Tìm kiếm sản phẩm','User|View|Controller|Model|Database',
'01 nhập từ khóa|12 search(keyword)|23 searchProduct(keyword)|34 query(keyword)|43- rows|32- products|21- updateView(products)|10- hiển thị danh sách',
'Người dùng nhập từ khóa. View chuyển yêu cầu cho Controller, Controller gọi searchProduct() của Model. Model tìm trong Database rồi trả kết quả qua Controller để View hiển thị.',
'Bảng 4 gọi rõ View → Controller → Model. Bổ sung lượt trả dữ liệu từ DB để tránh bỏ dở lời gọi. Không chèn Router nếu đề chỉ cho năm lifeline.',0)
paper('Mua sắm qua livestream','video',
'Nền tảng bán hàng cho phép người dẫn mở phiên phát, gắn sản phẩm, trò chuyện và nhận đơn. Quản trị viên phụ trách danh mục, người dùng và báo cáo.',
'Hosts start streams and manage products. Viewers chat and order. Admins maintain users and analytics.','Kế thừa và quan hệ UML',
'Presentation;Web Application;Mobile iOS / Android|Application;Live Stream;Chat;Product;Order;Analytics|Service;AuthN / AuthZ;Notification;Search;Recommendation|Data;Database;Warehouse;Cache;File Storage','1;Payment Gateways;Order|1;Social Media;Live Stream',
'Customer|Host|Admin','0;Duyệt sản phẩm|0;Xem trực tiếp|0;Trò chuyện|0;Đặt hàng|1;Bắt đầu phát|12;Quản lý sản phẩm|2;Xem phân tích|2;Quản lý tài khoản','3i1|3i2|3e4|4i5|6e4',
'10;User;id:int,name,email,password,role;|01;Customer;shippingAddress,paymentMethod,orders;browse(),watch(),chat(),placeOrder()|11;Host;liveStreams;startStream(),manageProducts()|21;Admin;;manageUsers(),manageProducts(),monitorAnalytics()|02;Order;id,customer,products,totalAmount,status;place(),cancel(),track()|03;Product;id,name,description,price,inventory;|12;LiveStream;id,title,startTime,endTime,host,chat;start(),end()|22;ChatRoom;messages;|23;Message;id,sender,content,timestamp;',
'01g10|11g10|21g10|01-02 1 0..*|02-03 0..* 1..*|11-12 1 0..*|12-22 1 1|22-23 1 0..*',
'Đặt User trên ba lớp con. Không lặp id và email ở mỗi lớp. Giữ liên kết LiveStream–ChatRoom đúng 1–1. Với bảng này chỉ cần biểu diễn danh sách sản phẩm. Ô chưa có hành vi trong đề có thể để trống.',
'Bắt đầu phát trực tiếp','Host|Mobile App|Live Stream Mgmt|Product Mgmt|Database',
'01 Start Live Stream|12 startLiveStream(hostId, streamTitle, startTime)|23 getProducts(hostId)|34 findByHost(hostId)|43- productRows|32- products|24 createLiveStream(hostId, title, startTime)|42- liveStreamId|21- liveStreamId|10- hiển thị giao diện live',
'Host nhấn bắt đầu. Ứng dụng gọi startLiveStream(hostId, streamTitle, startTime). Bộ quản lý phiên lấy danh sách qua getProducts(hostId) của bộ quản lý sản phẩm, sau đó tạo bản ghi trong DB. Trả mã phiên về ứng dụng để mở giao diện.',
'Product Management chỉ lo danh sách. Chính Live Stream Management ghi bản ghi phiên và nhận ID. Đừng để App gọi thẳng DB.',1)
paper('MEBE • Mẹ và bé','heart',
'Cửa hàng B2C lọc sản phẩm theo tháng tuổi của bé, hỗ trợ truy xuất nguồn gốc và quản lý hạn dùng từng lô. Một đơn có thể thử thanh toán nhiều lần.',
'A baby-care store filters products by age, tracks expiry by batch and supports payment retries.','Lô hạn dùng và thanh toán',
'Presentation;Storefront;Admin Dashboard|Application;Baby Profile;Order Service;Inventory FEFO;Payment Adapter|Data Access;Repositories;Batch Queries|Data;Orders;Products / Batches;Baby Profiles','1;Cổng mô phỏng;Payment Adapter',
'Khách hàng|Quản trị viên|Cổng mô phỏng','01;Đăng nhập|0;Quản lý hồ sơ bé|0;Lọc theo tháng tuổi|0;Truy xuất QR|0;Quản lý giỏ|02;Đặt và trả tiền|0;Theo dõi đơn|1;Quản lý lô và hàng','',
'10;User;id:int,email,passwordHash;login()|01;Customer;phone;placeOrder()|21;Admin;;manageBatch(),manageProduct()|00;BabyProfile;nickname,birthDate;ageInMonths()|02;Order;status,totalAmount;cancel()|12;OrderItem;quantity,unitPrice;subtotal()|22;Product;name,price,originCert;getOrigin()|03;Payment;method,status;process()|23;Batch;batchCode,expiryDate,quantity;isNearExpiry()|13;InventoryService;;deductStockFEFO(),expiryAlert()',
'01g10|21g10|01-00 1 0..*|01-02 1 0..*|02c12 1 1..*|12-22 0..* 1|02-03 1 1..*|22-23 1 0..*|13d23',
'Theo BT3, đặt đơn tạo ít nhất một bản ghi Payment, thử lại tạo bản ghi mới. Hình thoi đặc nằm tại Order. Giá tại OrderItem là giá lúc chốt đơn. InventoryService dùng Batch, không sở hữu vòng đời lô.',
'Giữ hàng theo FEFO','Customer|Checkout UI|Order Service|Inventory|Batch DB',
'01 confirm(cart)|12 placeOrder(cart)|23 reserveFEFO(items)|34 lockEligibleBatches()|43- batchesByExpiry|?không đủ lô hợp lệ|32- unavailable|21- outOfStock|10- sửa giỏ|:đủ hàng|34 reserveQuantities()|43- reserved|32- reservationId|22 createPendingOrder()|21- orderId|10- chọn thanh toán|/',
'Khách xác nhận. Order Service yêu cầu Inventory khóa và đọc lô hợp lệ, ưu tiên hạn gần nhất. Nếu thiếu thì trả lỗi để sửa giỏ. Nếu đủ thì giữ hàng, tạo đơn chờ, trả mã để chọn thanh toán.',
'Đọc lô và giữ số lượng trong cùng giao dịch kho, nhả khóa khi xong. Lô hết hạn bị loại trước khi sắp xếp. Chỉ tạo đơn khi giữ đủ. Đây là biến thể tách bước giữ hàng từ BT4.',2)
paper('Đổi trả hàng trực tuyến','return',
'Khách xin trả hàng theo mã đơn. CSKH xác minh chính sách và cấp mã RMA. Kho kiểm tình trạng trước khi chọn hoàn tiền, đổi sản phẩm hoặc cấp tín dụng.',
'Verify a return, issue an RMA, inspect the items and choose refund, replacement or store credit.','RMA và hoàn tiền',
'Client;Web Portal;Mobile App|Presentation;API Gateway|Application;Return Request;Authorization;Notification;Shipping Guide|Business;Return Policy;Verification;Processing;Reporting|Integration;Order Adapter;Finance Adapter;Carrier Adapter|Data;Orders DB;Returns DB;Policies DB','4;Accounting;Finance Adapter|4;3PL;Carrier Adapter',
'Khách hàng|CSKH|Nhân viên kho','0;Yêu cầu trả|0;Xem hướng dẫn|1;Xác minh yêu cầu|1;Cấp mã RMA|1;Thông báo kết quả|2;Kiểm tra hàng|2;Xử lý hoàn trả','3e2|6i5',
'00;Customer;id,email;requestReturn()|10;Order;id,date;getDetails()|20;OrderItem;sku,quantity;subtotal()|01;ReturnRequest;reason,requestDate;submit()|11;RMA;number,validUntil;issue()|21;Inspection;condition,result;inspect()|02;Policy;deadline;isEligible()|12;Refund;amount,status;execute()',
'00-10 1 0..*|10c20 1 1..*|00-01 1 0..*|01-10 0..* 1|01-11 1 0..1|11-21 1 0..1|01d02|11-12 1 0..1',
'Một yêu cầu bị bác chưa có RMA. Một RMA có thể không có Refund khi đổi hàng. Giả sử mỗi mã chỉ có tối đa một lần kiểm và một lần hoàn gộp. Thêm ReturnLine để theo dõi từng số lượng nếu mở rộng.',
'Xét yêu cầu trả','Customer|Return UI|Return Service|Policy|RMA Store',
'01 submit(orderId, items)|12 requestReturn(data)|23 isEligible(orderId, items)|32- decision|?không đủ điều kiện|21- rejected(reason)|10- báo lý do|:được chấp thuận|24 issueRMA(request)|42- number, label|21- returnInstructions|10- nhận nhãn trả hàng|/',
'Khách gửi mã đơn cùng các món cần trả. Dịch vụ nhờ Policy kiểm điều kiện. Bị từ chối thì trả lý do. Được duyệt mới cấp mã, nhận nhãn và gửi hướng dẫn cho khách.',
'Kết thúc ở bước gửi hướng dẫn. Đây chưa phải lúc hoàn tiền vì kho chưa nhận và kiểm hàng. Cấp mã là phần mở rộng khi yêu cầu hợp lệ.',3)
paper('Flash sale giới hạn','bolt',
'Sàn có 100 suất giá sốc. Một khách chỉ giữ được một suất. Dịch vụ đơn trả mã tiếp nhận ngay, tiến trình nền xử lý việc giữ tồn.',
'A flash sale offers 100 units. A customer may reserve one. The order service acknowledges requests before workers reserve stock.','Hàng đợi và đồng thời',
'Client;Web;Mobile|Edge;CDN;Load Balancer;API Gateway|Application;Sale Service;Order API;Queue;Worker|Data;Redis;Stock DB;Orders DB','',
'Khách|Điều hành|Bộ lập lịch','0;Xem ưu đãi|0;Đăng ký suất|0;Theo dõi kết quả|1;Tạo chiến dịch|1;Kiểm tra hạn mức|2;Mở bán|2;Kết thúc đợt','1i4',
'00;Customer;id;join()|10;Reservation;id,expiresAt;expire()|20;Sale;startsAt,limit;open()|01;Order;status;confirm()|11;SaleItem;quota,version;reserveOne()|21;Product;sku,price;getPrice()',
'00-10 1 0..*|10-20 0..* 1|10-01 1 0..1|10-11 0..* 1|20c11 1 1..*|11-21 0..* 1',
'Quota và version thuộc SaleItem, vì một sản phẩm có thể dự nhiều chiến dịch. Chỉ sinh Order khi giữ thành công. Thêm ràng buộc duy nhất theo khách và đợt.',
'Tiếp nhận và xử lý nền','Buyer|Order API|Queue|Worker|Stock DB',
'01 reserve(saleId, key)|12> publish(request)|10- 202 + ticket|23> deliver(request)|34 reserveIfAvailable(key)|43- rowsAffected|?đã giữ được|33 confirmTicket()|:hết suất hoặc trùng|33 resolveFromStatus()|/',
'Order API đẩy yêu cầu vào hàng đợi, trả 202 kèm ticket. Worker nhận sự kiện, thử giữ một suất bằng cập nhật có điều kiện. Dựa vào số dòng bị tác động để xác nhận hoặc kiểm tra lý do.',
'202 chỉ xác nhận tiếp nhận. Sự kiện có thể đến lại. Với cùng khóa phải trả kết quả cũ, không trừ suất hai lần. Giả sử hàng đợi nhận bền vững trước khi API trả ticket.',4)
paper('Đặt phòng khách sạn','calendar',
'Khách tìm phòng theo ngày và giữ chỗ trong 10 phút. Khi giữ chỗ hết hạn, hệ thống phải trả lại suất nếu chưa thanh toán. Có thể nhập mã giảm giá.',
'Find a room by date, hold it for ten minutes and release unpaid holds. Coupons are optional.','Giữ chỗ có thời hạn',
'Presentation;Web;Mobile|Application;Booking;Availability;Billing;Expiry Worker|Persistence;Room Repository;Hold Repository|Data;Room DB;Reservation DB','1;Payment Gateway;Billing',
'Khách|Lễ tân|Đồng hồ ngoài','0;Tìm phòng|0;Giữ chỗ|0;Nhập mã giảm giá|0;Thanh toán|1;Kiểm tra phòng|1;Nhận phòng|2;Giải phóng chỗ','1i4|2e3',
'00;Guest;name,email;book()|10;Hold;expiresAt,status;release()|20;Room;number,type;checkAvailability()|01;Booking;checkIn,checkOut;cancel()|11;Payment;id,amount;capture()|21;Hotel;name,address;listRooms()',
'00-10 1 0..*|10-20 0..* 1|00-01 1 0..*|10-01 1 0..1|01-11 1 0..*|21-20 1 1..*',
'Room là phòng cụ thể. Nhiều lượt giữ có thể xuất hiện ở các khoảng khác nhau. Ràng buộc chống trùng khoảng ngày còn hiệu lực phải được ghi chú riêng.',
'Hết hạn giữ chỗ','Timer|Booking|Hold Store|Inventory',
'01 expire(holdId)|12 expireIfUnpaid(holdId)|21- changed|?đã hết hạn và chưa trả|13 release(room, dates)|31- released|10- done|:đã trả hoặc đã xử lý|10- ignored|/',
'Timer đánh thức Booking. Kho giữ chỗ đổi trạng thái có điều kiện. Chỉ giải phóng phòng khi trạng thái thực sự thay đổi. Nếu đã thanh toán hoặc đã xử lý thì bỏ qua.',
'Việc kiểm tra và đổi trạng thái phải nguyên tử. Tránh trường hợp thanh toán vừa chốt lại bị Timer nhả chỗ. Lệnh release theo holdId cần xử lý lặp an toàn.',5)
paper('Sàn nhiều nhà bán','market',
'Sàn tách đơn của khách theo nhà bán. Mỗi dịch vụ sở hữu dữ liệu riêng. Nhà bán xử lý phần đơn của mình, quản trị viên giải quyết tranh chấp.',
'Split one purchase into seller orders. Each service owns its store. Sellers process only their own orders.','Microservices và tách đơn',
'Client;Website;Seller App|Gateway;API Gateway|Services;User Service;Catalog Service;Order Service;Payment Service|Databases;User DB;Catalog DB;Order DB;Payment DB','',
'Người mua|Nhà bán|Quản trị viên','0;Đặt hàng|0;Theo dõi đơn con|0;Mở khiếu nại|1;Đăng sản phẩm|1;Xử lý đơn con|2;Xử lý tranh chấp|2;Khóa gian hàng','6e5',
'10;User;id,email;login()|01;Buyer;address;checkout()|21;Seller;storeName;process()|02;Purchase;total;split()|12;SellerOrder;status;ship()|22;Line;qty,price;subtotal()|23;Listing;sku;getPrice()',
'01g10|21g10|01-02 1 0..*|02c12 1 1..*|21-12 1 0..*|12c22 1 1..*|22-23 0..* 1',
'Buyer và Seller là vai trò chuyên biệt của User trong mô hình đề. Đơn con chỉ thuộc một Seller. Dòng hàng thuộc đơn con, tham chiếu Listing chứ không sở hữu Listing.',
'Tách đơn theo người bán','Buyer|Gateway|Order Service|Order DB|Event Bus',
'01 checkout(cart)|12 createPurchase(cart)|22 groupBySeller()|23 savePurchaseAndChildren()|32- ids|24> orderSplit(purchaseId)|21- purchaseId, childIds|10- hiển thị đơn con',
'Yêu cầu đi qua Gateway. Order Service tự nhóm mặt hàng theo nhà bán, ghi đơn cha và tất cả đơn con vào Order DB. Ghi thành công mới phát sự kiện tách đơn, sau đó trả các mã đơn.',
'Không nối dịch vụ này sang DB riêng của dịch vụ khác. Khi triển khai, có thể ghi cả bản ghi sự kiện chờ phát trong giao dịch lưu đơn.',6)
paper('Giao hàng và đối soát','truck',
'Kho đóng gói đơn và gửi yêu cầu tạo vận đơn qua GHTK. Khi giao thành công, đối tác đẩy trạng thái về. Điều phối viên tra soát đơn bị lệch.',
'Create shipments via a carrier API and receive delivery events. Operators reconcile mismatched shipment states.','API và webhook',
'Presentation;Kho;Điều phối|Gateway;API Gateway;Load Balancer|Application;Order;Shipping Adapter;Event Handler|Data;Shipment DB;Event Log','2;GHTK;Shipping Adapter',
'Nhân viên kho|GHTK|Điều phối viên','0;Đóng gói|01;Tạo vận đơn|0;In nhãn|1;Cập nhật hành trình|2;Tra soát đơn|2;Ghi nhận sai lệch','5e4',
'00;Order;id,status;ship()|10;Shipment;trackingNo,status;update()|20;Carrier;code;createWaybill()|01;Package;weight;seal()|11;TrackingEvent;eventId,time;isNew()|21;Reconciliation;result;compare()',
'00-10 1 0..1|10-20 0..* 1|10c01 1 1..*|10c11 1 0..*|21d10',
'Đề luyện giả định gộp các kiện vào một vận đơn. Shipment chưa có khi mới tạo Order. Tách từng TrackingEvent ra khỏi trạng thái hiện tại để tra soát.',
'Ghi nhận giao thành công','GHTK|Webhook|Shipping|Event DB',
'01 POST delivery(eventId)|11 verifySource()|?hợp lệ|12 applyOnce(event)|23 recordAndUpdateIfNew()|32- updated / duplicate|21- accepted|10- HTTP 200|:sai nguồn|10- reject|/',
'GHTK gửi sự kiện giao hàng. Endpoint kiểm tra nguồn, chỉ chuyển sự kiện hợp lệ cho Shipping. Kho dữ liệu ghi mã sự kiện và cập nhật trạng thái một lần. Sự kiện trùng hợp lệ cũng được xác nhận.',
'Đây là chiều đối tác → hệ thống. Phân biệt API yêu cầu tạo vận đơn ban đầu. Chỉ phản hồi thành công khi sự kiện đã được ghi nhận an toàn.',7)
paper('Đăng ký giao định kỳ','repeat',
'Cửa hàng cho khách đặt gói giao mỗi tháng, tạm ngưng hoặc hủy. Tới ngày gia hạn, hệ thống chỉ tạo đơn sau khi thu phí thành công.',
'Customers pause or cancel a monthly plan. On renewal, create an order only after successful billing.','Gia hạn và lỗi thanh toán',
'Client;Customer Portal;Admin UI|Application;Subscription;Renewal;Billing;Order|Data;Plans;Invoices;Orders','1;Cổng thu phí;Billing',
'Khách|Quản lý|Lịch ngoài','0;Đăng ký gói|0;Tạm ngưng|0;Hủy gói|0;Xem hóa đơn|1;Cấu hình gói|2;Gia hạn|2;Kiểm tra hiệu lực','5i6',
'00;Customer;id;subscribe()|10;Subscription;nextDate,status;pause(),cancel()|20;Plan;cycle,fee;changeFee()|01;Order;id;create()|11;Invoice;period,total;markPaid()|21;Attempt;status,reference;charge()',
'00-10 1 0..*|10-20 0..* 1|10-11 1 0..*|11-01 1 0..1|11c21 1 0..*',
'Mỗi kỳ chỉ có một Invoice cho một gói đã đăng ký. Retry tạo Attempt mới. Một hóa đơn chưa thu được tiền không có Order.',
'Gia hạn một kỳ','Clock|Renewal|Billing|Gateway|Order',
'01 renew(id, period)|11 checkActive()|?gói còn hoạt động|12 pay(invoiceId)|23 charge(invoiceId)|32- result|21- paymentStatus|?đã thu thành công|14 createOnce(invoiceId)|41- orderId|10- renewed|:bị từ chối|10- paymentFailed|/|:tạm dừng|10- skipped|/',
'Kiểm tra gói, bỏ qua nếu tạm ngưng. Với gói hoạt động, Billing thu phí qua cổng rồi trả kết quả. Tạo đúng một đơn nếu thành công, báo thất bại nếu bị từ chối.',
'Trạng thái skipped kết thúc sớm. Nhánh xử lý kết quả chỉ áp dụng cho kỳ đã thu thử. Mã hóa đơn giúp ngăn tạo hai đơn cho cùng kỳ.',8)
paper('Đấu giá trực tuyến','hammer',
'Mỗi phiên mở bán một món hàng. Người mua trả giá cao hơn giá hiện tại trước hạn. Hai yêu cầu đến đồng thời có thể đọc cùng một phiên bản.',
'Each auction sells one lot. Concurrent bidders must beat the current price before the deadline.','Xung đột cập nhật',
'Presentation;Web;Mobile|Application;Auction;Bidding;Realtime Push|Persistence;Auction Repository;Bid Repository|Data;Auction DB;Audit Log','',
'Người mua|Chủ hàng|Điều hành','0;Xem phiên|0;Trả giá|0;Theo dõi giá|1;Đăng món hàng|1;Mở phiên|2;Khóa phiên|2;Hủy kết quả','6e5',
'00;Bidder;id;placeBid()|10;Bid;amount,time;isValid()|20;Auction;price,version,endAt;accept(),close()|01;Notification;text;send()|11;Result;winnerId;publish()|21;Lot;name;show()',
'00-10 1 0..*|20c10 1 0..*|20-21 1 1|20-11 1 0..1|11d01',
'Giá đề nghị nằm ở Bid, giá dẫn đầu và version thuộc Auction. Kết quả có thể chưa có. Giả định một Lot chỉ bán trong một phiên.',
'Ghi nhận giá mới','Bidder|Web|Bid Service|DB|Push',
'01 bid(amount)|12 submit(amount, version)|23 updateIfHigherAndOpen()|32- affectedRows|?cập nhật được|24> priceChanged|21- accepted|10- hiển thị giá mới|:xung đột hoặc hết hạn|21- rejected|10- tải lại giá|/',
'Web gửi giá và phiên bản. DB cập nhật có điều kiện khi phiên còn mở, giá cao hơn và version khớp. Thành công mới phát sự kiện đổi giá. Xung đột thì báo tải lại.',
'Ràng buộc kiểm tra trong cùng thao tác ghi, không chỉ kiểm phía Web. Ghi lịch sử Bid cùng giao dịch. Không phát giá vừa bị từ chối.',9)
paper('Điểm thưởng thành viên','gift',
'Khách tích điểm sau khi nhận hàng và có thể đổi quà. Điểm đã cộng phải được điều chỉnh khi đơn bị hoàn. CSKH xem lịch sử để giải đáp thắc mắc.',
'Credit points on delivery, redeem rewards and reverse credits after a refund. Support can inspect the ledger.','Sổ điểm và hoàn tác',
'Presentation;Member App;Support UI|Application;Loyalty;Rewards;Order Events|Data;Member DB;Points Ledger;Reward Stock','',
'Thành viên|CSKH|Hệ thống đơn','0;Tra số dư|0;Đổi quà|01;Xem lịch sử|1;Kiểm tra số dư|2;Ghi điểm|2;Điều chỉnh điểm','1i3',
'00;Member;id;redeem()|10;Account;balance;debit()|20;Entry;delta,ref;reverse()|01;Reward;cost,stock;reserve()|11;Redemption;time;confirm()|21;Order;id,total;getTotal()',
'00-10 1 1|10c20 1 0..*|10-11 1 0..*|11-01 0..* 1|20-21 0..* 0..1',
'Các biến động có dấu. Bút toán cộng và bút toán đảo có thể cùng tham chiếu một Order. Bút toán đổi quà không nhất thiết có đơn.',
'Đổi quà bằng điểm','Member|App|Loyalty|Reward DB',
'01 redeem(rewardId)|12 redeem(memberId, rewardId)|23 debitAndReserveIfPossible()|32- result|?đủ điểm và còn quà|21- redemptionId|10- nhận mã đổi quà|:thiếu điểm hoặc hết quà|21- reason|10- báo lý do|/',
'App yêu cầu đổi quà. Loyalty giảm điểm và giữ quà trong một giao dịch DB. Nếu thiếu điểm hay hết quà, không thay đổi cả hai. Khi thành công trả mã nhận quà.',
'Giả định sổ điểm và tồn quà cùng DB nghiệp vụ. Nếu tách DB, phải có phối hợp và hoàn tác khi giữ quà thất bại.',10)
paper('Mua sỉ cho doanh nghiệp','case',
'Nhân viên mua của doanh nghiệp gửi yêu cầu báo giá cho nhiều dòng hàng. Quản lý chỉ duyệt khi tổng tiền trong hạn mức. Nhà cung cấp cập nhật báo giá.',
'Business buyers request quotes for multiple lines. Managers approve within budget. Suppliers submit prices.','Phân quyền và duyệt giá',
'Presentation;Buyer Portal;Supplier Portal|Application;Quotation;Approval;Procurement|Service;Authorization;Notification;ERP Adapter|Data;Quotes DB;Approval Log','2;ERP;ERP Adapter',
'Nhân viên mua|Quản lý|Nhà cung cấp','0;Tạo yêu cầu|0;Xem báo giá|0;Chọn báo giá|1;Duyệt báo giá|1;Kiểm tra hạn mức|2;Gửi báo giá|2;Hiệu chỉnh báo giá','3i4|6e5',
'00;Company;budget;getLimit()|10;Employee;id;request()|20;Manager;limit;approve()|01;Supplier;name;quote()|11;Quote;total,status;submit()|21;QuoteLine;qty,unitPrice;subtotal()|12;Approval;date,decision;record()',
'00-10 1 1..*|20g10|10-11 1 0..*|01-11 1 0..*|11c21 1 1..*|11-12 1 0..1',
'Manager chuyên biệt từ Employee. Giả định một lượt quyết định cuối trên từng phiên bản Quote. Báo giá đang chờ chưa có Approval.',
'Duyệt báo giá','Manager|Portal|Approval|AuthZ|Quote DB',
'01 approve(quoteId)|12 decide(quoteId)|23 canApprove(user, company)|32- allowed|?đúng quyền|24 approveIfWithinLimit()|42- approved / overLimit|21- decision|10- hiển thị kết quả|:khác doanh nghiệp|21- forbidden|10- từ chối|/',
'Quản lý bấm duyệt. Portal nhờ Approval kiểm quyền theo công ty, nếu hợp lệ mới kiểm hạn mức và cập nhật có điều kiện. Sai quyền trả lỗi ngay.',
'Có quyền duyệt chưa đủ để thành công. Kiểm tra tổng tiền và tình trạng chờ duyệt khi ghi. Không chỉ ẩn nút ở giao diện.',11)

const bank=[]
function add(t,s){s.trim().split('\n').filter(Boolean).forEach(row=>{const [topic,q,ref,...a]=row.split('|');bank.push({t,topic,q,ref,a})})}
add(4,`
Mở rộng dọc và ngang|Phân biệt vertical scaling và horizontal scaling. Khi số khách đa kênh tăng nhanh nên chọn hướng nào? Giải thích cách triển khai.|OnTap1 · Câu 5, Bài 6 tr. 81–89|Scale up tăng CPU, RAM hoặc I/O của một máy. Triển khai nhanh nhưng có trần phần cứng và vẫn có thể phụ thuộc một máy.|Scale out bổ sung nhiều nút cùng vai trò. Bộ cân bằng tải phân phối yêu cầu và bỏ qua nút lỗi. Đổi lại phải xử lý trạng thái dùng chung.|Với lượng truy cập web và mobile tăng nhanh, ưu tiên mở ngang tầng ứng dụng. Đưa phiên và giỏ sang kho dùng chung để khách đổi nút vẫn giữ giỏ.|Đo độ trễ và tải DB. Dùng cache cho danh mục, replica cho đọc phù hợp. Chốt tồn trên nguồn nhất quán. Có thể tăng cấu hình DB trước khi cần phân mảnh.
Tính sẵn sàng khi phát trực tiếp|Phiên live tăng tải gấp mười. Làm sao giữ luồng xem và mua hàng khi một nút chat hỏng? Nêu cách xác nhận giải pháp.|Câu bổ sung · Bài 6 tr. 45–59, 85–92|Tách phân phối video, chat và đặt hàng. Một lỗi chat không được khóa API tạo đơn.|Đưa nội dung có thể phân phối qua CDN. Chạy nhiều nút ứng dụng sau bộ cân bằng tải, có kiểm tra sức khỏe và kết nối lại cho chat.|Giảm chức năng phụ khi tải cao, ví dụ tạm dừng gợi ý. Dùng hàng đợi cho thống kê và giữ xác nhận đơn độc lập.|Thử tắt một nút khi mô phỏng đỉnh tải. Đo tỷ lệ xem và đặt thành công, độ trễ p95 và thời gian phục hồi.
Bảo mật hồ sơ bé|MEBE lưu ngày sinh để gợi ý theo tháng tuổi. Thiết kế cơ chế bảo vệ dữ liệu và nêu cách kiểm tra.|BT2 · NFR-002, Bài 7 tr. 4|Chỉ thu trường cần thiết sau khi phụ huynh đồng ý. Cho phép sửa hoặc xóa hồ sơ theo quy trình của hệ thống.|Xác thực tài khoản và kiểm tra quyền sở hữu hồ sơ ở máy chủ cho từng thao tác đọc, sửa và xóa. Tách quyền quản trị.|Bảo vệ đường truyền bằng HTTPS, mã hóa dữ liệu lưu và bản sao lưu. Không ghi ngày sinh đầy đủ vào nhật ký.|Thử bằng hai tài khoản kiểm thử. Mỗi tài khoản chỉ xem được hồ sơ của mình. Kiểm tra nhật ký truy cập và quyền đọc bản sao.
Sao lưu và phục hồi|Lỡ xóa dữ liệu hoàn tiền lúc 14 giờ. Mục tiêu RPO 15 phút và RTO 2 giờ có nghĩa gì? Thiết kế quy trình khôi phục.|Bài 7 tr. 4 · tình huống luyện|RPO giới hạn lượng dữ liệu được phép mất theo thời gian. Cần phục hồi ít nhất tới 13 giờ 45, ưu tiên ngay trước lỗi. RTO yêu cầu khôi phục dịch vụ trong 2 giờ từ lúc gián đoạn.|Lưu bản nền định kỳ và nhật ký liên tục ở vùng độc lập có kiểm soát truy cập, giám sát độ trễ sao lưu. Replica có thể sao chép luôn thao tác xóa.|Cô lập lỗi, khôi phục vào môi trường tách biệt tới mốc an toàn. Đối soát RMA với giao dịch cổng và các thay đổi sau mốc đó trước khi chuyển lưu lượng.|Diễn tập, đo thời gian thực tế, kiểm tổng tiền và mã giao dịch. Nếu gián đoạn từ 14 giờ, mục tiêu là hoạt động lại muộn nhất 16 giờ.
Chống bán vượt tồn|Vì sao thêm web server vẫn có thể bán quá 100 suất? Đề xuất cách bảo toàn tồn và giảm tải.|Bài 4 tr. 37, 56 · ByteByteGo tr. PDF 66, 156–157|Hai yêu cầu có thể cùng đọc số dư một và cùng xác nhận. Tăng máy web còn làm tăng mức đồng thời.|Dùng nguồn tồn có thẩm quyền. Cập nhật nguyên tử với điều kiện còn đủ, kiểm số dòng thay đổi. Dùng ràng buộc duy nhất theo khách và chiến dịch.|Khóa lặp theo yêu cầu, quản lý giữ chỗ có hạn và chỉ trả tồn một lần khi hết hạn. Đọc cache để hiển thị, kiểm lại khi ghi.|CDN phục vụ ảnh, hàng đợi làm phẳng đỉnh. Phân biệt “đã tiếp nhận” với “giữ thành công”. Đối chiếu số bán cộng số giữ không vượt 100.
Cloud và tải theo mùa|Giải thích IaaS, PaaS, SaaS. Chọn phương án cho nhóm nhỏ cần tự viết logic giữ phòng và tăng tải theo mùa.|Bài 7 tr. 4 · ByteByteGo tr. PDF 7|IaaS cấp tài nguyên như máy ảo và mạng, nhóm tự quản trị hệ điều hành và ứng dụng.|PaaS cung cấp môi trường chạy được quản lý, nhóm tập trung mã nghiệp vụ. SaaS cung cấp ứng dụng hoàn chỉnh để cấu hình và sử dụng.|Ưu tiên PaaS kèm DB được quản lý khi cần logic giữ chỗ riêng mà đội vận hành nhỏ. Tách trạng thái khỏi máy ứng dụng để thêm nút.|Đặt giới hạn chi phí, đo tải, kiểm tra khả năng xuất dữ liệu và phục hồi. Nếu phần mềm có sẵn đáp ứng đủ, SaaS cũng hợp lý.
Nguyên khối và vi dịch vụ|Vì sao sàn tách Order và Payment? Phân tích lợi ích, chi phí và khi nào nên giữ monolith.|Bài 6 tr. 9–30, 77 · BT6|Monolith đóng gói ứng dụng thành một đơn vị triển khai, vẫn có thể chia nhiều module và tầng. Dễ thử luồng và giao dịch cục bộ.|Microservices chia theo năng lực nghiệp vụ, triển khai độc lập. Đơn hàng và thanh toán có thể cần nhịp phát hành, quyền truy cập hoặc khả năng chịu tải khác nhau.|Chi phí là gọi mạng, quan sát nhiều dịch vụ và đảm bảo nhất quán. Dùng trạng thái chờ, sự kiện và thao tác bù khi thu tiền thất bại.|Đội nhỏ, nghiệp vụ chưa ổn định nên khởi đầu bằng monolith có ranh giới rõ. Tách khi có số đo và nhu cầu vận hành độc lập.
API và webhook|Phân loại 5 tương tác của VNPay và GHTK theo hướng gọi. Nếu đối tác gửi cùng một thông báo hai lần thì sao?|Bài 6 tr. 31–34 · BT6 bài 5|API chủ động là hệ thống gọi đối tác để yêu cầu xử lý. Webhook là đối tác chủ động gửi sự kiện về endpoint đã đăng ký.|Hệ thống khởi tạo giao dịch và URL thanh toán, điều hướng khách. Kết quả phía máy chủ VNPay gửi về theo IPN. Trang quay về của khách chỉ phục vụ hiển thị.|Tra phí và tạo vận đơn đều do hệ thống gọi API GHTK. Khi hành trình đổi trạng thái, GHTK gọi webhook của hệ thống.|Xác thực thông báo theo giao thức đối tác, đối chiếu mã đơn và nội dung. Ghi mã sự kiện cùng thay đổi trạng thái một lần, trả xác nhận cho lần gửi trùng hợp lệ.
Timeout khi thu tiền|Cổng chưa phản hồi, khách bấm thanh toán lại. Phân biệt lỗi mạng và thất bại nghiệp vụ. Ngăn thu trùng thế nào?|Bài 4 tr. 21–22, 70 · ByteByteGo tr. PDF 137|Timeout cho biết chưa nhận kết quả. Giao dịch ở cổng có thể đã thành công. Giữ trạng thái chờ xác minh.|Gắn định danh cho từng ý định thu. Dùng lại khóa của cùng yêu cầu khi gửi lại theo cơ chế đối tác hỗ trợ.|Tra cứu trạng thái và tiếp nhận IPN hợp lệ. Ghi nhận kết quả một lần. Chỉ tạo lần thanh toán mới khi xác định lần cũ thất bại.|Đối soát với cổng theo mã giao dịch và số tiền. Chặn phát hàng hai lần và chuyển ca chưa rõ cho vận hành.
Khóa lạc quan|Hai khách cùng trả giá dựa trên version 8. Làm sao tránh ghi đè? Khi nào cách này kém hiệu quả?|ByteByteGo tr. PDF 66–67 · Bài 4 tr. 39|Cả hai đọc giá và version 8, mỗi bên gửi giá kèm phiên bản mình đã xem.|DB chỉ đổi giá nếu phiên còn mở, giá mới cao hơn và version vẫn là 8. Cùng lúc tăng lên 9.|Lần ghi thứ hai không khớp nên không cập nhật dòng nào. Đọc lại giá và để khách quyết định, không tự tăng giá thay khách.|Ít tranh chấp thì tiết kiệm thời gian giữ khóa. Phiên cực nóng có nhiều xung đột, có thể tuần tự hóa theo mã phiên và đo độ trễ.
Nhất quán điểm thưởng|Sự kiện giao hàng có thể tới hai lần rồi đơn bị hoàn. Ghi sổ điểm ra sao để có thể kiểm toán?|Bài 4 tr. 43 · ByteByteGo tr. PDF 81, 123|Dùng các dòng biến động có dấu gắn tài khoản, loại nghiệp vụ, đơn và mã sự kiện riêng.|Đặt ràng buộc duy nhất theo nghiệp vụ cộng điểm. Lưu biến động và cập nhật số dư trong cùng giao dịch.|Khi hoàn, thêm dòng đảo tham chiếu dòng gốc, giới hạn tổng điểm đảo. Giữ lịch sử để giải thích số dư.|Đối chiếu định kỳ tổng biến động với số dư và đơn thực tế. Gắn cờ khi sự kiện tới sai thứ tự.
Xác thực và phân quyền|Người dùng đã đăng nhập có mặc nhiên được duyệt báo giá không? Thiết kế kiểm soát theo doanh nghiệp và hạn mức.|Bài 6 tr. 36 · Bài 7 tr. 4|Xác thực cho biết danh tính. Phân quyền xác định danh tính đó được làm gì với đối tượng cụ thể.|Kiểm tra ở máy chủ vai trò quản lý, công ty sở hữu báo giá và hạn mức thực tế. Từ chối khi thiếu điều kiện.|Kiểm lại trạng thái chờ, tổng tiền và phiên bản lúc ghi. Ghi vết người duyệt, thời điểm, quyết định và phiên bản.|Thử các trường hợp quản lý khác công ty, nhân viên thường, vượt hạn mức, duyệt trùng và duyệt đúng.
Tính thời gian gián đoạn|MEBE đặt uptime 99,5% mỗi tháng. Tháng 30 ngày được gián đoạn tối đa bao lâu? 4 giờ gián đoạn có đạt không?|BT2 · NFR-003|Giả sử tính toàn thời gian, tháng có 30 × 24 × 60 = 43.200 phút.|Tỷ lệ cho phép gián đoạn là 0,5%. Ngân sách bằng 43.200 × 0,005 = 216 phút, tức 3 giờ 36 phút.|4 giờ bằng 240 phút. Uptime thực tế 99,444% nên vượt ngân sách 24 phút.|Đặt giám sát từ phía khách, cảnh báo sớm và diễn tập chuyển dự phòng. Thống nhất cách tính thời gian bảo trì.
Sẵn sàng và tin cậy|Website vẫn mở nhưng một phần đơn bị ghi trùng. Phân biệt availability và reliability.|Bài 6 tr. 4, 81–86|Availability xét khả năng phục vụ tại thời điểm cần. Có thể đo tỷ lệ thời gian hoặc yêu cầu đạt điều kiện đã định.|Reliability xét khả năng thực hiện đúng, liên tục trong khoảng xét. Trang chủ phản hồi chưa đảm bảo đặt đơn đúng.|Theo dõi riêng tỷ lệ hoàn tất checkout, số đơn trùng và số tiền lệch.|Dự phòng giảm gián đoạn. Ràng buộc dữ liệu, chống xử lý lặp và đối soát giảm sai nghiệp vụ.
Replica và backup|Có hai bản sao đọc thì còn cần backup không? Nêu trường hợp minh họa.|Bài 6 tr. 86 · Bài 7 tr. 4|Replication theo thay đổi hiện tại để tăng khả năng đọc hoặc phục vụ chuyển dự phòng.|Nếu xóa nhầm đơn, lệnh có thể lan sang mọi replica. Bản sao có độ trễ cũng không đảm bảo lịch sử đủ lâu.|Backup lưu mốc độc lập có thể quay về. Kết hợp bản nền và log để phục hồi tới trước sự cố.|Định kỳ phục hồi thử, kiểm số đơn và tổng tiền. Dùng cả dự phòng lẫn sao lưu.
Đọc sau ghi|Khách vừa thanh toán nhưng màn hình vẫn báo chờ. Vì sao và cách khắc phục?|ByteByteGo tr. PDF 106 · Bài 6 tr. 86|Payment cập nhật primary. Replica có thể chưa nhận thay đổi hoặc cache còn cũ.|Ưu tiên đọc primary ngay sau ghi hoặc chờ replica đạt phiên bản cần thiết cho lượt xem này.|Làm mất hiệu lực cache liên quan sau commit. Nếu chưa xác nhận ở cổng thì hiển thị đang đối soát.|Đo độ trễ nhân bản và tỷ lệ trạng thái cũ. Tránh tự động tạo lần thu mới do đọc chậm.
Cache cho danh mục|Mô tả cache-aside khi xem danh mục. Xử lý thay đổi giá và cache hết hạn đồng loạt thế nào?|Bài 6 tr. 52–53, 87–88|Ứng dụng tìm khóa theo danh mục, bộ lọc và phiên bản giá. Trúng cache thì trả ngay.|Khi trượt, đọc DB rồi lưu cache với TTL. Checkout phải kiểm tra giá tại nguồn.|Sau cập nhật, vô hiệu hóa hoặc đổi phiên bản khóa. TTL giới hạn thời gian cũ, chính sách LRU có thể thu hồi khi đầy.|Phân tán thời điểm hết hạn, gộp các lượt nạp cùng khóa. Đo hit rate và tải DB.
CDN, cache và lưu trữ|Phân bổ ảnh, giỏ hiện tại, đơn đã chốt và báo cáo ba năm vào các thành phần phù hợp.|Bài 6 tr. 60–65|Tệp ảnh ở object storage, CDN phân phối bản tĩnh gần người xem.|Giỏ thường dùng có thể lưu ở kho phiên dùng chung với độ bền và TTL phù hợp.|Đơn và thanh toán ở DB giao dịch có ràng buộc. Không chốt từ giá cũ ở cache.|Đẩy bản sao dữ liệu lịch sử sang kho phân tích để báo cáo nặng không tranh tài nguyên checkout.
Phiên khi tăng số máy|Đổi web server làm mất giỏ. Phân tích nguyên nhân và thiết kế web stateless.|Bài 6 tr. 89–90|Nút đầu giữ trạng thái trong RAM nên nút khác không tìm được.|Đưa phiên hoặc giỏ ra kho dùng chung có chính sách hết hạn và lưu bền thích hợp.|Trình duyệt gửi định danh phiên. Mọi nút hợp lệ đều đọc lại được dữ liệu sau khi kiểm quyền.|Thử chuyển nút giữa hai thao tác và khi nút cũ dừng. Sticky session đơn thuần không cứu được RAM khi nút mất.
Phân mảnh dữ liệu|Khi nào chia Orders theo customerId? Phân biệt với replication.|Bài 6 tr. 93 · ByteByteGo tr. PDF 83–84|Replication giữ nhiều bản cùng dữ liệu. Sharding phân các nhóm dòng cho các nút khác nhau.|Khi dữ liệu hoặc ghi quá lớn cho một nút, khóa khách hàng giúp gom lịch sử mua của cùng khách.|Khách đặc biệt lớn có thể tạo điểm nóng. Tra cứu toàn sàn và chuyển phân mảnh phức tạp hơn.|Đo phân bố tải, chuẩn bị cách định tuyến và tái phân bổ. Từng shard vẫn cần dự phòng.
Hàng đợi nền|Có nên gửi email và cập nhật báo cáo trước khi phản hồi đặt hàng không?|Bài 6 tr. 56–57, 92|Chốt đơn và điều kiện tồn cần kết quả chắc chắn trước khi thông báo thành công.|Ghi đơn cùng sự kiện chờ phát. Worker nhận việc gửi email và tổng hợp báo cáo sau.|Chống xử lý lặp, retry có giới hạn và tách việc lỗi để kiểm tra.|Đo tuổi thông điệp và tỷ lệ lỗi. Khách có thể nhận email trễ dù đơn đã được lưu.
Một điểm lỗi duy nhất|Đã có ba máy web nhưng vẫn mất toàn bộ dịch vụ khi một máy DB hỏng. Phân tích.|Bài 6 tr. 82–91|Ba máy chỉ dự phòng tầng web. DB duy nhất còn là điểm lỗi chung.|Dùng DB dự phòng và cơ chế phát hiện, chuyển vai trò được kiểm soát. Đánh giá mất dữ liệu theo độ trễ nhân bản.|Kiểm tra cả bộ cân bằng tải và kho phiên, phân bố khác miền sự cố.|Diễn tập mất nút, theo dõi lỗi và thời gian khôi phục. Vẫn sao lưu độc lập.
Tìm kiếm toàn văn|Vì sao tách công cụ tìm kiếm khỏi DB bán hàng? Nếu chỉ mục chậm thì sao?|Bài 6 tr. 54–55|Tìm kiếm cần tách từ, xếp hạng, lọc nhiều điều kiện. Chỉ mục chuyên dụng giảm tải cho DB nghiệp vụ.|Đồng bộ bản chiếu sản phẩm khi thay đổi danh mục. Chấp nhận khoảng trễ hiển thị có kiểm soát.|Đọc giá và tồn chính thức khi đặt. Có thể báo thay đổi thay vì chốt theo chỉ mục.|Đo độ trễ đồng bộ, tìm kiếm không kết quả và p95. Có cơ chế xây lại chỉ mục.
Phối hợp dịch vụ|So sánh orchestration và choreography cho đặt hàng, giữ tồn và thanh toán.|ByteByteGo tr. PDF 39–40|Orchestration có bộ điều phối ra lệnh giữ hàng, thu tiền, xác nhận hoặc nhả giữ.|Choreography cho dịch vụ phản ứng với các sự kiện như OrderCreated và StockReserved.|Điều phối dễ theo luồng nhưng dồn trách nhiệm. Sự kiện giảm phụ thuộc trực tiếp nhưng khó lần vết.|Chọn điều phối cho checkout có nhiều bước bù, dùng sự kiện cho thông báo độc lập. Gắn mã tương quan cho toàn luồng.
`)

add(5,`
Vĩ mô và vi mô|Mô tả năm tầng nghiệp vụ TMĐT và năm thành phần của một phân hệ CSKH.|Bài 1 tr. 6–18|Tầng giao diện và điểm chạm, nghiệp vụ cốt lõi, vận hành và chuỗi cung ứng, hỗ trợ doanh nghiệp, dữ liệu và hạ tầng.|Trong CSKH có người dùng và nhân viên, thiết bị, phần mềm CRM, dữ liệu phiếu, quy trình tiếp nhận và phản hồi.|Phân tầng trả lời hệ thống phụ trách việc gì. Năm thành phần giải thích cách một phân hệ vận hành.|Ví dụ khách gửi yêu cầu trên điện thoại, CRM lưu phiếu, nhân viên tra đơn và thực hiện đổi theo chính sách.
Buy hay Build|So sánh phương án cho MEBE khi chức năng gợi ý theo tháng tuổi và quản lý lô là trọng tâm.|Bài 1 tr. 24–32 · BT1|Khảo sát ngân sách, đội ngũ, thời gian và độ đặc thù. Buy nhanh với danh mục, giỏ, thanh toán chuẩn.|Đánh giá khoảng trống của nền tảng khi lọc theo tuổi và FEFO. Tùy biến sâu có chi phí bảo trì và phụ thuộc nhà cung cấp.|Build kiểm soát quy tắc và dữ liệu nhưng cần năng lực triển khai, kiểm thử và vận hành.|BT1 chọn Build nhờ nguồn lực nội bộ. Phải so cả chi phí nhân sự và tiền chi thực tế, không coi công nội bộ là miễn phí.
TCO và chi phí ban đầu|Đọc số liệu MEBE. TCO 3 năm Build 1.336 triệu, Buy 274 triệu. Tiền chi năm đầu 60 và 76 triệu. Kết luận nào hợp lý?|BT1 · Báo cáo MEBE|TCO cùng kỳ gồm chi đầu tư, triển khai, nhân lực, hạ tầng, giấy phép và bảo trì.|Build cao hơn 1.062 triệu trong ba năm theo ước tính này.|Tiền thực chi năm đầu của Build thấp hơn 16 triệu nhờ quỹ giờ nội bộ. Hai số đo có phạm vi khác nhau.|Có thể chọn Build vì nguồn lực và khả năng tùy biến. Không thể nói Build có TCO thấp hơn.
SDLC và MVP|Mô tả vòng đời phát triển và chọn mô hình cho dự án thay đổi quy tắc khuyến mãi mỗi tháng.|Bài 1 tr. 22, 33–39|Lập kế hoạch → khảo sát → thiết kế dữ liệu và quy trình → kiến trúc, giao diện → tích hợp → kiểm thử, triển khai, bảo trì.|Scrum chia sprint ngắn để nhận phản hồi. Waterfall hợp yêu cầu ổn định, Spiral nhấn mạnh xử lý rủi ro qua mỗi vòng.|MVP có danh mục, giỏ, checkout và theo dõi đơn. Tạm hoãn loyalty nâng cao nếu chưa cần.|Chốt mục tiêu, phạm vi, nguồn lực và rủi ro trong Project Charter. Demo mỗi sprint để xác nhận.
Chuỗi BR, UR, FR, NFR|Từ mục tiêu tăng chuyển đổi của MEBE, viết một dòng ma trận truy vết có thể kiểm thử.|Bài 2 tr. 78–85 · BT2|BR đặt mục tiêu tỷ lệ chuyển đổi ít nhất 2,5% trong ba tháng đầu.|UR là cha mẹ, tôi muốn tìm hàng hợp tháng tuổi để chọn nhanh.|FR cho phép lọc danh mục theo khoảng tuổi và ẩn sản phẩm ngoài khoảng.|NFR trả kết quả trong 2 giây. Bổ sung điều kiện thử, chẳng hạn 95% truy vấn với 100 người đồng thời. Phần điều kiện này do người luyện giả định.
Phỏng vấn và GAP|Shop đã có nền tảng bán hàng nhưng thiếu cảnh báo lô. Khảo sát theo hướng Buy và Build khác nhau ra sao?|Bài 2 tr. 11–14, 33–46|Buy liệt kê tính năng sẵn có, so với nghiệp vụ cần và xác định khoảng trống.|Build khai thác yêu cầu từ kho, bán hàng, kế toán, CSKH, quan sát quy trình và kiểm chứng ngoại lệ.|Hỏi kho về ngưỡng cảnh báo, hành động khi thiếu lô đủ hạn và quyền sửa ngày hết hạn.|Ghi quy tắc, người chịu trách nhiệm, dữ liệu và tiêu chí nghiệm thu. Kiểm thử đúng biên 60 ngày.
Đặc tả UC-02|Viết đặc tả ngắn chức năng tạo hồ sơ bé theo bài MEBE.|BT2 tr. 6–8|Khách hàng đã đăng nhập và đồng ý lưu dữ liệu. Mục tiêu là nhận gợi ý phù hợp tuổi.|Mở hồ sơ, nhập biệt danh và ngày sinh, xác nhận. Hệ thống kiểm tra rồi lưu theo tài khoản.|Nếu ngày sinh ở tương lai thì yêu cầu sửa. Nếu chưa đồng ý thì không lưu.|Hậu điều kiện có hồ sơ thuộc đúng khách, có thể tính tuổi theo thời điểm xem. Kiểm tra cả trường hợp hủy.
Ba mức mô hình|Mô hình hóa dữ liệu khác thiết kế dữ liệu thế nào? Minh họa bằng đơn hàng.|Bài 3 tr. 7–10, 39–51|Mức khái niệm nêu khách đặt đơn, đơn chứa sản phẩm.|Mức logic thêm định danh, bội số và OrderItem giải quan hệ nhiều–nhiều.|Mức vật lý chọn bảng, kiểu tiền DECIMAL, khóa ngoại, chỉ mục và ràng buộc số lượng dương.|Mô hình tập trung dữ liệu và quy tắc cần lưu. Thiết kế kỹ thuật quyết định cách lưu và kiểm tra hiệu năng.
Chuẩn hóa hóa đơn|Dòng hóa đơn chứa orderId, productId, customerId, customerName, productName, qty, unitPrice. Chuẩn hóa khi mỗi SKU xuất hiện một lần mỗi đơn.|Bài 3 tr. 68–77|1NF ghi một dòng cho từng SKU, mỗi ô một giá trị. Khóa dòng là cặp orderId và productId.|2NF tách tên sản phẩm phụ thuộc productId sang Product. Thông tin cấp đơn phụ thuộc orderId chuyển về Orders.|3NF tách customerName theo customerId sang Customer. Orders giữ customerId làm FK.|OrderItem giữ hai FK, qty, unitPrice lúc mua. Nếu cùng SKU có nhiều dòng thì cần lineId hoặc số dòng.
EAV hay cột cố định|Danh mục kính có thông số trái và phải, các ngành khác có thuộc tính thay đổi liên tục. Chọn cách lưu.|Bài 3 tr. 19–22|EAV lưu bộ thực thể, tên thuộc tính và giá trị. Thêm thuộc tính linh hoạt.|Truy vấn lọc nhiều thuộc tính phức tạp hơn, khó áp ràng buộc theo kiểu nếu chỉ lưu chuỗi.|Cột cố định cho dữ liệu lõi giúp kiểm kiểu và tạo chỉ mục dễ hơn nhưng phải thay schema khi đổi.|Giữ giá, SKU, tồn trong cấu trúc chặt. Chỉ dùng phần linh hoạt cho thuộc tính hiếm hoặc thay đổi theo ngành.
BPMN và Activity|Khi nào vẽ BPMN, khi nào vẽ Activity? Phân biệt lựa chọn với song song.|Bài 4 tr. 11–18|BPMN diễn tả quy trình giữa các bên, có pool, lane, event, task và gateway. Sequence flow trong pool, message flow giữa các pool.|Activity diễn tả luồng hành động và điều kiện, dùng initial, final, action, decision và merge.|Chọn COD hoặc online là loại trừ. Tách hai việc độc lập cùng cần hoàn tất thì dùng fork và join.|Ghi điều kiện trên nhánh, người chịu trách nhiệm và kết thúc cả luồng lỗi.
Checkout và nhả tồn|Mô tả luồng đặt hàng có COD, thanh toán online, hết hàng và timeout.|Bài 4 tr. 20–22 · BT4|Kiểm giỏ, tồn và hạn lô. Thiếu thì sửa giỏ, đủ thì giữ số lượng có hạn, tính giảm giá và phí.|COD ghi đơn chờ xử lý. Online tạo giao dịch, chờ xác nhận hợp lệ mới ghi đã trả.|Thất bại chắc chắn thì nhả giữ và cho thử lại. Timeout cần tra soát trước khi kết luận, có cơ chế xử lý kết quả đến muộn.|Đặt mã đơn, mã lần thu và trạng thái trên cùng luồng. Không trừ kho hai lần.
Fulfillment theo FEFO|Kho phát hiện lô gần hạn bị hỏng khi soạn hàng. Mô tả trách nhiệm của OMS, kho và 3PL.|BT4 · Bài 4 tr. 23–25|OMS nhận đơn hợp lệ, chuyển xử lý, xuất pick-list theo hạn dùng sớm nhất còn đủ điều kiện.|Kho đối chiếu lô thực tế, loại lô hỏng, báo sự cố và yêu cầu lô thay thế.|Nếu còn hàng thì đóng gói, tạo vận đơn và in nhãn. Khi 3PL quét nhận mới chuyển đang giao.|Không còn lô thì hủy theo quy tắc, nhả giữ, hoàn nếu đã thu và thông báo khách.
Hoàn trả RMA|Chọn các điểm kiểm soát trong luồng trả hàng để tránh hoàn tiền khi chưa đủ điều kiện.|Bài 4 tr. 26–27 · Returning Order Processing|Khách gửi mã đơn, dòng hàng và lý do. CSKH kiểm thời hạn, điều kiện và số lượng.|Từ chối có lý do hoặc cấp mã RMA và hướng dẫn gửi.|Kho nhận, đối chiếu và lập biên bản. Quyết định có tái nhập, đổi, hoàn tiền hay ghi có.|Đối soát chứng từ, ghi nhận kết quả và thông báo. Cấp RMA chưa đồng nghĩa đã hoàn.
Bán đa kênh|Kho có 5 sản phẩm. Web nhận 3, sàn nhận 4 trước khi đồng bộ. Phân tích và đề xuất.|Bài 4 tr. 48–60|Tổng yêu cầu 7 vượt kho 2. Mỗi kênh đã dùng cùng ảnh chụp tồn cũ.|OMS quản lý mã SKU chung, giữ chỗ nguyên tử và cập nhật tồn khả dụng sau mỗi thay đổi.|Nếu sàn đồng bộ trễ, phân bổ hạn mức hoặc chừa tồn đệm. Xử lý lặp theo mã đơn kênh.|Đối chiếu tồn, trạng thái giao, phí, khuyến mãi và doanh thu thực nhận từng kênh.
Tĩnh và động|Dùng một chức năng checkout để phân biệt ERD, Class, Activity và Sequence.|Bài 5 tr. 4, 38–49|ERD chỉ ra Order lưu gì, PK, FK và quan hệ tới dòng đơn.|Class bổ sung trách nhiệm như Order.calculateTotal() và quan hệ với dịch vụ.|Activity trả lời điều kiện nào dẫn đến chờ, hủy, đã trả.|Sequence cho thấy ai gọi ai qua từng thời điểm. Đối chiếu chức năng với các lớp và dữ liệu đã có.
Các mẫu kiến trúc|Nhận diện kiến trúc cho lõi có plugin, xử lý ảnh nhiều bước, phát sự kiện và các dịch vụ qua trục chung.|Bài 6 tr. 70–79|Microkernel có lõi nhỏ và plugin mở rộng qua điểm nối.|Pipe and Filter cho dữ liệu lần lượt qua bước kiểm, chuyển đổi, nén.|Event-driven để nhiều thành phần nhận sự kiện độc lập, ví dụ OrderPlaced.|SOA trong ví dụ bài giảng dùng trục tích hợp ESB. Microservices thường tách triển khai và quyền sở hữu dữ liệu theo nghiệp vụ.
Từ một máy lên quy mô lớn|Sắp xếp lộ trình mở rộng khi shop bắt đầu có tải cao và nhiều vùng truy cập.|Bài 6 tr. 81–94|Đo điểm nghẽn, tách web và DB. Thêm cân bằng tải, nhiều web stateless và kho phiên chung.|Dự phòng DB, replica cho đọc phù hợp. Cache dữ liệu nóng và đưa tài nguyên tĩnh lên CDN.|Tách tác vụ chậm qua queue, theo dõi lỗi và độ trễ. Thêm vùng phục vụ nếu cần dự phòng theo khu vực.|Chỉ phân mảnh khi cần, chọn khóa theo truy vấn và tránh điểm nóng. Mỗi bước phải gắn với nút thắt đo được.
`)
add(6,`
Đảo chiều include|Bạn vẽ “Kiểm tra tồn ⇢ Đặt hàng” với nhãn include dù đặt hàng luôn cần kiểm tồn. Sửa thế nào?|Bài 7 tr. 10–11|Sai chiều. Ca cơ sở Đặt hàng trỏ nét đứt «include» tới Kiểm tra tồn.|Hãy đọc thành “Đặt hàng luôn bao gồm kiểm tra tồn”.
Đảo chiều extend|Checkout có thể hoàn tất dù không dùng mã. Một bài vẽ Checkout «extend» Áp mã. Tìm lỗi.|Bài 7 tr. 12|Ca mở rộng Áp mã trỏ «extend» tới Checkout.|Ghi điều kiện khách cung cấp mã. Tính tùy chọn quyết định quan hệ.
Actor nội bộ|Hệ thống quản lý kho có actor là chính DB nội bộ và bỏ mất đối tác giao hàng nhận lệnh trực tiếp. Sửa ra sao?|Bài 2 tr. 16–17|Đưa DB ra khỏi danh sách actor vì thuộc nội bộ phạm vi này.|Đặt đối tác giao hàng ngoài biên, nối với ca trao đổi vận đơn.
Vai trò và thứ tự|Một bài nối ba ellipse Tìm → Thêm → Mua vì khách thường thao tác theo thứ tự đó. Hợp lý không?|Bài 2 tr. 15–19|Liên kết Use Case mô tả mục tiêu của actor và quan hệ nghiệp vụ, không biểu diễn trình tự.|Nối khách với từng ca. Chuyển thứ tự sang Activity hoặc Sequence.
Quên giá lịch sử|Đơn cũ bị thay tổng tiền mỗi khi giá danh mục đổi. Class thiếu gì?|Bài 3 tr. 18, 28 · BT3|Thiếu OrderItem lưu quantity và unitPrice tại thời điểm mua.|Order sở hữu các dòng. Mỗi dòng tham chiếu một Product, tổng bằng tổng quantity × unitPrice.
Đặt sai hình thoi|Bạn tô thoi đặc phía Product trên cạnh Product–OrderItem. Vì sao cần sửa?|Bài 3 tr. 27 · Bài 7 tr. 24|Product được tham chiếu bởi nhiều dòng và tồn tại độc lập.|Đặt thoi đặc phía Order trên cạnh Order–OrderItem. Dùng liên kết thường cho Product.
Bội số thanh toán|Một đơn có thể thử thu ba lần. Sơ đồ chỉ ghi Order 1–1 Payment. Chỉnh ra sao?|BT3 · Payment|Mỗi Payment thuộc 1 Order, phía Payment là 0..* nếu có thể chưa khởi tạo, 1..* nếu luôn tạo bản ghi đầu.|Số lần thử khác số lần được phép ghi nhận thu thành công cho cùng một nghĩa vụ.
Lớp hay bảng|Bài Class chỉ ghi PK, FK, id và ba cột khác. Thiếu gì so với yêu cầu?|Bài 7 tr. 16–19|Chia tên, thuộc tính và hành vi thành ba ngăn. Dùng dấu phạm vi và kiểu khi có.|Thêm thao tác như +cancel(), quan hệ, bội số, quyền sở hữu. Không biến mỗi FK thành lớp.
Hoàn kho sai nhánh|Order gọi restockItems trước khi kiểm trạng thái hủy. Đơn đang giao có vấn đề gì?|Hướng dẫn BT5 tr. 2–3|Nhánh từ chối vẫn cộng tồn, tạo tồn ảo.|Đưa cập nhật Cancelled và hoàn kho vào cùng nhánh được phép, kiểm soát tác động chỉ một lần.
UI gọi thẳng DB|Ở bài 3-tier, ProductUI gửi SQL rồi tự xét còn hàng. Chỉnh những lifeline nào?|BT5 bài 2|Client → ProductUI → ProductBLL → ProductDAL → Database. Kết quả trả ngược qua DAL.|BLL ra quyết định theo stock. UI hiển thị hết hàng hoặc nút mua.
Nhầm mũi tên|Bạn dùng nét đứt để phát sự kiện không chờ và đầu đặc cho kết quả trả về. Đâu là quy ước trong Bài 5?|Bài 5 tr. 13|Đồng bộ nét liền đầu đặc. Bất đồng bộ nét liền đầu hở.|Phản hồi dùng nét đứt đầu hở. Đừng dựa riêng vào nét đứt để nhận diện async.
Thiếu biên hệ thống|Sơ đồ đặt VNPay và GHTK vào Data Layer. Hai mũi tên đều đi ra. Còn thiếu gì?|Bài 6 tr. 31–36 · BT6|Đặt hai đối tác ngoài lõi, nối tới thành phần tích hợp tương ứng.|Phân biệt API đi ra và IPN hoặc webhook đi vào. DB nằm ở tầng lưu trữ nội bộ.
Chung DB cho mọi service|Đề yêu cầu Database per Service nhưng bốn service đều sửa trực tiếp một bảng Orders. Sửa thế nào?|BT6 bài 2|Để Order Service sở hữu bảng và các thao tác ghi. Vẽ từng service nối kho dữ liệu của nó.|Dịch vụ khác gọi API hoặc tiêu thụ sự kiện. Phân quyền sở hữu không bắt buộc bốn máy vật lý.
Sai kết thúc BPMN|Failed và Paid cùng nhập vào bước xuất hàng. Thiếu nhánh nào?|Bài 4 tr. 21–25|Chỉ đơn đủ điều kiện như đã trả hoặc COD được chấp nhận đi vào chuẩn bị hàng.|Thất bại chắc chắn dẫn tới nhả giữ và thử lại hoặc kết thúc. Trạng thái chưa rõ chuyển sang đối soát.
Nhầm sao lưu|Đội vận hành có log báo backup thành công nên cam kết khôi phục trong 5 phút. Có đủ căn cứ không?|Bài 7 tr. 4|Không. Log sao lưu không cho biết bản sao có thể phục hồi đúng và nhanh đến đâu.|Phải diễn tập restore, kiểm toàn vẹn, đo thời gian chuyển dịch vụ và đối chiếu RTO.
Nhầm layer với tier|Ba tầng logic buộc phải triển khai lên ba máy. Đúng hay sai?|Bài 6 tr. 9–14 · Bài 7 tr. 52–54|Sai. Layer chia trách nhiệm logic, tier mô tả phân chia triển khai.|Một ứng dụng nguyên khối vẫn có thể tách giao diện, nghiệp vụ và truy cập dữ liệu.
`)


const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const blue='#193d51',green='#08766c',grey='#476272',mint='#e4f6f1',orange='#b54c19',peach='#ffefe0'
let uid=0
function svg(w,h,g,title){
 const u='x'+(++uid)
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}" style="background:white;font-family:'Be Vietnam Pro',sans-serif"><defs>${[['arrow','M1,1 L11,6 1,11Z',blue],['open','M1,1 L11,6 1,11','none'],['general','M1,1 L11,6 1,11Z','white'],['diamond','M0,6 L6,2 12,6 6,10Z',blue]].map(([id,d,c])=>`<marker id="${u+id}" viewBox="-1 0 14 12" markerWidth="${id=='general'?18:14}" markerHeight="15" refX="${id=='diamond'?0:11}" refY="6" orient="auto" markerUnits="userSpaceOnUse"><path d="${d}" fill="${c}" stroke="${blue}" stroke-width="1.45"/></marker>`).join('')}</defs>${g.replaceAll('url(#mk','url(#'+u)}</svg>`
}
const rect=(x,y,w,h,f='white',s=blue,r=5,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="1.5" ${extra}/>`
const tx=(x,y,t,z=15,c=blue,b=500,a='middle',max=0,bg=false)=>`<text x="${x}" y="${y}" font-weight="${b}" font-size="${z}" fill="${c}" text-anchor="${a}" ${max&&String(t).length*z*.57>max?`textLength="${max}" lengthAdjust="spacingAndGlyphs"`:''} ${bg?'stroke="white" stroke-width="6" stroke-linejoin="round" paint-order="stroke"':''}>${esc(t)}</text>`
const path=(d,end='',dash=false,color=blue,start='',sw=1.7)=>`<path d="${d}" stroke="${color}" stroke-width="${sw}" stroke-linejoin="round" fill="none" ${end?'marker-end="url(#mk'+end+')"':''} ${start?'marker-start="url(#mk'+start+')"':''} ${dash?'stroke-dasharray="6 5"':''}/>`
const line=(x,y,X,Y,...args)=>path(`M${x} ${y} L${X} ${Y}`,...args)
function actor(x,y,name,w=145){
 return `<circle cx="${x}" cy="${y-24}" r="11" fill="${mint}" stroke="${blue}" stroke-width="2"/>`+path(`M${x} ${y-13}v31m-21 -20h42m-37 41l16 -21 16 21`,'',false,blue,'',2)+tx(x,y+60,name,15,blue,600,'middle',w)
}
function arch(c){
 const w=842,h=c.layers.length*113+15, ex=c.external.length
 let g=''
 c.layers.forEach(([name,...nodes],i)=>{
  const y=15+i*113, gap=(w-42)/nodes.length
  g+=rect(12,y,w-24,85,i%2?'#eff6fb':'#effaf6','#9bbdbb',8)+tx(31,y+24,name==="Databases"?"":name,16,i%2?blue:green,700,'start')
  nodes.forEach((s,k)=>g+=rect(28+k*gap,y+34,gap-14,37,'white','#7fa5a8')+tx(28+k*gap+(gap-14)/2,y+58,s,15,blue,500,'middle',gap-29))
  if(name=='Databases')g+=rect(28,y+4,110,24,'#eff6fb','none',0)+tx(31,y+22,'Data',16,blue,700,'start');if(i){if(name=='Databases')nodes.forEach((_,k)=>g+=line(21+gap*(k+.5),y-42,21+gap*(k+.5),y+34,'arrow'))
   else g+=line(w/2,y-28,w/2,y,'arrow')}
 })
 if(ex){
  const Y=+c.external[0][0]*113+56,top=Math.max(14,Y-90),H=ex*108+40
  g+=rect(954,top,225,H,'#fffbf4','#d3a27e',8,'stroke-dasharray="6 5"')+tx(1066,top+28,'External Services',17,orange,650)
  c.external.forEach(([r,n,svc],j)=>{
   let y=top+72+108*j,k=Y+(j-(ex-1)/2)*38
   g+=rect(966,y-27,201,65,'white','#ca936b')+tx(1066,y-1,n,16,blue,600)+tx(1066,y+22,svc,13,grey,400,'middle',185)
   g+=path(`M830 ${k-8}H862V${y-10}H966`,'arrow')+tx(912,y-16,'API',13,green,600)+path(`M966 ${y+20}H880V${k+9}H830`,'open',true)+tx(925,y+15,/GHTK|Payment|thu phí|mô phỏng|3PL/.test(n)?'Webhook':'Kết quả',12,orange,600)
  })
 }
 return svg(ex?1193:w,h,g,'Kiến trúc '+c.title)
}
function usecase(c){
 let g='',top='',live=c===cases[1],omni=c===cases[0],N=c.uc.length
 const h=live?640:Math.max(560,N*83+82),w=1060
 const actors=live?[[82,215],[965,255],[965,490]]:omni?[[81,260],[972,485],[972,653],[81,85],[81,470]]:[[85,200],[974,Math.min(395,h-238)],[974,h-105]]
 const positions=live?[[335,78],[335,207],[335,458],[335,332],[724,332],[724,207],[724,458],[724,576]]:c.uc.map((u,i)=>[513,88+i*83])
 g+=rect(168,12,722,h-26,'#f8fcfc','#688991',9)+tx(529,41,c.title,18,green,700)
 c.actors.forEach((a,i)=>top+=actor(...actors[i],a,155))
 if(omni)g+=line(81,156,81,222,'general')+line(81,431,81,332,'general')
 c.uc.forEach(([who,name],i)=>{
  const [x,y]=positions[i],rx=live?126:166
  for(let actorId of who){
   const [a,b]=actors[actorId]
   if(live&&i==5&&actorId=='2')g+=path(`M${a+21} ${b-2}H1046V162H826L802 183`)
   else {
    const d=a<x?1:-1
    const rightJoin=(c===cases[10]&&i===3||c===cases[4]&&i===4||c===cases[5]&&i===4)
    const sideY=rightJoin?y-15:y
    const tip=x-d*(rightJoin?rx*.84:rx)
    g+=path(`M${a+d*20} ${b-2}L${tip-d*(live?17:58)} ${sideY}L${tip} ${sideY}`)
   }
  }
  top+=`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="28" stroke="${green}" stroke-width="1.7" fill="${mint}"/>`+tx(x,y+5,name,16,blue,600,'middle',2*rx-28)
 })
 c.rel.forEach(re=>{
  const [i,r,j]=re,[x,y]=positions[i],[X,Y]=positions[j],label=r==='i'?'«include»':'«extend»'
  if(live){
   const s=Math.sign(Y-y)
   if(i==='3'&&j==='4')g+=line(x+126,y,X-126,Y,'open',true)+tx((x+X)/2,y-11,label,15,orange,600,'middle',112,true)
   else g+=line(x,y+28*s,X,Y-28*s,'open',true)+tx(x+12,(y+Y)/2+5,label,15,orange,600,'start',115,true)
  }else{
   let side=+i<3?1:-1,x0=x+side*166,x1=x+side*(r==='i'?249:276)
   g+=path(`M${x0} ${y}H${x1}V${Y}H${x0}`,'open',true)+tx(x1,(y+Y)/2+5-(c===cases[5]&&r==='i'?82:0),label,14,orange,600,'middle',102,true)
  }
 })
 return svg(w,h,g+top,'Use Case '+c.title)
}
const classInfo=c=>c.cl.map(([pos,n,a,m])=>({id:pos,n,x:25+(+pos[0])*332,y:66+(+pos[1])*276,atts:a?a.split(','):[],ops:m?m.split(','):[]}))
function klass(c){
 const items=classInfo(c),bw=235,bh=191,W=Math.max(...items.map(t=>t.x))+bw+30,H=Math.max(...items.map(t=>t.y))+bh+22
 let g='',front=''
 items.forEach(({id,n,x,y,atts,ops})=>{
  let mid=y+38+Math.max(1,atts.length)*(atts.length+ops.length>6?17:20)+9
  front+=rect(x,y,bw,bh,'white',blue,0)+rect(x,y,bw,34,mint,blue,0)+tx(x+bw/2,y+23,n,17,green,700)+line(x,mid,x+bw,mid)
  const step=atts.length+ops.length>6?17:20
  atts.forEach((v,i)=>front+=tx(x+10,y+54+i*step,'− '+v,15,blue,400,'start',bw-22))
  ops.forEach((v,i)=>front+=tx(x+10,mid+20+i*step,'+ '+v,15,blue,500,'start',bw-22))
 })
 for(const l of c.links){
  const [p,m1,m2]=l.split(' '),r=p[2],a=items.find(k=>k.id===p.slice(0,2)),b=items.find(k=>k.id===p.slice(3,5))
  const dx=Math.sign(b.x-a.x),dy=Math.sign(b.y-a.y),e=r=='g'?'general':r=='d'?'open':'',start=r=='c'?'diamond':''
  let x=a.x+bw/2,y=a.y+bh/2,X=b.x+bw/2,Y=b.y+bh/2
  if(p.endsWith('^')){g+=path(`M${x} ${a.y}V22H${X}V${b.y}`,e,true);continue}
  if(!dy){x+=dx*bw/2;X-=dx*bw/2;g+=line(x,y,X,Y,e,r=='d',blue,start)
   if(m1)g+=tx(x+dx*13,y-10,m1,14)+tx(X-dx*22,Y-10,m2,14)
  }else if(!dx){y+=dy*bh/2;Y-=dy*bh/2;g+=line(x,y,X,Y,e,r=='d',blue,start)
   if(m1)g+=tx(x+25,y+dy*18+5,m1,14)+tx(X+25,Y-dy*19+5,m2,14)
  }else{
   x+=dx*(bw/2-21);X-=dx*(bw/2-21);y+=dy*bh/2;Y-=dy*bh/2
   g+=path(`M${x} ${y}V${(y+Y)/2}H${X}V${Y}`,e,r=='d',blue,start)
   if(m1)g+=tx(x-dx*22,y+dy*21+5,m1,14)+tx(X+dx*21,Y-dy*21+5,m2,14)
  }
 }
 return svg(W,H,g+front,'Class Diagram '+c.title)
}
function sequence(c){
 const n=c.parts.length,step=n<=3?310:236,w=n*step+42,cx=i=>21+step*(+i+.5)
 let y=98,fr='',calls='',back='',boxes=[],number=0
 const lifecycles=c.parts.map(()=>[])
 for(const f of c.flow){
  const t=f[0]
  if(t==='?'||t===':'){
   if(t==='?'){const box=y-10;boxes.push(box);const off=12+(boxes.length-1)*25;fr+=rect(off,box,65,27,mint,blue,0)+tx(off+32,box+19,'alt',15,green,700)}
   else {const off=12+(boxes.length-1)*25;fr+=line(off,y-11,w-off,y-11,'',true)}
   fr+=tx(92+(boxes.length-1)*25,y+10,'['+f.slice(1)+']',15,orange,600,'start',w-130,true);y+=41;continue
  }
  if(t==='/'){const box=boxes.pop(),off=12+boxes.length*25;fr+=rect(off,box,w-off*2,y-box-15,'none',blue,0);y+=17;continue}
  let a=+f[0],b=+f[1],s=Math.sign(b-a),x=cx(a),X=cx(b),r=f[2]==='-',async=f[2]==='>',kind=r?'Return':async?'Async':'Call'
  let title=(++number)+'. '+kind+'  '+f.slice(f.indexOf(' ')+1)
  if(a===b){
   calls+=path(`M${x+6} ${y}h58v26h-58`,'arrow')+tx(x+74,y+9,title,14,blue,500,'start',w-x-93,true)
   if(w-x<300)calls=calls.slice(0,calls.lastIndexOf('<text'))+tx(x-12,y+9,title,14,blue,500,'end',Math.min(360,x-40),true)
   y+=29
  }else{
   const two=title.length>32 && Math.abs(b-a)===1
   if(two)y+=15
   calls+=line(x+s*(a?6:0),y,X-s*(b?6:0),y,r||async?'open':'arrow',r)
   if(two){
    const mid=title.includes('(')?title.indexOf('('):title.lastIndexOf(' ',22)
    calls+=tx((x+X)/2,y-26,title.slice(0,mid),14,blue,500,'middle',Math.abs(X-x)-16,true)+tx((x+X)/2,y-9,title.slice(mid),14,blue,500,'middle',Math.abs(X-x)-16,true)
   }else calls+=tx((x+X)/2,y-9,title,14,r?green:blue,500,'middle',Math.abs(X-x)-14,true)
  }
  lifecycles[a].push(y);lifecycles[b].push(y);y+=56
 }
 c.parts.forEach((p,i)=>{
  const x=cx(i),a=lifecycles[i]
  back+=rect(x-step*.44,12,step*.88,43,i?mint:peach,i?green:orange)+tx(x,39,p,16,blue,650,'middle',step*.84)+line(x,55,x,y-18,'',true,'#8da1aa','',1.3)
  if(i&&a.length)back+=rect(x-6,a[0]-4,12,a[a.length-1]-a[0]+13,'#dfebe9','#72958f',0)
 })
 return svg(w,y,back+fr+calls,'Sequence '+c.seq)
}
const charts=[arch,usecase,klass,sequence]



const gallery=`3|bt5_0|Áp mã giảm giá|BT5 · 1.1|Khách nhập coupon. CheckoutUI tự kiểm tra, báo mã hết hạn hoặc tính lại tổng tiền. Vẽ self-call và alt.|Đánh số applyCoupon, validateCoupon. Nhánh sai trả showError. Nhánh hợp lệ tính calculateNewTotal rồi trả updateCheckoutUI. Khi vẽ thi, bao hai nhánh bằng một khung alt kín.
3|bt5_1|Hủy đơn và hoàn kho|BT5 · 1.2|Khách xin hủy đơn. Nếu đang giao thì từ chối. Nếu chờ xử lý thì đổi trạng thái và hoàn tồn. Vẽ với Customer, OrderSystem, InventorySystem.|cancelOrder → tự kiểm trạng thái → alt. Chỉ nhánh chờ xử lý gọi updateStatus và restockItems. Nhận xác nhận kho trước khi báo khách.
3|bt5_2|Chi tiết sản phẩm 3-tier|BT5 · 2|Khách xem sản phẩm. Truy xuất qua UI, BLL, DAL và DB. Khi tồn bằng 0 hiển thị hết hàng, khi dương hiển thị nút mua.|Đi xuôi tới DB, trả ngược dữ liệu tới BLL. alt đặt sau khi có kết quả, đừng để UI tự truy vấn DB. Nhớ vẽ activation khi xử lý.
3|bt5_3|Plugin thanh toán|BT5 · 4|WP Core phát hook lúc đơn sang Processing. Plugin chuẩn bị dữ liệu, gọi cổng, lưu mã giao dịch và trả quyền cho Core.|Thể hiện ranh giới nội bộ và cổng ngoài. do_action kích hoạt callback, plugin self-call chuẩn bị dữ liệu. Phản hồi của cổng rồi mới cập nhật metadata.
3|mvc|Thêm giỏ qua Web MVC|Hướng dẫn BT5 · 3|Khách nhấn thêm giỏ. Trình duyệt gọi AJAX qua Router, Controller lấy sản phẩm từ Model rồi cập nhật Session và số lượng giỏ mà không tải lại trang.|Dùng mũi tên hở cho POST bất đồng bộ. Phân biệt Model trả sản phẩm với Session xác nhận ghi. UI nhận JSON trước khi cập nhật biểu tượng. Hình này dựng bổ sung từ hướng dẫn.
0|bt6_0|Ba tầng bán hàng|BT6 · 1|Vẽ kiến trúc lớp cho mobile, web, Cart, Product, Order, Payment, DB và cache.|Khoanh ba khung Presentation, Business, Data. Mũi tên phụ thuộc đi từ giao diện qua nghiệp vụ xuống dữ liệu.
0|bt6_1|Database per Service|BT6 · 2|Web và mobile đi qua một API Gateway tới User, Product, Order và Payment. Thể hiện quyền sở hữu dữ liệu riêng.|Đặt gateway ở giữa client và dịch vụ. Căn bốn cột service thẳng với bốn DB. Dịch vụ khác chỉ truy xuất qua giao diện công bố.
0|bt6_2|Tích hợp VNPay và GHTK|BT6 · 3.1–3.2|Vẽ web và app qua Gateway, LB, xử lý đơn, kho, xác thực cùng hai bộ tích hợp. Tách VNPay và GHTK khỏi lõi.|Vẽ khung ngoài tại cạnh Application. Mỗi đối tác nhận yêu cầu đi ra và có chiều nhận webhook trở lại. Ghi HTTPS/REST ở biên truy cập.
0|bt6_3|Monolith WooCommerce|BT6 · 4.1|Đặt theme, trang giỏ, checkout, core, plugin kho, vận chuyển, thanh toán và MySQL vào cùng ứng dụng phân lớp.|Lõi gọi module nội bộ, dùng kho chung. Khi áp dụng vào bài mới, cho Admin đi qua trang quản trị và lớp nghiệp vụ để kiểm soát quyền.
0|bt6_4|Monolith Laravel|BT6 · 4.2|Vẽ Blade, dashboard, routes, controller, service, Eloquent và MySQL. Phân biệt khách với admin.|Tách trách nhiệm hiển thị, xử lý và truy cập dữ liệu. Eloquent ở tầng truy cập trước MySQL. Một đơn vị triển khai có thể có nhiều tầng logic.
0|bt6_5|Bản đồ tích hợp|BT6 · 5|Lập bảng đối tác, nghiệp vụ, API hoặc webhook và chiều giao tiếp cho tạo URL, báo kết quả, tra phí, tạo vận đơn và đẩy hành trình.|Hệ thống chủ động khởi tạo giao dịch, tra phí và tạo vận đơn. Hai sự kiện kết quả thanh toán và hành trình do đối tác gửi về.
1|uc|Tám mục tiêu của MEBE|MEBE · Use Case|Vẽ các chức năng chính từ đăng nhập tới theo dõi đơn. Thêm quản lý sản phẩm và lô, kết nối admin cùng cổng mô phỏng.|Actor nằm ngoài khung. Khách tham gia UC-01 đến UC-07. Cổng tham gia UC-06. Đồ án cuối kỳ còn thể hiện admin đăng nhập và quản lý UC-08.
2|class|Lớp miền và lớp dịch vụ|MEBE · Class|Vẽ User, Customer, Admin, BabyProfile, Cart, CartItem, Order, OrderItem, Payment, Product, Batch và hai service quản lý đơn, tồn.|Kế thừa về User. Hai cặp giỏ–dòng và đơn–dòng dùng composition. Dịch vụ dùng dependency. Phân biệt tồn theo Batch với giá đã chốt ở OrderItem.
0|arch|Triển khai bản demo|MEBE · Deployment|Phác thảo nơi chạy web và lưu dữ liệu trong phiên bản cuối, bổ sung nguồn ảnh và QR.|Trình duyệt gọi Worker qua HTTPS, Worker truy cập D1 qua binding. Ảnh và QR được tải riêng. Đây là bản triển khai cuối, khác phương án ban đầu Node.js và PostgreSQL trong BT3.
3|seq_checkout|Thanh toán thử lại|MEBE · Checkout|Vẽ luồng Worker đọc giỏ và tồn, tạo đơn, gọi cổng mô phỏng. Bao cả trường hợp thiếu tồn và thanh toán thất bại.|Tách alt tồn và alt kết quả. Dùng lại Order khi tạo lần thử Payment mới. Khung xử lý cổng chỉ thực thi khi đã tạo đơn.
3|seq_fulfill|Theo dõi giao hàng|MEBE · Fulfillment|Admin bàn giao kiện, khách theo dõi, admin xác nhận đã giao. Vẽ cả cập nhật COD.|Bản demo cập nhật qua admin, không tự thêm API hãng vận chuyển. Khi đơn DONE, vận đơn DELIVERED, COD mới ghi SUCCESS.
3|seq_baby|Gợi ý theo hồ sơ bé|MEBE · Hồ sơ|Vẽ quá trình lưu hồ sơ rồi mở trang chủ. Chỉ truy vấn sản phẩm theo tháng tuổi khi đã có hồ sơ.|Tách lần lưu với lần mở trang. Lấy hồ sơ mới nhất. Dùng opt cho gợi ý vì trang vẫn mở bình thường khi không có hồ sơ.
5|erd_order|ERD bán hàng|MEBE · Dữ liệu|Biểu diễn khóa và bội số giữa khách, địa chỉ, giỏ, đơn, các dòng, thanh toán và vận đơn.|Khóa ngoại nằm ở phía nhiều. Tách bảng dòng để giữ số lượng và đơn giá. Phân biệt địa chỉ khách với thông tin giao đã chốt.
5|erd_product|ERD sản phẩm và lô|MEBE · Dữ liệu|Thiết kế danh mục cha con, nhóm tuổi, sản phẩm, ảnh và lô. Nêu nơi lưu hạn dùng.|Danh mục tự tham chiếu, một sản phẩm có nhiều ảnh và nhiều lô. Hạn và tồn thuộc từng lô chứ không gắn chung toàn bộ sản phẩm.
5|bpmn_checkout|Quy trình đặt hàng|MEBE · BPMN|Phân vai khách, hệ thống, cổng. Vẽ kiểm tồn, chọn COD hoặc trả trực tuyến, thất bại và thử lại.|Bắt đầu từ xác nhận giỏ. Ghi điều kiện tại gateway và kiểm tra điểm kết của cả nhánh lỗi. Tách trạng thái thanh toán khỏi trạng thái đơn.
5|bpmn_fulfill|Quy trình hoàn tất đơn|MEBE · BPMN|Vẽ xử lý kho, chọn lô, bàn giao và kết thúc khi giao thành công. Xử lý trường hợp không thể tiếp tục.|Ai thực hiện thì đặt task vào lane đó. Nếu mở rộng theo BT4, thiếu lô thay thế phải nhả giữ và xem có cần hoàn tiền.
5|state_batch|Vòng đời lô hàng|MEBE · State|Lô có ba trạng thái OK, NEAR_EXPIRY và EXPIRED. Khi nào lô đi thẳng từ OK tới EXPIRED?|Còn từ 1 tới 60 ngày thì cận hạn. Đến hoặc quá hạn thì loại khỏi tồn bán được, kể cả khi không có lần làm mới trong giai đoạn cận hạn.
5|state_order|Vòng đời đơn hàng|MEBE · State|Vẽ PENDING, CONFIRMED, SHIPPING, DONE và CANCELLED. Chỉ rõ hai trạng thái cho phép admin hủy.|Từ chờ hoặc xác nhận có thể hủy. Đang giao không hủy theo luồng này. COD ghi nhận thu khi giao thành công.`.split('\n').map(r=>{let [t,img,topic,ref,q,note]=r.split('|');return {t:+t,img,topic,ref,q,note}})
const mvc={seq:'Thêm giỏ',parts:list('Customer|UI|Router|CartController|CartModel|Session'),flow:list('01 clickAddToCart(id, qty)|12> POST /api/cart/add|23 addToCart(id, qty)|34 getProductData(id)|43- productData|35 saveCartState(data)|53- success|31- JSON totalItems = N|10- updateCartIcon(N)')}
const refNames=['Bài 1 · Tổng quan hệ thống TMĐT','Hướng dẫn 1 · Project Charter','Bài 2 · Khảo sát, phân tích yêu cầu','Hướng dẫn 2 · SRS và Use Case','Bài 3 · Mô hình hóa và thiết kế dữ liệu','Bài 4 · Thiết kế quy trình nghiệp vụ','Hướng dẫn 4 · BPMN và Activity','Bài 5 · Tương tác và đặc tả logic','Hướng dẫn 5 · Sequence Diagram','Bài 6 · Kiến trúc và tích hợp kỹ thuật','Hướng dẫn 6 · System Architecture','Đọc thêm · ByteByteGo, Alex Xu','Bài 7 · Ôn tập']
const sources=[16295,16296,19639,19640,21386,22102,22188,22815,22816,23401,23402,23485,24212],pages=[40,13,94,6,87,79,5,49,5,95,6,159,55]
const aid=[
['Kiến trúc hệ thống','Từ bảng thành phần đến sơ đồ','Khoanh kênh truy cập, chức năng, kho lưu trữ và đối tác. Giữ đúng số tầng được chỉ định. Nếu đề cho tên tầng thì dùng nguyên tên. Layer là trách nhiệm logic. Tier là cách phân chia triển khai.',
'Vẽ khung từ trên xuống','Presentation có Web / Mobile. Business xử lý giỏ, đơn, kho, thanh toán. Data Access có Repository / ORM. Database lưu dữ liệu. Nếu đề chỉ yêu cầu 3 tầng, nhóm truy cập và lưu trữ theo đề.',
'Phân biệt kiểu tổ chức','Monolith triển khai một khối, vẫn có thể phân lớp. Microservices theo năng lực nghiệp vụ, Gateway định tuyến, mỗi dịch vụ sở hữu dữ liệu. Microkernel mở rộng bằng plugin. Event-driven phát sự kiện cho consumer.',
'Đối tác và chiều gọi','Nội bộ → VNPay để khởi tạo thanh toán. VNPay → nội bộ qua IPN. Nội bộ → GHTK để tra phí, tạo vận đơn. GHTK → nội bộ qua webhook trạng thái. Vẽ đối tác ngoài khung, kết nối đúng adapter.',
'Tăng tải theo nút thắt','DNS → CDN cho tệp tĩnh. LB → nhiều web stateless. Đưa phiên ra kho chung. DB chính ghi, replica hỗ trợ đọc. Dùng cache có TTL, queue cho việc nền, warehouse cho báo cáo, object storage cho ảnh.',
'Tự kiểm','Đủ mọi ô của bảng đề, có tên tầng, chiều phụ thuộc, dữ liệu đúng chủ sở hữu, đối tác có biên và nhãn giao tiếp. UI không đi thẳng DB.'],
['Use Case và yêu cầu','Đọc ai làm gì','Actor là vai trò hoặc hệ thống ngoài tương tác trực tiếp. Vẽ người que ngoài khung, ellipse bên trong với cụm động từ + đối tượng. Dùng đường liền thường nối actor với mục tiêu.',
'Quan hệ bắt buộc','Ca cơ sở ⇢ «include» ⇢ ca được dùng. Đặt hàng luôn cần Kiểm tra tồn thì mũi tên trỏ về Kiểm tra tồn. Đường đứt, đầu hở.',
'Quan hệ tùy chọn','Ca bổ sung ⇢ «extend» ⇢ ca cơ sở. Áp mã mở rộng Thanh toán khi có coupon. Ca cơ sở vẫn có ý nghĩa độc lập. Kế thừa là nét liền, tam giác rỗng trỏ về vai trò tổng quát.',
'Từ mục tiêu tới chức năng','BR nêu kết quả kinh doanh có số đo. UR mô tả vai trò, nhu cầu và lợi ích. FR ghi hành vi hệ thống. NFR ghi chất lượng kèm ngưỡng và điều kiện đo. Lập hàng truy vết BR → UR → FR → NFR.',
'Đặc tả một ca','Mã và tên, tác nhân, tiền điều kiện, kích hoạt, luồng chính, luồng thay thế, ngoại lệ, hậu điều kiện. Ví dụ hồ sơ bé chỉ được lưu sau khi đồng ý và ngày sinh hợp lệ.',
'Tự kiểm','Rà từng actor với danh sách quyền. Không dùng mũi tên Use Case mô tả thứ tự thao tác. Với đề livestream giữ đúng các quan hệ đề bắt buộc dù thực tế có thể thiết kế khác.'],
['Class Diagram và dữ liệu','Dựng lớp ba ngăn','Tên danh từ số ít, thuộc tính −name: Type, hành vi +method(): Type. Dấu + công khai, − riêng tư, # được bảo vệ. Giữ mọi thành phần đề đã nêu. Không tự chép thuộc tính cha xuống con.',
'Chọn đúng đường nối','Association là nét liền. Aggregation có thoi rỗng phía toàn thể, thành phần sống độc lập. Composition thoi đặc phía chủ sở hữu. Kế thừa dùng tam giác rỗng hướng cha. Dependency nét đứt từ lớp sử dụng tới lớp được dùng.',
'Đọc bội số hai chiều','Customer 1 ─ 0..* Order nghĩa là một khách có thể chưa mua, mỗi đơn thuộc đúng một khách. 0..1 là có thể không có. 1..* bắt buộc ít nhất một. Đề cho tối thiểu một thì không tự đổi thành 0.',
'Dòng hàng và thanh toán','Order ◆── OrderItem ── Product. Mỗi dòng giữ qty và unitPrice. Giá lịch sử khác giá danh mục. Payment có thể nhiều bản ghi cho một đơn nếu retry. Batch giữ HSD và số lượng của lô.',
'Khi cần vẽ ERD','Entity, PK, FK, kiểu, liên kết. FK ở phía nhiều. N–N tách bảng trung gian. 1NF giá trị đơn, 2NF không phụ thuộc riêng một phần khóa ứng viên ghép, 3NF tránh phụ thuộc bắc cầu sai chuẩn.',
'Tự kiểm','Dùng danh từ tìm lớp, động từ gợi phương thức. Đọc thành câu theo cả hai chiều. Không gắn thoi đặc cho mọi liên kết. Phân biệt sở hữu với sử dụng tạm thời.'],
['Sequence và tự luận','Đọc bảng theo thời gian','Đặt actor trái, kế tiếp UI, Router hoặc Controller, Service / Model, DB hoặc đối tác theo đề. Vẽ lifeline đứt dọc, thanh kích hoạt khi xử lý. Đánh số từng Call và Return như BT5.',
'Mũi tên và khối','Đồng bộ dùng nét liền đầu đặc, bất đồng bộ nét liền đầu hở, Return nét đứt đầu hở. Self-call quay về chính lifeline. alt có các nhánh [điều kiện] chia nét đứt, opt là tùy chọn, loop là lặp.',
'Đường thành công và lỗi','Kiểm trạng thái trước khi hủy, chỉ hoàn kho trong nhánh được phép. BLL xét stock sau khi DAL trả dữ liệu. AJAX qua Router, Controller, Model, Session rồi JSON về UI. Cổng trả chậm thì chờ đối soát.',
'Khung viết 2 điểm','Nêu khái niệm → so sánh theo cùng tiêu chí → chọn cho bối cảnh đề → nêu hạn chế và cách kiểm chứng. Ví dụ scale up tăng CPU/RAM và có trần. Scale out thêm nút sau LB, cần phiên dùng chung.',
'Sẵn sàng, bảo mật, phục hồi','Uptime = thời gian phục vụ / thời gian xét. RPO giới hạn mất dữ liệu theo thời gian, RTO giới hạn thời gian phục hồi. Replica hỗ trợ chuyển dự phòng. Backup độc lập cần restore thử. Xác thực danh tính, kiểm quyền từng tài nguyên.',
'Cloud và vi dịch vụ','IaaS thuê hạ tầng, PaaS dùng nền chạy ứng dụng, SaaS dùng phần mềm hoàn chỉnh. Microservices tăng tự chủ và khả năng scale riêng, đổi lại thêm mạng, vận hành và phối hợp dữ liệu.']
]


/*ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
const ico={"store": "<path d=\"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5\" />\n  <path d=\"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244\" />\n  <path d=\"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05\" />", "layers": "<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" />\n  <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" />\n  <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />", "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" />\n  <path d=\"M16 3.128a4 4 0 0 1 0 7.744\" />\n  <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" />\n  <circle cx=\"9\" cy=\"7\" r=\"4\" />", "classes": "<rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\" />\n  <rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\" />\n  <rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\" />\n  <path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\" />\n  <path d=\"M12 12V8\" />", "seq": "<path d=\"M8 3 4 7l4 4\" />\n  <path d=\"M4 7h16\" />\n  <path d=\"m16 21 4-4-4-4\" />\n  <path d=\"M20 17H4\" />", "pen": "<path d=\"M13 21h8\" />\n  <path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" />", "book": "<path d=\"M12 5v16\" />\n  <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" />", "bug": "<path d=\"M12 20v-9\" />\n  <path d=\"M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z\" />\n  <path d=\"M14.12 3.88 16 2\" />\n  <path d=\"M21 21a4 4 0 0 0-3.81-4\" />\n  <path d=\"M21 5a4 4 0 0 1-3.55 3.97\" />\n  <path d=\"M22 13h-4\" />\n  <path d=\"M3 21a4 4 0 0 1 3.81-4\" />\n  <path d=\"M3 5a4 4 0 0 0 3.55 3.97\" />\n  <path d=\"M6 13H2\" />\n  <path d=\"m8 2 1.88 1.88\" />\n  <path d=\"M9 7.13V6a3 3 0 1 1 6 0v1.13\" />", "video": "<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\" />\n  <rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\" />", "heart": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" />", "return": "<path d=\"M9 14 4 9l5-5\" />\n  <path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11\" />", "bolt": "<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\" />", "calendar": "<path d=\"M8 2v3\" />\n  <path d=\"M16 2v3\" />\n  <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" />\n  <path d=\"M3 9h18\" />\n  <path d=\"M8 13h.01\" />\n  <path d=\"M12 13h.01\" />\n  <path d=\"M16 13h.01\" />\n  <path d=\"M8 17h.01\" />\n  <path d=\"M12 17h.01\" />\n  <path d=\"M16 17h.01\" />", "market": "<path d=\"M10 12h4\" />\n  <path d=\"M10 8h4\" />\n  <path d=\"M14 21v-3a2 2 0 0 0-4 0v3\" />\n  <path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\" />\n  <path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\" />", "truck": "<path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\" />\n  <path d=\"M15 18H9\" />\n  <path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\" />\n  <circle cx=\"17\" cy=\"18\" r=\"2\" />\n  <circle cx=\"7\" cy=\"18\" r=\"2\" />", "repeat": "<path d=\"m17 2 4 4-4 4\" />\n  <path d=\"M3 11v-1a4 4 0 0 1 4-4h14\" />\n  <path d=\"m7 22-4-4 4-4\" />\n  <path d=\"M21 13v1a4 4 0 0 1-4 4H3\" />", "hammer": "<path d=\"m14 13-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381\" />\n  <path d=\"m16 16 6-6\" />\n  <path d=\"m21.5 10.5-8-8\" />\n  <path d=\"m8 8 6-6\" />\n  <path d=\"m8.5 7.5 8 8\" />", "gift": "<path d=\"M12 7v14\" />\n  <path d=\"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8\" />\n  <path d=\"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5\" />\n  <rect x=\"3\" y=\"7\" width=\"18\" height=\"4\" rx=\"1\" />", "case": "<path d=\"M12 12h.01\" />\n  <path d=\"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\" />\n  <path d=\"M22 13a18.15 18.15 0 0 1-20 0\" />\n  <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />", "arrow": "<path d=\"M5 12h14\" />\n  <path d=\"m12 5 7 7-7 7\" />", "next": "<path d=\"m9 18 6-6-6-6\" />", "back": "<path d=\"m12 19-7-7 7-7\" />\n  <path d=\"M19 12H5\" />", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"M12 6v6l4 2\" />", "file": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" />\n  <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" />\n  <path d=\"M10 9H8\" />\n  <path d=\"M16 13H8\" />\n  <path d=\"M16 17H8\" />", "bookmark": "<path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\" />", "print": "<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\" />\n  <path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\" />\n  <rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\" />", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\" />\n  <path d=\"M12 2v2\" />\n  <path d=\"M12 20v2\" />\n  <path d=\"m4.93 4.93 1.41 1.41\" />\n  <path d=\"m17.66 17.66 1.41 1.41\" />\n  <path d=\"M2 12h2\" />\n  <path d=\"M20 12h2\" />\n  <path d=\"m6.34 17.66-1.41 1.41\" />\n  <path d=\"m19.07 4.93-1.41 1.41\" />", "moon": "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />", "check": "<path d=\"M20 6 9 17l-5-5\" />", "x": "<path d=\"M18 6 6 18\" />\n  <path d=\"m6 6 12 12\" />", "search": "<path d=\"m21 21-4.34-4.34\" />\n  <circle cx=\"11\" cy=\"11\" r=\"8\" />", "folder": "<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\" />", "shuffle": "<path d=\"m18 14 4 4-4 4\" />\n  <path d=\"m18 2 4 4-4 4\" />\n  <path d=\"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22\" />\n  <path d=\"M2 6h1.972a4 4 0 0 1 3.6 2.2\" />\n  <path d=\"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45\" />", "zoom": "<path d=\"M8 3H5a2 2 0 0 0-2 2v3\" />\n  <path d=\"M21 8V5a2 2 0 0 0-2-2h-3\" />\n  <path d=\"M3 16v3a2 2 0 0 0 2 2h3\" />\n  <path d=\"M16 21h3a2 2 0 0 0 2-2v-3\" />", "time": "<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\" />\n  <line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\" />\n  <circle cx=\"12\" cy=\"14\" r=\"8\" />", "target": "<circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <circle cx=\"12\" cy=\"12\" r=\"6\" />\n  <circle cx=\"12\" cy=\"12\" r=\"2\" />", "link": "<path d=\"M15 3h6v6\" />\n  <path d=\"M10 14 21 3\" />\n  <path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\" />"}

const I=(name,size=19,filled=false)=>`<svg width="${size}" height="${size}" aria-hidden="true" viewBox="0 0 24 24" fill="${filled?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round">${ico[name]}</svg>`
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)],fmt=i=>('0'+(i+1)).slice(-2)
const main=$('#main'),modal=$('#modal'),key='ec312.r12.final.3'
let db={},memory=false
try{db=JSON.parse(studyStore.getItem(key))||{}}catch{memory=true}
db={marks:{},done:{},draft:{},exam:{},...db}
function save(){try{studyStore.setItem(key,JSON.stringify(db))}catch{memory=true;toast('Chỉ lưu trong phiên này. Hãy ghi bài ra giấy.')}}
let toastid
function toast(msg){$('#toast').textContent=msg;$('#toast').classList.add('show');clearTimeout(toastid);toastid=setTimeout(()=>$('#toast').classList.remove('show'),2800)}
const btn=(target,txt,cls='btn',attrs='')=>`<button type="button" data-act="${target}" class="${cls}" ${attrs}>${txt}</button>`
const ib=(target,name,alt,active=false)=>btn(target,I(name,19,active),'ib'+(active?' on':''),`aria-label="${alt}" title="${alt}"`)
const flag=id=>ib('mark:'+id,'bookmark',db.marks[id]?'Bỏ lưu':'Lưu lại',!!db.marks[id])
const badge=(name,k=0)=>`<span class="badge c${k%6}">${I(name,23)}</span>`
const pill=(t,cl='')=>`<span class="pill ${cl}">${t}</span>`
const table=rs=>`<div class="table"><table>${rs.map(([t,s])=>`<tr><th scope="row">${t}</th><td>${s}</td></tr>`).join('')}</table></div>`
const steps=a=>`<ol class="steps">${a.map(x=>`<li>${x}</li>`).join('')}</ol>`
const explain=['Bài 6 tr. 28–36 · BT6','Bài 2 tr. 15–19 · Bài 7 tr. 6–14','Bài 3 tr. 23–29 · Bài 7 tr. 15–34','Bài 5 tr. 11–24 · Bài 7 tr. 35–44']
const sref=idx=>['OnTap1 · diễn giải','OnTap2 · diễn giải','Phỏng theo MEBE','Phỏng theo mẫu RMA'][idx]||'Đề tự biên soạn'
const relText=c=>c.rel.map(([a,r,b])=>`${c.uc[a][1]} «${r==='i'?'include':'extend'}» ${c.uc[b][1]}`).join(' • ')
function classLinks(c){
 return c.links.map(l=>{
  const [k,p,q]=l.split(' '),a=c.cl.find(r=>r[0]==k.slice(0,2))[1],b=c.cl.find(r=>r[0]==k.slice(3,5))[1]
  return ({d:`${a} sử dụng ${b}`,g:`${a} kế thừa ${b}`,c:`${a} sở hữu ${q} ${b}`})[k[2]]||`${a} (${p}) — (${q}) ${b}`
 }).join(' • ')
}
function question(j,t){
 const c=cases[j]
 if(t===4)return `<h3>${bank[j].q}</h3><details class="en"><summary>English prompt</summary><p lang="en">${essayEn[j]}</p></details>${j===1?'<p class="callout">OnTap2 dừng ở câu 4. Câu tự luận này được biên soạn thêm để luyện đủ 10 điểm.</p>':''}`
 const heads=[j?'Vẽ kiến trúc theo bảng thành phần. Đặt dịch vụ ngoài đúng biên và chỉ chiều kết nối.':'Biểu diễn hệ thống theo Layer Architecture, Component hoặc Deployment Diagram. Bảng sau mô tả các tầng logic.', 'Vẽ sơ đồ ca sử dụng có ranh giới, tác nhân và các mối quan hệ theo đặc tả.', 'Vẽ sơ đồ lớp. Thể hiện tên, thuộc tính, phương thức, loại liên kết và bội số. Ghi rõ giả định nếu thiếu dữ kiện.',`Vẽ sơ đồ tuần tự cho chức năng “${c.seq}”. Ghi tên lời gọi, phản hồi và điều kiện theo luồng.`]
 const intro=['Draw a system architecture diagram with the specified layers and components.','Draw a use case diagram for the actors and requirements below.','Model the classes, attributes, operations, relationships and multiplicities.','Draw a sequence diagram showing calls, returns and any required alternatives.']
 let data=''
 if(t===0)data=table(c.layers.map(([s,...v])=>[s,v.join(' · ')]).concat(c.external.map(([i,n,x])=>['Đối tác',`${n} kết nối với ${x} ở ${c.layers[i][0]}`])))+(j===6?'<p>Mỗi vi dịch vụ sở hữu riêng cơ sở dữ liệu tương ứng.</p>':'')
 if(t===1)data=table(c.actors.map((s,i)=>[s,c.uc.filter(([who])=>who.includes(''+(i>2?0:i))).map(u=>u[1]).join(', ')]))+(c.rel.length?`<p><b>Ràng buộc của đề</b></p><ul>${relText(c).split(' • ').map(x=>`<li>${x}</li>`).join('')}</ul>`:'<p>Biểu diễn đủ các vai trò, kể cả khi có quyền trùng nhau. Không cần tự thêm include hay extend.</p>')
 if(t===2)data=table(c.cl.map(([,n,a,m])=>[n,[a.replaceAll(',',', '),m.replaceAll(',',', ')].filter(Boolean).join(' · ')]))+`<p><b>Quy tắc liên kết</b></p><p>${j===0?'Mỗi khách có một hoặc nhiều giỏ và một hoặc nhiều đơn. Giỏ và đơn chứa sản phẩm. Theo dõi tồn ở cửa hàng. Hệ thống xử lý thanh toán cho đơn. Khách dùng Website hoặc MobileApp và có thể liên hệ hỗ trợ.':j===1?'Host, Customer, Admin kế thừa User. Khách có nhiều đơn, mỗi đơn có nhiều sản phẩm. Host có nhiều phiên. Mỗi phiên có đúng một phòng chat, mỗi phòng chứa nhiều tin nhắn.':classLinks(c)}</p>`
 if(t===3)data=table([['Lifelines',c.parts.join(' · ')],['Kịch bản',c.desc]])
 return `<h3>${heads[t]}</h3><details class="en"><summary>English prompt</summary><p lang="en">${c.english} ${intro[t]}</p></details>${data}`
}
const checks=[
['Đúng loại kiến trúc và tên tầng','Đủ thành phần, đặt đúng tầng','Chiều phụ thuộc và nơi lưu dữ liệu đúng','Phân biệt biên, giao tiếp và hệ thống ngoài nếu có'],
['Đủ tác nhân, đúng ranh giới','Đủ các mục tiêu, ellipse có tên hành động','Đúng quyền của từng vai trò','Đúng loại, hướng quan hệ, không thêm ràng buộc sai'],
['Đủ lớp và ba ngăn','Khớp thuộc tính và phương thức','Đúng thừa kế, sở hữu và liên kết','Bội số hai đầu đúng theo ngữ cảnh'],
['Đúng đối tượng và lifeline','Luồng gọi đúng thứ tự, đúng đích','Thông số và đường trả kết quả đúng','Đủ các nhánh đề yêu cầu, dùng đúng kiểu mũi tên']]
function tips(i,t){
 const c=cases[i]
 return [
 [`Vẽ ${c.layers.length} tầng theo thứ tự ${c.layers.map(x=>x[0]).join(' → ')}. Giữ đúng tên tầng trong bảng thay vì ép về một mẫu chung.`,i===6?'Gateway định tuyến tới bốn dịch vụ. Vẽ thẳng cột từng dịch vụ với DB riêng. Không cho Order ghi trực tiếp Payment DB.':`Đặt ${c.layers[1].slice(1).join(', ')} vào tầng ${c.layers[1][0]}. Kiểm tra cơ chế lưu tại ${c.layers.at(-1).slice(1).join(', ')}.`,c.external.length?`Tách ${c.external.map(r=>r[1]).join(' và ')} ở ngoài khung. Gắn đúng module tích hợp, viết API đi ra và kết quả đi vào. Kiểu trả cụ thể là giả định nếu bảng không quy định.`:i===0?'Mẫu chọn phân lớp. Payment Integration và Integration Services là thành phần nội bộ. Analytics DB dùng cho phân tích, không phải nơi chốt đơn.':'Kiểm tra chiều phụ thuộc, kênh truy cập không ghi trực tiếp xuống DB.'],
 [`Khoanh hệ thống ${c.title}. Đặt ${c.actors.join(', ')} bên ngoài.`,`Đặt ${c.uc.length} ellipse bên trong. ${c.actors[0]} tham gia ${c.uc.filter(x=>x[0].includes('0')).map(x=>x[1]).join(', ')}.`,i===0?'Website User và Mobile App User cùng năm quyền nên có thể chuyên biệt hóa từ Customer như hình. Nếu không giả định quan hệ “là một”, vẽ đủ năm đường cho từng vai trò cũng hợp lệ.':i===1?'Giữ đủ 5 quan hệ do đề bắt buộc, kể cả Đặt hàng include cả Chat và Xem. Đầu extend của Đặt hàng và Xem phân tích cùng trỏ tới Bắt đầu phát.':c.rel.length?`Đọc lại chiều mũi tên. ${relText(c)}. Include bắt buộc, extend phát sinh trong điều kiện cụ thể.`:'Không dùng include để mô tả thứ tự các bước mua hàng. Cổng chỉ tham gia nghiệp vụ thanh toán.'],
 [`Liệt kê ${c.cl.length} lớp. Chia mỗi lớp thành ba ngăn, ghi thuộc tính “−” và hành vi “+”.`,c.model,`Đọc lại từng cạnh. ${classLinks(c)}.`],
 [`Xếp từ trái sang phải theo vai trò ${c.parts.join(' → ')}. Thời gian đi từ trên xuống.`,c.detail,'Đầu đặc cho lời gọi đồng bộ, đầu hở nét liền cho thông điệp bất đồng bộ, nét đứt cho phản hồi. Đánh số theo từng hàng như BT5. Thanh kích hoạt trong hình minh họa khoảng xử lý tổng quát.']
 ][t]
}
const questions=[]
cases.forEach((c,i)=>{for(let t=0;t<4;t++)questions.push({id:`p${i}-${t}`,t,topic:t==3?c.seq:c.title,ref:`Đề ${fmt(i)} · ${explain[t]}`,i})})
bank.forEach((b,i)=>questions.push({...b,id:'b'+i}))
gallery.forEach((b,i)=>questions.push({...b,id:'g'+i}))
const getQ=id=>questions.find(x=>x.id==id)
const examQ=(i,t)=>getQ(t===4?'b'+i:`p${i}-${t}`)
const diagram=q=>q.img?q.img==='mvc'?sequence(mvc):['bt5_2','bt5_3'].includes(q.img)?`<svg viewBox="0 0 1000 700" role="img" aria-label="${q.topic}"><image width="700" height="1000" href="${images[q.img]}" transform="translate(0 700) rotate(-90)"/></svg>`:`<img src="${images[q.img]}" alt="${q.topic}">`:charts[q.t](cases[q.i])
const task=q=>q.q?`<h3>${q.q}</h3>`:question(q.i,q.t)
function answer(q){
 if(q.a)return steps(q.a)
 return `<div class="fig">${diagram(q)}${btn('zoom:'+q.id,I('zoom',16)+' Phóng to','mini')}</div>`+(q.img?`<p>${q.note}</p>`:steps(tips(q.i,q.t)))
}



const boards={}
function boardData(id){
 if(boards[id])return boards[id]
 try{return boards[id]=JSON.parse(studyStore.getItem(key+'.'+id))||[]}catch{return boards[id]=[]}
}
function eraseBoard(id){boards[id]=[];try{studyStore.removeItem(key+'.'+id)}catch{}}
function boardLink(id,closed=false){
 const has=boardData(id).length>0
 return closed&&!has?'':btn((closed?'see':'board')+':'+id,I('pen',17)+(closed?' Xem hình đã vẽ':has?' Mở lại hình nháp':' Vẽ sơ đồ nháp'),'text drawLink')
}
function openBoard(id,read){
 const d=boardData(id),examNo=id[0]==='x'?Number(id.slice(1).split('-')[0]):null
 let tool='pen',color='#143e50',redo=[],cur=null,pid,reset=false
 const q=examNo!==null?examQ(examNo,Number(id.split('-')[1])):getQ(id)
 const opts=[['pen','Bút'],['line','Đường'],['arrow','Mũi tên'],['dash','Nét đứt'],['box','Chữ nhật'],['oval','Ellipse'],['label','Chữ']]
 pop(read?'Hình đã vẽ':'Bảng vẽ nháp',`<div class="drawing"><details class="remind"><summary>Xem lại yêu cầu · ${esc(q.topic)}</summary><div>${describe(q)}${task(q)}</div></details>${read?'':`<div class="inkbar">${opts.map(([s,n])=>`<button data-tool="${s}" class="${s=='pen'?'sel':''}">${n}</button>`).join('')}<input type="color" id="ink" aria-label="Màu nét" value="${color}"><button id="undo" title="Hoàn tác">↶ Lùi</button><button id="redo" title="Làm lại">↷ Tiến</button><button id="clear">Xóa hết</button></div><input id="caption" hidden maxlength="80" placeholder="Nhập nhãn rồi chạm vị trí cần đặt…" aria-label="Nhãn hình">`}
 <div class="boardarea"><canvas id="board" width="1600" height="900" aria-label="Bảng vẽ sơ đồ"></canvas></div><div class="row"><span class="tiny" id="inkstate">${read?'Bản lưu khi nộp bài':'Vẽ bằng bút, chuột hoặc chạm. Hình tự lưu theo câu.'}</span>${btn('close',read?'Đóng':'Xong')}</div></div>`,true)
 const can=$('#board'),ctx=can.getContext('2d')
 function plot([kind,col,...p]){
  ctx.strokeStyle=ctx.fillStyle=col;ctx.lineJoin=ctx.lineCap='round';ctx.lineWidth=3
  const [x,y,X,Y]=p
  ctx.beginPath()
  if(kind==='pen'){
   ctx.moveTo(x,y)
   if(p.length===2)ctx.lineTo(x+1,y)
   for(let k=2;k<p.length;k+=2)ctx.lineTo(p[k],p[k+1])
  }else if(kind==='box')ctx.rect(x,y,X-x,Y-y)
  else if(kind==='oval')ctx.ellipse((x+X)/2,(y+Y)/2,Math.abs(X-x)/2,Math.abs(Y-y)/2,0,0,Math.PI*2)
  else if(kind==='label'){ctx.font='500 25px "Be Vietnam Pro"';ctx.fillText(X,x,y);return}
  else{
   ctx.setLineDash(kind==='dash'?[12,10]:[])
   ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke();ctx.setLineDash([])
   ctx.beginPath()
   if(kind!=='line'){
    let a=Math.atan2(Y-y,X-x)
    for(let off of [-.5,.5]){ctx.moveTo(X,Y);ctx.lineTo(X-16*Math.cos(a+off),Y-16*Math.sin(a+off))}
   }
  }
  ctx.stroke()
 }
 function paint(){
  ctx.clearRect(0,0,1600,900);d.forEach(plot);if(cur)plot(cur)
  if(!read){$('#undo').disabled=!d.length;$('#redo').disabled=!redo.length}
 }
 function store(){
  paint()
  try{studyStore.setItem(key+'.'+id,JSON.stringify(d));$('#inkstate').textContent='Đã lưu trên máy'}catch{$('#inkstate').textContent='Bộ nhớ đầy. Hình chỉ còn trong phiên này, hãy chụp lại.'}
  const link=document.querySelector('[data-act="board:'+id+'"]')
  if(link)link.innerHTML=I('pen',17)+(d.length?' Mở lại hình nháp':' Vẽ sơ đồ nháp')
  reset=false;$('#clear').textContent='Xóa hết'
 }
 paint()
 if(read)return
 const cap=$('#caption')
 for(const el of $$('[data-tool]'))el.onclick=()=>{tool=el.dataset.tool;$$('[data-tool]').forEach(b=>b.classList.toggle('sel',b===el));cap.hidden=tool!=='label';if(!cap.hidden)cap.focus()}
 $('#ink').oninput=ev=>color=ev.target.value
 $('#undo').onclick=()=>{if(d.length)redo.push(d.pop());store()}
 $('#redo').onclick=()=>{if(redo.length)d.push(redo.pop());store()}
 $('#clear').onclick=()=>{if(!reset){reset=true;$('#clear').textContent='Xác nhận xóa';return}redo=d.splice(0).reverse();store()}
 const point=ev=>{let r=can.getBoundingClientRect();return [Math.round(1600*(ev.clientX-r.x)/r.width),Math.round(900*(ev.clientY-r.y)/r.height)]}
 can.onpointerdown=ev=>{
  if(cur||ev.button!==0)return
  const [x,y]=point(ev)
  if(tool==='label'){
   if(cap.value.trim()){d.push([tool,color,x,y,cap.value.trim()]);redo=[];store();cap.select()}else cap.focus()
   return
  }
  ev.preventDefault();pid=ev.pointerId;can.setPointerCapture(pid)
  cur=[tool,color,x,y];if(tool!=='pen')cur.push(x,y)
 }
 can.onpointermove=ev=>{
  if(!cur||ev.pointerId!==pid)return
  const [x,y]=point(ev)
  if(tool==='pen'){
   if(Math.hypot(x-cur.at(-2),y-cur.at(-1))<2)return
   cur.push(x,y)
  }else{cur[4]=x;cur[5]=y}
  paint()
 }
 can.onpointerup=can.onpointercancel=ev=>{
  if(!cur||ev.pointerId!==pid)return
  if(examNo!==null&&(!tm(db.exam[examNo])||db.exam[examNo].closed)){cur=null;paint();return}
  d.push(cur);cur=null;redo=[];store()
 }
}



function sketch(i){
 let g=''
 if(i===0){
  const a=['Web / Mobile','Checkout Service','Order DB']
  a.forEach((v,k)=>g+=rect(24+k*212,38,165,53,k===1?mint:'white',green)+tx(106+k*212,70,v,17,blue,600))
  g+=line(190,64,235,64,'arrow')+line(402,64,447,64,'arrow')+rect(235,146,165,43,peach,orange,5,'stroke-dasharray="5 3"')+tx(317,173,'Cổng thanh toán',16,orange,600)+line(278,92,278,145,'arrow')+line(359,145,359,92,'open',true)+tx(264,125,'Tạo giao dịch qua API',15,blue,500,'end')+tx(375,125,'Nhận kết quả qua IPN',15,blue,500,'start')
  g+=tx(107,24,'Presentation',14)+tx(318,24,'Business',14)+tx(531,24,'Data',14)
 }
 if(i===1){
  g+=rect(120,6,510,185,'white',green)+tx(132,30,'Shop',15,green,600,'start')+actor(56,79,'Khách',94)+line(75,77,167,99)
  for(const [x,y,text] of [[235,99,'Thanh toán'],[517,53,'Kiểm tra tồn'],[517,145,'Áp mã']])g+=`<ellipse cx="${x}" cy="${y}" rx="85" ry="27" fill="${mint}" stroke="${green}" stroke-width="1.7"/>`+tx(x,y+5,text,17)
  g+=line(310,86,441,65,'open',true)+tx(360,55,'«include»',15,orange,600)+line(441,132,310,112,'open',true)+tx(360,150,'«extend»',15,orange,600)
 }
 if(i===2){
  ;[['Order','− id: int','+ total()'],['OrderItem','− qty: int','+ subtotal()'],['Product','− sku: String','+ getPrice()']].forEach((a,k)=>{
   let x=8+k*240
   g+=rect(x,25,145,125,'white',blue,0)+rect(x,25,145,39,mint,blue,0)+line(x,108,x+145,108)
   a.forEach((v,j)=>g+=tx(x+72,50+42*j,v,17,blue,j===0?700:400))
  })
  for(let x of [153,393])g+=line(x,85,x+95,85,'',false,blue,x===153?'diamond':'')+tx(x+18,71,x===153?'1':'0..*',15)+tx(x+74,71,x===153?'1..*':'1',15)
  g+=tx(320,182,'Thoi đặc ở Order. Mỗi dòng đơn tham chiếu một Product.',16)
 }
 if(i===3){
  ;['UI','Order','Inventory'].forEach((s,j)=>{let x=82+236*j;g+=rect(x-66,5,132,33,mint,green)+tx(x,27,s,17,green,600)+line(x,38,x,194,'',true,grey)})
  g+=line(82,79,318,79,'arrow')+tx(200,68,'1. Call cancel(id)',16)+rect(14,91,612,103,'none',blue,0)+tx(31,114,'opt  [được hủy]',15,orange,600,'start',170,true)+line(318,129,554,129,'arrow')+tx(436,119,'2. Call restock(items)',16)+line(554,178,318,178,'open',true)+tx(436,166,'3. Return success',16)
 }
 return `<div class="example">${svg(640,202,g,aid[i][0])}</div>`
}

const essayEn=[
'Compare vertical and horizontal scaling. Which should an omnichannel retailer choose as customer numbers rise sharply? Justify your choice.',
'A livestream attracts ten times the usual traffic. How can viewers keep watching and ordering if one chat node fails? How would you verify this?',
'MEBE stores a child’s birth date to suggest products by age. Propose data protection measures and explain how to verify them.',
'Refund data is deleted at 2 PM. Explain a 15-minute RPO and a two-hour RTO. Design a recovery procedure.',
'Why might adding web servers still lead to overselling 100 units? Propose inventory and load controls.',
'Compare IaaS, PaaS and SaaS. Choose a cloud model for a small team with custom hold logic and seasonal demand.',
'Why split orders and payments? Discuss the benefits, costs and circumstances that favour a monolith.',
'Classify the five payment and shipping interactions by direction. Handle duplicate delivery events.',
'The payment gateway times out and the customer tries again. Distinguish a network timeout from a failed payment and prevent double charges.',
'Two bidders submit offers based on version 8. Prevent lost updates and explain when this strategy becomes inefficient.',
'A delivery event arrives twice and the order is refunded later. Propose an auditable points ledger.',
'May any authenticated user approve a quote? Design checks for company membership, role and spending limit.'
]


history.scrollRestoration='manual';let route=[],filter='all',term='',topic='all',current=null,showAns=false,from='home',viewMode='list'
const names=['Bộ đề thi','Luyện theo dạng','Sổ tay 4 mặt','Tài liệu'],pagesNav=['home','learn','aid','refs']
function header(){
 UIT.theme(db.dark)
 const active={paper:0,run:0,review:0,study:1}[route[0]]??pagesNav.indexOf(route[0])
 $('#header').innerHTML=`<div class="uit-bar"><div class="uit-first"><a class="uit-home" title="Về trang chủ" aria-label="Trang chủ" href="./"><span><svg viewBox="0 0 24 24" class="ui" aria-hidden="true"><path d="M1.7 9 12 3.5 22.3 9 12 14.4 1.7 9ZM5 11v5.8q7 5 14 0V11m3-2v7"/></svg></span><span>Trang chủ</span></a><details class="uit-pick"><summary title="Chuyển môn" aria-label="Chuyển môn, đang học EC312">EC312 <svg viewBox="0 0 24 24" class="ui" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg></summary><div class="uit-list"><a href="ec229.html"><b>EC229</b>Pháp luật trong thương mại điện tử</a><a href="is336.html"><b>IS336</b>Hoạch định nguồn lực doanh nghiệp</a><a href="cs114.html"><b>CS114</b>Máy học</a><a href="ec312.html" aria-current="page"><b>EC312</b>Thiết kế hệ thống TMĐT</a><a href="ec213.html"><b>EC213</b>Quản trị quan hệ khách hàng và nhà cung cấp</a></div></details></div><nav class="uit-nav" aria-label="Ôn thi Thiết kế hệ thống TMĐT">${names.map((n,i)=>`<a class="${active==i?'active':''}" href="#${pagesNav[i]}">${UIT.icon(['paper','layers','book','cards'][i])}${n}</a>`).join('')}</nav><div class="tools">${btn('go:saved',I('bookmark',18,route[0]=='saved')+' Đã lưu <span class="count">'+Object.keys(db.marks).length+'</span>','saved')}${UIT.modeButton('data-act="dark"')}</div></div>`
}
const arrow=I('next',18)
const go=s=>{if(location.hash==='#'+s)render();else location.hash=s}
const back=(s,t)=>btn('go:'+s,I('back',16)+t,'text')
const title=(t,desc,b='')=>`<div class="title"><div><h1>${t}</h1><p>${desc}</p></div>${b}</div>`
const tm=ex=>Math.max(0,Math.ceil((ex.end-Date.now())/1000)),timelabel=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')
function grade(ex){return (ex?.ticks||[]).filter(Boolean).length/2}
function status(i){
 const ex=db.exam[i]
 return !ex?'':ex.closed?ex.scored?pill(`${grade(ex).toLocaleString('vi')}/10 điểm`,'ok'):pill('Chờ tự chấm','warm'):pill('Đang làm','warm')
}
function home(){
 const next=cases.findIndex((_,i)=>db.exam[i]&&!db.exam[i].closed)
 const start=next<0?Math.max(0,cases.findIndex((_,i)=>!db.exam[i])):next
 const taken=Object.values(db.exam).filter(e=>e.scored).length
 const mastered=Object.values(db.done).filter(v=>v===1).length
 const progress=UIT.progress(taken,cases.length,'Đề đã chấm','Bài đã nắm',mastered+' / '+questions.length,
   UIT.quick('Bài cần ôn lại','repeat',4,'data-act="topic:again"',Object.values(db.done).filter(v=>v===2).length)+
   UIT.quick('Nội dung đã lưu','save',3,'data-act="go:saved"',Object.keys(db.marks).length),'Đã chấm')
 const topics=UIT.panel('Luyện theo dạng',types.slice(0,5).map((s,i)=>
   UIT.quick(s,['layers','cards','book','mc','pen'][i],[1,2,3,4,0][i],'data-act="topic:'+i+'"',questions.filter(q=>q.t===i).length)).join('')+
   UIT.quick('Tất cả bài luyện','paper',5,'data-act="topic:all"',questions.length))
 const choices=[['all','Tất cả trạng thái'],['sample','Theo đề mẫu'],['extra','Tự luyện'],['current','Đang làm'],['done','Đã nộp']]
 main.innerHTML=UIT.cover('EC312','Thiết kế hệ thống thương mại điện tử','Ôn thi Thiết kế hệ thống',
   '12 đề thi thử · 4 sơ đồ và 1 câu tự luận · 90 phút',
   [[(next<0?'Bắt đầu đề ':'Tiếp tục đề ')+fmt(start),'paper','data-act="go:paper/'+start+'"'],
    ['Đề ngẫu nhiên','shuffle','data-act="randomExam"']])+
   `<div class="u-columns"><section>${UIT.heading('Bộ đề thi thử',cases.length,UIT.selector(choices,filter,'paper-filter'))}
    <div id="papers" class="u-entries"></div></section>
    <div class="u-sidebar">${progress}${topics}${UIT.panel('Thông tin đề thi',
     UIT.quick('Cấu trúc và thang điểm','info',0,'data-act="structure"')+
     UIT.quick('Sổ tay 4 mặt A4','book',1,'data-act="go:aid"'))}</div></div>`
 $('#paper-filter').onchange=e=>{filter=e.target.value;examList()}
 examList()
}
function examRow(i){
 const c=cases[i],exam=db.exam[i]
 const statusLabel=!exam?'Chưa làm':!exam.closed?'Đang làm':exam.scored?grade(exam).toLocaleString('vi')+' / 10':'Chờ tự chấm'
 return UIT.entry({i,title:'Đề '+fmt(i)+' · '+c.title,action:`href="#paper/${i}"`,style:'pLink',
   kind:!exam?'new':!exam.closed?'active':'done',status:statusLabel,
   label:!exam?'Bắt đầu':!exam.closed?'Tiếp tục':'Xem bài',extra:flag('e'+i),
   meta:[['layers',c.theme],['pen',bank[i].topic],['clock','90 phút']]})
}
const empty=(t='Chưa có bài phù hợp.',a='topic:all',name='Xem mọi bài')=>`<div class="panel empty">${I('book',32)}<h3>${t}</h3>${btn(a,name,'btn outline')}</div>`
function examList(){
 $('#papers').innerHTML=cases.map((_,i)=>{let ex=db.exam[i];return (filter=='all'||filter=='sample'&&i<2||filter=='extra'&&i>=2||filter=='current'&&ex&&!ex.closed||filter=='done'&&ex?.closed)?examRow(i):''}).join('')||empty('Chưa có đề ở mục này.','filter:all','Xem tất cả đề')
 $('#paper-filter').value=filter
 $('.u-list-title .u-count').textContent=$$('#papers .u-entry').length
}
const qRow=q=>`<div class="qrow"><a href="#study/${q.id}">${badge(icons[q.t],q.t)}<div><small>${types[q.t]} &nbsp;·&nbsp; ${q.img?q.ref:q.i!==undefined?'Đề '+fmt(q.i):q.ref.split(' · ')[0]}</small><strong>${q.topic}</strong>${db.done[q.id]?pill(db.done[q.id]===1?'Đã nắm':'Ôn lại',db.done[q.id]===1?'ok':'warm'):''}</div></a>${flag(q.id)}${arrow}</div>`
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').toLowerCase()
function pool(){return questions.filter(q=>(topic==='all'||q.t==topic||topic==='again'&&db.done[q.id]===2||topic==='mine'&&q.img&&q.img!=='mvc')&&fold([q.topic,q.q,q.ref,q.a,q.note,q.i!==undefined?cases[q.i].story:''].join(' ')).includes(fold(term.trim())))}
function learn(){
 main.innerHTML=title('Luyện theo dạng',`${questions.length} bài độc lập, gồm cả câu trong bộ đề. Mở từng bài để tự làm rồi xem lời giải.`,btn('random',I('shuffle')+' Chọn ngẫu nhiên'))+`<div class="learnlayout"><aside class="panel categories">${[['all','Tất cả','book'],['mine','Bài làm của tôi','folder'],...types.map((n,i)=>[''+i,n,icons[i]]),['again','Cần ôn lại','repeat']].map(([k,n,ic])=>btn('topic:'+k,I(ic,17)+n,'cat'+(k==topic?' active':''))).join('')}</aside><div><label class="search">${I('search')}<input type="search" id="search" placeholder="Tìm bài, ví dụ FEFO, alt, thanh toán…" value="${esc(term)}"></label><div id="found"></div></div></div>`
 found()
}
function found(){let p=pool();$('#found').innerHTML=`<p class="dim">${p.length} bài</p>`+(p.length?`<div class="panel">${p.map(qRow).join('')}</div>`:empty(topic==='again'?'Đánh dấu “Cần ôn lại” sau khi luyện để xem tại đây.':'Không có kết quả.'))}
function saved(){
 let a=cases.map((_,i)=>db.marks['e'+i]?examRow(i):'').join(''),b=questions.filter(q=>db.marks[q.id]).map(qRow).join('')
 main.innerHTML=title('Đã lưu','Dùng biểu tượng đánh dấu để giữ lại đề và bài cần ôn.')+`<div class="narrow">${a}${b?'<div class="panel">'+b+'</div>':''}${!a&&!b?empty('Bạn chưa lưu bài nào.'):''}</div>`
}
function paperView(i){
 const c=cases[i],e=db.exam[i],run=e&&!e.closed
 main.innerHTML=back('home','Bộ đề thi')+`<div class="layout split"><div><div class="row smallline">Đề ${fmt(i)} ${pill(sref(i))}${flag('e'+i)}</div><h1>${c.title}</h1><p class="lead">${c.story}</p>
 <p class="dim">${i===1?'Bốn câu vẽ bám OnTap2. Câu 5 do trang bổ sung.':i===0?'Diễn giải năm câu từ OnTap1. Tên thành phần và các ràng buộc chính được giữ lại.':'Đề tự luyện theo cấu trúc trong Bài 7.'}</p>
 <div class="panel">${[0,1,2,3,4].map(t=>btn('practice:'+i+','+t,badge(icons[t],t)+`<div><small>Câu ${t+1} · 2 điểm</small><strong>${t===4?bank[i].topic:t===3?'Tuần tự • '+c.seq:types[t]}</strong></div><span>Luyện riêng</span>${arrow}`,'qrow demo')).join('')}</div></div>
 <aside class="panel startbox"><h2>${run?'Đang làm':e?'Bài đã nộp':'Thi thử'}</h2><p>${run?'Đồng hồ vẫn chạy khi rời trang.':e?e.scored?'Điểm tự chấm gần nhất':'Xem đáp án và tự chấm theo từng ý.':'Chuẩn bị giấy vẽ và bút. Có thể ghi nháp ngay trong từng câu.'}</p><div class="watch">${I('time',28)}${run?`<b id="timer">${timelabel(tm(e))}</b>`:e?e.scored?grade(e)+'/10':'Đã nộp':'90 phút'}</div>
 ${btn(run?'go:run/'+i:e?'go:review/'+i:'start:'+i,(run?'Tiếp tục làm bài':e?'Xem và tự chấm':'Bắt đầu tính giờ')+I('arrow'))}
 ${e?.closed?btn('redo:'+i,I('repeat')+' Làm lại đề','btn outline'):''}
 ${btn('print:'+i,I('print')+' In đề trắng','btn outline')}<p class="tiny">Bài thi tự nộp khi hết giờ. Nếu đóng trang, đồng hồ vẫn tính và kết quả được cập nhật khi mở lại. Đáp án và thang điểm gợi ý sẽ hiện sau khi nộp. Các bài luyện riêng có thể xem lời giải ngay.</p></aside></div>`
}
function noteBox(id,closed=false){
 const note=db.draft[id]||''
 return `<label class="scratch"><span>${I('pen',16)} ${closed?'Bài ghi của bạn':'Ghi nháp'}<small>${closed?'':memory?'Chỉ giữ trong phiên':'Tự lưu trên máy'}</small></span>${closed?`<p class="pre">${esc(note||'Không có ghi chú. Đối chiếu với bài vẽ trên giấy.')}</p>`:`<textarea rows="4" data-note="${id}" placeholder="Vẽ sơ đồ trên giấy. Ghi lại tên lớp, bội số, luồng hoặc viết câu trả lời ở đây…">${esc(note)}</textarea>`}</label>`
}
const describe=q=>q.i!==undefined?`<p class="lead">${cases[q.i].story}</p>`:''
function study(q){
 current=q
 const arr=pool(),n=arr.indexOf(q),next=n>=0&&arr.length>1?arr[(n+1)%arr.length]:questions[(questions.indexOf(q)+1)%questions.length]
 main.innerHTML=`<div class="narrow"><div class="row">${back(from,from=='learn'?'Danh sách bài':from=='saved'?'Đã lưu':from=='refs'?'Tài liệu':from.startsWith('paper')?'Tổng quan đề':'Bộ đề thi')}${flag(q.id)}</div>
 <div class="row smallline">${pill(types[q.t])} ${q.ref}</div><h1>${q.topic}</h1>${describe(q)}<div class="panel pad">${task(q)}${noteBox(q.id)}${(q.t<4||q.img)?boardLink(q.id):''}
 <div class="actions">${btn('solve',I('book')+' Xem lời giải')}${btn('go:study/'+next.id,'Bài tiếp '+I('arrow'),'btn outline')}</div></div><div id="solution"></div></div>`
}
function showSolution(){
 const q=current
 showAns=!showAns
 $('[data-act="solve"]').innerHTML=I('book')+(showAns?' Ẩn lời giải':' Xem lời giải')
 $('#solution').innerHTML=showAns?`<section class="panel pad answer"><h2>${q.img&&q.img!=='mvc'?'Bài làm của bạn':'Lời giải tham khảo'}</h2>${answer(q)}
 <div class="actions">${btn('rate:1',I('check')+' Đã nắm')}${btn('rate:2',I('repeat')+' Cần ôn lại','btn outline')}</div></section>`:''
 if(showAns)$('#solution').scrollIntoView({block:'start'})
}
function start(i){
 db.exam[i]={end:Date.now()+5400000,closed:false,ticks:[],pos:0,seen:[true],scored:false}
 for(let t=0;t<5;t++){delete db.draft[`x${i}-${t}`];eraseBoard('x'+i+'-'+t)}
 save();go('run/'+i)
}
function submit(i,time=false){
 let e=db.exam[i]
 if(!e||e.closed)return
 e.closed=true;e.expired=time;e.pos=0;save();modal.close()
 if(time)toast('Đã hết 90 phút. Bài đã được lưu.')
 if(route[0]==='run'&&+route[1]===i)go('review/'+i)
 else render()
}
function exam(i){
 const e=db.exam[i],c=cases[i],t=e.pos,done=e.closed,q=examQ(i,t),self=q.a||checks[t]
 main.innerHTML=`<div class="row examtop">${back('paper/'+i,'Đề '+fmt(i)+' • '+c.title)}${done?pill(e.expired?'Đã hết giờ':'Đã nộp','ok'):`<div class="watch countDown">${I('clock')} <span id="timer">${timelabel(tm(e))}</span></div>`}</div>
 <div class="take"><aside class="panel sheet"><h3>${done?'Tự chấm bài':'Phiếu làm bài'}</h3>
 <div class="qnav">${types.slice(0,5).map((s,k)=>btn('pos:'+k,`<b>${k+1}</b><span>${s}</span>${done?`<small class="per">${e.ticks.slice(k*4,k*4+4).filter(Boolean).length/2}</small>`:e.seen[k]?I('check',14):''}`,k===t?'active':'')).join('')}</div>
 ${done?`<strong class="total">${grade(e).toLocaleString('vi')} / 10</strong><p class="tiny">Mỗi ý chọn được 0,5 điểm. Đây là thang gợi ý để tự chấm.</p>${btn('score','Lưu điểm','btn')}`:`<p class="tiny">Dấu ✓ là câu đã mở. Thời gian vẫn chạy khi bạn rời trang.</p>${btn('submit','Nộp bài','btn')}`}</aside>
 <article class="panel pad"><div class="row smallline">Câu ${t+1} / 5 &nbsp; · &nbsp; ${types[t]} ${pill('2 điểm')}</div>
 <p>${c.story}</p>${task(q)}${noteBox('x'+i+'-'+t,done)}${t<4?boardLink('x'+i+'-'+t,done):''}
 ${done?`<div class="answer"><h2>Lời giải tham khảo</h2><p class="tiny">${q.ref}</p>${answer(q)}<div class="grading"><h3>Đánh dấu những ý bạn làm đúng</h3>${self.map((v,k)=>`<label><input type="checkbox" data-tick="${t*4+k}" ${e.ticks[t*4+k]?'checked':''}><span>${q.a?'Ý '+(k+1)+' · '+v:v}</span></label>`).join('')}</div></div>`:''}
 <div class="row navbottom">${btn('pos:'+(t-1),I('back')+' Câu trước','btn outline',!t?'disabled':'')}${t<4?btn('pos:'+(t+1),'Câu tiếp '+I('arrow')):btn(done?'score':'submit',done?'Lưu điểm':'Nộp bài')}</div></article></div>`
}
function sheets(){
 return aid.map(([h,...s],i)=>`<article class="a4"><div class="row smallline">EC312.R12 &nbsp; · &nbsp; Mặt ${i+1} / 4</div><h2>${h}</h2>${sketch(i)}${s.map((v,j)=>j%2?`<p>${v}</p>`:`<h3>${v}</h3>`).join('')}<footer>Ôn thi cuối kỳ · Bản tham khảo để chép tay</footer></article>`).join('')
}
function references(){
 main.innerHTML=title('Tài liệu đối chiếu','Mục Lý thuyết của EC312.R12 và thư mục được dẫn từ mã QR ở Bài 7.')+`<div class="layout split"><div><h2>Học liệu trên Courses</h2><p>Liên kết gốc cần đăng nhập UIT. Các bài luyện và hình lời giải đã có sẵn trong tệp HTML này.</p><div class="panel">${sources.map((id,i)=>`<a class="source" href="https://courses.uit.edu.vn/mod/resource/view.php?id=${id}" target="_blank" rel="noopener">${I('file',17)}<span>${refNames[i]}</span><small>${pages[i]} trang</small>${I('link',15)}</a>`).join('')}</div></div><aside>
 <section class="panel pad"><h3>Đề mẫu của giảng viên</h3><p>OnTap1 có 5 câu về bán lẻ đa kênh. OnTap2 có 4 câu về livestream. Trang diễn giải các bảng và bổ sung câu 5 cho đề 02. Lời giải và tiêu chí tự chấm trên trang do người soạn đề xuất. Thư mục còn có Review, mô tả và 5 sơ đồ mẫu trả hàng.</p>
 <a class="text" href="https://drive.google.com/drive/folders/1dr41LAGkWIV-7VTNUlVxSuQ476zPGtMd?usp=sharing" target="_blank" rel="noopener">Mở thư mục đề mẫu ${I('link',16)}</a></section>
 <section class="panel pad"><h3>Bài làm của bạn</h3><p>BT1–4 cung cấp bối cảnh MEBE, yêu cầu, dữ liệu và quy trình. BT5–6 định hướng cách đánh số, chia nhánh và vẽ các tầng. Có 10 hình bài nộp BT5–6 cùng 12 sơ đồ đồ án để bạn đối chiếu.</p>${btn('topic:mine','Xem 22 bài có hình gốc '+I('arrow',16),'text')}</section>
 <section class="panel pad"><h3>Phạm vi thi</h3><p>Ưu tiên Bài 7 trang 4–5, bốn dạng vẽ và câu tự luận. Các bài nền tảng giúp đọc đặc tả. Không đưa nội dung 5 tuần lab vào đề.</p><a class="text" href="https://courses.uit.edu.vn/course/section.php?id=7533" target="_blank" rel="noopener">Vào lớp EC312.R12 ${I('link',16)}</a></section></aside></div>`
}


function pop(t,body,wide=false){
 modal.className=wide?'wide':''
 modal.innerHTML=`<div class="row"><h2>${t}</h2>${ib('close','x','Đóng')}</div>${body}`
 modal.showModal()
}
function render(){
 let old=route
 route=(location.hash.slice(1)||'home').split('/')
 if(route[0]==='study'&&old.length&&old[0]!=='study')from=old.join('/')
 modal.close();header();showAns=false
 let [pg,s]=route,i=Number(s)
 Object.values(db.exam).forEach(e=>{if(!e.closed&&!tm(e)){e.closed=true;e.expired=true;e.pos=0;save()}})
 if(pg==='paper'&&cases[i])paperView(i)
 else if(['run','review'].includes(pg)&&cases[i]&&db.exam[i])exam(i)
 else if(pg==='learn')learn()
 else if(pg==='study'&&getQ(s))study(getQ(s))
 else if(pg==='saved')saved()
 else if(pg==='aid')main.innerHTML=title('Sổ tay 4 mặt A4','Bài 7 cho phép 2 tờ A4 viết tay hai mặt. Dùng bản in này để học và chọn nội dung chép tay.',btn('aidprint',I('print')+' In bản tham khảo'))+`<div class="sheets">${sheets()}</div>`
 else if(pg==='refs')references()
 else home()
 main.insertAdjacentHTML('beforeend',`<footer class="basefoot">EC312.R12 · Thiết kế hệ thống thương mại điện tử <span>${memory?'Chưa lưu được tiến độ':'Tiến độ được lưu tự động'}</span></footer>`)
 window.scrollTo(0,0)
}
function printPage(i){
 $('#print').innerHTML=i===undefined?sheets():`<h1>EC312.R12 · Đề ${fmt(i)} — ${cases[i].title}</h1><p>${sref(i)} · 90 phút · 10 điểm · Dùng 2 tờ A4 viết tay</p><p>${cases[i].story}</p>`+en.map((a,t)=>`<section><h2>Câu ${t+1} · ${a} · 2 điểm</h2>${question(i,t)}</section>`).join('')
 document.body.classList.add('printing');window.print()
}
window.addEventListener('afterprint',()=>document.body.classList.remove('printing'))
document.addEventListener('click',ev=>{
 const el=ev.target.closest('[data-act]')
 if(!el)return
 let [a,v]=el.dataset.act.split(':'),i=Number(v),j=+route[1],e=db.exam[j]
 switch(a){
 case 'go':go(v);break
 case 'board':openBoard(v,false);break
 case 'see':openBoard(v,true);break
 case 'close':modal.close();break
 case 'mark':
 if(db.marks[v])delete db.marks[v];else db.marks[v]=1
 save();header()
 if(route[0]==='saved')saved();else{
   el.outerHTML=flag(v)
   const counter=$('.u-shortcut[data-act="go:saved"] .u-count')
   if(counter)counter.textContent=Object.keys(db.marks).length
 }
 toast(db.marks[v]?'Đã lưu để ôn lại':'Đã bỏ lưu');break
 case 'dark':db.dark=UIT.flip();save();break
 case 'randomExam':go('paper/'+Math.floor(Math.random()*cases.length));break
 case 'filter':filter=v;examList();break
 case 'topic':topic=v;term='';go('learn');break
 case 'practice':{const [p,t]=v.split(',').map(Number);topic=''+t;term='';go('study/'+examQ(p,t).id);break}
 case 'random':{let arr=pool();if(arr.length)go('study/'+arr[Math.floor(Math.random()*arr.length)].id);else toast('Không có bài trong bộ lọc hiện tại.');break}
 case 'solve':showSolution();break
 case 'rate':db.done[current.id]=i;save();toast(i===1?'Đã ghi nhận bài đã nắm':'Đã thêm vào mục Cần ôn lại');el.parentElement.querySelectorAll('button').forEach(b=>b.className=b===el?'btn':'btn outline');break
 case 'zoom':pop(getQ(v).topic,`<div class="pan">${diagram(getQ(v))}</div><p class="tiny">Cuộn để xem toàn hình. Có thể phóng to thêm bằng trình duyệt.</p>`,true);break
 case 'structure':pop('Cấu trúc đề thi',`<p>Theo Bài 7 trang 4, đề tự luận song ngữ Việt – Anh, làm trong 90 phút. Bạn có thể trả lời bằng tiếng Việt hoặc tiếng Anh. Được dùng hai tờ A4 viết tay cả hai mặt.</p><h3>Gợi ý chia thời gian</h3>${table([['Đọc và gạch dữ kiện','5 phút'],['Kiến trúc hệ thống','15 phút · 2 điểm'],['Use Case','12 phút · 2 điểm'],['Class Diagram','20 phút · 2 điểm'],['Sequence Diagram','20 phút · 2 điểm'],['Tự luận','13 phút · 2 điểm'],['Soát lỗi','5 phút']])}<p class="tiny">Bốn sơ đồ chiếm 8 điểm, tự luận 2 điểm. Thứ tự và cách chia từng câu dựa trên OnTap1. Thời gian mỗi câu và tiêu chí tự chấm là gợi ý.</p>${btn('go:aid','Xem sổ tay 4 mặt '+I('arrow'))}`);break
 case 'start':start(i);break
 case 'redo':pop('Làm lại đề '+fmt(i),`<p>Lần làm mới sẽ thay phần nháp và điểm cũ của riêng đề này.</p><div class="actions">${btn('start:'+i,'Bắt đầu lại')}${btn('close','Giữ bài cũ','btn outline')}</div>`);break
 case 'pos':e.pos=i;e.seen[i]=true;save();render();break
 case 'submit':pop('Nộp bài thi thử?',`<p>Bạn đã mở ${e.seen.filter(Boolean).length}/5 câu. Sau khi nộp, bạn có thể xem từng sơ đồ và tự chấm theo thang 10.</p><div class="actions">${btn('confirm','Nộp và xem lời giải')}${btn('close','Làm tiếp','btn outline')}</div>`);break
 case 'confirm':submit(j);break
 case 'score':e.scored=true;save();pop('Đã lưu điểm '+grade(e).toLocaleString('vi')+'/10',`<p>Điểm dựa trên các ý bạn tự đánh dấu. Bạn có thể tiếp tục chỉnh từng câu.</p>${table(types.slice(0,5).map((s,k)=>[s,e.ticks.slice(k*4,k*4+4).filter(Boolean).length/2+' / 2']))}<div class="actions">${btn('go:home','Về bộ đề')}${btn('close','Xem lại','btn outline')}</div>`);break
 case 'print':printPage(i);break
 case 'aidprint':printPage();break
 }
})
document.addEventListener('input',ev=>{
 const b=ev.target
 if(b.id==='search'){term=b.value;found()}
 if(b.dataset.note){db.draft[b.dataset.note]=b.value;save()}
 if(b.dataset.tick){
  const e=db.exam[route[1]];e.ticks[+b.dataset.tick]=b.checked;save()
  $('.total').textContent=grade(e).toLocaleString('vi')+' / 10'
  $$('.per')[e.pos].textContent=e.ticks.slice(e.pos*4,e.pos*4+4).filter(Boolean).length/2
 }
})
setInterval(()=>{for(let [id,e] of Object.entries(db.exam)){
 if(e.closed)continue
 if(!tm(e))submit(+id,true)
 else if(route[1]===id&&$('#timer'))$('#timer').textContent=timelabel(tm(e))
}},1000)
window.addEventListener('hashchange',render)
render()




;
(() => {
 const id='EC312'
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
 const replace=path=>{
   if(location.hash.slice(1)!==path)history.replaceState(null,'','#'+path)
   remember(path)
 }
 const path=()=>location.hash.slice(1)
 const route=()=>path().split('/')
 const valid=(n,max)=>Number.isInteger(n)&&n>=0&&n<max

 const record=()=>remember(path())
 addEventListener('hashchange',record)
 record()
 addEventListener('pageshow',e=>{if(e.persisted)remember(path())})
})()
