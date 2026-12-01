/**
 * Dữ liệu chi tiết cho Portfolio của NGUYỄN MẠNH QUYẾT
 * Đồng bộ 100% với CV (CVNguyenManhQuyet.pdf) & các dự án thực tế.
 */

const PORTFOLIO_DATA = {
  personal: {
    name: "NGUYỄN Mạnh Quyết",
    role: "Thực tập sinh Lập trình Phần mềm (Backend / Full-stack / Python)",
    subtitle: "Software Engineering Student · Backend / Full-stack Developer · Python & AI Enthusiast",
    tagline: "Building practical software with clean architecture and modern technologies.",
    bio: "Sinh viên ngành Công nghệ Thông tin — Kỹ thuật Phần mềm (Đại học Công nghệ Đông Á). Tập trung phát triển Backend, Full-stack Web (Node.js/Express, PHP, FastAPI), ứng dụng Desktop (Java Swing, PyQt6) và giải pháp tích hợp AI / Thị giác máy tính.",
    email: "quyetnm.it@gmail.com",
    phone: "0862140010",
    phoneDisplay: "0862 140 010",
    location: "Hoài Đức, Hà Nội",
    github: "https://github.com/quyetbe",
    githubDisplay: "github.com/quyetbe",
    cvUrl: "CVNguyenManhQuyet.pdf",
    careerGoals: {
      shortTerm: "Ứng tuyển vị trí Thực tập sinh Lập trình Phần mềm để vận dụng kiến thức về Node.js, Java, Python và CSDL vào dự án thực tế, rèn luyện quy trình phát triển chuyên nghiệp.",
      longTerm: "Phát triển thành Lập trình viên Full-stack vững chuyên môn trong 2–3 năm tới."
    },
    hobbies: [
      "Nghe nhạc / Chơi game",
      "Nghiên cứu công nghệ mới & AI Agents",
      "Phát triển dự án mã nguồn mở"
    ],
    education: {
      school: "Trường Đại học Công nghệ Đông Á",
      degree: "Công nghệ Thông tin — Kỹ thuật Phần mềm",
      period: "2023 – 2028",
      summary: "Nắm vững OOP, cấu trúc dữ liệu & giải thuật, cơ sở dữ liệu, phân tích thiết kế hệ thống (UML, ERD) và kiểm thử phần mềm."
    },
    social: {
      github: "https://github.com/quyetbe",
      facebook: "https://www.facebook.com/share/1JjB664M2C/",
      instagram: "https://www.instagram.com/teyuq05?igsi=MTQzZ291OG15cGgyeg==",
      zalo: "https://zalo.me/0862140010",
      tiktok: "https://www.tiktok.com/@chua_moi_tinh_dau_u?_r=1&_t=ZS-99TxCDC27cr"
    }
  },

  about: {
    paragraphs: [
      "Tôi là Nguyễn Mạnh Quyết, sinh viên chuyên ngành Kỹ thuật Phần mềm tại Trường Đại học Công nghệ Đông Á (2023 – 2028). Tôi tập trung vào việc xây dựng các phần mềm có tính ứng dụng thực tế cao, từ hệ thống Web Backend/Full-stack, ứng dụng Desktop đa tầng cho đến các bài toán AI & Thị giác máy tính.",
      "Mục tiêu ngắn hạn là ứng tuyển vị trí Thực tập sinh Lập trình Phần mềm (Backend / Full-stack / Python) để vận dụng kiến thức về Node.js, Java, Python và CSDL vào dự án thực tế; dài hạn phát triển thành Lập trình viên Full-stack vững chuyên môn trong 2–3 năm tới."
    ],
    highlights: [
      {
        number: "01",
        title: "Backend & Architecture",
        desc: "Thiết kế hệ thống chuẩn MVC/5 tầng, phân quyền RBAC, chuẩn hóa CSDL 3NF (MySQL, SQLite, PostgreSQL) và tối ưu thuật toán xử lý."
      },
      {
        number: "02",
        title: "Full-stack & Desktop",
        desc: "Xây dựng ứng dụng Web với Node.js/Express, FastAPI, PHP và ứng dụng Desktop hiệu năng cao bằng Java Swing, PyQt6, Tkinter."
      },
      {
        number: "03",
        title: "AI & Computer Vision",
        desc: "Tự cài đặt thuật toán Xử lý ảnh & ML bằng NumPy (Sobel, Naïve Bayes), tích hợp YOLOv8, OpenCV và Google Gemini API streaming."
      }
    ]
  },

  techStack: [
    {
      category: "Ngôn ngữ lập trình",
      icon: "code-2",
      items: [
        { name: "Java", desc: "OOP, Java Swing, Spring Boot / Jakarta EE" },
        { name: "Python", desc: "FastAPI, PyQt6, Tkinter, AI & NumPy" },
        { name: "JavaScript (Node.js)", desc: "Backend Express.js, DOM, Async/AJAX" },
        { name: "C / C++ / C#", desc: "OpenGL 3D, cấu trúc dữ liệu & .NET" },
        { name: "PHP & SQL", desc: "Backend Web MVC, truy vấn chuẩn 3NF" }
      ]
    },
    {
      category: "Web & Backend",
      icon: "globe",
      items: [
        { name: "Express.js", desc: "Node.js MVC, RBAC, Helmet, Rate Limit" },
        { name: "FastAPI", desc: "Python Web API, Uvicorn, demo thời gian thực" },
        { name: "RESTful API", desc: "Thiết kế endpoint, AJAX & tích hợp dịch vụ" },
        { name: "EJS / Bootstrap 5 / Tailwind", desc: "Giao diện web responsive hiện đại" },
        { name: "Spring Boot / Jakarta EE", desc: "Nền tảng phát triển Java Web Backend" }
      ]
    },
    {
      category: "Desktop & AI / CV",
      icon: "sparkles",
      items: [
        { name: "PyQt6 / Java Swing / Tkinter", desc: "GUI Desktop đa luồng & kiến trúc 5 tầng" },
        { name: "NumPy & Matplotlib", desc: "Tự cài đặt thuật toán lọc ảnh & ML" },
        { name: "OpenCV & YOLOv8", desc: "Xử lý ảnh, phát hiện biên & biển báo" },
        { name: "Google Gemini API", desc: "Trợ lý AI streaming với QThread" }
      ]
    },
    {
      category: "CSDL & Công cụ",
      icon: "database",
      items: [
        { name: "MySQL", desc: "CSDL quan hệ, chuẩn hóa 3NF, Indexing" },
        { name: "SQLite", desc: "Nhúng cục bộ, tối ưu 5.000+ bản ghi <1s" },
        { name: "PostgreSQL (Supabase)", desc: "CSDL hiện đại & dịch vụ backend cloud" },
        { name: "Git / GitHub", desc: "Quản lý mã nguồn & làm việc nhóm" },
        { name: "UML & ERD", desc: "Phân tích thiết kế hệ thống & kiểm thử" }
      ]
    }
  ],

  projects: [
    {
      id: "cinema-booking-system",
      name: "CineStar Cinema — Đặt vé & Quản lý Suất chiếu",
      category: "web",
      categoryLabel: "Web & Backend",
      period: "10/2026 – 12/2026",
      role: "Backend Developer & Database Design (Nhóm 2 người)",
      github: "https://github.com/quyetbe/cinema-booking-system",
      tags: ["Node.js", "Express 5", "SQLite 3NF", "EJS", "Bootstrap 5", "Chart.js", "Bcrypt", "Helmet", "QRCode"],
      summary: "Hệ thống đặt vé và quản lý suất chiếu rạp chiếu phim chuẩn kiến trúc MVC với phân quyền RBAC 4 vai trò, thuật toán chống xung đột suất chiếu, khóa ghế 5 phút chống Race Condition và soát vé QR Code chống gian lận.",
      featured: true,
      highlights: [
        "Web kiến trúc MVC, phân quyền RBAC 4 vai trò (Admin, Manager, Staff, Client), bảo mật Bcrypt & Helmet/Rate Limit.",
        "CSDL chuẩn hóa 3NF; thuật toán kiểm tra xung đột suất chiếu thời gian thực (AJAX) có tính thời gian đệm vệ sinh phòng.",
        "Cơ chế khóa giữ ghế 5 phút chống Race Condition, sinh vé điện tử QR Code chống gian lận và bộ 16 test cases tự động."
      ],
      details: {
        overview: "Đồ án chuyên ngành Công nghệ Phần mềm xây dựng hệ thống quản lý và đặt vé rạp chiếu phim hoàn chỉnh cho 4 nhóm người dùng (Khách hàng, Nhân viên quầy, Quản lý rạp, Quản trị viên), đi kèm Dashboard Chart.js thống kê doanh thu và tỷ lệ lấp đầy rạp.",
        responsibilities: [
          "Phụ trách phân hệ Quản lý (Manager) & Quản trị viên (Admin), phân quyền RBAC middleware và bảo mật (Bcrypt, Helmet, Express Rate Limit).",
          "Thiết kế sơ đồ ERD và cơ sở dữ liệu SQLite chuẩn hóa 3NF (kèm script schema.sql & seed.sql).",
          "Lập trình thuật toán kiểm tra xung đột suất chiếu theo phòng chiếu kết hợp thời gian đệm vệ sinh và gọi AJAX kiểm tra tức thì trên form.",
          "Triển khai bộ kiểm thử tự động 16 test cases xác minh toàn vẹn CSDL, chống xung đột lịch, khóa ghế và soát vé QR."
        ],
        challenges: [
          {
            title: "Tránh trùng lịch chiếu và quên thời gian dọn phòng",
            solution: "Áp dụng kiểm tra giao thoa khoảng thời gian [T_start, T_end + thời gian đệm] trên cùng phòng chiếu qua service conflictDetector.js với phản hồi AJAX thời gian thực."
          },
          {
            title: "Tranh chấp đồng thời (Race Condition) khi nhiều khách chọn chung ghế",
            solution: "Thiết kế cơ chế khóa giữ ghế tạm thời (SeatLock) 5 phút trong bước thanh toán và tự động giải phóng ghế nếu quá hạn chưa hoàn tất."
          }
        ],
        results: [
          "Vượt qua 16/16 test cases tự động về nghiệp vụ rạp chiếu phim, bảo mật và chống gian lận vé QR.",
          "Hệ thống vận hành ổn định, trực quan với đầy đủ sơ đồ ghế động, quét QR bằng camera và báo cáo Chart.js."
        ],
        sourceNote: "Mã nguồn công khai trên GitHub: github.com/quyetbe/cinema-booking-system"
      }
    },
    {
      id: "spatial-image-denoising",
      name: "Khử nhiễu Ảnh Miền Không gian & Biên Sobel",
      category: "ai web",
      categoryLabel: "AI & Computer Vision",
      period: "10/2026 – 11/2026",
      role: "Nhóm trưởng – Thuật toán & Web Demo (Nhóm 2 người)",
      github: "https://github.com/quyetbe/spatial-image-denoising-sobel",
      tags: ["Python 3", "NumPy", "FastAPI", "Uvicorn", "OpenCV", "Matplotlib"],
      summary: "Nghiên cứu, tự cài đặt hoàn toàn bằng NumPy các bộ lọc khử nhiễu miền không gian (Trung bình, Trung vị 3×3/5×5/7×7) và toán tử biên Sobel 3×3, kèm pipeline 108 kịch bản thực nghiệm và Web Demo FastAPI thời gian thực.",
      featured: true,
      highlights: [
        "Tự cài đặt bằng NumPy các thuật toán cốt lõi (tích chập 2D, lọc Trung bình, lọc Trung vị 3×3/5×5/7×7, biên Sobel 3×3).",
        "Kiểm chứng đối chiếu trực tiếp với OpenCV đạt sai số tuyệt đối cực đại 0.0.",
        "Pipeline chạy 108 kịch bản thực nghiệm đánh giá MSE, PSNR, Edge-F1 và Web Demo FastAPI so sánh song song thời gian thực."
      ],
      details: {
        overview: "Dự án học phần Xử lý ảnh & Thị giác máy tính tập trung tự xây dựng từ đầu (from scratch) toàn bộ thuật toán xử lý ảnh miền không gian bằng NumPy thuần, đánh giá định lượng khả năng khử nhiễu Muối tiêu & Gaussian cũng như độ bảo toàn biên Sobel.",
        responsibilities: [
          "Đảm nhiệm vai trò Nhóm trưởng, thiết kế kiến trúc module src/ (padding, noise, filters, sobel, metrics, verification).",
          "Tự cài đặt phép mở rộng biên (zero, replicate, reflect), tích chập 2D, bộ lọc Trung bình/Trung vị và toán tử phát hiện biên Sobel 3×3 bằng NumPy.",
          "Xây dựng script run_experiments.py chạy tự động 108 kịch bản thực nghiệm, xuất bảng CSV và biểu đồ Matplotlib.",
          "Phát triển giao diện Web Demo tương tác bằng FastAPI & Uvicorn cho phép upload ảnh, chỉnh nhiễu trực tiếp và so sánh 8 khung ảnh song song."
        ],
        challenges: [
          {
            title: "Đảm bảo độ chính xác toán học tuyệt đối khi tự cài đặt không dùng hàm lọc sẵn",
            solution: "Xây dựng bộ verification.py đối chiếu từng pixel giữa hàm tự cài đặt với cv2.blur, cv2.medianBlur, cv2.Sobel, tinh chỉnh xử lý biên và kiểu dữ liệu để đạt sai số cực đại 0.0."
          },
          {
            title: "Tốc độ xử lý cho 108 kịch bản thực nghiệm & Web Demo tương tác",
            solution: "Vector hóa các phép toán cửa sổ trượt bằng NumPy sliding_window_view, giúp Web FastAPI phản hồi gần như tức thì."
          }
        ],
        results: [
          "Đạt sai số tuyệt đối 0.0 trên toàn bộ bộ kiểm chứng đối chiếu với OpenCV.",
          "Khẳng định định lượng hiệu quả lọc Trung vị 3×3 cho nhiễu Muối tiêu (PSNR lên tới 31.49 dB, Edge-F1 ~0.80) và lọc Trung bình cho nhiễu Gaussian nặng."
        ],
        sourceNote: "Mã nguồn công khai trên GitHub: github.com/quyetbe/spatial-image-denoising-sobel"
      }
    },
    {
      id: "university-timetable-management",
      name: "Quản lý Thời khóa biểu & Phòng học (CNJ56)",
      category: "desktop",
      categoryLabel: "Desktop & Java",
      period: "09/2026 – 10/2026",
      role: "Backend & Kiến trúc hệ thống (Nhóm 2 người)",
      github: "https://github.com/quyetbe/university-timetable-management",
      tags: ["Java Swing", "MySQL", "Kiến trúc 5 tầng", "RBAC", "SHA-256"],
      summary: "Ứng dụng Desktop quản lý thời khóa biểu và phân bổ phòng học đại học xây dựng bằng Java Swing & MySQL theo kiến trúc 5 tầng, tích hợp phân quyền RBAC, bảo mật SHA-256 và tự động phát hiện xung đột lịch phòng.",
      featured: true,
      highlights: [
        "Phát triển ứng dụng Desktop kiến trúc 5 tầng tách biệt rõ UI, Business Logic và DAO.",
        "Xây dựng hệ thống phân quyền RBAC và bảo mật mật khẩu bằng hàm băm SHA-256.",
        "Tích hợp thuật toán tự động kiểm tra và ngăn chặn xung đột lịch phòng học & giảng viên."
      ],
      details: {
        overview: "Hệ thống quản lý lịch giảng dạy và phòng học cấp trường giúp tự động hóa quy trình xếp lịch, tra cứu phòng trống và giảm thiểu sai sót chồng chéo lịch học thủ công.",
        responsibilities: [
          "Thiết kế kiến trúc phần mềm 5 tầng rõ ràng, dễ bảo trì và mở rộng trên nền tảng Java Swing & JDBC/MySQL.",
          "Xây dựng cơ chế xác thực người dùng, mã hóa mật khẩu SHA-256 và phân quyền RBAC theo vai trò.",
          "Phát triển thuật toán phát hiện xung đột lịch theo khung giờ, phòng học và giảng viên theo thời gian thực."
        ],
        challenges: [
          {
            title: "Kiểm soát xung đột đồng thời giữa phòng học, lớp và giảng viên",
            solution: "Chuẩn hóa ràng buộc dữ liệu MySQL kết hợp kiểm tra giao thoa ca học trước khi lưu transaction."
          },
          {
            title: "Tổ chức mã nguồn lớn cho ứng dụng Desktop Java",
            solution: "Áp dụng mô hình phân tầng (Presentation – Controller – Service – DAO – Model) để nhóm 2 người phát triển song song không xung đột code."
          }
        ],
        results: [
          "Loại bỏ hoàn toàn lỗi xếp trùng phòng học và trùng lịch giảng viên trong các kịch bản kiểm thử.",
          "Mã nguồn sạch, phân lớp rõ ràng và lưu trữ công khai trên GitHub."
        ],
        sourceNote: "Mã nguồn công khai trên GitHub: github.com/quyetbe/university-timetable-management"
      }
    },
    {
      id: "petshop-pro",
      name: "PetShop Pro — Quản lý Cửa hàng Thú cưng AI",
      category: "desktop ai",
      categoryLabel: "Desktop & AI",
      period: "07/2026 – 09/2026",
      role: "Main Developer (Dự án cá nhân)",
      github: "https://github.com/quyetbe/pet-hakai-ecommerce",
      tags: ["Python", "PyQt6", "SQLite", "Google Gemini API"],
      summary: "Hệ thống quản lý cửa hàng thú cưng gồm phần mềm bán hàng POS, quản lý kho, xuất hóa đơn PDF và phiên bản Web; tối ưu chỉ mục SQLite cho 5.000+ bản ghi và tích hợp trợ lý AI tư vấn khách hàng qua Google Gemini API.",
      featured: true,
      highlights: [
        "Xây dựng phần mềm POS, quản lý kho, xuất hóa đơn PDF và phiên bản Web.",
        "Tối ưu chỉ mục SQLite xử lý 5.000+ bản ghi với thời gian tải < 1 giây.",
        "Tích hợp Google Gemini API trên luồng riêng (QThread) hỗ trợ streaming response mượt mà không đơ giao diện."
      ],
      details: {
        overview: "PetShop Pro là giải pháp quản lý bán lẻ toàn diện cho cửa hàng thú cưng, kết hợp tốc độ ổn định của ứng dụng Desktop (PyQt6 + SQLite), bản Web thương mại điện tử và trợ lý AI thông minh từ Google Gemini API.",
        responsibilities: [
          "Thiết kế kiến trúc ứng dụng phân tầng (UI – Business Logic – Data Access) và phát triển giao diện POS trực quan bằng PyQt6.",
          "Thiết kế CSDL SQLite chuẩn hóa, đánh chỉ mục (indexing) tối ưu truy vấn và lọc dữ liệu cho 5.000+ bản ghi sản phẩm & hóa đơn.",
          "Xây dựng tính năng xuất hóa đơn PDF tự động, báo cáo doanh thu và tồn kho.",
          "Tích hợp Google Gemini API chạy bất đồng bộ bằng QThread + Signal/Slot giúp streaming phản hồi mượt mà."
        ],
        challenges: [
          {
            title: "Tối ưu hiệu năng truy vấn với tập dữ liệu lớn",
            solution: "Áp dụng SQLite indexing, lazy-loading và caching giúp giảm thời gian tải 5.000+ bản ghi xuống dưới 1 giây (< 0.4s)."
          },
          {
            title: "Tránh đơ giao diện (UI Freeze) khi gọi API trí tuệ nhân tạo",
            solution: "Đưa toàn bộ luồng gọi Google Gemini API sang QThread độc lập và truyền token theo thời gian thực qua cơ chế Signal/Slot."
          }
        ],
        results: [
          "Tải và lọc 5.000+ bản ghi trong chưa đầy 1 giây, vận hành nhẹ dưới 95MB RAM.",
          "Trợ lý AI phản hồi mượt mà theo dạng streaming, hỗ trợ tư vấn sản phẩm và chăm sóc thú cưng hiệu quả."
        ],
        sourceNote: "Mã nguồn công khai trên GitHub: github.com/quyetbe/pet-hakai-ecommerce"
      }
    },
    {
      id: "spam-classification",
      name: "Phân loại Email Rác (Spam Classification)",
      category: "ai web",
      categoryLabel: "AI & ML",
      period: "08/2026 – 09/2026",
      role: "Phát triển Thuật toán & Giao diện (Nhóm 2 người)",
      github: "https://github.com/quyetbe",
      tags: ["Python", "NumPy", "Multinomial Naïve Bayes", "Tkinter", "REST API"],
      summary: "Ứng dụng phân loại Email rác bằng thuật toán Multinomial Naïve Bayes tự cài đặt thuần bằng Python & NumPy, cung cấp đồng thời giao diện Desktop (Tkinter) và Web Dashboard kết nối qua REST API.",
      featured: true,
      highlights: [
        "Tự cài đặt hoàn toàn thuật toán Multinomial Naïve Bayes bằng Python & NumPy (tiền xử lý văn bản, Laplace smoothing).",
        "Xây dựng đồng thời giao diện Desktop (Tkinter) và Web Dashboard trực quan.",
        "Kiến trúc tách biệt mô hình dự đoán phục vụ qua REST API."
      ],
      details: {
        overview: "Dự án Học máy (Machine Learning) giúp hiểu sâu bản chất toán học của phân loại văn bản thay vì gọi hộp đen thư viện, đồng thời đóng gói thành sản phẩm đa giao diện qua REST API.",
        responsibilities: [
          "Xây dựng bộ tiền xử lý văn bản (tokenization, tạo từ điển Bag-of-Words) và tự cài đặt mô hình Multinomial Naïve Bayes bằng NumPy.",
          "Thiết kế REST API trả về nhãn dự đoán và xác suất Spam/Ham theo thời gian thực.",
          "Phát triển giao diện Desktop bằng Tkinter và Web Dashboard hiển thị kết quả phân tích."
        ],
        challenges: [
          {
            title: "Tránh lỗi tràn số (underflow) khi nhân nhiều xác suất nhỏ",
            solution: "Chuyển sang tính tổng log-xác suất (Log-likelihood) kết hợp Laplace Smoothing để xử lý từ chưa gặp trong tập huấn luyện."
          },
          {
            title: "Đồng bộ dự đoán giữa hai nền tảng Desktop và Web",
            solution: "Chuẩn hóa dịch vụ suy luận thành REST API dùng chung cho cả ứng dụng Tkinter và Web Dashboard."
          }
        ],
        results: [
          "Mô hình phân loại nhanh, chính xác và giải thích rõ trọng số từ khóa Spam.",
          "Vận hành trơn tru đồng thời trên cả Desktop Tkinter lẫn Web Dashboard."
        ],
        sourceNote: "Lưu trữ tại GitHub cá nhân: github.com/quyetbe"
      }
    },
    {
      id: "stage-3d-simulation",
      name: "3D Stage Graphics Simulation",
      category: "graphics",
      categoryLabel: "3D & OpenGL",
      period: "03/2026 – 04/2026",
      role: "C++ / Graphics Developer (Nhóm đồ án EAUT)",
      github: "https://github.com/quyetbe",
      tags: ["C++", "OpenGL", "GLUT", "Phong Lighting"],
      summary: "Ứng dụng mô phỏng sân khấu 3D bằng C++ và OpenGL với hệ thống đèn chiếu xoay spotlight, mô hình ánh sáng Phong Lighting và camera di chuyển tự do trong không gian 3 chiều mượt mà ở 60 FPS.",
      featured: true,
      highlights: [
        "Ma trận biến đổi không gian 3D (Model, View, Projection) & camera tự do WASD/chuột.",
        "Hiện thực mô hình chiếu sáng Phong Lighting (Ambient, Diffuse, Specular) với 4 đèn spotlight.",
        "Render đồ họa thời gian thực ổn định 60 FPS với độ trễ phản hồi < 16ms."
      ],
      details: {
        overview: "Dự án học phần Đồ họa máy tính mô phỏng không gian sân khấu biểu diễn 3 chiều hoàn chỉnh bằng C++ và OpenGL/GLUT, tập trung vào ma trận biến đổi hình học và ánh sáng động.",
        responsibilities: [
          "Xây dựng vòng lặp render 60 FPS bằng C++ và GLUT/FreeGLUT.",
          "Tính toán ma trận biến đổi 3D dựng dàn khung truss, sân khấu và loa biểu diễn.",
          "Cài đặt mô hình ánh sáng Phong Lighting và góc quét chùm sáng spotlight.",
          "Lập trình camera góc nhìn tự do theo trục XYZ điều khiển bằng bàn phím và chuột."
        ],
        challenges: [
          {
            title: "Mô phỏng chùm sáng hình nón đèn sân khấu (Spotlight Cutoff)",
            solution: "Dùng tích vô hướng (Dot Product) giữa vector hướng đèn và vector pháp tuyến để tính góc cắt và độ suy giảm ánh sáng."
          },
          {
            title: "Giữ vững hiệu năng 60 FPS khi nhiều nguồn sáng di chuyển",
            solution: "Tối ưu cấu trúc dữ liệu đỉnh và Display Lists cho khung hình mượt mà liên tục."
          }
        ],
        results: [
          "Mô phỏng chân thực 4 đèn chiếu sân khấu chuyển động nhịp nhàng ở 60 FPS.",
          "Độ trễ tương tác camera dưới 16ms."
        ],
        sourceNote: "Dự án học phần Đồ họa máy tính — github.com/quyetbe"
      }
    },
    {
      id: "student-grade-system",
      name: "Student Grade Management System",
      category: "web",
      categoryLabel: "Full-stack Web",
      period: "11/2025 – 01/2026",
      role: "Full-stack Developer (Đồ án EAUT)",
      github: "https://github.com/quyetbe",
      tags: ["PHP", "MySQL 3NF", "Bootstrap", "Apache"],
      summary: "Website quản lý điểm sinh viên bằng PHP/MySQL chuẩn hóa 3NF với phân quyền 3 cấp (Admin, Giảng viên, Sinh viên), hỗ trợ nhập điểm, tính điểm trung bình tích lũy GPA và xuất báo cáo học tập.",
      featured: false,
      highlights: [
        "Thiết kế CSDL MySQL chuẩn hóa 3NF chống dư thừa dữ liệu.",
        "Phân quyền 3 cấp (RBAC), Prepared Statements chống SQL Injection & mã hóa bcrypt.",
        "Tự động tính GPA thang 10, thang 4 và xuất báo cáo học tập."
      ],
      details: {
        overview: "Hệ thống quản lý điểm học phần trực tuyến số hóa quy trình nhập điểm, tra cứu kết quả học tập và tổng kết học kỳ.",
        responsibilities: [
          "Phân tích nghiệp vụ, lập sơ đồ Use Case, DFD và ERD chuẩn 3NF.",
          "Xây dựng backend PHP theo mô hình MVC, bảo mật Prepared Statements và phân quyền 3 cấp."
        ],
        challenges: [
          {
            title: "Tính nhất quán dữ liệu khi nhập điểm hàng loạt",
            solution: "Áp dụng Database Transactions đảm bảo cập nhật nguyên tử (atomic) cho bảng điểm."
          }
        ],
        results: [
          "Loại bỏ 100% dư thừa dữ liệu điểm số nhờ thiết kế chuẩn 3NF.",
          "Hỗ trợ 50+ tài khoản thao tác tra cứu mượt mà."
        ],
        sourceNote: "Dự án đồ án môn học — github.com/quyetbe"
      }
    }
  ],

  otherProjects: [
    {
      name: "Web Quản lý Điểm Sinh viên",
      tech: "PHP · MySQL (3NF) · Bootstrap",
      desc: "Phân quyền 3 cấp (Admin, Giảng viên, Sinh viên), nhập điểm, tính GPA và xuất báo cáo học tập.",
      modalId: "student-grade-system"
    },
    {
      name: "Nhận diện Biển báo Giao thông",
      tech: "Python · YOLOv8 · OpenCV",
      desc: "Huấn luyện và phát hiện biển báo giao thông theo thời gian thực phục vụ bài toán Thị giác máy tính.",
      github: "https://github.com/quyetbe"
    },
    {
      name: "GitHub Cá nhân & Mã nguồn mở",
      tech: "2023 – Hiện tại · Nhóm đồ án EAUT",
      desc: "Lưu trữ toàn bộ mã nguồn các đồ án chuyên ngành, ứng dụng cá nhân và dự án nghiên cứu AI Agents.",
      github: "https://github.com/quyetbe"
    }
  ],

  mindset: [
    {
      step: "01",
      title: "Understand",
      subtitle: "Hiểu rõ bài toán",
      desc: "Phân tích yêu cầu từ góc nhìn người dùng và bài toán thực tế, làm rõ mục tiêu cốt lõi và các ràng buộc kỹ thuật trước khi gõ dòng code đầu tiên."
    },
    {
      step: "02",
      title: "Design",
      subtitle: "Thiết kế kiến trúc",
      desc: "Quy hoạch cấu trúc hệ thống (MVC / 5 tầng), chuẩn hóa schema cơ sở dữ liệu (3NF), vẽ sơ đồ UML/ERD và phân định rõ trách nhiệm từng module."
    },
    {
      step: "03",
      title: "Build",
      subtitle: "Hiện thực hóa chuẩn mực",
      desc: "Lập trình bằng công nghệ phù hợp (Node.js, Python, Java, PHP, C++), áp dụng nguyên tắc OOP, bảo mật RBAC/Bcrypt/SHA-256 và code sạch."
    },
    {
      step: "04",
      title: "Improve",
      subtitle: "Kiểm thử & Tối ưu",
      desc: "Viết test cases tự động, đối chiếu độ chính xác thuật toán, tối ưu truy vấn CSDL và tách luồng bất đồng bộ chống giật lag."
    }
  ],

  // Cấu hình danh sách nhạc nền dự án (Dễ dàng thay đổi hoặc thêm bài hát mới)
  music: {
    defaultTrackIndex: 0,
    autoplayOnEnter: true,
    volume: 0.38,
    playlist: [
      {
        id: "lanterns",
        title: "Lanterns",
        artist: "Luonvuituoi Remix · EDM Chill",
        src: "Lanterns (Luonvuituoi Remix).mp3",
        fallbackSrc: "lantern.mp3"
      },
      {
        id: "tinh-ve",
        title: "Tinh Vệ",
        artist: "Douyin 2025 · Viral Hit",
        src: "Tinh Vệ (Douyin 2025).mp3",
        fallbackSrc: "bgm.mp3"
      }
    ]
  }
};
