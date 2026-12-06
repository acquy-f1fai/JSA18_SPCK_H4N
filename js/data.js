const worknestJobs = [
    {
        id: "job-01",
        title: "Junior UI Designer",
        companyId: "company-01",
        category: "design",
        location: "Đà Nẵng",
        locationKey: "danang",
        type: "Full-time",
        typeKey: "fulltime",
        salary: "10–15 triệu",
        salaryNumber: 10,
        logo: "P",
        color: "lavender",
        featured: true,
        description: "Cùng nhóm thiết kế tạo ra những trải nghiệm số rõ ràng, thân thiện và có cá tính riêng.",
        duties: [
            "Thiết kế giao diện cho website và sản phẩm số.",
            "Chuẩn bị wireframe, prototype và tài liệu thiết kế.",
            "Phối hợp với nhóm sản phẩm để hoàn thiện trải nghiệm."
        ],
        requirements: [
            "Có kiến thức cơ bản về bố cục và màu sắc.",
            "Biết sử dụng Figma hoặc công cụ tương đương.",
            "Có tinh thần học hỏi và tiếp nhận góp ý."
        ],
        benefits: [
            "Được hướng dẫn bởi đội ngũ thiết kế.",
            "Lịch làm việc linh hoạt theo thỏa thuận.",
            "Có cơ hội tham gia dự án thực tế."
        ]
    },
    {
        id: "job-02",
        title: "Frontend Developer",
        companyId: "company-02",
        category: "technology",
        location: "TP. Hồ Chí Minh",
        locationKey: "hcm",
        type: "Hybrid",
        typeKey: "hybrid",
        salary: "18–25 triệu",
        salaryNumber: 18,
        logo: "N",
        color: "blue",
        featured: true,
        description: "Xây dựng những giao diện web nhanh, dễ tiếp cận và mang lại trải nghiệm tốt cho người dùng.",
        duties: [
            "Phát triển giao diện bằng HTML, CSS và JavaScript.",
            "Phối hợp với designer để chuyển thiết kế thành sản phẩm.",
            "Kiểm tra giao diện trên nhiều kích thước màn hình."
        ],
        requirements: [
            "Nắm kiến thức HTML, CSS và JavaScript.",
            "Biết cách sử dụng Git cơ bản.",
            "Có tư duy giải quyết vấn đề."
        ],
        benefits: [
            "Môi trường làm việc thân thiện.",
            "Được tham gia review và chia sẻ kiến thức.",
            "Có ngân sách học tập theo chính sách công ty."
        ]
    },
    {
        id: "job-03",
        title: "Content Creator",
        companyId: "company-03",
        category: "creative",
        location: "Hà Nội",
        locationKey: "hanoi",
        type: "Part-time",
        typeKey: "parttime",
        salary: "7–11 triệu",
        salaryNumber: 7,
        logo: "M",
        color: "pink",
        featured: true,
        description: "Kể những câu chuyện thú vị qua nội dung ngắn, hình ảnh và video cho các nền tảng số.",
        duties: [
            "Lên ý tưởng cho bài đăng và video ngắn.",
            "Viết nội dung phù hợp với từng kênh truyền thông.",
            "Theo dõi xu hướng và đề xuất ý tưởng mới."
        ],
        requirements: [
            "Yêu thích viết và kể chuyện.",
            "Có khả năng trình bày ý tưởng rõ ràng.",
            "Biết chỉnh sửa hình ảnh hoặc video là lợi thế."
        ],
        benefits: [
            "Lịch làm việc bán thời gian.",
            "Được thử nghiệm ý tưởng sáng tạo.",
            "Có cơ hội xây dựng portfolio."
        ]
    },
    {
        id: "job-04",
        title: "Data Analyst Intern",
        companyId: "company-04",
        category: "technology",
        location: "Làm việc từ xa",
        locationKey: "remote",
        type: "Internship",
        typeKey: "intern",
        salary: "5–8 triệu",
        salaryNumber: 5,
        logo: "O",
        color: "green",
        featured: true,
        description: "Hỗ trợ nhóm dữ liệu sắp xếp thông tin và biến các con số thành những gợi ý hữu ích.",
        duties: [
            "Làm sạch và sắp xếp dữ liệu.",
            "Hỗ trợ tạo báo cáo định kỳ.",
            "Tìm hiểu các chỉ số kinh doanh cơ bản."
        ],
        requirements: [
            "Có tư duy logic và cẩn thận.",
            "Biết Excel hoặc Google Sheets.",
            "Có kiến thức SQL cơ bản là lợi thế."
        ],
        benefits: [
            "Được hướng dẫn trong quá trình thực tập.",
            "Có thể làm việc từ xa.",
            "Có xác nhận thực tập sau khi hoàn thành."
        ]
    },
    {
        id: "job-05",
        title: "Marketing Assistant",
        companyId: "company-03",
        category: "business",
        location: "Đà Nẵng",
        locationKey: "danang",
        type: "Full-time",
        typeKey: "fulltime",
        salary: "9–13 triệu",
        salaryNumber: 9,
        logo: "M",
        color: "pink",
        featured: false,
        description: "Hỗ trợ lập kế hoạch nội dung và theo dõi các hoạt động truyền thông của thương hiệu.",
        duties: [
            "Hỗ trợ lên kế hoạch truyền thông.",
            "Chuẩn bị nội dung cho các kênh số.",
            "Tổng hợp kết quả chiến dịch."
        ],
        requirements: [
            "Giao tiếp và phối hợp nhóm tốt.",
            "Có khả năng viết cơ bản.",
            "Chủ động và có trách nhiệm."
        ],
        benefits: [
            "Được đào tạo về quy trình marketing.",
            "Môi trường làm việc cởi mở.",
            "Có cơ hội phát triển chuyên môn."
        ]
    },
    {
        id: "job-06",
        title: "People & Culture Assistant",
        companyId: "company-05",
        category: "people",
        location: "TP. Hồ Chí Minh",
        locationKey: "hcm",
        type: "Full-time",
        typeKey: "fulltime",
        salary: "11–16 triệu",
        salaryNumber: 11,
        logo: "K",
        color: "yellow",
        featured: false,
        description: "Hỗ trợ xây dựng môi trường làm việc tích cực và trải nghiệm tốt cho nhân viên.",
        duties: [
            "Hỗ trợ hoạt động nội bộ và sự kiện.",
            "Sắp xếp tài liệu và lịch phỏng vấn.",
            "Phối hợp truyền thông nội bộ."
        ],
        requirements: [
            "Giao tiếp tốt và cẩn thận.",
            "Yêu thích làm việc với con người.",
            "Có tinh thần trách nhiệm."
        ],
        benefits: [
            "Môi trường làm việc thân thiện.",
            "Có hoạt động học tập nội bộ.",
            "Chính sách phúc lợi theo quy định công ty."
        ]
    }
];

const worknestCompanies = [
    {
        id: "company-01",
        name: "Petal Studio",
        category: "Thiết kế & sáng tạo",
        location: "Đà Nẵng",
        jobs: 4,
        color: "lavender",
        mark: "P",
        description: "Một studio sáng tạo yêu những ý tưởng có ích, hình ảnh có cảm xúc và trải nghiệm thân thiện.",
        culture: "Tôn trọng sự tò mò, làm việc cùng nhau và dành không gian để thử nghiệm những hướng đi mới."
    },
    {
        id: "company-02",
        name: "Northstar Digital",
        category: "Công nghệ",
        location: "TP. Hồ Chí Minh",
        jobs: 6,
        color: "blue",
        mark: "N",
        description: "Đội ngũ sản phẩm số tập trung xây dựng những công cụ hữu ích và dễ tiếp cận.",
        culture: "Ưu tiên tinh thần chia sẻ, phản hồi thẳng thắn và cải tiến từng bước."
    },
    {
        id: "company-03",
        name: "Mellow Days",
        category: "Truyền thông",
        location: "Hà Nội",
        jobs: 3,
        color: "pink",
        mark: "M",
        description: "Thương hiệu nội dung yêu cách kể chuyện gần gũi và những ý tưởng tích cực.",
        culture: "Khuyến khích thử nghiệm, làm việc linh hoạt và tôn trọng góc nhìn khác nhau."
    },
    {
        id: "company-04",
        name: "Orbit & Co.",
        category: "Dữ liệu & phân tích",
        location: "Remote",
        jobs: 2,
        color: "green",
        mark: "O",
        description: "Nhóm phân tích dữ liệu giúp tổ chức hiểu rõ hơn những câu chuyện đằng sau con số.",
        culture: "Làm việc có hệ thống, học hỏi liên tục và giao tiếp rõ ràng."
    },
    {
        id: "company-05",
        name: "Kindred House",
        category: "Nhân sự & giáo dục",
        location: "TP. Hồ Chí Minh",
        jobs: 5,
        color: "yellow",
        mark: "K",
        description: "Một môi trường chú trọng trải nghiệm con người, học tập và phát triển bền vững.",
        culture: "Lắng nghe, tôn trọng và tạo điều kiện để mỗi thành viên phát triển."
    }
];

const worknestArticles = [
    {
        id: "article-01",
        title: "Một chiếc CV rõ ràng bắt đầu từ đâu?",
        category: "CV & hồ sơ",
        readTime: "5 phút đọc",
        date: "06.12.2026",
        number: "01",
        description: "Những điều nên ưu tiên để CV dễ đọc, đúng trọng tâm và thể hiện được thế mạnh của bạn.",
        body: [
            "Một chiếc CV tốt không cần kể mọi điều bạn từng làm. Nó cần giúp người đọc nhanh chóng hiểu bạn có thể đóng góp điều gì.",
            "Hãy bắt đầu bằng thông tin liên hệ rõ ràng, một phần giới thiệu ngắn và những kỹ năng liên quan trực tiếp đến vị trí đang ứng tuyển.",
            "Khi mô tả trải nghiệm, ưu tiên hành động cụ thể và kết quả có thể giải thích được. Nếu bạn chưa có nhiều kinh nghiệm, dự án học tập, hoạt động câu lạc bộ hoặc sản phẩm cá nhân cũng có thể cho thấy cách bạn làm việc."
        ]
    },
    {
        id: "article-02",
        title: "Chuẩn bị cho buổi phỏng vấn đầu tiên",
        category: "Phỏng vấn",
        readTime: "4 phút đọc",
        date: "02.12.2026",
        number: "02",
        description: "Một vài bước nhỏ giúp bạn hiểu vị trí, sắp xếp câu chuyện và bước vào buổi gặp với tâm thế bình tĩnh.",
        body: [
            "Trước buổi phỏng vấn, hãy đọc kỹ mô tả công việc và tìm hiểu những thông tin cơ bản về công ty. Điều này giúp bạn đặt câu hỏi phù hợp hơn.",
            "Chuẩn bị một vài ví dụ thật về cách bạn học, giải quyết vấn đề hoặc phối hợp với người khác. Không cần học thuộc câu trả lời như một bài diễn văn.",
            "Cuối buổi, bạn có thể hỏi về kỳ vọng của vị trí, cách nhóm làm việc và các bước tiếp theo của quy trình tuyển dụng."
        ]
    },
    {
        id: "article-03",
        title: "Tìm hướng đi khi bạn có nhiều sở thích",
        category: "Định hướng",
        readTime: "6 phút đọc",
        date: "28.11.2026",
        number: "03",
        description: "Không nhất thiết phải chọn một câu trả lời cho cả cuộc đời. Hãy bắt đầu bằng những thử nghiệm nhỏ.",
        body: [
            "Có nhiều sở thích không có nghĩa là bạn thiếu định hướng. Đôi khi bạn chỉ cần thêm trải nghiệm để hiểu điều gì phù hợp với mình.",
            "Hãy chọn một dự án nhỏ, một khóa học ngắn hoặc một hoạt động thực tế để kiểm tra mức độ hứng thú. Ghi lại điều bạn thích và điều khiến bạn thấy khó khăn.",
            "Sau một vài lần thử, bạn có thể nhìn ra những kỹ năng và chủ đề lặp lại. Đó là dữ liệu hữu ích để đưa ra lựa chọn tiếp theo."
        ]
    }
];

const worknestCategories = [
    { id: "technology", name: "Công nghệ", sub: "Build something useful", icon: "✳", color: "blue" },
    { id: "design", name: "Thiết kế", sub: "Make ideas visible", icon: "✿", color: "pink" },
    { id: "creative", name: "Sáng tạo", sub: "Tell a good story", icon: "☼", color: "yellow" },
    { id: "business", name: "Kinh doanh", sub: "Make things happen", icon: "↗", color: "green" },
    { id: "people", name: "Con người", sub: "Grow together", icon: "♡", color: "lavender" }
];
