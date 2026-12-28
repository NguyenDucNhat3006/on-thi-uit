import { Button, Icon } from '../exams/CrmExam'
import { Matrix } from './CrmMatrix'
import { tables } from '../content/ec213.json'
const refs = [
  ['MIT', 'https://opensource.org/license/mit'],
  ['Apache 2.0', 'https://www.apache.org/licenses/LICENSE-2.0'],
  ['LGPLv3', 'https://opensource.org/license/lgpl-3-0'],
  ['GPLv3', 'https://opensource.org/license/gpl-3.0'],
  ['AGPLv3', 'https://opensource.org/license/agpl-3.0'],
  ['Odoo 18', 'https://www.odoo.com/documentation/18.0/legal/licenses/licenses.html'],
  ['SuiteCRM', 'https://github.com/SuiteCRM/SuiteCRM'],
  ['ERPNext', 'https://github.com/frappe/erpnext'],
  ['Corteza', 'https://github.com/cortezaproject/corteza'],
  ['Salesforce', 'https://www.salesforce.com/sales/cloud/'],
  ['HubSpot', 'https://www.hubspot.com/products/crm'],
  [
    'Studocu 1',
    'https://www.studocu.vn/vn/document/truong-dai-hoc-cong-nghe-thong-tin-dai-hoc-quoc-gia-thanh-pho-ho-chi-minh/quan-tri-quan-he-khach-hang-va-nha-cung-cap/tong-hop-on-thi-cuoi-ky-crm/115936850',
  ],
  [
    'Studocu 2',
    'https://www.studocu.vn/vn/document/truong-dai-hoc-cong-nghe-thong-tin-dai-hoc-quoc-gia-thanh-pho-ho-chi-minh/quan-tri-quan-he-khach-hang-va-nha-cung-cap/on-thi-crm-cuoi-ky/115409953',
  ],
]
export function Sources() {
  return (
    <>
      <p>
        Đề tự soạn theo thông báo cuối kỳ EC213. Thời gian 75 phút. Được sử dụng 01 tờ A4 viết tay. Các ý
        tách đoạn. Câu so sánh cần kẻ bảng.
      </p>
      <p>
        <b>Trắc nghiệm · 5 điểm.</b> 30 câu từ chương 1–6. Mỗi đề luyện phân bổ lần lượt 4, 4, 7, 7, 4, 4
        câu. Điểm = số đúng × 5 / 30. Chỉ làm tròn khi hiển thị.
      </p>
      <p>
        <b>Tự luận · 5 điểm.</b> Câu 1 về hành trình khách hàng (3 điểm), câu 2 về giải pháp CRM (2
        điểm). Mỗi ý tự chấm 0,5 điểm là gợi ý luyện tập. Thầy chưa công bố điểm chi tiết từng ý hoặc số
        câu theo từng chương.
      </p>
      <p>
        Điểm trung bình tính các lần thi đã chấm xong. Tiến độ đếm số đề cố định đã nộp. Bài thi mới được
        lưu tại trình duyệt, tách khỏi phiên bản cũ.
      </p>
      <hr />
      <b>Tài liệu ôn tập</b>
      <p>
        Customer Relationship Management, ấn bản 5, Prior, Buttle và Maklan, chương 1–6. Tham khảo thêm
        slide môn học, ghi chép về bản quyền nguồn mở, bản xem trước Studocu và nguồn chính thức dưới
        đây.
      </p>
      <div className="sourceLinks">
        {refs.map(([n, u]) => (
          <a key={n} href={u} target="_blank" rel="noopener noreferrer">
            {n} ↗
          </a>
        ))}
      </div>
    </>
  )
}
export function Guide({
  note,
  home,
  start,
  info,
}: {
  note: boolean
  home: () => void
  start: () => void
  info: () => void
}) {
  const back = (
    <button className="muted" onClick={home}>
      <Icon name="prev" />
      Danh sách đề
    </button>
  )
  return note ? (
    <div className="sheet">
      {back}
      <div className="between page topgap wrapline">
        <h1>Gợi ý chép tay A4</h1>
        <Button run={() => window.print()} icon="paper">
          Xem trước khổ A4
        </Button>
      </div>
      <p className="notice" style={{ marginBottom: 18 }}>
        Thầy cho phép mang <b>01 tờ A4 viết tay</b>. Dùng bản này để chọn ý và tự chép. Khi vào thi,
        trình bày từng ý thành đoạn riêng và kẻ bảng cho câu so sánh.
      </p>
      <article className="panel paperNotes">
        <h2>EC213 · CRM cuối kỳ</h2>
        <p>75 phút · 30 câu trắc nghiệm (5đ) · Hành trình khách hàng (3đ) · Lựa chọn CRM (2đ)</p>
        <div className="notegrid">
          <div>
            <h3>Chương 1 · Ba dạng CRM</h3>
            <p>
              <b>Chiến lược</b> chọn khách, tạo giá trị hai phía. <b>Tác nghiệp</b> tự động hóa
              marketing, bán hàng, dịch vụ. <b>Phân tích</b> dùng dữ liệu để ra quyết định.
            </p>
            <p>
              <b>IDIC</b> nhận diện → phân biệt → tương tác → cá nhân hóa. <b>Payne & Frow</b> chiến
              lược, tạo giá trị, tích hợp đa kênh, quản trị thông tin, đánh giá.
            </p>
            <h3>Chương 2 · Quan hệ</h3>
            <p>
              <b>ABI</b> năng lực, thiện chí, chính trực. Cam kết cảm xúc do gắn bó, tính toán do lợi ích
              và chi phí đổi. Mua lại chưa chứng minh yêu thích.
            </p>
            <p>
              Nhận biết → thăm dò → mở rộng → cam kết → chấm dứt. <b>Kano</b> cơ bản ngăn bất mãn, hiệu
              năng càng tốt càng hài lòng, thích thú tạo bất ngờ.
            </p>
            <p>
              <b>NPS</b> = % cho 9–10 − % cho 0–6. Nhóm 7–8 vẫn trong mẫu. <b>RFM</b> thời gian từ lần
              mua cuối, số lần mua, tổng tiền. Tỷ trọng ví = chi tại hãng / chi cả ngành hàng của một
              khách.
            </p>
            <h3>Chương 3–4 · Tự luận 1 (3đ)</h3>
            <Matrix
              rows={[
                ['Nhiệm vụ', 'Ví dụ', 'KPI'],
                ['Thu hút', 'Cho thử, giới thiệu', 'CAC, chuyển đổi'],
                ['Giữ chân', 'Hỗ trợ, tích điểm', 'Giữ chân, churn'],
                ['Phát triển', 'Bán chéo, nâng cấp', 'Lãi ròng, CLV'],
              ]}
            />
            <p>
              <b>Acquisition</b> chọn ai, tiếp cận ở đâu, đề xuất gì. Phân biệt mới với ngành hàng và mới
              với hãng. Theo dõi lượng, chi phí và giá trị khách mới.
            </p>
            <p>
              <b>Hofmeyr</b> khách hiện tại từ bền tới dễ rời là Entrenched → Average → Shallow →
              Convertible. Người chưa mua từ dễ tới khó thu hút là Available → Ambivalent → Weakly
              unavailable → Strongly unavailable.
            </p>
            <p>
              <b>CAC</b> = chi thu hút / số khách mới. Chuyển đổi = số người ở bước đích / số người bước
              đầu. Tần suất = lượt hiển thị / người tiếp cận duy nhất.
            </p>
            <p>
              <b>Retention</b> = khách gốc còn lại / khách đầu kỳ. Loại khách mới và tái kích hoạt ngoài
              nhóm gốc. Churn = 1 − retention. Doanh số hoặc lãi của nhóm giữ lại / cùng chỉ tiêu toàn
              nhóm gốc có thể vượt 100%.
            </p>
            <p>
              <b>CLV ròng</b> = tổng đóng góp ròng kỳ vọng từng kỳ đã chiết khấu − CAC. Giá trị hiện tại
              kỳ t = dòng tiền kỳ t / (1 + r)ᵗ.
            </p>
            <h3>Cách trình bày</h3>
            <p>
              Mỗi ý một đoạn. Câu so sánh kẻ bảng chung tiêu chí. Kết luận gắn tình huống với lựa chọn,
              lý do và KPI. Chỉ mang 01 tờ A4 viết tay.
            </p>
          </div>
          <div>
            <h3>Giữ chân và phát triển</h3>
            <p>
              Tích cực tạo lợi ích tự nguyện. Rào cản tăng chi phí đổi. Ưu tiên CLV cao, khách tham
              chiếu, truyền cảm hứng, mở cửa thị trường. Tìm lý do rời, thử can thiệp và đo kết quả.
            </p>
            <p>
              <b>Cross-sell</b> thêm ốp. <b>Up-sell</b> nâng bộ nhớ. Giảm chi phí phục vụ bằng tự tra
              cứu. Khách lỗ kéo dài → xét giá trị chiến lược, điều chỉnh giá, tách gói rồi mới cân nhắc
              kết thúc.
            </p>
            <h3>Chương 5–6 · Giá trị và danh mục</h3>
            <p>
              Giá trị cảm nhận = lợi ích − hy sinh, hoặc mức đạt mục tiêu. 7P = sản phẩm, giá, phân phối,
              xúc tiến, con người, quy trình, bằng chứng hữu hình.
            </p>
            <p>
              <b>CPM</b> cân bằng lợi ích và rủi ro. Shapiro xét giá thực nhận và chi phí phục vụ.
              Cao/thấp = Passive, cao/cao = Carriage trade, thấp/cao = Aggressive, thấp/thấp = Bargain
              basement.
            </p>
            <h3>Tự luận 2 · Chọn CRM (2đ)</h3>
            <Matrix
              rows={[
                ['Phương án', 'Điểm mạnh', 'Đánh đổi'],
                ['Cloud/SaaS', 'Nhanh, giảm việc vận hành', 'Thuê bao, phụ thuộc hãng'],
                ['On-premise', 'Chủ động hạ tầng tại chỗ', 'Cần IT, bảo trì'],
                ['Open-source', 'Sửa theo giấy phép', 'Tốn công tích hợp'],
                ['Custom-built', 'Sát nghiệp vụ riêng', 'Thời gian, chi phí'],
              ]}
            />
            <p>Cloud rộng hơn SaaS. Có thể tự cài phần mềm mở tại chỗ và viết thêm chức năng riêng.</p>
            <Matrix
              rows={[
                ['Giấy phép', 'Ghi nhớ khi phân phối hoặc cung cấp qua mạng'],
                ['MIT', 'Giữ thông báo bản quyền và cấp phép. Không buộc mở mã.'],
                ['Apache 2.0', 'Kèm giấy phép, ghi sửa đổi, NOTICE nếu có, có điều khoản sáng chế.'],
                [
                  'LGPLv3',
                  'Nguồn phần thư viện khi giao bản nhị phân. Lưu ý điều kiện thay hoặc liên kết lại.',
                ],
                [
                  'GPLv3',
                  'Khi giao bản nhị phân, đáp ứng nghĩa vụ nguồn tương ứng của tác phẩm thuộc GPL.',
                ],
                ['AGPLv3', 'Thêm nghĩa vụ chào cung cấp nguồn cho người tương tác từ xa với bản sửa.'],
              ]}
            />
            <p>
              Odoo 18 Community · LGPLv3. SuiteCRM · AGPLv3. ERPNext · GPLv3. Corteza · Apache 2.0. SaaS
              có HubSpot CRM, Salesforce Sales Cloud.
            </p>
            <p>
              <b>Chọn CRM</b> từ nhu cầu → ràng buộc → kẻ bảng → thử quy trình thật → so TCO, tích hợp,
              hỗ trợ và xuất dữ liệu → kết luận có lý do.
            </p>
          </div>
        </div>
      </article>
    </div>
  ) : (
    <div className="sheet">
      {back}
      <div className="page topgap">
        <h1>Triển khai và lựa chọn CRM</h1>
        <p className="muted">
          Tự luận 2 · 2 điểm. Lập bảng theo cùng tiêu chí rồi kết luận theo ràng buộc của doanh nghiệp.
        </p>
      </div>
      <div className="panel">
        <h3>Bốn phương án có thể kết hợp</h3>
        <p className="sub">
          Cloud là môi trường cung cấp dịch vụ, SaaS là mô hình thuê ứng dụng. Cài tại chỗ mô tả nơi vận
          hành. Nguồn mở nói về quyền theo giấy phép. Viết riêng nói về cách xây dựng. Ví dụ, doanh
          nghiệp có thể cài Odoo Community tại chỗ rồi phát triển thêm chức năng riêng.
        </p>
        <Matrix rows={tables[1]} />
        <h3>Đọc tình huống trước khi chọn giấy phép</h3>
        <p className="sub">
          Xác định phần nào được sửa, có giao bản sao cho bên khác hay chỉ vận hành từ xa, mã nào nằm
          trong phạm vi giấy phép. Cả năm giấy phép đều cho phép hoạt động thương mại theo điều kiện.
        </p>
        <Matrix
          rows={[
            ['Giấy phép', 'Phạm vi và nghĩa vụ tiêu biểu', 'Ví dụ hoặc điểm dễ nhầm'],
            [
              'MIT',
              'Giữ thông báo bản quyền và cấp phép trong bản sao hay phần đáng kể. Không yêu cầu mở mã sửa đổi.',
              'Không có điều khoản sáng chế tường minh như Apache 2.0.',
            ],
            [
              'Apache 2.0',
              'Kèm giấy phép, ghi thay đổi, giữ thông báo liên quan và xử lý NOTICE nếu áp dụng. Có quy định cấp quyền sáng chế trong phạm vi cụ thể.',
              'Corteza dùng Apache 2.0.',
            ],
            [
              'LGPLv3',
              'Copyleft giới hạn. Khi phân phối thư viện đã sửa dạng nhị phân, bảo đảm nghĩa vụ về nguồn tương ứng. Ứng dụng độc lập có thể dùng điều khoản riêng khi đáp ứng điều 4 về bản kết hợp.',
              'Odoo 18 Community. Không đồng nhất với bản Enterprise.',
            ],
            [
              'GPLv3',
              'Copyleft mạnh đối với tác phẩm thuộc phạm vi GPL khi chuyển giao. Cung cấp nguồn tương ứng theo cách giấy phép cho phép khi chuyển bản nhị phân.',
              'ERPNext. Chỉ tương tác qua mạng chưa phải là chuyển bản sao.',
            ],
            [
              'AGPLv3',
              'Ngoài các điều kiện khi chuyển giao, điều 13 yêu cầu bản sửa có tương tác qua mạng phải chào cung cấp nguồn tương ứng cho người dùng từ xa.',
              'SuiteCRM. Chú ý tình huống sửa rồi cung cấp qua web.',
            ],
          ]}
        />
        <p className="sub">
          Với LGPLv3, khi chuyển giao ứng dụng kết hợp cần chú ý thông báo, bản GPL và LGPL, quyền sửa
          phần thư viện và dịch ngược để gỡ lỗi phần sửa. Điều 4 cho phép cơ chế thư viện dùng chung phù
          hợp hoặc cung cấp thành phần cần thiết để liên kết lại. Luôn kiểm tra phiên bản và giấy phép
          từng mô-đun.
        </p>
        <h3 className="topgap">Cách ra quyết định</h3>
        <Matrix
          rows={[
            ['Bối cảnh', 'Ứng viên để thử', 'Điều cần kiểm tra'],
            [
              'Đội nhỏ, cần sớm, ít IT',
              'HubSpot CRM, Salesforce Sales Cloud',
              'Phí người dùng, giới hạn gói, quyền xuất dữ liệu',
            ],
            [
              'Sản xuất, tích hợp kho, có IT',
              'Odoo Community, ERPNext',
              'Đồng bộ dữ liệu, nghiệp vụ kho và báo giá, nâng cấp',
            ],
            ['Cần nền tảng CRM mở', 'SuiteCRM, Corteza', 'Khả năng cấu hình, giấy phép, đội bảo trì'],
            [
              'Đặc thù khó đáp ứng',
              'Tùy chỉnh hoặc viết riêng',
              'Khoảng cách nghiệp vụ, quyền với mã, chi phí dài hạn',
            ],
          ]}
        />
        <p>
          Loại phương án vi phạm điều kiện bắt buộc trước. Thử với dữ liệu mẫu và cùng kịch bản, chấm
          điểm các tiêu chí theo trọng số, so tổng chi phí sở hữu cùng thời hạn. Nêu lý do chọn, một rủi
          ro và cách giảm rủi ro.
        </p>
        <div className="actions">
          <Button run={start} css="primary" icon="pen">
            Luyện 6 câu tự luận 2
          </Button>
          <Button run={info} icon="book">
            Đọc nguồn
          </Button>
        </div>
      </div>
    </div>
  )
}
