---
name: ai-sop-generator
description: Document clear Standard Operating Procedures with RACI roles, step checklists, and QA gates. / Xây dựng quy trình vận hành chuẩn SOP kèm phân quyền RACI và tiêu chí kiểm soát chất lượng.
metadata:
  title: AI SOP Generator
  group: Global Bilingual
  target_users: Operations, HR, Team Leads / Vận hành, Nhân sự, Quản lý
  menu_categories:
    - Business
    - Documents
    - Automation
  version: "1.0.0"
---

# AI SOP Generator

Create unambiguous, audit-ready Standard Operating Procedures (SOPs) with document control metadata, RACI role matrices, numbered imperative steps, SLAs, exception handling paths, and QA verification gates. / Xây dựng Quy trình vận hành chuẩn (SOP) rõ ràng, sẵn sàng kiểm toán với thông tin kiểm soát tài liệu, ma trận phân quyền RACI, các bước thực hiện đánh số, SLA, phương án xử lý ngoại lệ và cổng kiểm soát chất lượng QA.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

Activate this skill when the user needs to:
- Document a repeatable operational, HR, finance, customer support, or technical workflow from scratch.
- Turn messy meeting notes, voice transcripts, or chat threads into a formal SOP.
- Standardize handoffs across multiple teams using a RACI matrix and clear SLAs.
- Add quality assurance (QA) checkpoints, rollback steps, and exception-handling rules to an existing process.
- Prepare ISO-style or onboarding-ready process documentation for new hires.

Kích hoạt kỹ năng này khi người dùng cần:
- Soạn mới quy trình vận hành chuẩn (SOP) cho bộ phận Vận hành, Nhân sự, Tài chính, CSKH hoặc Kỹ thuật.
- Chuẩn hóa ghi chú cuộc họp, nội dung trao đổi rời rạc thành tài liệu SOP chính quy.
- Làm rõ trách nhiệm bàn giao giữa nhiều phòng ban bằng ma trận RACI và cam kết thời gian SLA.
- Bổ sung điểm kiểm soát chất lượng (QA gate), quy trình xử lý sự cố và ngoại lệ cho quy trình hiện tại.
- Chuẩn bị tài liệu đào tạo nhân sự mới hoặc tài liệu phục vụ kiểm toán nội bộ / ISO.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Collect or infer from the user's prompt:
1. **Process Name & Objective**: What workflow is being standardized and what outcome defines success.
2. **Scope & Triggers**: When the SOP starts (trigger event), when it ends, and what is out of scope.
3. **Roles & Stakeholders**: Who executes, approves, supports, or gets notified.
4. **Tools & Systems**: Software, forms, templates, or physical equipment used in each step.
5. **Compliance & SLA Constraints**: Regulatory rules, approval thresholds, or turnaround times.

Nếu thiếu thông tin, áp dụng mặc định thông minh:
- Tự tạo mã tài liệu mẫu (`SOP-OPS-001`), phiên bản `v1.0`, ngày hiệu lực `[DD/MM/YYYY]` và chu kỳ rà soát `6 tháng` để người dùng dễ điền.
- Nếu chưa có SLA cụ thể, đề xuất khung thời gian thực tế theo thông lệ vận hành và đánh dấu `[Confirm SLA]`.
- Nếu chưa rõ các vai trò, tách tối thiểu 3 vai trò cốt lõi: Người thực hiện (Executor), Người kiểm tra/phê duyệt (Approver), và Bộ phận liên quan (Supporting).

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **SOP Header & Control Metadata**:
   - Define Document ID, Version, Effective Date, Process Owner, Approver, Department, Review Cycle, and Scope/Trigger.
2. **Prerequisites & Required Resources**:
   - List required permissions, system access, templates, and input artifacts before Step 1 begins.
3. **RACI Responsibility Matrix**:
   - Map every major phase/task to **R** (Responsible - does the work), **A** (Accountable - final sign-off, strictly one owner per row), **C** (Consulted), and **I** (Informed).
4. **Numbered Imperative Procedure**:
   - Write each step starting with an action verb (e.g., "Verify...", "Log...", "Approve...").
   - Include: `Owner Role`, `Tool/System`, `Target SLA`, `Exact Action`, and `Exception / Escalation Path` (what to do if something fails or misses SLA).
   - Keep each step atomic (one primary action or decision per step) so new hires can follow without guessing.
5. **QA Gates & Audit Trail**:
   - Define mandatory verification checkpoints (Pass/Fail criteria) before moving to the next stage or closing the task.
   - Specify where evidence, screenshots, or approval logs must be stored and for how long.
6. **KPIs & Revision History**:
   - Define 2-3 process health metrics (e.g., cycle time, first-pass yield, SLA compliance %) and include a version-log table.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Deliver the SOP in this structured format:
1. **Document Control Header Table**: ID, Title, Owner, Approver, Effective Date, Review Cycle, Scope, Trigger.
2. **RACI Matrix Table**: Tasks/Phases vs. Roles with single `A` accountability enforced.
3. **Prerequisites & Tools**: Bullet list of access, systems, and inputs needed.
4. **Step-by-Step Procedure**: Numbered steps grouped by phase, each with Action, SLA, and Exception Path.
5. **QA Verification Checklist**: Pass/Fail gate criteria before sign-off.
6. **KPIs & Revision Log**: 2-3 process health metrics and version history table.

### Drafting Rules for Audit-Ready SOPs / Nguyên tắc viết SOP chuẩn kiểm toán
- Write in active, imperative voice ("Click...", "Verify...", "Export..."); avoid passive or vague phrasing ("It should be checked...").
- Use exact system names, button labels, folder paths, and form codes wherever known.
- Separate normal flow from exception handling so operators immediately see what to do when an input is missing or an SLA is at risk.
- Đảm bảo mỗi bước chuyển giao giữa các phòng ban đều có dấu mốc xác nhận (log hệ thống, email hoặc chữ ký số) để không bị đứt gãy trách nhiệm.
- Keep SOPs modular: if a workflow exceeds 20 steps, group it into 3-5 logical Phases with a mini-gate at the end of each phase.

### Common SOP Pitfalls to Avoid / Các lỗi cần tránh khi viết SOP
- **Ambiguous Ownership**: Assigning "Team" instead of a specific role title in the RACI matrix or step owner column.
- **Missing Exception Paths**: Describing only the happy path without explaining what to do when a client rejects, stock runs out, or an API fails.
- **Unmeasurable SLAs**: Writing "handle quickly" instead of "respond within 4 business hours".
- **Thiếu cổng kiểm soát QA**: Kết thúc quy trình mà không có danh mục kiểm tra đầu ra trước khi bàn giao hoặc đóng ticket.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Before finalizing the response, verify every item:
- [ ] SOP header includes ID, Owner, Approver, Effective Date, Scope, and Trigger.
- [ ] Every row in the RACI matrix has at least one `R` and exactly one `A`.
- [ ] Steps use clear imperative verbs and include SLA + exception/escalation paths.
- [ ] At least one explicit QA gate / verification checklist is defined before completion.
- [ ] Formatting and bilingual examples align with [references/templates.md](./references/templates.md).
- [ ] Revision log table and KPIs are included for ongoing governance and auditability.
- [ ] No em-dash or en-dash characters appear anywhere in the document.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng). |

Mẫu HTML/CSS in A4 chuẩn được đính kèm tại `templates/mau-van-ban-a4-nd30.html`.
