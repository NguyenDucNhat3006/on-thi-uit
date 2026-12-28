import { useState } from 'react'
import { drills } from '../content/is336.json'
export function Manual({ chapter }: { chapter: number }) {
  return chapter === 0 ? (
    <>
      <article>
        <h3>Từ nhu cầu đến thu tiền</h3>
        <p>
          <b>Mua</b>　Nhu cầu → PR → RFQ → PO → GR → IR → trả tiền. Nhà cung cấp giao thiếu thì ghi thực
          nhận, theo dõi lượng giao bù, đối chiếu lượng và giá trước khi chi.
        </p>
        <p>
          <b>Sản xuất</b>　Dự báo → S&amp;OP → lịch sản xuất chính → MRP → lập lịch → MO → xuất vật tư →
          công đoạn → nhập thành phẩm. BOM trả lời cần gì, Routing trả lời làm thế nào, Work Center cho
          biết làm ở đâu và đủ công suất không.
        </p>
        <p>
          <b>Bán</b>　Chào giá → SO → kiểm tra khả dụng → giao và GI → hóa đơn → thu tiền. Nếu trả hàng,
          liên kết phiếu xuất gốc với phiếu nhập trả và điều chỉnh hóa đơn.
        </p>
      </article>
      <article>
        <h3>Đo hiệu quả chuỗi cung ứng</h3>
        <b>Initial fill rate</b> là lượng đáp ứng ở lần giao đầu chia lượng đặt.{' '}
        <b>On-time performance</b> đo tỷ lệ đúng hạn. Giao đủ chưa chắc đúng hạn. <b>Cash-to-cash</b>{' '}
        trong ví dụ một lô là khoảng từ ngày chi tiền vật tư đến ngày thu tiền khách.{' '}
        <p>
          Đặt 100 hộp, lần đầu nhận 80 đúng ngày, 20 còn lại đến trễ. Tỷ lệ đáp ứng lần đầu là 80%. Nếu
          chỉ tính đơn giao đủ đúng hạn thì đơn này không đạt.
        </p>
      </article>
      <article>
        <h2>Một bảng để nhớ ba quy trình</h2>
        <p>
          Tài sản và chi phí tăng bên Nợ. Nợ phải trả, vốn chủ và doanh thu tăng bên Có. Giảm thì ghi
          ngược lại. Tổng Nợ bằng tổng Có.
        </p>
        <div className="note">
          Giả định bài tập dùng hàng tồn kho có định giá, kê khai thường xuyên, GR trước hóa đơn, bán
          chịu, không VAT hoặc chênh lệch giá. Sản xuất dùng tài khoản dở dang giản lược. Nếu đề nêu cấu
          hình khác, dùng giả định của đề.
        </div>
        <table>
          <tbody>
            <tr>
              <th>Sự kiện</th>
              <th>Nợ</th>
              <th>Có</th>
            </tr>
            <tr>
              <td>PR, PO, báo giá, SO</td>
              <td colSpan={2}>Chưa ghi sổ cái, chưa đổi tồn thực</td>
            </tr>
            <tr>
              <td>Nhận ván GR</td>
              <td>Nguyên liệu</td>
              <td>GR/IR</td>
            </tr>
            <tr>
              <td>Hóa đơn mua IR</td>
              <td>GR/IR</td>
              <td>Phải trả AP</td>
            </tr>
            <tr>
              <td>Trả nhà cung cấp</td>
              <td>AP</td>
              <td>Ngân hàng</td>
            </tr>
            <tr>
              <td>Xuất ván sản xuất</td>
              <td>Dở dang</td>
              <td>Nguyên liệu</td>
            </tr>
            <tr>
              <td>Nhập kệ hoàn tất</td>
              <td>Thành phẩm</td>
              <td>Dở dang</td>
            </tr>
            <tr>
              <td>Xuất giao GI</td>
              <td>Giá vốn</td>
              <td>Thành phẩm</td>
            </tr>
            <tr>
              <td>Hóa đơn bán</td>
              <td>Phải thu AR</td>
              <td>Doanh thu</td>
            </tr>
            <tr>
              <td>Khách trả tiền</td>
              <td>Ngân hàng</td>
              <td>AR</td>
            </tr>
          </tbody>
        </table>
        <p>
          <b>GR/IR</b> là tài khoản trung gian giữa nhận hàng và nhận hóa đơn. Đối chiếu ba bên dựa trên
          PO, phiếu nhận và hóa đơn. Đừng nhầm chi tiền với ghi chi phí hay thu tiền với ghi doanh thu.
        </p>
        <p>
          <b>Bảng cân đối</b> phản ánh tài sản, nợ phải trả và vốn chủ tại một thời điểm.{' '}
          <b>Kết quả kinh doanh</b> phản ánh doanh thu, chi phí và lãi lỗ trong kỳ.
        </p>
      </article>
      <article>
        <h2>Tính tay trước khi xem đáp án</h2>
        <p>
          Đầu kỳ 10 tấm giá 100, nhập 20 tấm giá 130 rồi xuất 12. Đơn vị nghìn đồng. Tính chi phí xuất và
          tồn cuối.
        </p>
        <details>
          <summary>So sánh AVCO, FIFO và Standard</summary>AVCO = (10 × 100 + 20 × 130) / 30 = 120. Xuất
          1.440, còn 2.160. FIFO xuất 10 × 100 + 2 × 130 = 1.260, còn 18 × 130 = 2.340. Cả hai đều có
          tổng xuất và tồn là 3.600. Nếu giá chuẩn cố định 110 thì xuất 1.320, còn 1.980 và cần theo dõi
          chênh lệch giá riêng.
        </details>
        <p>
          Đơn 5 kệ. Mỗi kệ dùng 2 tấm giá 100 nghìn và 30 phút máy giá 80 nghìn/giờ. Tồn khả dụng 3 tấm,
          sẽ nhận 2 đúng hạn. Bán 4 kệ giá 500 nghìn mỗi chiếc. Bỏ qua các chi phí khác.
        </p>
        <details>
          <summary>Tính nhu cầu ròng, giá thành và lãi gộp</summary>Cần mua 5 × 2 − 3 − 2 = 5 tấm. Giá
          thành một kệ là 2 × 100 + 0,5 × 80 = 240 nghìn. Sản xuất 5 chiếc tốn 1.200 nghìn, chỉ 4 chiếc
          đã bán vào giá vốn 960 nghìn. Lãi gộp 2.000 − 960 = 1.040 nghìn. Còn một kệ trị giá 240 nghìn.
        </details>
      </article>
      <article>
        <h2>Vẽ BPMN từ trí nhớ</h2>
        <p>
          Vẽ pool Wood Style với ba lane Mua hàng, Kho, Kế toán. Nhà cung cấp là pool riêng. Trong doanh
          nghiệp dùng mũi tên liền, giữa hai pool dùng thông điệp nét đứt.
        </p>
        <svg
          viewBox="0 0 760 262"
          style={{ width: '100%' }}
          role="img"
          aria-label="Cổng XOR nhận đủ hàng. Thiếu thì yêu cầu giao bù và quay lại kiểm đếm. Đủ thì đối chiếu hóa đơn."
        >
          <defs>
            <marker id="arr" orient="auto" markerWidth="7" markerHeight="7" refX="6" refY="3">
              <path d="M0 0L6 3L0 6Z" fill="#20564f"></path>
            </marker>
          </defs>
          <g fill="#e8f6ef" stroke="#20564f" strokeWidth="2">
            <circle cx="33" cy="87" r="17"></circle>
            <rect x="99" y="57" width="149" height="60" rx="9"></rect>
            <path d="M355 51L391 87L355 123L319 87Z"></path>
            <rect x="479" y="57" width="173" height="60" rx="9"></rect>
            <circle cx="720" cy="87" r="17" strokeWidth="5"></circle>
            <rect x="268" y="184" width="174" height="54" rx="9"></rect>
            <g fill="none" markerEnd="url(#arr)">
              <path d="M50 87H99"></path>
              <path d="M248 87H319"></path>
              <path d="M391 87H479"></path>
              <path d="M652 87H702"></path>
              <path d="M355 123V184"></path>
              <path d="M268 211H173V117"></path>
            </g>
          </g>
          <g fontSize="17" textAnchor="middle" fill="#103d39">
            <text x="173" y="93">
              Kiểm đếm hàng
            </text>
            <text x="355" y="31">
              Nhận đủ hàng?
            </text>
            <text x="355" y="94">
              ×
            </text>
            <text x="433" y="74">
              Đủ
            </text>
            <text x="395" y="157">
              Thiếu
            </text>
            <text x="355" y="217">
              Yêu cầu giao bù
            </text>
            <text x="565" y="93">
              Đối chiếu hóa đơn
            </text>
          </g>
        </svg>
        <p>
          Đây là đoạn minh họa cổng XOR. Khi thi, bổ sung các lane, pool và thông điệp theo đề. Cổng AND
          dùng khi mọi nhánh cùng được thực hiện.
        </p>
      </article>
      <article>
        <h2>Viết tình huống có căn cứ</h2>
        <p>
          Chọn một vấn đề, nêu nguyên nhân, phân hệ xử lý, dữ liệu đầu vào, hành động và chỉ số đo. Ví dụ
          hai chi nhánh thừa thiếu trái ngược nhau. Inventory so tồn khả dụng và mức tối thiểu, lập điều
          chuyển trước khi Purchasing đặt hàng. Đo tỷ lệ hết hàng trước và sau.
        </p>
        <p>
          Ôn lần một bằng cách che đáp án và nói thành lời. Hôm sau làm lại các câu sai, sau ba ngày vẽ
          ba luồng từ giấy trắng. Mục tiêu luyện tập là 35/35 và giải thích được mọi đáp án.
        </p>
        <small>
          Đọc thêm về{' '}
          <a href="https://learning.sap.com/courses/configuring-the-financial-closing-in-sap-s-4hana/managing-closing-activities-in-materials-management">
            GR/IR trong SAP
          </a>{' '}
          và{' '}
          <a href="https://www.odoo.com/documentation/19.0/applications/finance/accounting/get_started/inventory_valuation.html">
            định giá kho trong Odoo
          </a>
          .
        </small>
      </article>
    </>
  ) : (
    <>
      <article>
        <h3>Công ty ABC · Đơn vị triệu đồng</h3>Chủ góp 500 qua ngân hàng, mua chịu 100 rồi bán hết 150.
        Giá chưa VAT 10%, đầu vào được khấu trừ. Thu và trả đủ bằng chuyển khoản. Hãy định khoản rồi nhấn
        từng dòng để kiểm tra.
      </article>
      <details>
        <summary>1. Góp vốn</summary>
        <p>Nợ 112 / Có 411 cùng 500. Tài sản và vốn chủ tăng.</p>
      </details>
      <details>
        <summary>2. Mua chịu đã nhập kho</summary>
        <p>
          Bút toán gộp của cả khâu mua là Nợ 156 giá 100, Nợ 1331 thuế 10, Có 331 tổng 110. Nếu tách
          GR/IR, lúc nhận ghi Nợ 156 Có GR/IR 100. Hóa đơn ghi Nợ GR/IR 100, Nợ 1331 là 10, Có 331 là
          110. Chỉ dùng một cách cho cùng nghiệp vụ.
        </p>
      </details>
      <details>
        <summary>3. Bán chịu và giao hàng</summary>
        <p>
          Theo slide 20, ghi Nợ 632 Có 156 cùng 100 khi giao. Hóa đơn ghi Nợ 131 là 165, Có 511 là 150,
          Có 33311 là 15.
        </p>
      </details>
      <details>
        <summary>4. Thanh toán hai chiều</summary>
        <p>
          Thu của X ghi Nợ 112 Có 131 là 165. Trả cho Y ghi Nợ 331 Có 112 là 110. Đối soát xong, 131 và
          331 đều bằng 0.
        </p>
      </details>
      <details>
        <summary>5. Khớp sổ và báo cáo</summary>
        <p>
          112 còn 555. Hàng hóa bằng 0. Lãi gộp 50. Trước bù trừ VAT và trước thuế thu nhập, tài sản 555
          + 10 = 565, nợ 15 và vốn gồm 500 + 50. Nếu đã bù trừ VAT hợp lệ, hai vế còn 555.
        </p>
      </details>
      <details>
        <summary>6. Điện văn phòng và khách ứng trước</summary>
        <p>
          Điện 4 chưa VAT 10% ghi Nợ 642 là 4, Nợ 1331 là 0,4 và Có 112 là 4,4. Ứng trước 20 ghi Nợ 112
          Có 131 chi tiết khách. Tiền còn 570,6. Lãi gộp vẫn 50, lợi nhuận trước thuế còn 46 nếu không có
          khoản khác.
        </p>
      </details>
      <details>
        <summary>7. Tra cứu trên Odoo</summary>
        <p>
          Sổ nhật ký xem trình tự. Sổ Cái xem từng tài khoản. Partner Ledger xem đối tác. Aged Receivable
          và Aged Payable xem tuổi nợ. Trial Balance cân vẫn có thể bỏ sót cả giao dịch. Từ báo cáo, mở
          chi tiết, đối chiếu chứng từ và trạng thái ghi sổ.
        </p>
      </details>
    </>
  )
}
export function Resources({ outline }: { outline: () => void }) {
  return (
    <>
      <button className="primary" onClick={outline}>
        Đối chiếu đề cương
      </button>
      <h2>Phạm vi ôn tập</h2>
      <article>
        <h3>Ưu tiên theo đề cương</h3>
        <p>
          Đề cương IS336.R12 ghi khoảng 35 câu trắc nghiệm (7 điểm), tự luận và tình huống (3 điểm), 75
          phút, không tài liệu. 20 câu hỏi tự luận trong sổ ôn được giữ từ đề cương. Gợi ý, dữ kiện luyện
          tập và cách chia điểm tình huống do người soạn đề xuất. Số câu theo từng chủ đề không phải phân
          bổ chính thức.
        </p>
        <a href="https://courses.uit.edu.vn/course/view.php?id=1199" target="_blank" rel="noopener">
          Courses IS336.R12
        </a>
      </article>
      <article>
        <h3>Tài liệu đã đối chiếu</h3>
        <p>
          Chương 1–4 của Concepts in Enterprise Resource Planning trên Drive lớp về chức năng và quy
          trình, sự phát triển ERP, bán hàng và CRM, kế hoạch sản xuất và chuỗi cung ứng. Bài Kế toán
          trong ERP gồm 33 trang, đặc biệt trang 20 và bài ABC ở trang 27–32.
        </p>
        <p>
          Bài tập BPMN 3, khảo sát As-Is của nhóm 14 và luồng kho Wood Style trên máy. Ví dụ GBI và
          Fitter Snacker trong bài tập được đặt số liệu để luyện.
        </p>
        <a
          href="https://drive.google.com/drive/folders/1GH07TeNOeXAh7nOITcdC7cB1V5aVDiUS"
          target="_blank"
          rel="noopener"
        >
          Thư mục học liệu của lớp
        </a>
      </article>
      <article>
        <h3>Phần mở rộng</h3>Danh mục học liệu và hoạt động lớp còn có HR, RFID, BI, Barcode, API Odoo
        20. Tin nhắn nhóm ngày 22/12 nhắc bài từ lead đến Won với API và n8n. Các bài liên quan dùng để
        ôn thêm, không suy ra đề thi sẽ hỏi. Không sao chép hội thoại vào trang.
      </article>
      <article>
        <h3>Lưu tiến độ</h3>Khi học với tư cách khách, tiến độ được lưu trên trình duyệt này. Đăng nhập
        để đồng bộ giữa các thiết bị. Hãy kiểm tra trạng thái đồng bộ trước khi đóng tab hoặc xóa dữ liệu
        trình duyệt.
      </article>
    </>
  )
}
const outline: [string, string, number[]][] = [
  ['Nền tảng ERP', 'Silo, MRP, MRP II, kiến trúc ba lớp, tổ chức SAP. Ôn câu 1–4 và 6.', [0, 1]],
  [
    'Dữ liệu',
    'Phân loại dữ liệu, Material Master, đầu và dòng chứng từ, làm sạch. Ôn câu 5–8 và 20.',
    [1],
  ],
  ['Quy trình tích hợp', 'Mua, bán, sản xuất và ảnh hưởng lên kho, sổ kế toán. Ôn câu 9–14.', [2, 3, 4]],
  [
    'Kế toán và tồn kho',
    'Nợ/Có, hai báo cáo, Standard Price, AVCO, FIFO, tồn đa chi nhánh. Ôn câu 13–16.',
    [5],
  ],
  [
    'Dự án ERP',
    'Lãnh đạo, đào tạo, thay đổi, chất lượng dữ liệu, Cloud và tại chỗ. Ôn câu 4, 18 và 20.',
    [6],
  ],
  [
    'Kỹ năng vận dụng',
    'Vẽ BPMN, nhận diện vấn đề, chọn phân hệ và đề xuất AI, Big Data. Ôn câu 16, 17 và 19.',
    [],
  ],
]
const options = [
  'Chọn phân hệ',
  'Manufacturing',
  'Sales',
  'Inventory',
  'Accounting',
  'Purchasing',
  'CRM',
]
function Drill({ i }: { i: number }) {
  const [q, v, why] = drills[i]
  const [pick, choose] = useState(0)
  return (
    <>
      <p>
        <b>
          {i + 1}. {q}
        </b>
      </p>
      <select id={'mod' + i} aria-label={q} onChange={(e) => choose(+e.target.value)}>
        {options.map((s, j) => (
          <option key={j} value={j}>
            {s}
          </option>
        ))}
      </select>
      <div id={'why' + i} className={pick ? (options[pick] === v ? 'good' : 'bad') : ''}>
        {pick ? v + ' · ' + why : ''}
      </div>
    </>
  )
}
export function Outline({
  train,
  drawing,
  essay,
  source,
}: {
  train: (k: number[]) => void
  drawing: () => void
  essay: () => void
  source: () => void
}) {
  return (
    <>
      <h2>Đối chiếu đề cương IS336.R12</h2>
      <div className="note">
        Thầy ghi 75 phút, không tài liệu, khoảng 35 câu trắc nghiệm chiếm 7 điểm. Tự luận và tình huống
        chiếm 3 điểm. Số tình huống, tỷ lệ từng chủ đề và cách chia nhỏ điểm dưới đây là phương án luyện
        tập.
      </div>
      <div className="two">
        {outline.map(([t, p, k]) => (
          <article key={t}>
            <h3>{t}</h3>
            <p>{p}</p>
            <button className="primary" onClick={() => (k.length ? train(k) : drawing())}>
              {k.length ? 'Luyện chủ đề' : 'Tập vẽ BPMN'}
            </button>
          </article>
        ))}
      </div>
      <h2>Chọn phân hệ cho đúng vấn đề</h2>
      <article>
        Chọn nơi kiểm soát chính, sau đó giải thích cần kết nối với phòng nào và dùng KPI nào.
        {drills.map((_, i) => (
          <Drill key={i} i={i} />
        ))}
      </article>
      <h2>Dữ liệu lớn và dự báo</h2>
      <article>
        <h3>Chuỗi bán lẻ có nhiều nguồn dữ liệu</h3>
        <p>
          Ứng dụng Big Data bắt đầu bằng tập hợp dữ liệu có khối lượng lớn, tốc độ cập nhật cao và nhiều
          định dạng. Ví dụ, nối dòng đơn hàng, sự kiện quét mã, lịch khuyến mại và tồn theo giờ bằng mã
          SKU, cửa hàng và mốc thời gian. Loại trùng, chuẩn hóa quy đổi và đánh dấu lúc hết hàng.
        </p>
        <p>
          Dùng BI để trả lời nơi nào thường hết hàng. Dùng AI để dự báo lượng bán tuần tới. So với dự báo
          đơn giản của tuần trước, đo MAE và tỷ lệ hết hàng. Việc dự báo không bắt buộc phải có Big Data.
        </p>
        <details>
          <summary>Tự kiểm tra · Mô hình có MAE thấp nhưng kho vẫn thiếu, vì sao?</summary>
          <p>
            Khi cửa hàng hết hàng, doanh số đã ghi thấp hơn nhu cầu thật. Có thể mô hình dự báo doanh số
            thấp rất chính xác nhưng không nhận ra nhu cầu bị mất. Bổ sung thông tin thời gian hết hàng,
            đơn không đáp ứng và kiểm tra cả tỷ lệ phục vụ.
          </p>
        </details>
      </article>
      <h2>GBI, SAP và Odoo</h2>
      <article>
        <h3>Truy dấu một đơn xe đạp giả định</h3>
        <p>
          Trong ví dụ học theo GBI, khách đặt 10 xe. Kho giao 6 rồi giao nốt 4. Hãy chỉ ra dữ liệu nào
          tồn tại trước giao dịch, dữ liệu nào phát sinh và lúc nào kho thực giảm.
        </p>
        <details>
          <summary>Đối chiếu câu trả lời</summary>
          <p>
            Client, Company Code, Plant và Storage Location mô tả tổ chức trong SAP S/4HANA. Hồ sơ khách
            (Customer Master), nhà cung cấp (Vendor Master), mã xe và BOM là dữ liệu gốc. SO và từng lần
            giao là dữ liệu giao dịch. Hai lần GI giảm lần lượt 6 và 4 xe. Không suy ra số hóa đơn chỉ từ
            số lần giao.
          </p>
        </details>
        <p>
          Đề cương khuyến nghị SAP S/4HANA hoặc SAP Business One. Sơ đồ phân cấp trên được ôn theo
          S/4HANA. Tên đơn vị và màn hình giữa các hệ thống có thể khác nhau.
        </p>
        <h3>Hai bài kiểm tra cấu hình Odoo</h3>
        <p>
          <b>Mua hàng.</b> Ở hồ sơ sản phẩm, thẻ Purchase, kiểm tra Control Policy. Đặt 10, nhận 6 và
          chưa có hóa đơn. Theo lượng đặt, cơ sở lập là 10. Theo lượng nhận, cơ sở là 6. Phải đối chiếu
          thêm giá.
        </p>
        <p>
          <b>Kho và kế toán.</b> Trong cấu hình kế toán, tìm Inventory Valuation và kiểm tra phương pháp
          tính giá áp dụng cho nhóm sản phẩm. Nhập 10 chiếc giá 100 và 10 chiếc giá 140, xuất 5. Theo
          FIFO xuất 500, AVCO xuất 600, giá chuẩn 110 thì xuất 550. Không đồng nhất cách tính giá với
          thời điểm ghi sổ. Tên menu minh họa theo Odoo 19, có thể khác ở bản lớp.
        </p>
        <p>
          <a
            target="_blank"
            rel="noopener"
            href="https://learning.sap.com/courses/exploring-basic-data-for-manufacturing-and-product-management-in-sap-s-4hana/customizing-storage-location_d9713879-2959-4d45-aff0-8a2a36e48fd2"
          >
            Tổ chức SAP
          </a>{' '}
          ·{' '}
          <a
            target="_blank"
            rel="noopener"
            href="https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/purchase/manage_deals/control_bills.html"
          >
            Chính sách hóa đơn
          </a>{' '}
          ·{' '}
          <a
            target="_blank"
            rel="noopener"
            href="https://www.odoo.com/documentation/19.0/applications/finance/accounting/get_started/inventory_valuation.html"
          >
            Định giá Odoo
          </a>
        </p>
      </article>
      <div className="opts">
        <button onClick={essay}>Mở 20 câu</button>
        <button onClick={source}>Nguồn học</button>
      </div>
    </>
  )
}
