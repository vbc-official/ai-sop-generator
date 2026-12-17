# SOP Templates (English & Vietnamese)

## 1. English Template: Customer Refund & Return SOP

### Document Control Header
| Field | Value |
| :--- | :--- |
| **Document ID** | `SOP-CX-004` |
| **Title** | E-commerce Return & Refund Processing |
| **Process Owner** | Customer Experience Lead |
| **Approver** | Head of Operations |
| **Effective Date** | `[YYYY-MM-DD]` (Review every 6 months) |
| **Scope & Trigger** | Starts when a customer submits a return request within 14 days of delivery; ends when refund is settled. |

### RACI Matrix
| Phase / Task | CX Agent | Warehouse Staff | Finance Team | CX Lead |
| :--- | :---: | :---: | :---: | :---: |
| 1. Verify eligibility & issue RMA | **R** | I | - | **A** |
| 2. Inspect returned parcel | I | **R** | - | **A** |
| 3. Execute refund / store credit | I | I | **R** | **A** |

### Step-by-Step Procedure
1. **Verify Return Eligibility** (`CX Agent` | Helpdesk | SLA: `4 business hours`):
   - Check order delivery date (`<= 14 days`), item condition photos, and non-returnable SKU list.
   - *Exception*: If claim is >14 days due to carrier delay, escalate to `CX Lead` for exception approval.
2. **Generate Return Label (RMA)** (`CX Agent` | Shipping Portal | SLA: `1 hour post-approval`):
   - Send RMA code and packing instructions to customer via email/chat.
3. **Receive & Inspect Parcel** (`Warehouse Staff` | WMS | SLA: `24 hours from delivery`):
   - Scan RMA, record unboxing photo, and mark status `Pass` or `Damaged/Rejected`.
   - *Exception*: If item is damaged by customer, upload photo evidence and notify `CX Agent` within 4 hours.
4. **Process Refund** (`Finance Team` | Payment Gateway | SLA: `2 business days`):
   - Issue refund to original payment method and log transaction ID in Helpdesk ticket.

### QA Verification Checklist (Before Ticket Close)
- [ ] Unboxing inspection photo attached in WMS.
- [ ] Refund amount matches net paid price (excluding non-refundable fees if applicable).
- [ ] Customer notified with transaction reference number.

---

## 2. Mẫu Tiếng Việt: Quy trình Chuẩn (SOP) Tiếp nhận & Xử lý Đơn hàng B2B

### Bảng Kiểm soát Tài liệu
| Hạng mục | Nội dung |
| :--- | :--- |
| **Mã tài liệu** | `SOP-OPS-002` |
| **Tên quy trình** | Tiếp nhận, Xác nhận & Bàn giao Đơn hàng B2B |
| **Chủ quy trình (Owner)** | Trưởng bộ phận Vận hành |
| **Người phê duyệt** | Giám đốc Điều hành |
| **Ngày hiệu lực** | `[DD/MM/YYYY]` (Rà soát định kỳ 6 tháng) |
| **Phạm vi & Kích hoạt** | Bắt đầu khi Sales nhận PO từ khách hàng; kết thúc khi Kế toán xuất hóa đơn và Kho xuất hàng thành công. |

### Ma trận Phân quyền RACI
| Giai đoạn / Công việc | Nhân viên Sales | Điều phối Vận hành | Thủ kho | Kế toán | Trưởng Vận hành |
| :--- | :---: | :---: | :---: | :---: | :---: |
| 1. Kiểm tra PO & công nợ | **R** | C | - | C | **A** |
| 2. Lập lệnh xuất kho & đóng gói | I | **R** | R | - | **A** |
| 3. Giao hàng & xuất hóa đơn | I | C | I | **R** | **A** |

### Các bước Thực hiện Chi tiết
1. **Kiểm tra PO và hạn mức công nợ** (`Nhân viên Sales` | CRM/ERP | SLA: `2 giờ làm việc`):
   - Đối chiếu mã SKU, số lượng, đơn giá trên PO với báo giá đã duyệt; kiểm tra công nợ quá hạn với Kế toán.
   - *Xử lý ngoại lệ*: Nếu khách hàng còn nợ quá hạn >15 ngày, tạm dừng lên đơn và xin phê duyệt của `Trưởng Vận hành` hoặc Kế toán trưởng.
2. **Xác nhận lịch giao & tạo Lệnh xuất kho** (`Điều phối Vận hành` | Hệ thống ERP | SLA: `4 giờ làm việc`):
   - Kiểm tra tồn kho khả dụng, chốt ngày giao dự kiến và gửi email xác nhận cho khách hàng.
   - *Xử lý ngoại lệ*: Nếu thiếu hàng tồn, thông báo ngay cho Sales trong vòng 2 giờ để đề xuất giao từng phần (partial delivery).
3. **Soạn hàng, kiểm đếm & dán tem** (`Thủ kho` | WMS | SLA: `Trước 16:00 cùng ngày`):
   - Soạn đủ số lượng, chụp ảnh kiện hàng trước khi niêm phong và ký biên bản bàn giao cho đơn vị vận chuyển.
4. **Cập nhật biên bản giao nhận & xuất hóa đơn** (`Kế toán` | Phần mềm Hóa đơn | SLA: `24 giờ sau khi giao`):
   - Thu hồi biên bản giao hàng có chữ ký nhận đủ, phát hành hóa đơn điện tử và đóng đơn trên ERP.

### Danh mục Kiểm soát Chất lượng (QA Gate)
- [ ] Có ảnh chụp kiện hàng và phiếu xuất kho khớp 100% số lượng thực tế.
- [ ] Biên bản bàn giao có đủ chữ ký người nhận và ngày giờ giao nhận.
- [ ] Hóa đơn điện tử đã gửi đúng email kế toán của khách hàng.
