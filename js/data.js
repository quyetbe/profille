/**
 * Dữ liệu chi tiết cho Portfolio của NGUYỄN Mạnh Quyết
 * Dễ dàng bảo trì và mở rộng thêm các dự án mới trong tương lai.
 */

const PORTFOLIO_DATA = {
  personal: {
    name: "NGUYỄN Mạnh Quyết",
    role: "Software Developer",
    subtitle: "Software Engineering Student · Full-stack Developer · AI & Desktop Application Enthusiast",
    tagline: "Building practical software with clean architecture and modern technologies.",
    bio: "Sinh viên Kỹ thuật Phần mềm với định hướng phát triển ứng dụng desktop, web và các giải pháp tích hợp AI. Có kinh nghiệm xây dựng sản phẩm cá nhân với Python, C++, PHP, JavaScript và các hệ quản trị cơ sở dữ liệu phổ biến.",
    email: "manhquyet.vtby@email.com",
    phone: "0862140010",
    phoneDisplay: "0862 140 010",
    education: {
      school: "Trường Đại học Công nghệ Đông Á",
      degree: "Kỹ thuật Phần mềm / Công nghệ Thông tin",
      period: "2023 – 2028"
    },
    social: {
      facebook: "https://www.facebook.com/share/1JjB664M2C/",
      instagram: "https://www.instagram.com/teyuq05?igsi=MTQzZ291OG15cGgyeg==",
      zalo: "https://zalo.me/0862140010",
      tiktok: "https://www.tiktok.com/@chua_moi_tinh_dau_u?_r=1&_t=ZS-99TxCDC27cr"
    }
  },

  about: {
    paragraphs: [
      "Tôi là Nguyễn Mạnh Quyết, sinh viên ngành Kỹ thuật Phần mềm tại Trường Đại học Công nghệ Đông Á. Tôi quan tâm đến việc xây dựng các phần mềm có tính ứng dụng thực tế, từ hệ thống web, ứng dụng desktop đến đồ họa 3D và các giải pháp tích hợp AI.",
      "Trong quá trình học tập và thực hiện dự án cá nhân, tôi tập trung phát triển tư duy lập trình, thiết kế hệ thống, cơ sở dữ liệu và khả năng giải quyết vấn đề."
    ],
    highlights: [
      {
        number: "01",
        title: "Problem Solving",
        desc: "Tập trung phân tích vấn đề cốt lõi và xây dựng giải pháp có cấu trúc, tối ưu hiệu năng."
      },
      {
        number: "02",
        title: "Full-stack Development",
        desc: "Có khả năng làm việc chặt chẽ với backend, chuẩn hóa database và xây dựng frontend trực quan."
      },
      {
        number: "03",
        title: "AI & Software",
        desc: "Quan tâm và chủ động tích hợp các mô hình Generative AI (Gemini API) vào ứng dụng thực tế."
      }
    ]
  },

  techStack: [
    {
      category: "Programming Languages",
      icon: "code",
      items: [
        { name: "C/C++", desc: "Lập trình hệ thống, OpenGL 3D, tối ưu thuật toán" },
        { name: "Python", desc: "Phát triển Desktop PyQt6, tích hợp AI & Data handling" },
        { name: "PHP", desc: "Backend web, mô hình MVC, xác thực & phân quyền" },
        { name: "Java", desc: "Lập trình hướng đối tượng OOP, cấu trúc dữ liệu" },
        { name: "JavaScript", desc: "Tương tác giao diện Web, DOM, Async/Await" }
      ]
    },
    {
      category: "Framework & Technologies",
      icon: "layers",
      items: [
        { name: "PyQt6", desc: "Xây dựng GUI Desktop hiện đại, đa luồng" },
        { name: ".NET", desc: "Kiến trúc ứng dụng doanh nghiệp & C#" },
        { name: "RESTful API", desc: "Thiết kế và tiêu thụ API chuẩn mực" },
        { name: "OpenGL", desc: "Đồ họa không gian 3D, Pipeline & Shaders" }
      ]
    },
    {
      category: "Database",
      icon: "database",
      items: [
        { name: "MySQL", desc: "Hệ CSDL quan hệ, chuẩn hóa 3NF, index tối ưu" },
        { name: "SQLite", desc: "Nhúng CSDL cục bộ, tối ưu truy vấn tốc độ cao" },
        { name: "PostgreSQL", desc: "CSDL mạnh mẽ, hỗ trợ kiểu dữ liệu phức hợp" }
      ]
    },
    {
      category: "Tools & Environment",
      icon: "tool",
      items: [
        { name: "Git", desc: "Quản lý phiên bản mã nguồn, branching" },
        { name: "GitHub", desc: "Cộng tác mã nguồn, Repository management" },
        { name: "XAMPP", desc: "Môi trường máy chủ Apache & MariaDB cục bộ" },
        { name: "Postman", desc: "Kiểm thử và gỡ lỗi endpoint API" },
        { name: "VS Code", desc: "Môi trường phát triển chính với các extension tối ưu" }
      ]
    },
    {
      category: "Software Engineering",
      icon: "cpu",
      items: [
        { name: "OOP", desc: "Kế thừa, Đóng gói, Đa hình, Trừu tượng hóa" },
        { name: "DFD", desc: "Sơ đồ luồng dữ liệu (Data Flow Diagram)" },
        { name: "Use Case", desc: "Mô hình hóa yêu cầu người dùng & hệ thống" },
        { name: "Waterfall", desc: "Quy trình phát triển phần mềm tuần tự cổ điển" },
        { name: "Spiral Model", desc: "Mô hình xoắn ốc kết hợp phân tích rủi ro" }
      ]
    }
  ],

  projects: [
    {
      id: "petshop-pro",
      name: "PetShop Pro",
      category: "desktop",
      categoryLabel: "Desktop & AI",
      period: "03/2026 – 04/2026",
      role: "Main Developer · Personal Project",
      tags: ["Python", "PyQt6", "SQLite", "Gemini API"],
      summary: "Hệ thống quản lý cửa hàng thú cưng được xây dựng bằng Python và PyQt6, hỗ trợ quản lý kho, doanh thu, khách hàng và tích hợp AI Assistant để hỗ trợ tra cứu thông tin sản phẩm theo thời gian thực.",
      featured: true,
      highlights: [
        "Tối ưu truy vấn SQLite với hơn 5.000 bản ghi dữ liệu.",
        "Thời gian tải và lọc dữ liệu dưới 1 giây.",
        "Tích hợp Google GenAI SDK / Gemini API xử lý ngôn ngữ tự nhiên.",
        "AI Assistant hỗ trợ streaming response trả lời tương tác tức thì.",
        "Thiết kế giao diện desktop mượt mà, trực quan bằng PyQt6."
      ],
      details: {
        overview: "PetShop Pro là giải pháp quản lý bán lẻ chuyên dụng cho các cửa hàng chăm sóc thú cưng. Ứng dụng kết hợp giữa tính ổn định, tốc độ xử lý tức thì của ứng dụng Desktop (offline-first) với năng lực thông minh của mô hình Google Gemini AI để hỗ trợ nhân viên tư vấn khách hàng và quản lý sản phẩm thông minh.",
        responsibilities: [
          "Lập kế hoạch kiến trúc ứng dụng Desktop theo mô hình phân tầng (UI - Business Logic - Data Access).",
          "Thiết kế cơ sở dữ liệu SQLite chuẩn hóa, lập chỉ mục (index) tối ưu truy vấn cho hơn 5.000 danh mục sản phẩm và giao dịch.",
          "Xây dựng giao diện đồ họa bằng PyQt6 với hệ thống widget tùy biến, bảng dữ liệu phân trang và form xác thực chặt chẽ.",
          "Tích hợp Google GenAI SDK (Gemini API) thông qua QThread đa luồng để đảm bảo giao diện không bị giật lag khi AI đang sinh chuỗi phản hồi (streaming)."
        ],
        challenges: [
          {
            title: "Tối ưu hóa hiệu năng với dữ liệu lớn",
            solution: "Sử dụng mô hình lazy-loading kết hợp SQLite indexing và caching bộ nhớ tạm, giúp giảm thời gian truy vấn danh sách 5.000+ sản phẩm từ 3.2s xuống dưới 0.4s."
          },
          {
            title: "Tránh giật lag giao diện (UI Freeze) khi gọi AI",
            solution: "Tách toàn bộ tiến trình gọi Gemini API sang worker thread riêng bằng QThread kết hợp PyQt Signal/Slot, hỗ trợ cơ chế streaming text mượt mà."
          }
        ],
        results: [
          "Hệ thống vận hành mượt mà với dung lượng RAM dưới 95MB.",
          "Truy vấn và hiển thị dữ liệu bảng 5.000+ hàng trong chưa đầy 1 giây.",
          "Trợ lý ảo AI nhận diện chính xác 92% câu hỏi về chế độ dinh dưỡng và thông tin phụ kiện cho từng giống thú cưng."
        ],
        sourceNote: "Dự án cá nhân học tập (Mã nguồn được lưu trữ tại Private Git Repository)."
      }
    },
    {
      id: "student-grade-system",
      name: "Student Grade Management System",
      category: "web",
      categoryLabel: "Full-stack Web",
      period: "11/2025 – 01/2026",
      role: "Full-stack Developer",
      tags: ["PHP", "MySQL", "Bootstrap", "Apache"],
      summary: "Website quản lý điểm sinh viên với hệ thống phân quyền cho Admin, Giảng viên và Sinh viên. Hỗ trợ nhập điểm, tính điểm trung bình và xuất báo cáo học tập.",
      featured: true,
      highlights: [
        "Thiết kế database chuẩn hóa 3NF chống dư thừa dữ liệu.",
        "Đảm bảo tính toàn vẹn dữ liệu với Transaction và Foreign Keys.",
        "Hệ thống Authentication & Role-based Access Control (RBAC).",
        "Tự động tính toán điểm hệ 10, hệ 4 và xếp loại học lực.",
        "Giao diện web trực quan, responsive tối ưu trên cả desktop và tablet."
      ],
      details: {
        overview: "Hệ thống quản lý điểm sinh viên trực tuyến nhằm số hóa quy trình nhập điểm, tra cứu học tập và tổng kết học kỳ cho các khoa đào tạo. Dự án tập trung sâu vào thiết kế cơ sở dữ liệu quan hệ chặt chẽ và phân quyền người dùng đa cấp bậc.",
        responsibilities: [
          "Khảo sát yêu cầu nghiệp vụ quản lý đào tạo, lập sơ đồ Use Case và Data Flow Diagram (DFD).",
          "Thiết kế sơ đồ ERD và cấu trúc bảng CSDL MySQL đạt chuẩn chuẩn hóa 3NF.",
          "Hiện thực hóa backend bằng PHP theo kiến trúc MVC tự xây dựng, bảo vệ dữ liệu với Prepared Statements (chống SQL Injection) và mã hóa mật khẩu bcrypt.",
          "Xây dựng hệ thống phân quyền 3 cấp (Quản trị viên, Giảng viên bộ môn, Sinh viên) với giao diện Bootstrap 5."
        ],
        challenges: [
          {
            title: "Xử lý tính toán điểm phức tạp theo tín chỉ",
            solution: "Viết các Stored Procedures và hàm tính điểm trung bình tích lũy (GPA) theo thang điểm 10 và quy đổi sang thang 4 theo quy chế tín chỉ của Bộ GD&ĐT."
          },
          {
            title: "Đảm bảo tính nhất quán dữ liệu khi giảng viên nhập điểm hàng loạt",
            solution: "Áp dụng Database Transactions đảm bảo tất cả bảng điểm được cập nhật thành công hoặc rollback hoàn toàn nếu xảy ra lỗi mạng."
          }
        ],
        results: [
          "Loại bỏ 100% lỗi trùng lặp dữ liệu điểm số nhờ thiết kế 3NF.",
          "Hỗ trợ đồng thời 50+ tài khoản người dùng thao tác tra cứu mà không suy giảm tốc độ phản hồi trang web."
        ],
        sourceNote: "Dự án đồ án môn học (Private Academic Repository)."
      }
    },
    {
      id: "stage-3d-simulation",
      name: "3D Stage Graphics Simulation",
      category: "graphics",
      categoryLabel: "3D & Graphics",
      period: "03/2026 – 04/2026",
      role: "C++ / Graphics Developer",
      tags: ["C++", "OpenGL", "GLUT", "3D Graphics"],
      summary: "Ứng dụng mô phỏng sân khấu 3D với hệ thống ánh sáng, đèn xoay spotlight và chuyển động trong không gian tương tác bằng chuột/bàn phím.",
      featured: true,
      highlights: [
        "Áp dụng ma trận biến đổi không gian 3D (Model, View, Projection).",
        "Mô hình ánh sáng Phong Lighting Model (Ambient, Diffuse, Specular).",
        "Render đồ họa thời gian thực (Real-time rendering) ở 60 FPS.",
        "Hệ thống camera góc nhìn tự do (Free-look Camera) và đèn chiếu xoay sinh động."
      ],
      details: {
        overview: "Dự án đồ họa máy tính mô phỏng một sân khấu biểu diễn không gian 3 chiều hoàn chỉnh. Ứng dụng khai thác sức mạnh của OpenGL và C++ để tạo ra các hiệu ứng đổ bóng, chiếu sáng đa nguồn sáng, phản xạ vật liệu và điều khiển góc nhìn tương tác thực tế.",
        responsibilities: [
          "Xây dựng pipeline đồ họa, quản lý vòng lặp render (render loop) ở tần số 60 FPS bằng C++ và thư viện GLUT/FreeGLUT.",
          "Tính toán ma trận biến đổi tọa độ hình học (Translation, Rotation, Scaling) để dựng mô hình sân khấu, dàn khung truss và loa biểu diễn.",
          "Hiện thực mô hình chiếu sáng Phong Lighting: tính toán thành phần môi trường (Ambient), tán xạ (Diffuse), phản xạ gương (Specular) cho các bề mặt vật liệu.",
          "Lập trình camera điều hướng tự do theo trục không gian XYZ với phím WASD và chuột."
        ],
        challenges: [
          {
            title: "Mô phỏng chùm sáng hình nón của đèn sân khấu (Spotlight Cutoff)",
            solution: "Sử dụng phép tích vô hướng (Dot Product) giữa vector hướng sáng và vector pháp tuyến để tính góc quét cutoff và độ suy giảm ánh sáng theo khoảng cách."
          },
          {
            title: "Tối ưu hóa hiệu năng render",
            solution: "Tận dụng Display Lists và cấu trúc dữ liệu đỉnh tối ưu để giữ cho tỷ lệ khung hình luôn đạt ngưỡng 60 FPS ổn định."
          }
        ],
        results: [
          "Mô phỏng chân thực hệ thống ánh sáng sân khấu với 4 đèn chiếu chuyển động nhịp nhàng.",
          "Độ trễ phản hồi tương tác camera dưới 16ms, đem lại trải nghiệm mượt mà trực quan."
        ],
        sourceNote: "Dự án học phần Đồ họa máy tính (Academic Graphics Project)."
      }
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
      desc: "Quy hoạch cấu trúc hệ thống, chuẩn hóa schema cơ sở dữ liệu (3NF), xác định luồng dữ liệu (DFD) và phân định rõ ràng ranh giới trách nhiệm từng module."
    },
    {
      step: "03",
      title: "Build",
      subtitle: "Hiện thực hóa chuẩn mực",
      desc: "Lập trình bằng công nghệ phù hợp (Python, C++, PHP, JS), áp dụng nguyên tắc OOP, viết code sạch, dễ bảo trì và có cấu trúc rõ ràng."
    },
    {
      step: "04",
      title: "Improve",
      subtitle: "Kiểm thử & Tối ưu",
      desc: "Đo đạc thời gian thực thi, tối ưu hóa câu truy vấn cơ sở dữ liệu, tách luồng chạy ngầm chống giật lag và liên tục hoàn thiện trải nghiệm."
    }
  ],

  // Cấu hình danh sách nhạc nền dự án (Dễ dàng thay đổi hoặc thêm bài hát mới)
  // Bạn có thể thêm bất kỳ bài hát nào bằng cách thả file .mp3 vào thư mục và thêm 1 object vào mảng playlist bên dưới:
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

