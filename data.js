// Complete bilingual portfolio dataset (Vietnamese & English)
// Preserves all original content, 33 polaroid visuals & 8 document download links.

const DOUBAO_BASE = 'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/';

window.PORTFOLIO_DATA = {
  links: {
    portfolioPdf: DOUBAO_BASE + 'BwR6bSHxHoJWL8xpbDflhxVQgBK'
  },

  ui: {
    vi: {
      pageTitle: 'Đào Duy Anh · Sổ tay Portfolio Vintage · CNTT & AI',
      brandSub: 'SỔ TAY KỸ NĂNG SỐ · 2026',
      nav: {
        about: 'Giới thiệu',
        projects: 'Dự án',
        summary: 'Tổng kết',
        contact: 'Liên hệ'
      },
      envelope: {
        airmail: 'THƯ BẢO ĐẢM · PAR AVION',
        toLabel: 'Gửi tới:',
        toName: 'Người đọc & Thầy Cô',
        fromLabel: 'Người gửi:',
        fromName: 'Đào Duy Anh · HUS-VNU · K71',
        stampTop: 'HÀ NỘI',
        stampBot: '2026',
        hint: 'Chạm vào dấu sáp đỏ để mở phong thư',
        skip: 'Bỏ qua hiệu ứng'
      },
      replaySeal: 'Mở lại phong thư',
      hero: {
        ticketTop: 'VÉ THAM QUAN · 2025–2026',
        ticketMain: 'HUS · VNU · K71',
        ticketBot: 'SỐ 26000701',
        subtitle: 'sổ tay kỹ năng số · một trang portfolio nhỏ xinh',
        course: 'Portfolio học phần: Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo',
        chips: [
          'Kỹ thuật Điện tử và Tin học · khóa K71, ĐH Khoa học Tự nhiên – ĐHQG Hà Nội (HUS-VNU)',
          'MSSV: 26000701',
          'Năm học 2025 – 2026'
        ],
        ctaPrimary: 'Xem 6 bài tập đã làm',
        ctaSecondary: 'Đọc / Tải Portfolio PDF',
        stat1Label: 'Bài tập',
        stat2Label: 'Kỹ năng số',
        compassHint: 'Di chuột để xoay la bàn · Giờ Hà Nội (ICT)',
        clockLabel: 'HÀ NỘI · ICT'
      },
      marquee: [
        'Kỹ năng số',
        'Digital Skills',
        'Portfolio 2026',
        'Hà Nội · Việt Nam',
        'Nhập môn CNTT & AI',
        'Sổ tay lưu trữ'
      ],
      chapter1: {
        eyebrow: 'Chương I',
        title: 'Giới thiệu bản thân',
        subtitle: 'về một người thích mạch điện và những con số',
        postcardCap: 'Ký ức giảng đường · HUS-VNU, Hà Nội',
        cards: [
          {
            icon: 'circuit',
            title: 'Sở thích & thế mạnh',
            items: [
              'Thích tìm hiểu cách các thiết bị quanh mình hoạt động; hứng thú với mạch điện tử, vi điều khiển và IoT, nơi phần cứng và phần mềm chạy cùng nhau.',
              'Thế mạnh là Toán và Vật lí: Toán giúp chia bài toán thành bước và kiểm tra kết quả; Vật lí giúp hình dung dòng điện, điện áp trong mạch trước khi tính.',
              'Mong muốn thực hành thêm bằng các mạch đơn giản trên Arduino và ESP32.'
            ]
          },
          {
            icon: 'quill',
            title: 'Mục tiêu học tập (ngắn hạn)',
            items: [
              'Nắm chắc Toán, Vật lí đại cương và làm quen các môn cơ sở ngành: IoT, công nghệ số, robotic.',
              'Tự lắp và lập trình được vài mạch nhỏ trên Arduino.',
              'Luyện IELTS để đọc tài liệu chuyên ngành tiếng Anh dễ hơn.'
            ]
          },
          {
            icon: 'compass',
            title: 'Định hướng nghề nghiệp (dài hạn)',
            items: [
              'Trở thành kỹ sư hệ thống nhúng và IoT, làm thiết bị đo và điều khiển dùng được trong thực tế, ví dụ cho lưới điện thông minh.',
              'Đi thực tập từ năm ba để biết công việc thật cần kỹ năng gì và mình còn thiếu gì.'
            ]
          },
          {
            icon: 'folder',
            title: 'Mục tiêu của Portfolio này',
            items: [
              'Tập hợp sáu bài tập đã làm trong học phần, thể hiện các kỹ năng số đã học được.',
              'Có một nơi gọn gàng để xem lại sản phẩm cá nhân và dễ dàng chia sẻ khi cần.'
            ]
          }
        ],
        quote: '“Giữ lại từng bài nhỏ để nhìn thấy mình đã tiến xa tới đâu.”',
        quoteMeta: '— Ghi chú bên lề sổ · 2026'
      },
      chapter2: {
        eyebrow: 'Chương II',
        title: 'Dự án · Sáu bài tập đã hoàn thành',
        subtitle: 'những trang thực hành đã gấp lại trong sổ',
        chipPrefix: 'B',
        progress: '06 / 06 · hoàn thành',
        expandAll: 'Mở tất cả',
        collapseAll: 'Thu gọn',
        jumpHint: 'Chọn B1–B6 để lật nhanh đến bài tập',
        collapsedHint: 'Bấm thẻ để mở mục tiêu · quá trình · sản phẩm',
        stampTop: 'XONG',
        stampBot: 'HOÀN THÀNH',
        goalLabel: 'MỤC TIÊU BÀI TẬP',
        processLabel: 'QUÁ TRÌNH THỰC HIỆN',
        galleryLabel: 'HÌNH ẢNH SẢN PHẨM',
        galleryHint: 'Chạm ảnh để soi kính lúp',
        productsLabel: 'SẢN PHẨM CUỐI',
        downloadHint: 'Nhấn để đọc trực tiếp · có nút tải tệp',
        retryImg: 'Tải lại ảnh',
        imgFallbackSub: 'Tư liệu lưu trữ trực tuyến · Chạm để thử tải lại',
        scoreTitle: 'Bảng chấm điểm 3 phiên bản prompt',
        scoreBadges: ['Nội dung', 'Cấu trúc', 'Hữu ích'],
        scoreHeaders: ['Tác vụ', 'Cơ bản', 'Cải tiến', 'Nâng cao'],
        scoreNote: 'Điểm theo bộ tiêu chí: Nội dung – Cấu trúc – Hữu ích (thang 1–5).',
        scoreLegend: 'Điểm trung bình trực quan',
        principlesTitle: 'Bảy nguyên tắc cá nhân (chạm để đóng dấu cam kết)',
        principlesDone: 'đã xem & cam kết',
        openingMsg: 'Đang lật trang sổ tay dự án…'
      },
      chapter3: {
        eyebrow: 'Chương III',
        title: 'Tổng kết quá trình làm Portfolio',
        subtitle: 'nhìn lại chặng đường đã đi',
        expTitle: 'Trải nghiệm & cảm nhận',
        expItems: [
          'Thích nhất là khi xếp sáu bài cạnh nhau: bài đầu chỉ là tạo thư mục, đổi tên tệp; đến các bài sau đã viết prompt, làm infographic và họp nhóm trực tuyến. Làm từng bài nên không nhận ra mình đã đi được xa.',
          'Bất ngờ: AI làm phần nháp rất nhanh, còn phần kiểm tra và sửa lại mới tốn thời gian.'
        ],
        timelineTitle: 'Hành trình 6 dấu mốc kỹ năng',
        timelineSteps: [
          { code: 'B1', label: 'Quản lý tệp & Windows Explorer' },
          { code: 'B2', label: 'Tìm kiếm & đánh giá học thuật' },
          { code: 'B3', label: 'Tư duy Prompt & AI' },
          { code: 'B4', label: 'Hợp tác trực tuyến · Trello & Docs' },
          { code: 'B5', label: 'Infographic & sáng tạo số' },
          { code: 'B6', label: 'An toàn & liêm chính AI' }
        ],
        skillsTitle: 'Kiến thức & kỹ năng quan trọng nhất',
        skills: [
          'Sắp xếp thư mục, tệp tin rõ ràng; phân biệt xóa vào Thùng rác với xóa hẳn để không xóa nhầm tài liệu quan trọng.',
          'Đánh giá một nguồn trước khi trích dẫn: xem ai viết, đăng ở đâu, năm nào, mở link kiểm chứng thay vì dùng bài đầu tiên tìm thấy.',
          'Viết prompt có đối tượng, yêu cầu đầu ra và các bước cụ thể; khi trả lời chưa đúng thì bổ sung ràng buộc thay vì hỏi lại y nguyên.',
          'Làm việc nhóm bằng Trello, Google Docs và Drive; vai trò thư ký giúp ghi ý chính, tổng hợp ý kiến và theo dõi phần việc từng người.',
          'Thiết kế nội dung số: chọn lọc chữ, giữ hình cùng phong cách và căn bố cục để người xem dễ đọc.',
          'Dùng AI có trách nhiệm: tự kiểm chứng và khai báo rõ phần nào do AI hỗ trợ; nội dung nộp vẫn là trách nhiệm của mình.'
        ],
        proudTitle: 'Điểm tự hào nhất',
        proudText: 'Hoàn thành đầy đủ cả sáu bài tập. Mỗi bài thêm một mảng kiến thức: quản lý tệp tin, tìm tài liệu, viết prompt, làm việc nhóm, thiết kế infographic và dùng AI đúng cách. Nhiều thứ trước đây chỉ nghe tên, giờ đã tự tay làm được và tự tin hơn trên môi trường số.',
        challengesTitle: 'Thách thức & cách khắc phục',
        challenges: [
          {
            prob: 'Lần đầu làm portfolio, bỡ ngỡ, chưa biết đưa gì vào.',
            fix: 'Chia thành từng phần (mục tiêu – quá trình – sản phẩm) và làm lần lượt từng bài.'
          },
          {
            prob: 'Nhiều công cụ mới dùng lần đầu, thao tác chậm và hay nhầm.',
            fix: 'Vừa làm vừa tìm hiểu, chỗ chưa rõ thì thử lại hoặc hỏi bạn bè.'
          },
          {
            prob: 'Sắp xếp thời gian giữa bài tập này và các môn khác.',
            fix: 'Chia nhỏ công việc để tránh dồn vào sát hạn nộp.'
          }
        ]
      },
      chapter4: {
        eyebrow: 'Liên hệ',
        title: 'Thông tin liên hệ',
        subtitle: 'rất vui nếu bạn để lại một lời nhắn',
        ribbon: 'K71 · Năm học 2025 – 2026',
        cards: [
          { label: 'Điện thoại · Zalo', value: '0865 942 728', href: 'tel:0865942728', copy: '0865942728' },
          { label: 'Email', value: 'anhdd2008@gmail.com', href: 'mailto:anhdd2008@gmail.com', copy: 'anhdd2008@gmail.com' },
          { label: 'Địa phương học tập', value: 'Trường ĐH KHTN – ĐHQG Hà Nội', href: '#gioi-thieu', copy: null }
        ],
        copyBtn: 'Sao chép',
        copiedMsg: 'Đã đóng dấu sao chép!',
        postcardTitle: 'Gửi một tấm bưu thiếp lưu bút',
        postcardSub: 'Chọn tem bưu chính, viết lời nhắn ngắn và đóng dấu lên bảng lưu trữ',
        namePlaceholder: 'Tên của bạn (ví dụ: Minh Khôi)',
        msgPlaceholder: 'Lời nhắn, góp ý hoặc lời chào gửi tới Duy Anh…',
        stampPickLabel: 'Chọn tem:',
        stamps: [
          { id: 'flower', label: 'Hoa nhài' },
          { id: 'compass', label: 'La bàn' },
          { id: 'butterfly', label: 'Cánh bướm' },
          { id: 'moon', label: 'Mặt trăng' }
        ],
        sendBtn: 'Đóng dấu & Gửi bưu thiếp',
        mailtoBtn: 'Mở Email gửi trực tiếp',
        boardTitle: 'Bảng bưu thiếp đã nhận',
        emptyBoard: 'Chưa có lời nhắn nào — hãy trở thành người đầu tiên gửi bưu thiếp!',
        defaultNotes: [
          {
            id: 'welcome-note',
            name: 'Góc sổ tay · ĐA',
            message: 'Cảm ơn bạn đã ghé thăm cuốn sổ tay nhỏ này. Mong nhận được thật nhiều góp ý chân thành để hoàn thiện hơn mỗi ngày!',
            stamp: 'flower',
            date: '2026'
          }
        ]
      },
      footer: {
        left: '— Đào Duy Anh · MSSV 26000701 —',
        right: 'Portfolio học phần Nhập môn Công nghệ số & Ứng dụng Trí tuệ nhân tạo · Phong cách vintage cổ điển'
      },
      cassette: {
        title: 'Băng Cát-xét Vintage',
        subOn: 'Đang phát · Tạp âm giấy & hộp nhạc',
        subOff: 'Nhạc nền êm dịu · Đã tắt',
        play: 'Phát',
        pause: 'Tạm dừng',
        sfxOn: 'SFX: Bật',
        sfxOff: 'SFX: Tắt'
      },
      lightbox: {
        zoomIn: 'Phóng to',
        zoomOut: 'Thu nhỏ',
        openRaw: 'Mở ảnh gốc',
        close: 'Đóng'
      },
      pdfReader: {
        zoomIn: 'Phóng to',
        zoomOut: 'Thu nhỏ',
        openTab: 'Mở tab mới',
        download: 'Tải PDF',
        downloadDocx: 'Tải DOCX',
        pageLabel: 'Trang',
        loading: 'Đang mở tài liệu PDF để đọc trực tiếp…',
        loadingDocx: 'Đang mở tài liệu Word (DOCX) để đọc trực tiếp…',
        error: 'Không thể tải bản xem trước. Vui lòng nhấn "Mở tab mới" hoặc "Tải PDF".',
        errorDocx: 'Không thể hiển thị bản xem trước DOCX. Vui lòng nhấn "Mở tab mới" hoặc "Tải DOCX".',
        hint: 'Cuộn để đọc trực tiếp · Có thể mở tab mới hoặc tải PDF về máy',
        hintDocx: 'Cuộn để đọc trực tiếp tài liệu Word · Có thể phóng to, mở tab mới hoặc tải DOCX',
        hintIframe: 'Cuộn để đọc trực tiếp · Có thể phóng to, mở tab mới hoặc tải PDF về máy'
      }
    },

    en: {
      pageTitle: 'Dao Duy Anh · Vintage Digital Portfolio · Tech & AI',
      brandSub: 'DIGITAL SKILLS JOURNAL · 2026',
      nav: {
        about: 'About',
        projects: 'Projects',
        summary: 'Summary',
        contact: 'Contact'
      },
      envelope: {
        airmail: 'REGISTERED MAIL · PAR AVION',
        toLabel: 'Delivered to:',
        toName: 'Readers & Lecturers',
        fromLabel: 'From:',
        fromName: 'Dao Duy Anh · HUS-VNU · K71',
        stampTop: 'HANOI',
        stampBot: '2026',
        hint: 'Click the crimson wax seal to break it open',
        skip: 'Skip intro'
      },
      replaySeal: 'Replay envelope',
      hero: {
        ticketTop: 'ADMIT ONE · 2025–2026',
        ticketMain: 'HUS · VNU · K71',
        ticketBot: 'NO. 26000701',
        subtitle: 'a little digital-skills journal',
        course: 'Course Portfolio: Introduction to Digital Technology & AI Applications',
        chips: [
          'Electronics & Information Engineering · Cohort K71, VNU University of Science (HUS-VNU)',
          'Student ID: 26000701',
          '2025 – 2026 academic year'
        ],
        ctaPrimary: 'View the 6 assignments',
        ctaSecondary: 'Read / Download Portfolio PDF',
        stat1Label: 'Projects',
        stat2Label: 'Digital skills',
        compassHint: 'Move cursor to guide compass · Hanoi Time (ICT)',
        clockLabel: 'HANOI · ICT'
      },
      marquee: [
        'Digital Skills',
        'Embedded & IoT',
        'Portfolio 2026',
        'Hanoi · Vietnam',
        'Intro to Tech & AI',
        'Archival Journal'
      ],
      chapter1: {
        eyebrow: 'Chapter I',
        title: 'About Me',
        subtitle: 'about a student who loves circuits & numbers',
        postcardCap: 'Campus memory · HUS-VNU, Hanoi',
        cards: [
          {
            icon: 'circuit',
            title: 'Interests & strengths',
            items: [
              'Curious about how everyday devices work; keen on electronic circuits, microcontrollers and IoT, where hardware and software run together.',
              'Strongest in Maths and Physics: Maths breaks problems into steps; Physics helps visualise current and voltage before calculating.',
              'Wants hands-on practice with simple Arduino and ESP32 circuits.'
            ]
          },
          {
            icon: 'quill',
            title: 'Short-term study goals',
            items: [
              'Master general Maths and Physics; get familiar with foundation courses: IoT, digital technology, robotics.',
              'Build and program a few small Arduino circuits on my own.',
              'Prepare for IELTS so English technical reading becomes easier.'
            ]
          },
          {
            icon: 'compass',
            title: 'Long-term career direction',
            items: [
              'Become an embedded-systems & IoT engineer building practical measurement and control devices, e.g. for smart grids.',
              'Take an internship from third year to learn what real jobs require and where I need to improve.'
            ]
          },
          {
            icon: 'folder',
            title: 'Purpose of this portfolio',
            items: [
              'Collect the six assignments completed in the course and showcase the digital skills gained.',
              'Keep a tidy place to review personal products and share them easily.'
            ]
          }
        ],
        quote: '“Keep every small assignment to see how far you have come.”',
        quoteMeta: '— Margin note · 2026'
      },
      chapter2: {
        eyebrow: 'Chapter II',
        title: 'Projects · Six completed assignments',
        subtitle: 'pages folded into this journal',
        chipPrefix: 'A',
        progress: '06 / 06 · done',
        expandAll: 'Expand all',
        collapseAll: 'Collapse all',
        jumpHint: 'Pick A1–A6 to jump straight to an assignment',
        collapsedHint: 'Click the card to open goal · process · products',
        stampTop: 'DONE',
        stampBot: 'COMPLETED',
        goalLabel: 'ASSIGNMENT GOAL',
        processLabel: 'PROCESS',
        galleryLabel: 'PRODUCT VISUALS',
        galleryHint: 'Click any photo for loupe view',
        productsLabel: 'FINAL PRODUCTS',
        downloadHint: 'Click to read inline · download available',
        retryImg: 'Retry image',
        imgFallbackSub: 'Online archival media · Click to retry loading',
        scoreTitle: 'Scoring table · 3 prompt versions',
        scoreBadges: ['Content', 'Structure', 'Usefulness'],
        scoreHeaders: ['Task', 'Basic', 'Improved', 'Advanced'],
        scoreNote: 'Scores: Content – Structure – Usefulness (1–5 scale).',
        scoreLegend: 'Visual average score',
        principlesTitle: 'Seven personal principles (click to stamp pledge)',
        principlesDone: 'reviewed & pledged',
        openingMsg: 'Opening the project journal…'
      },
      chapter3: {
        eyebrow: 'Chapter III',
        title: 'Reflections on Building This Portfolio',
        subtitle: 'looking back at the journey',
        expTitle: 'Experience & feelings',
        expItems: [
          'The best moment was putting the six assignments side by side: the first was only creating folders and renaming files; later I wrote prompts, made infographics and held online group meetings. Doing them one by one hid how far I had come.',
          'Surprise: AI drafts very quickly, but checking and revising takes the real time.'
        ],
        timelineTitle: 'Six-milestone skill journey',
        timelineSteps: [
          { code: 'A1', label: 'File management & Explorer' },
          { code: 'A2', label: 'Academic search & evaluation' },
          { code: 'A3', label: 'Prompt writing & AI' },
          { code: 'A4', label: 'Online teamwork · Trello & Docs' },
          { code: 'A5', label: 'Infographic & digital design' },
          { code: 'A6', label: 'Safety & academic integrity' }
        ],
        skillsTitle: 'Key knowledge & skills gained',
        skills: [
          'Organise folders and files clearly; tell Recycle Bin deletion apart from permanent deletion to avoid losing important files.',
          'Evaluate a source before citing it: author, publisher, year; open the link and verify instead of trusting the first result.',
          'Write prompts with audience, output format and concrete steps; refine constraints instead of repeating the same question.',
          'Collaborate with Trello, Google Docs and Drive; the secretary role trained note-taking, synthesising opinions and tracking tasks.',
          'Design digital content: concise wording, consistent visuals, balanced layout for easy reading.',
          'Use AI responsibly: self-verify and disclose AI-assisted parts; submitted content remains my own responsibility.'
        ],
        proudTitle: 'What I am most proud of',
        proudText: 'Finishing all six assignments. Each one added a new area: file management, information search, prompt writing, teamwork, infographic design and responsible AI use. Things I once only knew by name I have now done myself, and I feel more confident online.',
        challengesTitle: 'Challenges & how I overcame them',
        challenges: [
          {
            prob: 'First-ever portfolio, unsure what to include.',
            fix: 'Split it into sections (goal – process – product) and completed each assignment in turn.'
          },
          {
            prob: 'Many tools were new; operations were slow and error-prone.',
            fix: 'Learned by doing; retried or asked friends whenever something was unclear.'
          },
          {
            prob: 'Balancing deadlines with other subjects.',
            fix: 'Broke work into small tasks to avoid last-minute cramming.'
          }
        ]
      },
      chapter4: {
        eyebrow: 'Get in touch',
        title: 'Contact information',
        subtitle: 'feel free to leave a note',
        ribbon: 'K71 · Academic year 2025 – 2026',
        cards: [
          { label: 'Phone · Zalo', value: '0865 942 728', href: 'tel:0865942728', copy: '0865942728' },
          { label: 'Email', value: 'anhdd2008@gmail.com', href: 'mailto:anhdd2008@gmail.com', copy: 'anhdd2008@gmail.com' },
          { label: 'Study location', value: 'VNU University of Science, Hanoi', href: '#gioi-thieu', copy: null }
        ],
        copyBtn: 'Copy',
        copiedMsg: 'Stamped & copied!',
        postcardTitle: 'Leave a Vintage Postcard Note',
        postcardSub: 'Pick a postage stamp, pen a short message, and pin it onto the archival board',
        namePlaceholder: 'Your name (e.g. Alex)',
        msgPlaceholder: 'A kind note, feedback, or hello for Duy Anh…',
        stampPickLabel: 'Pick stamp:',
        stamps: [
          { id: 'flower', label: 'Jasmine' },
          { id: 'compass', label: 'Compass' },
          { id: 'butterfly', label: 'Butterfly' },
          { id: 'moon', label: 'Moon' }
        ],
        sendBtn: 'Stamp & Pin Postcard',
        mailtoBtn: 'Open in Email Client',
        boardTitle: 'Pinned Postcards',
        emptyBoard: 'No postcards pinned yet — be the first to leave a note!',
        defaultNotes: [
          {
            id: 'welcome-note',
            name: 'Notebook Margin · ĐA',
            message: 'Thank you for visiting this little vintage journal. Feedback and warm notes are always deeply appreciated!',
            stamp: 'flower',
            date: '2026'
          }
        ]
      },
      footer: {
        left: '— Dao Duy Anh · Student ID 26000701 —',
        right: 'Digital Technology & AI course portfolio · Vintage archival edition'
      },
      cassette: {
        title: 'Vintage Cassette',
        subOn: 'Playing · Soft paper crackle & music box',
        subOff: 'Cozy ambient sound · Paused',
        play: 'Play',
        pause: 'Pause',
        sfxOn: 'SFX: On',
        sfxOff: 'SFX: Off'
      },
      lightbox: {
        zoomIn: 'Zoom In',
        zoomOut: 'Reset Zoom',
        openRaw: 'Open Original',
        close: 'Close'
      },
      pdfReader: {
        zoomIn: 'Zoom In',
        zoomOut: 'Fit Width',
        openTab: 'Open Tab',
        download: 'Download PDF',
        downloadDocx: 'Download DOCX',
        pageLabel: 'Page',
        loading: 'Opening PDF document for inline reading…',
        loadingDocx: 'Opening Word (DOCX) document for inline reading…',
        error: 'Unable to render preview. Please click "Open Tab" or "Download PDF".',
        errorDocx: 'Unable to render DOCX preview. Please click "Open Tab" or "Download DOCX".',
        hint: 'Scroll to read inline · Open in a new tab or download the PDF anytime',
        hintDocx: 'Scroll to read the Word document inline · Zoom in, open in a new tab, or download DOCX',
        hintIframe: 'Scroll to read inline · Zoom in, open in a new tab, or download the PDF anytime'
      }
    }
  },

  projects: [
    {
      id: 1,
      accent: '#3d5a35',
      vi: {
        title: 'Máy tính và các thiết bị ngoại vi',
        sub: 'Bài tập 1 · Máy tính & thiết bị ngoại vi',
        goal: 'Thành thạo các thao tác quản lý thư mục và tệp tin trên Windows để lưu tài liệu học tập gọn gàng và không xóa nhầm.',
        steps: [
          'Dùng File Explorer tạo thư mục ThucHanh_Đào Duy Anh trên ổ F:, rồi lần lượt tạo, đổi tên, sao chép và di chuyển tệp vào thư mục con TaiLieu.',
          'Thử hai kiểu xóa: xóa thường (tệp vào Thùng rác) và Shift + Delete (xóa hẳn không qua Thùng rác).',
          'Khôi phục tệp GhiChuQuanTrong.txt từ Thùng rác; mỗi bước đều chụp màn hình lại làm bằng chứng.'
        ],
        tags: ['Windows File Explorer', 'Recycle Bin', 'Screenshot'],
        downloads: [
          { type: 'PDF', label: 'Bài 1 · Máy tính và thiết bị ngoại vi (PDF)', url: DOUBAO_BASE + 'GGEFbVmT8oyTIwx4tAflbdwigXc' }
        ]
      },
      en: {
        title: 'Computers and Peripheral Devices',
        sub: 'Assignment 1 · Computers & peripherals',
        goal: 'Master folder and file management on Windows so study files stay organised and nothing important is deleted by mistake.',
        steps: [
          'Used File Explorer to create ThucHanh_Dao Duy Anh on drive F:, then created, renamed, copied and moved files into the subfolder TaiLieu.',
          'Tried two deletion modes: normal delete (to Recycle Bin) and Shift + Delete (permanent removal bypassing the Bin).',
          'Restored GhiChuQuanTrong.txt from the Recycle Bin; every step was screenshot for evidence.'
        ],
        tags: ['Windows File Explorer', 'Recycle Bin', 'Screenshot'],
        downloads: [
          { type: 'PDF', label: 'Assignment 1 · Computers & peripherals (PDF)', url: DOUBAO_BASE + 'GGEFbVmT8oyTIwx4tAflbdwigXc' }
        ]
      },
      images: [
        { url: DOUBAO_BASE + 'L2hIbgb12oX0xJxun1tlyfGGgOf', vi: 'Tạo tệp văn bản & đổi tên trong File Explorer', en: 'Creating and renaming a file in File Explorer' },
        { url: DOUBAO_BASE + 'QdF8bbDl9ow5QTxUIbRltoQOgEb', vi: 'Tạo thư mục con TaiLieu để phân loại tài liệu', en: 'Creating the TaiLieu subfolder' },
        { url: DOUBAO_BASE + 'Ce3mbYPPRoA4Pqx0O5jlSyuBgud', vi: 'Sao chép (Copy – Paste) tệp vào thư mục TaiLieu', en: 'Copy-pasting a file into TaiLieu' },
        { url: DOUBAO_BASE + 'R4NZbwShBoyRRGxGr2fllEaGg1t', vi: 'Di chuyển tệp bằng Cut – Paste', en: 'Moving a file with Cut – Paste' },
        { url: DOUBAO_BASE + 'RaAwbk496ocFYmxnEWUlgWWOgzL', vi: 'Hộp cảnh báo xóa vĩnh viễn (Shift + Delete)', en: 'Permanent-delete warning (Shift + Delete)' },
        { url: DOUBAO_BASE + 'GQZnbc9CMoU6vxxoE0qlwf0Ygsb', vi: 'Thùng rác và khôi phục tệp đã xóa', en: 'Recycle Bin and restoring a deleted file' }
      ]
    },

    {
      id: 2,
      accent: '#8a5d2e',
      vi: {
        title: 'Khai thác dữ liệu và thông tin học thuật',
        sub: 'Bài tập 2 · Khai thác dữ liệu và thông tin',
        goal: 'Biết cách tìm tài liệu học thuật cho một chủ đề và đánh giá nguồn nào đáng tin cậy trước khi trích dẫn.',
        steps: [
          'Chủ đề: ứng dụng AI và IoT trong quản lý, giám sát lưới điện thông minh (Smart Grid); giới hạn phạm vi 2019 – 2026.',
          'Đặt 5 tiêu chí đánh giá: tác giả, cơ quan xuất bản, phương pháp nghiên cứu, lượt trích dẫn, tính cập nhật.',
          'Lập bảng tổng hợp 10 nguồn tài liệu kèm ưu điểm, nhược điểm và độ tin cậy; danh mục tham khảo trình bày theo chuẩn Harvard.'
        ],
        tags: ['Tìm kiếm học thuật', 'Bảng đánh giá 5 tiêu chí', 'Chuẩn Harvard'],
        downloads: [
          { type: 'PDF', label: 'Bài 2 · Báo cáo tìm kiếm & đánh giá nguồn (PDF)', url: 'assets/files/Bai-2-Bao-cao-tim-kiem-danh-gia-nguon.pdf' }
        ]
      },
      en: {
        title: 'Finding and Evaluating Academic Information',
        sub: 'Assignment 2 · Data & information literacy',
        goal: 'Find academic sources on a topic and judge which ones are reliable before citing them.',
        steps: [
          'Topic: AI and IoT applications in smart-grid monitoring; scope limited to 2019 – 2026.',
          'Set five evaluation criteria: author, publisher, research method, citation count, currency.',
          'Built a comparison table of 10 sources with pros, cons and credibility ratings; references formatted in Harvard style.'
        ],
        tags: ['Academic search', '5-criteria rubric', 'Harvard referencing'],
        downloads: [
          { type: 'PDF', label: 'Assignment 2 · Source search & evaluation report (PDF)', url: 'assets/files/Bai-2-Bao-cao-tim-kiem-danh-gia-nguon.pdf' }
        ]
      },
      images: [
        { url: 'assets/bai2/page-1.jpg?v=hd', vi: 'Trang 1: Thông tin chung, phạm vi 2019–2026, 5 tiêu chí & Nguồn 1', en: 'Page 1: Overview, 2019–2026 scope, 5 criteria & Source 1' },
        { url: 'assets/bai2/page-2.jpg?v=hd', vi: 'Trang 2: Tổng hợp Nguồn 1–3 (IEEE, Elsevier & MDPI)', en: 'Page 2: Sources 1–3 (IEEE, Elsevier & MDPI)' },
        { url: 'assets/bai2/page-3.jpg?v=hd', vi: 'Trang 3: Tổng hợp Nguồn 3–5 (An ninh mạng, CNN & AI ngành điện)', en: 'Page 3: Sources 3–5 (Cybersecurity, CNN & AI in power)' },
        { url: 'assets/bai2/page-4.jpg?v=hd', vi: 'Trang 4: Tổng hợp Nguồn 5–7 (Việt Nam & Springer)', en: 'Page 4: Sources 5–7 (Vietnam & Springer)' },
        { url: 'assets/bai2/page-5.jpg?v=hd', vi: 'Trang 5: Tổng hợp Nguồn 8–10 (CRC Press, IEA & US DOE)', en: 'Page 5: Sources 8–10 (CRC Press, IEA & US DOE)' },
        { url: 'assets/bai2/page-6.jpg?v=hd', vi: 'Trang 6: Nguồn 10 & Danh mục tài liệu chuẩn Harvard (1–8)', en: 'Page 6: Source 10 & Harvard reference list (1–8)' },
        { url: 'assets/bai2/page-7.jpg?v=hd', vi: 'Trang 7: Danh mục tài liệu tham khảo chuẩn Harvard (8–10)', en: 'Page 7: Harvard reference list (8–10)' }
      ]
    },

    {
      id: 3,
      accent: '#7a342c',
      scoreRows: [
        { vi: 'T1 · Tóm tắt báo cáo', en: 'T1 · Summarising paper', basic: '1 – 1 – 2', basicAvg: 1.33, imp: '3 – 4 – 4.5', impAvg: 3.83, adv: '5 – 5 – 3.5', advAvg: 4.5 },
        { vi: 'T2 · Giải thích transistor', en: 'T2 · Explaining transistor', basic: '1 – 1 – 2', basicAvg: 1.33, imp: '3 – 4 – 4.5', impAvg: 3.83, adv: '5 – 5 – 4', advAvg: 4.67 },
        { vi: 'T3 · Câu hỏi ôn tập', en: 'T3 · Quiz questions', basic: '1 – 1 – 1', basicAvg: 1.0, imp: '3 – 4 – 4', impAvg: 3.67, adv: '5 – 5 – 5', advAvg: 5.0 }
      ],
      vi: {
        title: 'Tổng quan về trí tuệ nhân tạo & kỹ năng viết prompt',
        sub: 'Bài tập 3 · Tổng quan về trí tuệ nhân tạo',
        goal: 'Viết được prompt rõ ràng cho việc học và hiểu vì sao cách đặt câu hỏi làm câu trả lời của AI khác đi.',
        steps: [
          'Chọn 3 tác vụ học tập: tóm tắt bài báo “Attention Is All You Need”, giải thích transistor, tạo câu hỏi ôn tập dòng điện xoay chiều.',
          'Mỗi tác vụ viết 3 bản prompt: cơ bản, cải tiến, nâng cao (đóng vai, ví dụ mẫu, suy luận từng bước) và thử trên ChatGPT.',
          'Chấm kết quả theo 3 tiêu chí (nội dung, cấu trúc, hữu ích) thang 1–5; kết luận: prompt dài chưa chắc tốt hơn, và rút ra 7 nguyên tắc viết prompt.'
        ],
        tags: ['ChatGPT', 'Bảng chấm 3 tiêu chí', '7 nguyên tắc prompt'],
        downloads: [
          { type: 'PDF', label: 'Bài 3 · Báo cáo kỹ năng viết prompt (PDF)', url: DOUBAO_BASE + 'BNV6b655LoEGzRxj50QlFiMMgue' }
        ]
      },
      en: {
        title: 'AI Overview & Effective Prompt Writing',
        sub: 'Assignment 3 · Introduction to AI',
        goal: 'Write clear study-oriented prompts and understand how the way you ask changes AI answers.',
        steps: [
          'Chose three study tasks: summarising “Attention Is All You Need”, explaining a transistor, and generating AC-physics revision questions.',
          'Wrote three prompt versions per task (basic, improved, advanced with role, examples and step-by-step reasoning) and tested them on ChatGPT.',
          'Scored outputs on content, structure and usefulness (1–5); conclusion: longer prompts are not always better; seven prompt principles were drawn up.'
        ],
        tags: ['ChatGPT', '3-criteria rubric', '7 prompt principles'],
        downloads: [
          { type: 'PDF', label: 'Assignment 3 · Prompt-skills report (PDF)', url: DOUBAO_BASE + 'BNV6b655LoEGzRxj50QlFiMMgue' }
        ]
      },
      images: [
        { url: DOUBAO_BASE + 'TE95big6DoE9OSxvJmNlWLNMg1f', vi: 'Ba tác vụ học tập đã chọn cho bài tập prompt', en: 'Three study tasks chosen for the prompt task' },
        { url: DOUBAO_BASE + 'RnRkbUvVsoAbLCxNDwhlfbd1g5c', vi: 'Ba phiên bản prompt: cơ bản – cải tiến – nâng cao', en: 'Basic – improved – advanced prompt versions' },
        { url: DOUBAO_BASE + 'BfHVbjV56oLgojxJ9reluZBJgxc', vi: 'Bảng chấm kết quả ba phiên bản prompt', en: 'Scoring table for the three prompt versions' },
        { url: DOUBAO_BASE + 'AMPqbKzn0oqEz8xK7y5lDrDFgpe', vi: 'Phân tích vì sao prompt chi tiết cho kết quả tốt hơn', en: 'Why detailed prompts yield better answers' },
        { url: DOUBAO_BASE + 'QcL1bIqVfolCsYxn8bplOHcVgch', vi: 'Bảy nguyên tắc viết prompt và kết luận', en: 'Seven prompt principles and conclusion' }
      ]
    },

    {
      id: 4,
      accent: '#3e5e54',
      vi: {
        title: 'Giao tiếp và hợp tác trong môi trường số',
        sub: 'Bài tập 4 · Giao tiếp & hợp tác trong môi trường số',
        goal: 'Dùng công cụ trực tuyến để cùng nhóm lên kế hoạch và theo dõi một dự án nhỏ: “Sống xanh – nói không với rác thải nhựa”.',
        steps: [
          'Nhóm 5 người; em đảm nhận vai trò thư ký: ghi ý kiến họp, soạn biên bản trên Google Docs, tổng hợp phân công và cập nhật thẻ việc trên Trello.',
          'Bộ công cụ: Zalo trao đổi nhanh, họp qua Zoom, quản lý tiến độ trên Trello (Backlog – Doing – Review – Done), chia tệp trên Google Drive.',
          'Phân tích 3 thách thức: trôi thông tin trên chat, quên cập nhật deadline trên Trello, phân tán tệp cá nhân — kèm giải pháp dùng Docs chung, Reminder/Due Date và thư mục Drive có phân quyền.'
        ],
        tags: ['Trello', 'Google Docs', 'Google Drive', 'Zoom', 'Zalo'],
        downloads: [
          { type: 'PDF', label: 'Bài 4 · Báo cáo dự án nhóm Sống xanh (PDF)', url: DOUBAO_BASE + 'YlBIbB84EorbG7xaF0BltDZuglf' },
          { type: 'DOCX', label: 'Biên bản cuộc họp nhóm 12 (DOCX)', url: DOUBAO_BASE + 'OYDRbTiu3oM2Plxlpo0l2J96grg' }
        ]
      },
      en: {
        title: 'Communication & Collaboration in the Digital Environment',
        sub: 'Assignment 4 · Online communication & teamwork',
        goal: 'Use online tools to plan and track a small group project: “Green Living – Say No to Plastic Waste”.',
        steps: [
          'Team of five; I served as secretary: took meeting notes, drafted minutes in Google Docs, consolidated task allocation and updated Trello cards.',
          'Toolkit: Zalo for quick chat, Zoom meetings, Trello Kanban (Backlog – Doing – Review – Done) for progress, Google Drive for shared files.',
          'Analysed three challenges — scattered chat messages, forgotten Trello deadlines, dispersed personal files — with shared Docs, Reminder/Due Date and permissioned Drive folders as fixes.'
        ],
        tags: ['Trello', 'Google Docs', 'Google Drive', 'Zoom', 'Zalo'],
        downloads: [
          { type: 'PDF', label: 'Assignment 4 · Green-Living group report (PDF)', url: DOUBAO_BASE + 'YlBIbB84EorbG7xaF0BltDZuglf' },
          { type: 'DOCX', label: 'Group 12 meeting minutes (DOCX)', url: DOUBAO_BASE + 'OYDRbTiu3oM2Plxlpo0l2J96grg' }
        ]
      },
      images: [
        { url: DOUBAO_BASE + 'MM2nbjTqXohU6lxotSGleY8NgQQ', vi: 'Bảng Trello dự án Sống xanh & biên bản Google Docs', en: 'Green-Living Trello board and Google Docs minutes' },
        { url: DOUBAO_BASE + 'LNEkb8GRAoyZLNxx4f0lc5ixg3d', vi: 'Bảng phân công trên Docs và thư mục Google Drive nhóm', en: 'Allocation table in Docs and the shared Drive folder' },
        { url: DOUBAO_BASE + 'HcmCb7L2boLZSsxFiTLllVwzghg', vi: 'Theo dõi thẻ việc và trao đổi thành viên trên nhóm', en: 'Tracking task cards and member discussions' },
        { url: DOUBAO_BASE + 'Fs0Ib0RYSo4GDdxHkHXlE7K1gAf', vi: 'Thực hiện nhiệm vụ cá nhân & cập nhật tiến độ', en: 'Personal tasks and progress updates' },
        { url: DOUBAO_BASE + 'GP52bCfYMoRDLUxaBbllJ4segG5', vi: 'Ưu, nhược điểm của Trello, Google Docs và Drive', en: 'Pros and cons of Trello, Google Docs and Drive' }
      ]
    },

    {
      id: 5,
      accent: '#7a6035',
      vi: {
        title: 'Sáng tạo nội dung số · Infographic 6 linh kiện điện tử',
        sub: 'Bài tập 5 · Sáng tạo nội dung số',
        goal: 'Dùng AI tạo sinh để làm infographic giới thiệu sáu linh kiện cơ bản: điện trở, tụ điện, cuộn cảm, diode, transistor và IC.',
        steps: [
          'Giai đoạn 1 – Nội dung: ChatGPT soạn lời mô tả từng linh kiện; rút gọn mỗi ý dưới 20 từ cho vừa khung infographic.',
          'Giai đoạn 2 – Hình: tạo hình minh họa theo một mô tả phong cách cố định để sáu hình đồng bộ về màu sắc và nét vẽ.',
          'Giai đoạn 3 – Dàn trang: Canva AI gợi ý bố cục, em chỉnh tay khoảng cách, cỡ chữ, màu nền từng ô; đối chiếu lại đơn vị, ký hiệu chuẩn.'
        ],
        tags: ['ChatGPT', 'Stable Diffusion / Yeri AI', 'Canva AI'],
        downloads: [
          { type: 'PDF', label: 'Bài 5 · Báo cáo thiết kế infographic (PDF)', url: DOUBAO_BASE + 'Jez1blCTBoKCJNxWfr5lzpJ6gWe' }
        ]
      },
      en: {
        title: 'Digital Content Creation · 6 Electronic Components Infographic',
        sub: 'Assignment 5 · Digital content creation',
        goal: 'Use generative AI to build an infographic on six basic components: resistor, capacitor, inductor, diode, transistor and IC.',
        steps: [
          'Stage 1 – Content: ChatGPT drafted each component\'s description; each point shortened to under 20 words to fit the frame.',
          'Stage 2 – Visuals: illustrations generated from one fixed style prompt so all six images match in colour and line style.',
          'Stage 3 – Layout: Canva AI suggested a layout; I manually adjusted spacing, font size and panel colours, and verified units and standard symbols.'
        ],
        tags: ['ChatGPT', 'Stable Diffusion / Yeri AI', 'Canva AI'],
        downloads: [
          { type: 'PDF', label: 'Assignment 5 · Infographic design report (PDF)', url: DOUBAO_BASE + 'Jez1blCTBoKCJNxWfr5lzpJ6gWe' }
        ]
      },
      images: [
        { url: DOUBAO_BASE + 'E4SpbGuLGo02yDxRUqKl4VacgDh', vi: 'Đề tài: sáu linh kiện điện tử cơ bản và ba công cụ', en: 'Topic: six basic components and the three tools used' },
        { url: DOUBAO_BASE + 'Y0AbbjMfooubpexw3BvljZWogmf', vi: 'Giai đoạn 1: soạn nội dung ChatGPT, rút gọn từng ý', en: 'Stage 1: drafting in ChatGPT and trimming each point' },
        { url: DOUBAO_BASE + 'PbTAbLBE0oAY0Bxx5cblnUQqgqc', vi: 'Hình minh họa đồng bộ phong cách cho từng linh kiện', en: 'Style-consistent illustrations for each component' },
        { url: DOUBAO_BASE + 'Bs6lbtdSLobeOcxbc85lMs2kgef', vi: 'Bố cục infographic “Sáu linh kiện điện tử cơ bản” trên Canva', en: '“Six basic electronic components” infographic layout in Canva' },
        { url: DOUBAO_BASE + 'MIB9bXt5Soxz7QxloHhlvmHSgkj', vi: 'Phần người làm thêm: chỉnh tay, chọn icon, cân màu', en: 'Human additions: manual layout, icons and colour tuning' },
        { url: DOUBAO_BASE + 'MI56b7Yc2oFg1zxKqrIlCPnJgC2', vi: 'Bảng so sánh ChatGPT – Stable Diffusion – Canva AI', en: 'Comparison: ChatGPT – Stable Diffusion – Canva AI' }
      ]
    },

    {
      id: 6,
      accent: '#5d4766',
      principles: {
        vi: [
          '1. Lấy tư duy con người làm trung tâm',
          '2. Kiểm chứng 100% thông tin đầu ra',
          '3. Không sao chép nguyên văn',
          '4. Minh bạch hóa việc dùng AI',
          '5. Tôn trọng liêm chính & bản quyền',
          '6. Bảo vệ an toàn dữ liệu',
          '7. Kết hợp AI với tư duy phản biện'
        ],
        en: [
          '1. Human thinking stays central',
          '2. Verify 100% of AI output',
          '3. Never copy verbatim',
          '4. Disclose AI use transparently',
          '5. Uphold integrity & copyright',
          '6. Protect data safety',
          '7. Pair AI with critical thinking'
        ]
      },
      vi: {
        title: 'An toàn và liêm chính học thuật trong môi trường số',
        sub: 'Bài tập 6 · An toàn & liêm chính học thuật số',
        goal: 'Phân biệt được dùng AI để hỗ trợ với gian lận học thuật, và tự đặt ra nguyên tắc dùng AI cho bản thân.',
        steps: [
          'Tìm hiểu chính sách dùng AI của VNU-HUS: AI chỉ là công cụ hỗ trợ, phải khai báo minh bạch, không nộp nguyên văn, không tải dữ liệu nhạy cảm lên nền tảng công cộng.',
          'Dùng Gemini/ChatGPT lập dàn ý và gợi ý đoạn mở đầu bài luận “Tác động của AI với giáo dục đại học”; ghi lại prompt, đầu ra và cách kiểm chứng, chỉnh sửa.',
          'Phân tích ranh giới hỗ trợ – gian lận, vấn đề bản quyền và tác động kỹ năng; xây dựng 7 nguyên tắc cá nhân và một infographic minh họa.'
        ],
        tags: ['Gemini / ChatGPT', 'Chính sách VNU-HUS', 'Infographic 7 nguyên tắc'],
        downloads: [
          { type: 'PDF', label: 'Bài 6 · Báo cáo sử dụng AI có trách nhiệm (PDF)', url: DOUBAO_BASE + 'GX9nb1E8So4fLkxIhaWl8K8fgD1' }
        ]
      },
      en: {
        title: 'Academic Safety and Integrity Online',
        sub: 'Assignment 6 · Online safety & academic integrity',
        goal: 'Distinguish responsible AI assistance from academic dishonesty, and define personal AI-use principles.',
        steps: [
          'Studied VNU-HUS AI policy: AI is an assistant only; use must be disclosed, verbatim submission forbidden, sensitive data never uploaded to public platforms.',
          'Used Gemini/ChatGPT to outline and draft the opening of an essay on “AI\'s impact on higher education”; recorded prompts, outputs and verification/revision steps.',
          'Analysed the assistance–cheating boundary, copyright issues and skill impacts; produced seven personal principles plus an explanatory infographic.'
        ],
        tags: ['Gemini / ChatGPT', 'VNU-HUS policy', '7-principle infographic'],
        downloads: [
          { type: 'PDF', label: 'Assignment 6 · Responsible-AI report (PDF)', url: DOUBAO_BASE + 'GX9nb1E8So4fLkxIhaWl8K8fgD1' }
        ]
      },
      images: [
        { url: DOUBAO_BASE + 'H8T7bfLj6ogtkbxctQcliIjOgce', vi: 'Chính sách dùng AI: hỗ trợ có kiểm soát, khai báo minh bạch', en: 'University AI policy: controlled, transparent assistance' },
        { url: DOUBAO_BASE + 'U5TmbSMSoodDpnx5WTrl1hZZghg', vi: 'Prompt và đầu ra AI cho dàn ý & đoạn mở đầu', en: 'Prompts and AI outputs for outline and opening paragraph' },
        { url: DOUBAO_BASE + 'WhYBbV49BoFOmlx8DwylVtRBgqg', vi: 'Phân tích đạo đức: ranh giới hỗ trợ – gian lận, bản quyền', en: 'Ethics: assistance–cheating boundary and copyright' },
        { url: DOUBAO_BASE + 'CC3RbBJCnoqVjFxai5Nlgnf7gWd', vi: 'Tác động tích cực và tiêu cực của AI đến kỹ năng học', en: 'Positive and negative impacts on study skills' },
        { url: DOUBAO_BASE + 'SBzDb1VjcoUgBpxOEjzlUuRWgsf', vi: 'Bảy nguyên tắc cá nhân về dùng AI có trách nhiệm', en: 'Seven personal responsible-AI principles' },
        { url: DOUBAO_BASE + 'TUJgbY6REoSbDvx8VVRlPZ9xgXe', vi: 'Infographic “Sử dụng AI có trách nhiệm trong học thuật”', en: '“Responsible AI use in academia” infographic' }
      ]
    }
  ]
};
