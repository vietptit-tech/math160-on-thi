window.GUIDE_TOPICS = [
  {
    "title": "1. Tập hợp, Ánh xạ & Phép thế",
    "items": [
      "Số tập con của tập $n$ phần tử là $2^n$; số tập con $k$ phần tử là $C_n^k$.",
      "<strong>Đơn ánh:</strong> $f(x_1)=f(x_2) \\Rightarrow x_1=x_2$. <strong>Toàn ánh:</strong> $\\text{Im}(f)=Y$. <strong>Song ánh:</strong> có ánh xạ ngược $f^{-1}$.",
      "Nhóm phép thế $S_n$ có $n!$ phần tử. Cặp $(a_i, a_j)$ với $i < j$ và $a_i > a_j$ gọi là một <strong>nghịch thế</strong>.",
      "Dấu của phép thế: $\\text{sgn}(\\sigma) = (-1)^k$ ($k$ là số nghịch thế). $\\text{sgn}(\\sigma \\circ \\tau) = \\text{sgn}(\\sigma)\\text{sgn}(\\tau)$."
    ]
  },
  {
    "title": "2. Ma trận & Ma trận nghịch đảo",
    "items": [
      "Nhân ma trận $A_{m\\times p} \\cdot B_{p\\times n} = C_{m\\times n}$ với $c_{ij} = \\sum_{k=1}^p a_{ik}b_{kj}$ (không giao hoán).",
      "<strong>Nghịch đảo:</strong> $(AB)^{-1} = B^{-1}A^{-1}$, $(A^T)^{-1} = (A^{-1})^T$, $(kA)^{-1} = \\frac{1}{k}A^{-1}$.",
      "Cấp $2$: $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^{-1} = \\frac{1}{ad-bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$ khi $ad-bc \\ne 0$.",
      "Gauss-Jordan: biến đổi sơ cấp theo dòng đưa $(A \\mid I_n) \\to (I_n \\mid A^{-1})$."
    ]
  },
  {
    "title": "3. Định thức của ma trận",
    "items": [
      "Đổi chỗ $2$ dòng (hoặc $2$ cột) $\\Rightarrow$ định thức đổi dấu. Nhân $1$ dòng với $k \\Rightarrow$ định thức nhân $k$.",
      "$\\det(kA) = k^n \\det(A)$ với $A$ vuông cấp $n$.",
      "$\\det(AB) = \\det(A)\\det(B)$, $\\det(A^T) = \\det(A)$, $\\det(A^{-1}) = \\frac{1}{\\det(A)}$.",
      "Định thức ma trận tam giác bằng tích các phần tử trên đường chéo chính."
    ]
  },
  {
    "title": "4. Giá trị riêng, Vectơ riêng & Chéo hóa",
    "items": [
      "<strong>Đa thức đặc trưng:</strong> $P_A(\\lambda) = \\det(A - \\lambda I_n) = 0$ tìm trị riêng $\\lambda$.",
      "Tìm vectơ riêng ứng với $\\lambda$: giải hệ thuần nhất $(A - \\lambda I_n)x = 0$ ($x \\ne 0$).",
      "<strong>Chéo hóa:</strong> Nếu $A$ cấp $n$ có $n$ trị riêng thực phân biệt thì chéo hóa được ($A = P D P^{-1}$).",
      "<strong>Mẹo đề HNUE:</strong> Nếu $\\lambda$ là trị riêng của $A$ thì $f(\\lambda)$ là trị riêng của $f(A)$. Nếu $f(\\lambda)=0$ thì $\\det(f(A)) = 0$."
    ]
  },
  {
    "title": "5. Hệ Phương Trình Tuyến Tính",
    "items": [
      "<strong>Định lý Kronecker-Capelli:</strong> $Ax=b$ có nghiệm $\\Leftrightarrow \\text{rank}(A) = \\text{rank}(A \\mid b)$.",
      "Nếu $\\text{rank}(A) = \\text{rank}(A \\mid b) = r < n$: vô số nghiệm phụ thuộc $n - r$ tham số.",
      "<strong>Hệ Cramer</strong> ($n$ pt, $n$ ẩn, $D = \\det(A) \\ne 0$): nghiệm duy nhất $x_i = \\frac{D_i}{D}$.",
      "Hệ thuần nhất $Ax=0$ có nghiệm không tầm thường $\\Leftrightarrow \\det(A)=0$ (khi $A$ vuông)."
    ]
  },
  {
    "title": "6. Số phức (Chuyên đề K76)",
    "items": [
      "Dạng đại số: $z = a + bi$ ($i^2 = -1$), liên hợp $\\bar{z} = a - bi$, môđun $|z| = \\sqrt{a^2+b^2}$, $z\\bar{z} = |z|^2$.",
      "Dạng lượng giác: $z = r(\\cos\\varphi + i\\sin\\varphi)$ với $r = |z|$, $\\cos\\varphi = \\frac{a}{r}$, $\\sin\\varphi = \\frac{b}{r}$.",
      "<strong>Công thức Moivre:</strong> $z^n = r^n(\\cos(n\\varphi) + i\\sin(n\\varphi))$.",
      "<strong>Căn bậc $n$:</strong> $w_k = \\sqrt[n]{r}\\left(\\cos\\frac{\\varphi+2k\\pi}{n} + i\\sin\\frac{\\varphi+2k\\pi}{n}\\right)$ ($k=0,\\dots,n-1$)."
    ]
  }
];

window.EXAMS_LIST = [
  {
    "id": "de-1",
    "title": "Đề số 1",
    "subtitle": "30 câu · 60 phút · Chuẩn K76",
    "questionIds": [
      "T1-01",
      "T1-02",
      "T1-03",
      "T1-04",
      "T1-05",
      "T2-01",
      "T2-02",
      "T2-03",
      "T2-04",
      "T2-05",
      "T3-01",
      "T3-02",
      "T3-03",
      "T3-04",
      "T3-05",
      "T4-01",
      "T4-02",
      "T4-03",
      "T4-04",
      "T4-05",
      "T5-01",
      "T5-02",
      "T5-03",
      "T5-04",
      "T5-05",
      "T6-01",
      "T6-02",
      "T6-03",
      "T6-04",
      "T6-05"
    ]
  },
  {
    "id": "de-2",
    "title": "Đề số 2",
    "subtitle": "30 câu · 60 phút · Chuẩn K76",
    "questionIds": [
      "T1-06",
      "T1-07",
      "T1-08",
      "T1-09",
      "T1-10",
      "T2-06",
      "T2-07",
      "T2-08",
      "T2-09",
      "T2-10",
      "T3-06",
      "T3-07",
      "T3-08",
      "T3-09",
      "T3-10",
      "T4-06",
      "T4-07",
      "T4-08",
      "T4-09",
      "T4-10",
      "T5-06",
      "T5-07",
      "T5-08",
      "T5-09",
      "T5-10",
      "T6-06",
      "T6-07",
      "T6-08",
      "T6-09",
      "T6-10"
    ]
  },
  {
    "id": "de-3",
    "title": "Đề số 3",
    "subtitle": "30 câu · 60 phút · Chuẩn K76",
    "questionIds": [
      "T1-11",
      "T1-12",
      "T1-13",
      "T1-14",
      "T1-15",
      "T2-11",
      "T2-12",
      "T2-13",
      "T2-14",
      "T2-15",
      "T3-11",
      "T3-12",
      "T3-13",
      "T3-14",
      "T3-15",
      "T4-11",
      "T4-12",
      "T4-13",
      "T4-14",
      "T4-15",
      "T5-11",
      "T5-12",
      "T5-13",
      "T5-14",
      "T5-15",
      "T6-11",
      "T6-12",
      "T6-13",
      "T6-14",
      "T6-15"
    ]
  },
  {
    "id": "de-4",
    "title": "Đề số 4",
    "subtitle": "30 câu · 60 phút · Chuẩn K76",
    "questionIds": [
      "T1-16",
      "T1-01",
      "T1-02",
      "T1-03",
      "T1-04",
      "T2-16",
      "T2-17",
      "T2-18",
      "T2-01",
      "T2-02",
      "T3-16",
      "T3-01",
      "T3-02",
      "T3-03",
      "T3-04",
      "T4-16",
      "T4-01",
      "T4-02",
      "T4-03",
      "T4-04",
      "T5-16",
      "T5-17",
      "T5-18",
      "T5-19",
      "T5-20",
      "T6-16",
      "T6-17",
      "T6-18",
      "T6-01",
      "T6-02"
    ]
  },
  {
    "id": "de-5",
    "title": "Đề số 5",
    "subtitle": "30 câu · 60 phút · Chuẩn K76",
    "questionIds": [
      "T1-05",
      "T1-06",
      "T1-07",
      "T1-08",
      "T1-09",
      "T2-03",
      "T2-04",
      "T2-05",
      "T2-06",
      "T2-07",
      "T3-05",
      "T3-06",
      "T3-07",
      "T3-08",
      "T3-09",
      "T4-05",
      "T4-06",
      "T4-07",
      "T4-08",
      "T4-09",
      "T5-01",
      "T5-02",
      "T5-03",
      "T5-04",
      "T5-05",
      "T6-03",
      "T6-04",
      "T6-05",
      "T6-06",
      "T6-07"
    ]
  }
];

window.QUESTION_BANK = [
  {
    "id": "T1-01",
    "topic": "tap-hop-phep-the",
    "topicLabel": "Tập hợp, Ánh xạ & Phép thế",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §1",
    "stem": "Cho tập hợp $A = \\{1, 2, 3, 4\\}$. Số tập con có đúng $2$ phần tử của $A$ là:",
    "options": [
      "$4$",
      "$6$",
      "$8$",
      "$16$"
    ],
    "answerIndex": 1,
    "explanation": "Số tập con gồm $2$ phần tử của tập $4$ phần tử là $C_4^2 = \\frac{4\\cdot 3}{2} = 6$."
  },
  {
    "id": "T1-02",
    "topic": "tap-hop-phep-the",
    "topicLabel": "Tập hợp, Ánh xạ & Phép thế",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §1",
    "stem": "Cho ánh xạ $f: \\mathbb{R} \\to \\mathbb{R}$ xác định bởi $f(x) = x^2 + 1$. Khẳng định nào sau đây đúng?",
    "options": [
      "$f$ là đơn ánh nhưng không toàn ánh",
      "$f$ là toàn ánh nhưng không đơn ánh",
      "$f$ là song ánh",
      "$f$ không phải đơn ánh và cũng không phải toàn ánh"
    ],
    "answerIndex": 3,
    "explanation": "Ta có $f(1) = f(-1) = 2$ nên $f$ không đơn ánh; $f(x) \\ge 1$ với mọi $x \\in \\mathbb{R}$ nên $0 \\notin \\text{Im}(f)$, suy ra $f$ không toàn ánh."
  },
  {
    "id": "T1-03",
    "topic": "tap-hop-phep-the",
    "topicLabel": "Tập hợp, Ánh xạ & Phép thế",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §1",
    "stem": "Cho $f: \\mathbb{R} \\to \\mathbb{R}$ với $f(x) = 2x - 3$ và $g(x) = x^2$. Ánh xạ hợp $(g \\circ f)(x)$ là:",
    "options": [
      "$2x^2 - 3$",
      "$(2x - 3)^2$",
      "$4x^2 - 3$",
      "$2x^2 - 6x + 9$"
    ],
    "answerIndex": 1,
    "explanation": "Theo định nghĩa ánh xạ hợp, $(g \\circ f)(x) = g(f(x)) = g(2x - 3) = (2x - 3)^2$."
  },
  {
    "id": "T1-04",
    "topic": "tap-hop-phep-the",
    "topicLabel": "Tập hợp, Ánh xạ & Phép thế",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §2",
    "stem": "Số phần tử của nhóm đối xứng $S_4$ (tập các phép thế của $4$ phần tử) là:",
    "options": [
      "$12$",
      "$16$",
      "$24$",
      "$64$"
    ],
    "answerIndex": 2,
    "explanation": "Số phép thế bậc $n$ là $n!$, do đó $|S_4| = 4! = 24$."
  },
  {
    "id": "T1-05",
    "topic": "tap-hop-phep-the",
    "topicLabel": "Tập hợp, Ánh xạ & Phép thế",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §2",
    "stem": "Cho phép thế $\\sigma = \\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 3 & 1 & 4 & 2 \\end{pmatrix} \\in S_4$. Số nghịch thế và dấu $\\text{sgn}(\\sigma)$ của $\\sigma$ lần lượt là:",
    "options": [
      "$2$ và $+1$",
      "$3$ và $-1$",
      "$4$ và $+1$",
      "$1$ và $-1$"
    ],
    "answerIndex": 1,
    "explanation": "Các cặp nghịch thế ở hàng dưới $(3, 1, 4, 2)$ là $(3,1), (3,2), (4,2)$ — tổng cộng $3$ nghịch thế (lẻ), nên $\\text{sgn}(\\sigma) = (-1)^3 = -1$."
  },
  {
    "id": "T1-06",
    "topic": "tap-hop-phep-the",
    "topicLabel": "Tập hợp, Ánh xạ & Phép thế",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §2",
    "stem": "Dấu của phép thế $\\tau = \\begin{pmatrix} 1 & 2 & 3 & 4 & 5 \\\\ 2 & 4 & 1 & 5 & 3 \\end{pmatrix}$ là:",
    "options": [
      "$+1$",
      "$-1$",
      "$0$",
      "$4$"
    ],
    "answerIndex": 0,
    "explanation": "Các cặp nghịch thế của $(2, 4, 1, 5, 3)$ là $(2,1), (4,1), (4,3), (5,3)$ gồm $4$ nghịch thế (chẵn), nên $\\text{sgn}(\\tau) = (-1)^4 = +1$."
  },
  {
    "id": "T1-07",
    "topic": "tap-hop-phep-the",
    "topicLabel": "Tập hợp, Ánh xạ & Phép thế",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §2",
    "stem": "Cho hai phép thế $\\sigma, \\tau \\in S_n$ có $\\text{sgn}(\\sigma) = -1$ và $\\text{sgn}(\\tau) = -1$. Dấu của $\\sigma \\circ \\tau$ và $\\sigma^{-1}$ lần lượt là:",
    "options": [
      "$+1$ và $-1$",
      "$-1$ và $+1$",
      "$+1$ và $+1$",
      "$-1$ và $-1$"
    ],
    "answerIndex": 0,
    "explanation": "$\\text{sgn}(\\sigma \\circ \\tau) = \\text{sgn}(\\sigma)\\cdot \\text{sgn}(\\tau) = (-1)(-1) = +1$, và $\\text{sgn}(\\sigma^{-1}) = \\text{sgn}(\\sigma) = -1$."
  },
  {
    "id": "T1-08",
    "topic": "tap-hop-phep-the",
    "topicLabel": "Tập hợp, Ánh xạ & Phép thế",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §1",
    "stem": "Cho song ánh $f: \\mathbb{R}\\setminus\\{1\\} \\to \\mathbb{R}\\setminus\\{2\\}$ xác định bởi $f(x) = \\frac{2x + 3}{x - 1}$. Ánh xạ ngược $f^{-1}(y)$ là:",
    "options": [
      "$f^{-1}(y) = \\frac{y + 3}{y - 2}$",
      "$f^{-1}(y) = \\frac{y - 3}{y + 2}$",
      "$f^{-1}(y) = \\frac{y + 2}{y - 3}$",
      "$f^{-1}(y) = \\frac{2y + 3}{y - 1}$"
    ],
    "answerIndex": 0,
    "explanation": "Từ $y = \\frac{2x+3}{x-1} \\Rightarrow yx - y = 2x + 3 \\Rightarrow x(y - 2) = y + 3 \\Rightarrow x = \\frac{y + 3}{y - 2}$."
  },
  {
    "id": "T1-09",
    "topic": "tap-hop-phep-the",
    "topicLabel": "Tập hợp, Ánh xạ & Phép thế",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §1",
    "stem": "Cho tập $A = \\{1, 2, 3, 4, 5\\}$ và $B = \\{3, 4, 5, 6, 7\\}$. Tập hợp $A \\setminus B$ là:",
    "options": [
      "$\\{1, 2\\}$",
      "$\\{6, 7\\}$",
      "$\\{3, 4, 5\\}$",
      "$\\{1, 2, 6, 7\\}$"
    ],
    "answerIndex": 0,
    "explanation": "$A \\setminus B$ gồm các phần tử thuộc $A$ nhưng không thuộc $B$, tức là $\\{1, 2\\}$."
  },
  {
    "id": "T1-10",
    "topic": "tap-hop-phep-the",
    "topicLabel": "Tập hợp, Ánh xạ & Phép thế",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §1",
    "stem": "Cho $f: \\mathbb{R} \\to \\mathbb{R}$ với $f(x) = 3x - 5$. Ảnh của tập $A = [1, 3]$ qua $f$, tức $f(A)$, là:",
    "options": [
      "$[-2, 4]$",
      "$[-5, 4]$",
      "$[1, 3]$",
      "$[2, 4]$"
    ],
    "answerIndex": 0,
    "explanation": "Hàm $f(x) = 3x - 5$ đồng biến trên $\\mathbb{R}$, nên $f([1, 3]) = [f(1), f(3)] = [-2, 4]$."
  },
  {
    "id": "T1-11",
    "topic": "tap-hop-phep-the",
    "topicLabel": "Tập hợp, Ánh xạ & Phép thế",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §1",
    "stem": "Cho $f: \\mathbb{R} \\to \\mathbb{R}$ xác định bởi $f(x) = x^2$. Tạo ảnh $f^{-1}([1, 4])$ là:",
    "options": [
      "$[-2, -1] \\cup [1, 2]$",
      "$[1, 2]$",
      "$[1, 16]$",
      "$[-2, 2]$"
    ],
    "answerIndex": 0,
    "explanation": "$f^{-1}([1, 4]) = \\{x \\in \\mathbb{R} : 1 \\le x^2 \\le 4\\} = [-2, -1] \\cup [1, 2]$."
  },
  {
    "id": "T1-12",
    "topic": "tap-hop-phep-the",
    "topicLabel": "Tập hợp, Ánh xạ & Phép thế",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §2",
    "stem": "Cho $\\sigma = \\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 2 & 3 & 4 & 1 \\end{pmatrix}$ và $\\tau = \\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 1 & 4 & 3 & 2 \\end{pmatrix}$. Tích $\\sigma \\circ \\tau$ là:",
    "options": [
      "$\\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 2 & 1 & 4 & 3 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 4 & 1 & 2 & 3 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 2 & 3 & 1 & 4 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 3 & 4 & 1 & 2 \\end{pmatrix}$"
    ],
    "answerIndex": 0,
    "explanation": "$(\\sigma \\circ \\tau)(1)=\\sigma(\\tau(1))=\\sigma(1)=2$; $(\\sigma \\circ \\tau)(2)=\\sigma(4)=1$; $(\\sigma \\circ \\tau)(3)=\\sigma(3)=4$; $(\\sigma \\circ \\tau)(4)=\\sigma(2)=3$."
  },
  {
    "id": "T1-13",
    "topic": "tap-hop-phep-the",
    "topicLabel": "Tập hợp, Ánh xạ & Phép thế",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §2",
    "stem": "Phép thế nghịch đảo của $\\sigma = \\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 3 & 4 & 1 & 2 \\end{pmatrix}$ là:",
    "options": [
      "$\\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 3 & 4 & 1 & 2 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 2 & 1 & 4 & 3 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 4 & 3 & 2 & 1 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 1 & 3 & 2 & 4 \\end{pmatrix}$"
    ],
    "answerIndex": 0,
    "explanation": "$\\sigma(1)=3 \\Rightarrow \\sigma^{-1}(3)=1$, $\\sigma(3)=1 \\Rightarrow \\sigma^{-1}(1)=3$, tương tự $2 \\leftrightarrow 4$. Vậy $\\sigma^{-1} = \\sigma$."
  },
  {
    "id": "T1-14",
    "topic": "tap-hop-phep-the",
    "topicLabel": "Tập hợp, Ánh xạ & Phép thế",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §2",
    "stem": "Trong $S_5$, số lượng phép thế chẵn (có dấu $+1$) bằng:",
    "options": [
      "$60$",
      "$120$",
      "$24$",
      "$30$"
    ],
    "answerIndex": 0,
    "explanation": "Với $n \\ge 2$, số phép thế chẵn bằng số phép thế lẻ và bằng $\\frac{n!}{2} = \\frac{120}{2} = 60$."
  },
  {
    "id": "T1-15",
    "topic": "tap-hop-phep-the",
    "topicLabel": "Tập hợp, Ánh xạ & Phép thế",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §1",
    "stem": "Cho tập $A$ có $5$ phần tử, tập $B$ có $3$ phần tử. Số ánh xạ khác nhau từ $A$ vào $B$ là:",
    "options": [
      "$3^5 = 243$",
      "$5^3 = 125$",
      "$5! = 120$",
      "$15$"
    ],
    "answerIndex": 0,
    "explanation": "Mỗi phần tử trong $5$ phần tử của $A$ có $3$ lựa chọn ảnh trong $B$, nên có $3^5 = 243$ ánh xạ."
  },
  {
    "id": "T1-16",
    "topic": "tap-hop-phep-the",
    "topicLabel": "Tập hợp, Ánh xạ & Phép thế",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §1",
    "stem": "Cho $A = \\{1, 2, 3\\}$ và $B = \\{1, 2, 3, 4\\}$. Có bao nhiêu đơn ánh từ $A$ vào $B$?",
    "options": [
      "$24$",
      "$64$",
      "$12$",
      "$4$"
    ],
    "answerIndex": 0,
    "explanation": "Chọn ảnh cho $1$ có $4$ cách, cho $2$ có $3$ cách, cho $3$ có $2$ cách $\\Rightarrow 4 \\cdot 3 \\cdot 2 = 24$ đơn ánh."
  },
  {
    "id": "T2-01",
    "topic": "ma-tran-nghich-dao",
    "topicLabel": "Ma trận & Nghịch đảo",
    "difficulty": "Đề thi HNUE",
    "source": "Đề K70 - Câu 1a",
    "stem": "Cho $A = \\begin{pmatrix} 3 & 1 \\\\ 1 & 0 \\\\ -2 & m \\end{pmatrix}$ và $B = \\begin{pmatrix} -1 & 4 & 2 \\\\ 1 & 2 & 0 \\end{pmatrix}$. Tổng tất cả các phần tử của ma trận $BA$ bằng:",
    "options": [
      "$2m + 2$",
      "$2m - 2$",
      "$m + 4$",
      "$4m + 2$"
    ],
    "answerIndex": 0,
    "explanation": "Tính $BA = \\begin{pmatrix} -3 & 2m-1 \\\\ 5 & 1 \\end{pmatrix}$. Tổng các phần tử là $(-3) + (2m-1) + 5 + 1 = 2m + 2$."
  },
  {
    "id": "T2-02",
    "topic": "ma-tran-nghich-dao",
    "topicLabel": "Ma trận & Nghịch đảo",
    "difficulty": "Đề thi HNUE",
    "source": "Đề 73316 - Câu 1a",
    "stem": "Cho $A = \\begin{pmatrix} 1 & 0 \\\\ -1 & -1 \\\\ 0 & 2 \\end{pmatrix}$ và $B = \\begin{pmatrix} 1 & -1 & 3 \\\\ 2 & 1 & m \\end{pmatrix}$. Tổng tất cả các phần tử của $BA$ là:",
    "options": [
      "$2m + 9$",
      "$2m + 7$",
      "$m + 9$",
      "$3m + 6$"
    ],
    "answerIndex": 0,
    "explanation": "Ta có $BA = \\begin{pmatrix} 2 & 7 \\\\ 1 & 2m-1 \\end{pmatrix}$. Tổng các phần tử là $2 + 7 + 1 + 2m - 1 = 2m + 9$."
  },
  {
    "id": "T2-03",
    "topic": "ma-tran-nghich-dao",
    "topicLabel": "Ma trận & Nghịch đảo",
    "difficulty": "Đề thi HNUE",
    "source": "Đề K70 (Đề 3) - Câu 1a",
    "stem": "Cho $A = \\begin{pmatrix} 2 & -1 & 1 \\\\ 3 & 2 & 1 \\end{pmatrix}$, $B = \\begin{pmatrix} -1 & 1 \\\\ 0 & 3 \\\\ 1 & 4 \\end{pmatrix}$, $C = \\begin{pmatrix} 2 & -2 \\\\ 1 & 3 \\end{pmatrix}$. Ma trận $AB - 2C$ là:",
    "options": [
      "$\\begin{pmatrix} -5 & 7 \\\\ -4 & 7 \\end{pmatrix}$",
      "$\\begin{pmatrix} -5 & 3 \\\\ -4 & 7 \\end{pmatrix}$",
      "$\\begin{pmatrix} 5 & 7 \\\\ -4 & -7 \\end{pmatrix}$",
      "$\\begin{pmatrix} -3 & 7 \\\\ -2 & 7 \\end{pmatrix}$"
    ],
    "answerIndex": 0,
    "explanation": "$AB = \\begin{pmatrix} -1 & 3 \\\\ -2 & 13 \\end{pmatrix}$, suy ra $AB - 2C = \\begin{pmatrix} -1 & 3 \\\\ -2 & 13 \\end{pmatrix} - \\begin{pmatrix} 4 & -4 \\\\ 2 & 6 \\end{pmatrix} = \\begin{pmatrix} -5 & 7 \\\\ -4 & 7 \\end{pmatrix}$."
  },
  {
    "id": "T2-04",
    "topic": "ma-tran-nghich-dao",
    "topicLabel": "Ma trận & Nghịch đảo",
    "difficulty": "Đề thi HNUE",
    "source": "Đề K70 - Câu 4A",
    "stem": "Cho ma trận vuông cấp $n \\ge 3$: $X = \\begin{pmatrix} 1 & 2 & 3 & \\cdots & n \\\\ 0 & 1 & 2 & \\cdots & n-1 \\\\ 0 & 0 & 1 & \\cdots & n-2 \\\\ \\vdots & \\vdots & \\vdots & \\ddots & \\vdots \\\\ 0 & 0 & 0 & \\cdots & 1 \\end{pmatrix}$. Phần tử ở dòng $2$, cột $3$ của $X^{-1}$ là:",
    "options": [
      "$2$",
      "$-2$",
      "$1$",
      "$-1$"
    ],
    "answerIndex": 1,
    "explanation": "Với $X$ bậc $n \\ge 3$ có cấu trúc trên, các phần tử trên đường chéo phụ thứ nhất của $X^{-1}$ đều bằng $-2$, nên $(X^{-1})_{2,3} = -2$."
  },
  {
    "id": "T2-05",
    "topic": "ma-tran-nghich-dao",
    "topicLabel": "Ma trận & Nghịch đảo",
    "difficulty": "Đề thi HNUE",
    "source": "Đề K70 (Đề 3) - Câu 4A",
    "stem": "Dùng phép biến đổi sơ cấp theo dòng đưa $(X \\mid I)$ về $\\left(\\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 3 \\\\ 0 & 0 & 1 \\end{pmatrix} \\middle| \\begin{pmatrix} 1 & 0 & 0 \\\\ 3 & 0 & 1 \\\\ 2 & -1 & 0 \\end{pmatrix}\\right)$. Ma trận $X^{-1}$ là:",
    "options": [
      "$\\begin{pmatrix} 1 & -3 & -2 \\\\ -3 & 3 & 1 \\\\ 2 & -1 & 0 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 3 & -2 \\\\ -3 & 3 & 1 \\\\ 2 & -1 & 0 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & -3 & 2 \\\\ -3 & 3 & -1 \\\\ 2 & -1 & 0 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 0 & 0 \\\\ -3 & 3 & 1 \\\\ 2 & -1 & 0 \\end{pmatrix}$"
    ],
    "answerIndex": 0,
    "explanation": "Vì $PX = U$ và $PI = E \\Rightarrow X^{-1} = U^{-1} E$. Biến đổi tiếp $(U \\mid E) \\to (I \\mid X^{-1})$ cho $\\begin{pmatrix} 1 & -3 & -2 \\\\ -3 & 3 & 1 \\\\ 2 & -1 & 0 \\end{pmatrix}$."
  },
  {
    "id": "T2-06",
    "topic": "ma-tran-nghich-dao",
    "topicLabel": "Ma trận & Nghịch đảo",
    "difficulty": "Cơ bản",
    "source": "Tổng hợp HNUE 2021",
    "stem": "Cho $A, B$ là hai ma trận vuông cấp $n$ khả nghịch. Đẳng thức nào sau đây luôn đúng?",
    "options": [
      "$(AB)^{-1} = A^{-1}B^{-1}$",
      "$(AB)^{-1} = B^{-1}A^{-1}$",
      "$(A + B)^{-1} = A^{-1} + B^{-1}$",
      "$(kA)^{-1} = k A^{-1}$ với $k \\ne 0$"
    ],
    "answerIndex": 1,
    "explanation": "Phép nghịch đảo đảo ngược thứ tự nhân: $(AB)^{-1} = B^{-1}A^{-1}$."
  },
  {
    "id": "T2-07",
    "topic": "ma-tran-nghich-dao",
    "topicLabel": "Ma trận & Nghịch đảo",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §3",
    "stem": "Ma trận nghịch đảo của $A = \\begin{pmatrix} 2 & 5 \\\\ 1 & 3 \\end{pmatrix}$ là:",
    "options": [
      "$\\begin{pmatrix} 3 & -5 \\\\ -1 & 2 \\end{pmatrix}$",
      "$\\begin{pmatrix} 3 & 5 \\\\ 1 & 2 \\end{pmatrix}$",
      "$\\begin{pmatrix} 2 & -5 \\\\ -1 & 3 \\end{pmatrix}$",
      "$\\begin{pmatrix} -3 & 5 \\\\ 1 & -2 \\end{pmatrix}$"
    ],
    "answerIndex": 0,
    "explanation": "$\\det(A) = 2\\cdot 3 - 5\\cdot 1 = 1$. Áp dụng công thức ma trận cấp 2: $A^{-1} = \\begin{pmatrix} 3 & -5 \\\\ -1 & 2 \\end{pmatrix}$."
  },
  {
    "id": "T2-08",
    "topic": "ma-tran-nghich-dao",
    "topicLabel": "Ma trận & Nghịch đảo",
    "difficulty": "Vận dụng",
    "source": "Đề 73316 - Câu 4A",
    "stem": "Cho $Y = \\begin{pmatrix} 1 & 2 & \\cdots & 2021 \\end{pmatrix}$ ($1 \\times 2021$) và $X$ bất kì cỡ $2021 \\times 1$. Khẳng định nào đúng về $XY$?",
    "options": [
      "$XY$ luôn khả nghịch",
      "$XY$ không khả nghịch với mọi $X$",
      "$XY$ khả nghịch khi $X \ne 0$",
      "Chưa đủ dữ kiện kết luận"
    ],
    "answerIndex": 1,
    "explanation": "$\\text{rank}(XY) \\le \\min(\\text{rank}(X), \\text{rank}(Y)) \\le 1 < 2021$, nên $\\det(XY) = 0$, tức $XY$ không khả nghịch."
  },
  {
    "id": "T2-09",
    "topic": "ma-tran-nghich-dao",
    "topicLabel": "Ma trận & Nghịch đảo",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §3",
    "stem": "Cho ma trận $A$ cỡ $3 \\times 4$, $B$ cỡ $4 \\times 2$, $C$ cỡ $2 \\times 5$. Cỡ của ma trận tích $(AB)C$ là:",
    "options": [
      "$3 \\times 5$",
      "$4 \\times 5$",
      "$3 \\times 2$",
      "Không thực hiện được phép nhân"
    ],
    "answerIndex": 0,
    "explanation": "$A_{3\\times 4} B_{4\\times 2}$ cho cỡ $3 \\times 2$; nhân tiếp với $C_{2\\times 5}$ cho cỡ $3 \\times 5$."
  },
  {
    "id": "T2-10",
    "topic": "ma-tran-nghich-dao",
    "topicLabel": "Ma trận & Nghịch đảo",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §3",
    "stem": "Cho $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$. Ma trận $A^{10}$ là:",
    "options": [
      "$\\begin{pmatrix} 1 & 20 \\\\ 0 & 1 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 1024 \\\\ 0 & 1 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 10 \\\\ 0 & 1 \\end{pmatrix}$",
      "$\\begin{pmatrix} 10 & 20 \\\\ 0 & 10 \\end{pmatrix}$"
    ],
    "answerIndex": 0,
    "explanation": "Quy nạp: $\\begin{pmatrix} 1 & a \\\\ 0 & 1 \\end{pmatrix}^n = \\begin{pmatrix} 1 & na \\\\ 0 & 1 \\end{pmatrix}$. Với $a=2, n=10$ được $\\begin{pmatrix} 1 & 20 \\\\ 0 & 1 \\end{pmatrix}$."
  },
  {
    "id": "T2-11",
    "topic": "ma-tran-nghich-dao",
    "topicLabel": "Ma trận & Nghịch đảo",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §3",
    "stem": "Cho $A = \\begin{pmatrix} 1 & -1 \\\\ 1 & 1 \\end{pmatrix}$. Ma trận $A^4$ bằng:",
    "options": [
      "$-4I_2$",
      "$4I_2$",
      "$-2I_2$",
      "$8I_2$"
    ],
    "answerIndex": 0,
    "explanation": "$A^2 = \\begin{pmatrix} 0 & -2 \\\\ 2 & 0 \\end{pmatrix} \\Rightarrow A^4 = (A^2)^2 = \\begin{pmatrix} -4 & 0 \\\\ 0 & -4 \\end{pmatrix} = -4I_2$."
  },
  {
    "id": "T2-12",
    "topic": "ma-tran-nghich-dao",
    "topicLabel": "Ma trận & Nghịch đảo",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §3",
    "stem": "Ma trận nghịch đảo của ma trận sơ cấp $E = \\begin{pmatrix} 1 & 0 & 2 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$ là:",
    "options": [
      "$\\begin{pmatrix} 1 & 0 & -2 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 0 & 2 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ -2 & 0 & 1 \\end{pmatrix}$",
      "$\\begin{pmatrix} -1 & 0 & 2 \\\\ 0 & -1 & 0 \\\\ 0 & 0 & -1 \\end{pmatrix}$"
    ],
    "answerIndex": 0,
    "explanation": "$E$ tương ứng phép biến đổi $d_1 \\leftarrow d_1 + 2d_3$, nên $E^{-1}$ ứng với phép ngược lại $d_1 \\leftarrow d_1 - 2d_3$."
  },
  {
    "id": "T2-13",
    "topic": "ma-tran-nghich-dao",
    "topicLabel": "Ma trận & Nghịch đảo",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §3",
    "stem": "Hạng của ma trận $A = \\begin{pmatrix} 1 & 2 & -1 & 3 \\\\ 2 & 4 & -2 & 6 \\\\ 1 & 3 & 0 & 4 \\end{pmatrix}$ là:",
    "options": [
      "$2$",
      "$3$",
      "$1$",
      "$4$"
    ],
    "answerIndex": 0,
    "explanation": "Dòng $2$ bằng $2$ lần dòng $1$ nên khử thành dòng $0$; $d_3 - d_1 = (0, 1, 1, 1)$ độc lập với $d_1$, suy ra $\\text{rank}(A) = 2$."
  },
  {
    "id": "T2-14",
    "topic": "ma-tran-nghich-dao",
    "topicLabel": "Ma trận & Nghịch đảo",
    "difficulty": "Cơ bản",
    "source": "Tổng hợp HNUE 2021",
    "stem": "Cho $A, B$ là hai ma trận vuông cùng cấp. Đẳng thức nào sau đây **SAI** nói chung?",
    "options": [
      "$(A + B)^T = A^T + B^T$",
      "$(AB)^T = A^T B^T$",
      "$(AB)^T = B^T A^T$",
      "$(kA)^T = k A^T$"
    ],
    "answerIndex": 1,
    "explanation": "Chuyển vị của tích đảo ngược thứ tự: $(AB)^T = B^T A^T$, nói chung không bằng $A^T B^T$."
  },
  {
    "id": "T2-15",
    "topic": "ma-tran-nghich-dao",
    "topicLabel": "Ma trận & Nghịch đảo",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §3",
    "stem": "Tìm ma trận $X$ thỏa mãn $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} X = \\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$:",
    "options": [
      "$\\begin{pmatrix} -3 & -4 \\\\ 4 & 5 \\end{pmatrix}$",
      "$\\begin{pmatrix} 3 & 4 \\\\ -4 & -5 \\end{pmatrix}$",
      "$\\begin{pmatrix} -3 & 4 \\\\ -4 & 5 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$"
    ],
    "answerIndex": 0,
    "explanation": "$X = A^{-1}B$. Với $A^{-1} = -\\frac{1}{2}\\begin{pmatrix} 4 & -2 \\\\ -3 & 1 \\end{pmatrix}$, nhân vào $B$ được $\\begin{pmatrix} -3 & -4 \\\\ 4 & 5 \\end{pmatrix}$."
  },
  {
    "id": "T2-16",
    "topic": "ma-tran-nghich-dao",
    "topicLabel": "Ma trận & Nghịch đảo",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §3",
    "stem": "Ma trận nghịch đảo của $A = \\begin{pmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 1 \\end{pmatrix}$ là:",
    "options": [
      "$\\begin{pmatrix} 1 & -1 & 1 \\\\ 0 & 1 & -1 \\\\ 0 & 0 & 1 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & -1 & -1 \\\\ 0 & 1 & -1 \\\\ 0 & 0 & 1 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 1 & -1 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 1 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & -1 \\\\ 0 & 0 & 1 \\end{pmatrix}$"
    ],
    "answerIndex": 0,
    "explanation": "Đặt $A = I + N$ với $N^3 = 0$, khi đó $A^{-1} = I - N + N^2 = \\begin{pmatrix} 1 & -1 & 1 \\\\ 0 & 1 & -1 \\\\ 0 & 0 & 1 \\end{pmatrix}$."
  },
  {
    "id": "T2-17",
    "topic": "ma-tran-nghich-dao",
    "topicLabel": "Ma trận & Nghịch đảo",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §3",
    "stem": "Cho ma trận vuông $A$ thỏa mãn $A^2 - 3A + 2I = 0$. Ma trận nghịch đảo $A^{-1}$ bằng:",
    "options": [
      "$\\frac{1}{2}(3I - A)$",
      "$\\frac{1}{2}(A - 3I)$",
      "$3I - A$",
      "$A - 3I$"
    ],
    "answerIndex": 0,
    "explanation": "Từ $A(3I - A) = 2I \\Rightarrow A \\cdot \\left[\\frac{1}{2}(3I - A)\\right] = I$, suy ra $A^{-1} = \\frac{1}{2}(3I - A)$."
  },
  {
    "id": "T2-18",
    "topic": "ma-tran-nghich-dao",
    "topicLabel": "Ma trận & Nghịch đảo",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §3",
    "stem": "Ma trận $A$ được gọi là ma trận đối xứng nếu:",
    "options": [
      "$A^T = A$",
      "$A^T = -A$",
      "$A^{-1} = A$",
      "$A^2 = A$"
    ],
    "answerIndex": 0,
    "explanation": "Theo định nghĩa, ma trận vuông $A$ đối xứng khi chuyển vị của nó bằng chính nó: $A^T = A$."
  },
  {
    "id": "T3-01",
    "topic": "dinh-thuc",
    "topicLabel": "Định thức của ma trận",
    "difficulty": "Đề thi HNUE",
    "source": "Đề K70 - Câu 1b",
    "stem": "Cho $A = \\begin{pmatrix} 3 & 1 \\\\ 1 & 0 \\\\ -2 & m \\end{pmatrix}$ và $B = \\begin{pmatrix} -1 & 4 & 2 \\\\ 1 & 2 & 0 \\end{pmatrix}$. Giá trị thực của $m$ để $\\det(AB + 2I_3) = 4$ là:",
    "options": [
      "$m = 0$",
      "$m = 1$",
      "$m = -1$",
      "$m = 2$"
    ],
    "answerIndex": 0,
    "explanation": "Tính $AB + 2I_3$ rồi khai triển định thức được $\\det(AB+2I_3) = 4 - 20m = 4 \\Leftrightarrow m = 0$."
  },
  {
    "id": "T3-02",
    "topic": "dinh-thuc",
    "topicLabel": "Định thức của ma trận",
    "difficulty": "Đề thi HNUE",
    "source": "Đề 73316 - Câu 1b",
    "stem": "Cho $A = \\begin{pmatrix} 1 & 0 \\\\ -1 & -1 \\\\ 0 & 2 \\end{pmatrix}$ và $B = \\begin{pmatrix} 1 & -1 & 3 \\\\ 2 & 1 & m \\end{pmatrix}$. Giá trị của $m$ để $\\det(AB - I_3) = 7$ là:",
    "options": [
      "$m = -1$",
      "$m = 1$",
      "$m = 2$",
      "$m = 0$"
    ],
    "answerIndex": 1,
    "explanation": "Ta có $\\det(AB - I_3) = 9 - 2m$. Giải $9 - 2m = 7 \\Leftrightarrow m = 1$."
  },
  {
    "id": "T3-03",
    "topic": "dinh-thuc",
    "topicLabel": "Định thức của ma trận",
    "difficulty": "Cơ bản",
    "source": "Tổng hợp HNUE 2021",
    "stem": "Cho $A$ là ma trận vuông cấp $3$ có $\\det(A) = 2$. Giá trị của $\\det(3A)$ là:",
    "options": [
      "$6$",
      "$18$",
      "$54$",
      "$27$"
    ],
    "answerIndex": 2,
    "explanation": "Với ma trận vuông cấp $n$, $\\det(kA) = k^n \\det(A)$. Do đó $\\det(3A) = 3^3 \\cdot 2 = 54$."
  },
  {
    "id": "T3-04",
    "topic": "dinh-thuc",
    "topicLabel": "Định thức của ma trận",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §4",
    "stem": "Cho $A, B$ là các ma trận vuông cấp $4$ với $\\det(A) = -2$ và $\\det(B) = 3$. Giá trị của $\\det(2 A^T B^{-1})$ là:",
    "options": [
      "$-\\frac{32}{3}$",
      "$-\\frac{4}{3}$",
      "$\\frac{32}{3}$",
      "$-\\frac{16}{3}$"
    ],
    "answerIndex": 0,
    "explanation": "$\\det(2 A^T B^{-1}) = 2^4 \\cdot \\det(A^T) \\cdot \\frac{1}{\\det(B)} = 16 \\cdot (-2) \\cdot \\frac{1}{3} = -\\frac{32}{3}$."
  },
  {
    "id": "T3-05",
    "topic": "dinh-thuc",
    "topicLabel": "Định thức của ma trận",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §4",
    "stem": "Định thức của ma trận $M = \\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & -2 & 5 \\\\ 0 & 0 & 4 \\end{pmatrix}$ bằng:",
    "options": [
      "$-8$",
      "$8$",
      "$24$",
      "$0$"
    ],
    "answerIndex": 0,
    "explanation": "$M$ là ma trận tam giác trên nên $\\det(M) = 1 \\cdot (-2) \\cdot 4 = -8$."
  },
  {
    "id": "T3-06",
    "topic": "dinh-thuc",
    "topicLabel": "Định thức của ma trận",
    "difficulty": "Vận dụng",
    "source": "Tổng hợp HNUE 2021",
    "stem": "Tất cả các giá trị thực của $m$ để định thức $\\begin{vmatrix} m & 1 & 1 \\\\ 1 & m & 1 \\\\ 1 & 1 & m \\end{vmatrix} \\ne 0$ là:",
    "options": [
      "$m \\ne 1$ và $m \\ne -2$",
      "$m \\ne 1$ và $m \\ne 2$",
      "$m \\ne -1$ và $m \\ne 2$",
      "$m \\ne 0$ và $m \\ne 1$"
    ],
    "answerIndex": 0,
    "explanation": "Cộng các cột vào cột 1 được $(m+2)(m-1)^2 \\ne 0 \\Leftrightarrow m \\ne 1, m \\ne -2$."
  },
  {
    "id": "T3-07",
    "topic": "dinh-thuc",
    "topicLabel": "Định thức của ma trận",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §4",
    "stem": "Giá trị của định thức $\\det \\begin{pmatrix} 1 & 2 & 0 & 1 \\\\ 2 & 5 & 1 & 2 \\\\ 0 & 1 & 3 & 1 \\\\ 1 & 2 & 1 & 3 \\end{pmatrix}$ là:",
    "options": [
      "$3$",
      "$5$",
      "$-3$",
      "$7$"
    ],
    "answerIndex": 0,
    "explanation": "Khử Gauss theo dòng ($d_2 \\leftarrow d_2 - 2d_1$, $d_4 \\leftarrow d_4 - d_1$) đưa về ma trận tam giác trên với tích đường chéo bằng $3$."
  },
  {
    "id": "T3-08",
    "topic": "dinh-thuc",
    "topicLabel": "Định thức của ma trận",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §4",
    "stem": "Nếu đổi chỗ hai dòng $i$ và $j$ ($i \\ne j$) của một ma trận vuông $A$, định thức của ma trận mới:",
    "options": [
      "Không thay đổi",
      "Đổi dấu thành $-\\det(A)$",
      "Bằng $0$",
      "Bằng $2\\det(A)$"
    ],
    "answerIndex": 1,
    "explanation": "Đổi chỗ hai dòng (hoặc hai cột) bất kì làm định thức đổi dấu."
  },
  {
    "id": "T3-09",
    "topic": "dinh-thuc",
    "topicLabel": "Định thức của ma trận",
    "difficulty": "Đề thi HNUE",
    "source": "Đề K70 (Đề 3) - Câu 1b",
    "stem": "Cho $A = \\begin{pmatrix} 2 & -1 & 1 \\\\ 3 & 2 & a \\end{pmatrix}$ và $B = \\begin{pmatrix} -1 & 1 \\\\ 0 & 3 \\\\ 1 & 4 \\end{pmatrix}$. Giá trị thực của $a$ để $\\det(BA) = 0$ là:",
    "options": [
      "Mọi $a \\in \\mathbb{R}$",
      "Chỉ $a = 1$",
      "Chỉ $a = 0$",
      "Không có giá trị $a$ nào"
    ],
    "answerIndex": 0,
    "explanation": "$BA$ là ma trận $3 \\times 3$ nhưng $\\text{rank}(BA) \\le \\min(\\text{rank}(B), \\text{rank}(A)) \\le 2 < 3$, nên $\\det(BA) = 0$ với mọi $a \\in \\mathbb{R}$."
  },
  {
    "id": "T3-10",
    "topic": "dinh-thuc",
    "topicLabel": "Định thức của ma trận",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §4",
    "stem": "Giá trị của định thức Vandermonde $\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 4 & 9 \\end{vmatrix}$ là:",
    "options": [
      "$2$",
      "$6$",
      "$-2$",
      "$1$"
    ],
    "answerIndex": 0,
    "explanation": "Theo công thức định thức Vandermonde: $(2-1)(3-1)(3-2) = 1 \\cdot 2 \\cdot 1 = 2$."
  },
  {
    "id": "T3-11",
    "topic": "dinh-thuc",
    "topicLabel": "Định thức của ma trận",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §4",
    "stem": "Cho $A$ là ma trận phản đối xứng cấp $5$ ($A^T = -A$). Giá trị của $\\det(A)$ là:",
    "options": [
      "$0$",
      "$1$",
      "$-1$",
      "Chưa xác định"
    ],
    "answerIndex": 0,
    "explanation": "$\\det(A) = \\det(A^T) = \\det(-A) = (-1)^5 \\det(A) = -\\det(A) \\Rightarrow 2\\det(A) = 0 \\Rightarrow \\det(A) = 0$."
  },
  {
    "id": "T3-12",
    "topic": "dinh-thuc",
    "topicLabel": "Định thức của ma trận",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §4",
    "stem": "Tính định thức $\\begin{vmatrix} 2 & 1 & -1 \\\\ 1 & 3 & 2 \\\\ -1 & 0 & 4 \\end{vmatrix}$:",
    "options": [
      "$15$",
      "$11$",
      "$-15$",
      "$21$"
    ],
    "answerIndex": 0,
    "explanation": "Khai triển theo cột 1 hoặc quy tắc Sarrus cho kết quả $15$."
  },
  {
    "id": "T3-13",
    "topic": "dinh-thuc",
    "topicLabel": "Định thức của ma trận",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §4",
    "stem": "Cho $A$ là ma trận vuông cấp $n$ thỏa mãn $A^2 = A$ và $\\det(A) \\ne 0$. Giá trị của $\\det(A)$ là:",
    "options": [
      "$1$",
      "$-1$",
      "$0$",
      "$n$"
    ],
    "answerIndex": 0,
    "explanation": "$A^2 = A \\Rightarrow (\\det A)^2 = \\det A$. Vì $\\det A \\ne 0$ nên $\\det A = 1$."
  },
  {
    "id": "T3-14",
    "topic": "dinh-thuc",
    "topicLabel": "Định thức của ma trận",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §4",
    "stem": "Cho $A$ vuông cấp $n$ có $A^T A = I_n$ (ma trận trực giao). Các giá trị có thể của $\\det(A)$ là:",
    "options": [
      "$\\pm 1$",
      "Chỉ $1$",
      "$0$ hoặc $1$",
      "$\\pm n$"
    ],
    "answerIndex": 0,
    "explanation": "$\\det(A^T A) = \\det(I_n) \\Rightarrow (\\det A)^2 = 1 \\Rightarrow \\det(A) = \\pm 1$."
  },
  {
    "id": "T3-15",
    "topic": "dinh-thuc",
    "topicLabel": "Định thức của ma trận",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §4",
    "stem": "Định thức $\\begin{vmatrix} 1 & 2 & 3 \\\\ 2 & m & 6 \\\\ 3 & 6 & 9 \\end{vmatrix}$ bằng $0$ với:",
    "options": [
      "Mọi $m \\in \\mathbb{R}$",
      "Chỉ $m = 4$",
      "Chỉ $m = 0$",
      "Không có $m$ nào"
    ],
    "answerIndex": 0,
    "explanation": "Dòng $3$ bằng $3$ lần dòng $1$ nên hai dòng tỉ lệ với nhau, suy ra định thức luôn bằng $0$ với mọi $m$."
  },
  {
    "id": "T3-16",
    "topic": "dinh-thuc",
    "topicLabel": "Định thức của ma trận",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §4",
    "stem": "Số hạng $a_{14} a_{22} a_{31} a_{43}$ trong khai triển định thức cấp $4$ mang dấu gì?",
    "options": [
      "Dấu $+$",
      "Dấu $-$",
      "Không xuất hiện",
      "Tùy giá trị phần tử"
    ],
    "answerIndex": 0,
    "explanation": "Hoán vị chỉ số cột $(4, 2, 1, 3)$ có $4$ nghịch thế: $(4,2), (4,1), (4,3), (2,1)$ (số chẵn), nên mang dấu $(-1)^4 = +$."
  },
  {
    "id": "T4-01",
    "topic": "tri-rieng-cheo-hoa",
    "topicLabel": "Trị riêng & Chéo hóa",
    "difficulty": "Cơ bản",
    "source": "Tổng hợp HNUE 2021",
    "stem": "Các giá trị riêng của ma trận $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 2 \\end{pmatrix}$ là:",
    "options": [
      "$\\lambda = -1$ và $\\lambda = 4$",
      "$\\lambda = 1$ và $\\lambda = -4$",
      "$\\lambda = 2$ và $\\lambda = 3$",
      "$\\lambda = -2$ và $\\lambda = 5$"
    ],
    "answerIndex": 0,
    "explanation": "$\\det(A - \\lambda I) = (1-\\lambda)(2-\\lambda) - 6 = \\lambda^2 - 3\\lambda - 4 = 0 \\Leftrightarrow \\lambda = -1$ hoặc $\\lambda = 4$."
  },
  {
    "id": "T4-02",
    "topic": "tri-rieng-cheo-hoa",
    "topicLabel": "Trị riêng & Chéo hóa",
    "difficulty": "Đề thi HNUE",
    "source": "Đề K70 - Câu 2a",
    "stem": "Tập hợp các giá trị riêng của ma trận $A = \\begin{pmatrix} 2 & 1 & -2 \\\\ -4 & -3 & 2 \\\\ 1 & 1 & -1 \\end{pmatrix}$ là:",
    "options": [
      "$\\{-2, -1, 1\\}$",
      "$\\{-2, 0, 1\\}$",
      "$\\{-1, 1, 2\\}$",
      "$\\{1, 2, 3\\}$"
    ],
    "answerIndex": 0,
    "explanation": "$\\det(A - \\lambda I) = -(\\lambda - 1)(\\lambda + 1)(\\lambda + 2) = 0 \\Rightarrow \\lambda \\in \\{-2, -1, 1\\}$."
  },
  {
    "id": "T4-03",
    "topic": "tri-rieng-cheo-hoa",
    "topicLabel": "Trị riêng & Chéo hóa",
    "difficulty": "Đề thi HNUE",
    "source": "Đề K70 - Câu 2b",
    "stem": "Cho ma trận $A = \\begin{pmatrix} 2 & 1 & -2 \\\\ -4 & -3 & 2 \\\\ 1 & 1 & -1 \\end{pmatrix}$. Giá trị của $\\det(A^{2020} - I_3)$ là:",
    "options": [
      "$0$",
      "$1$",
      "$2^{2020} - 1$",
      "$-1$"
    ],
    "answerIndex": 0,
    "explanation": "Vì $\\lambda = 1$ là trị riêng của $A$, nên $1^{2020} - 1 = 0$ là trị riêng của $A^{2020} - I_3$, suy ra $\\det(A^{2020} - I_3) = 0$."
  },
  {
    "id": "T4-04",
    "topic": "tri-rieng-cheo-hoa",
    "topicLabel": "Trị riêng & Chéo hóa",
    "difficulty": "Đề thi HNUE",
    "source": "Đề 73316 - Câu 2b",
    "stem": "Cho ma trận $A = \\begin{pmatrix} 1 & 2 & -2 \\\\ 2 & 5 & -4 \\\\ 3 & 7 & -6 \\end{pmatrix}$. Giá trị của $\\det(A^{2021} + I_3)$ là:",
    "options": [
      "$0$",
      "$2$",
      "$-2$",
      "$1$"
    ],
    "answerIndex": 0,
    "explanation": "$A$ có trị riêng $\\lambda = -1$, nên $A^{2021} + I_3$ có trị riêng $(-1)^{2021} + 1 = 0 \\Rightarrow \\det(A^{2021} + I_3) = 0$."
  },
  {
    "id": "T4-05",
    "topic": "tri-rieng-cheo-hoa",
    "topicLabel": "Trị riêng & Chéo hóa",
    "difficulty": "Đề thi HNUE",
    "source": "Đề K70 (Đề 3) - Câu 2",
    "stem": "Cho $A = \\begin{pmatrix} -3 & 10 & -4 \\\\ -1 & 4 & -2 \\\\ 1 & -3 & 1 \\end{pmatrix}$. Các giá trị riêng của ma trận $A^{2021}$ là:",
    "options": [
      "$\\{-1, 0, 3^{2021}\\}$",
      "$\\{-1, 0, 3\\}$",
      "$\\{1, 0, 3^{2021}\\}$",
      "$\\{-3^{2021}, 0, 1\\}$"
    ],
    "answerIndex": 0,
    "explanation": "$A$ có các giá trị riêng $-1, 0, 3$, nên $A^{2021}$ có các giá trị riêng $(-1)^{2021}=-1$, $0$, và $3^{2021}$."
  },
  {
    "id": "T4-06",
    "topic": "tri-rieng-cheo-hoa",
    "topicLabel": "Trị riêng & Chéo hóa",
    "difficulty": "Vận dụng",
    "source": "Tổng hợp HNUE 2021",
    "stem": "Cho ma trận $A = \\begin{pmatrix} 0 & 1 & 1 \\\\ 1 & 0 & 1 \\\\ 1 & 1 & 0 \\end{pmatrix}$. Khẳng định nào đúng về $A$?",
    "options": [
      "$A$ có trị riêng $\\lambda = -1$ (bội $2$), $\\lambda = 2$ (bội $1$) và $A$ chéo hóa được",
      "$A$ có $3$ trị riêng phân biệt",
      "$A$ không chéo hóa được vì có nghiệm bội",
      "$A$ chỉ có duy nhất trị riêng $\\lambda = 2$"
    ],
    "answerIndex": 0,
    "explanation": "$\\det(A - \\lambda I) = -(\\lambda + 1)^2(\\lambda - 2) = 0$. Với $\\lambda = -1$, $\\text{rank}(A + I) = 1$, không gian riêng có số chiều $3-1=2$ bằng bội đại số nên $A$ chéo hóa được."
  },
  {
    "id": "T4-07",
    "topic": "tri-rieng-cheo-hoa",
    "topicLabel": "Trị riêng & Chéo hóa",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §5",
    "stem": "Cho $v = \\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}$ là vectơ riêng của $A$ ứng với $\\lambda = 3$. Khi đó $A^2 v$ bằng:",
    "options": [
      "$\\begin{pmatrix} 3 \\\\ -6 \\end{pmatrix}$",
      "$\\begin{pmatrix} 9 \\\\ -18 \\end{pmatrix}$",
      "$\\begin{pmatrix} 6 \\\\ -12 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}$"
    ],
    "answerIndex": 1,
    "explanation": "$Av = 3v \\Rightarrow A^2 v = 3(Av) = 9v = \\begin{pmatrix} 9 \\\\ -18 \\end{pmatrix}$."
  },
  {
    "id": "T4-08",
    "topic": "tri-rieng-cheo-hoa",
    "topicLabel": "Trị riêng & Chéo hóa",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §5",
    "stem": "Điều kiện đủ chắc chắn để một ma trận vuông cấp $n$ chéo hóa được trên $\\mathbb{R}$ là:",
    "options": [
      "Ma trận có $n$ giá trị riêng thực phân biệt",
      "Định thức khác $0$",
      "Vết ma trận khác $0$",
      "Ma trận đối xứng lệch"
    ],
    "answerIndex": 0,
    "explanation": "Ma trận cấp $n$ có $n$ trị riêng thực phân biệt thì $n$ vectơ riêng tương ứng độc lập tuyến tính nên chéo hóa được."
  },
  {
    "id": "T4-09",
    "topic": "tri-rieng-cheo-hoa",
    "topicLabel": "Trị riêng & Chéo hóa",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §5",
    "stem": "Các giá trị riêng của ma trận tam giác $A = \\begin{pmatrix} 2 & 5 & -1 \\\\ 0 & -3 & 4 \\\\ 0 & 0 & 7 \\end{pmatrix}$ là:",
    "options": [
      "$2, -3, 7$",
      "$0, 5, -1$",
      "$2, 3, 7$",
      "$-2, 3, -7$"
    ],
    "answerIndex": 0,
    "explanation": "Các giá trị riêng của ma trận tam giác chính là các phần tử trên đường chéo chính: $2, -3, 7$."
  },
  {
    "id": "T4-10",
    "topic": "tri-rieng-cheo-hoa",
    "topicLabel": "Trị riêng & Chéo hóa",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §5",
    "stem": "Ma trận nào sau đây **KHÔNG** chéo hóa được trên $\\mathbb{R}$?",
    "options": [
      "$\\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$",
      "$\\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 2 \\\\ 0 & 3 \\end{pmatrix}$",
      "$\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$"
    ],
    "answerIndex": 0,
    "explanation": "$A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$ có trị riêng kép $\\lambda = 2$, nhưng $\\text{rank}(A - 2I) = 1 \\Rightarrow \\dim E_2 = 2 - 1 = 1 < 2$, nên không chéo hóa được."
  },
  {
    "id": "T4-11",
    "topic": "tri-rieng-cheo-hoa",
    "topicLabel": "Trị riêng & Chéo hóa",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §5",
    "stem": "Cho ma trận $A = \\begin{pmatrix} 1 & 3 \\\\ 2 & 2 \\end{pmatrix}$ có trị riêng $\\lambda = -1$. Vectơ nào sau đây là vectơ riêng ứng với $\\lambda = -1$?",
    "options": [
      "$\\begin{pmatrix} 3 \\\\ -2 \\end{pmatrix}$",
      "$\\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$",
      "$\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$"
    ],
    "answerIndex": 0,
    "explanation": "Giải $(A + I)x = 0 \\Leftrightarrow \\begin{pmatrix} 2 & 3 \\\\ 2 & 3 \\end{pmatrix}\\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix} = 0 \\Leftrightarrow 2x_1 + 3x_2 = 0$, chọn $x = (3, -2)^T$."
  },
  {
    "id": "T4-12",
    "topic": "tri-rieng-cheo-hoa",
    "topicLabel": "Trị riêng & Chéo hóa",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §5",
    "stem": "Tổng các giá trị riêng (kể cả bội) của ma trận $A = \\begin{pmatrix} 4 & 1 & -2 \\\\ 3 & -5 & 1 \\\\ 0 & 2 & 6 \\end{pmatrix}$ bằng:",
    "options": [
      "$5$",
      "$15$",
      "$-5$",
      "$6$"
    ],
    "answerIndex": 0,
    "explanation": "Tổng các giá trị riêng bằng vết của ma trận: $\\text{tr}(A) = 4 + (-5) + 6 = 5$."
  },
  {
    "id": "T4-13",
    "topic": "tri-rieng-cheo-hoa",
    "topicLabel": "Trị riêng & Chéo hóa",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §5",
    "stem": "Tích các giá trị riêng (kể cả bội) của một ma trận vuông $A$ luôn bằng:",
    "options": [
      "$\\det(A)$",
      "$\\text{tr}(A)$",
      "$\\text{rank}(A)$",
      "$1$"
    ],
    "answerIndex": 0,
    "explanation": "Theo định lý Viète cho đa thức đặc trưng $P_A(\\lambda)$, tích tất cả các giá trị riêng bằng $\\det(A)$."
  },
  {
    "id": "T4-14",
    "topic": "tri-rieng-cheo-hoa",
    "topicLabel": "Trị riêng & Chéo hóa",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §5",
    "stem": "Cho $A$ khả nghịch có một giá trị riêng là $\\lambda = 2$. Giá trị riêng tương ứng của $A^{-1}$ là:",
    "options": [
      "$\\frac{1}{2}$",
      "$-2$",
      "$2$",
      "$4$"
    ],
    "answerIndex": 0,
    "explanation": "$Av = 2v \\Rightarrow v = 2 A^{-1}v \\Rightarrow A^{-1}v = \\frac{1}{2}v$."
  },
  {
    "id": "T4-15",
    "topic": "tri-rieng-cheo-hoa",
    "topicLabel": "Trị riêng & Chéo hóa",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE §5",
    "stem": "Ma trận $A$ không khả nghịch ($\\det(A) = 0$) khi và chỉ khi:",
    "options": [
      "$\\lambda = 0$ là một giá trị riêng của $A$",
      "Mọi giá trị riêng của $A$ đều dương",
      "$A$ không có giá trị riêng nào",
      "$A$ có vết bằng $0$"
    ],
    "answerIndex": 0,
    "explanation": "$\\det(A) = 0 \\Leftrightarrow \\det(A - 0\\cdot I) = 0 \\Leftrightarrow \\lambda = 0$ là nghiệm của đa thức đặc trưng."
  },
  {
    "id": "T4-16",
    "topic": "tri-rieng-cheo-hoa",
    "topicLabel": "Trị riêng & Chéo hóa",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE §5",
    "stem": "Cho $A = P D P^{-1}$ với $D = \\begin{pmatrix} 1 & 0 \\\\ 0 & -2 \\end{pmatrix}$. Khi đó $A^3$ bằng:",
    "options": [
      "$P \\begin{pmatrix} 1 & 0 \\\\ 0 & -8 \\end{pmatrix} P^{-1}$",
      "$P \\begin{pmatrix} 3 & 0 \\\\ 0 & -6 \\end{pmatrix} P^{-1}$",
      "$P \\begin{pmatrix} 1 & 0 \\\\ 0 & 8 \\end{pmatrix} P^{-1}$",
      "$P^3 D P^{-3}$"
    ],
    "answerIndex": 0,
    "explanation": "$A^3 = (PDP^{-1})^3 = P D^3 P^{-1}$ với $D^3 = \\begin{pmatrix} 1^3 & 0 \\\\ 0 & (-2)^3 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & -8 \\end{pmatrix}$."
  },
  {
    "id": "T5-01",
    "topic": "he-pttt",
    "topicLabel": "Hệ PTTT (Gauss & Cramer)",
    "difficulty": "Đề thi HNUE",
    "source": "Đề K70 - Câu 3",
    "stem": "Hệ phương trình $\\begin{cases} -2x_1 + 3x_2 - x_3 + x_4 = -1 \\\\ 3x_1 + 2x_2 + x_3 - 5x_4 = 1 \\\\ x_1 + 4x_3 + 2x_4 = 7 \\\\ 2x_1 + 5x_2 + x_3 - x_4 = 5 \\end{cases}$ có nghiệm duy nhất là:",
    "options": [
      "$(27/22, 1/2, 43/44, 41/44)$",
      "$(1, -1, 2, 1)$",
      "$(2, 1, 1, -1)$",
      "$(0, 1, 2, -1)$"
    ],
    "answerIndex": 0,
    "explanation": "Khử Gauss hệ phương trình cho nghiệm duy nhất $(27/22, 1/2, 43/44, 41/44)$."
  },
  {
    "id": "T5-02",
    "topic": "he-pttt",
    "topicLabel": "Hệ PTTT (Gauss & Cramer)",
    "difficulty": "Đề thi HNUE",
    "source": "Đề 73316 - Câu 3",
    "stem": "Xét hệ phương trình $\\begin{cases} x_1 + x_2 - x_3 + 2x_4 = 1 \\\\ 2x_1 + x_3 - x_4 = -4 \\\\ x_1 - x_2 + 3x_3 - 5x_4 = -8 \\\\ -x_1 + 3x_2 - 6x_3 + 10x_4 = 14 \\end{cases}$. Số nghiệm của hệ là:",
    "options": [
      "Vô nghiệm",
      "Nghiệm duy nhất",
      "Vô số nghiệm phụ thuộc $2$ tham số",
      "Vô số nghiệm phụ thuộc $1$ tham số"
    ],
    "answerIndex": 3,
    "explanation": "Khử Gauss cho $\\text{rank}(A) = \\text{rank}(A \\mid b) = 3 < 4$, nên hệ có vô số nghiệm phụ thuộc $4 - 3 = 1$ tham số tự do."
  },
  {
    "id": "T5-03",
    "topic": "he-pttt",
    "topicLabel": "Hệ PTTT (Gauss & Cramer)",
    "difficulty": "Đề thi HNUE",
    "source": "Đề K70 (Đề 3) - Câu 3",
    "stem": "Nghiệm của hệ $\\begin{cases} 2x_1 + 3x_2 - x_3 + 2x_4 = 6 \\\\ -3x_1 + 5x_3 + 4x_4 = -7 \\\\ x_1 - 2x_2 + 4x_3 - x_4 = -2 \\\\ 4x_1 + 2x_2 + 3x_4 = 5 \\end{cases}$ là:",
    "options": [
      "$(1, 2, 0, -1)$",
      "$(1, 2, -2, 0)$",
      "$(2, 1, -1, 1)$",
      "$(0, 2, -1, 1)$"
    ],
    "answerIndex": 0,
    "explanation": "Giải hệ bằng phương pháp khử Gauss cho nghiệm duy nhất $(1, 2, 0, -1)$."
  },
  {
    "id": "T5-04",
    "topic": "he-pttt",
    "topicLabel": "Hệ PTTT (Gauss & Cramer)",
    "difficulty": "Cơ bản",
    "source": "Đề mẫu MATH 160",
    "stem": "Hệ phương trình tuyến tính thuần nhất $Ax = 0$ với $A$ vuông cấp $n$ có $\\det(A) \\ne 0$ thì hệ có:",
    "options": [
      "Đúng một nghiệm",
      "Vô số nghiệm",
      "Vô nghiệm",
      "Chưa đủ dữ kiện"
    ],
    "answerIndex": 0,
    "explanation": "Khi $\\det(A) \\ne 0$, hệ là hệ Cramer nên có nghiệm duy nhất là nghiệm tầm thường $x = 0$."
  },
  {
    "id": "T5-05",
    "topic": "he-pttt",
    "topicLabel": "Hệ PTTT (Gauss & Cramer)",
    "difficulty": "Cơ bản",
    "source": "Tổng hợp HNUE 2021",
    "stem": "Theo định lý Kronecker-Capelli, hệ $Ax = b$ có nghiệm khi và chỉ khi:",
    "options": [
      "$\\text{rank}(A) = \\text{rank}(A \\mid b)$",
      "$\\text{rank}(A) < \\text{rank}(A \\mid b)$",
      "$\\det(A) = 0$",
      "$b = 0$"
    ],
    "answerIndex": 0,
    "explanation": "Điều kiện cần và đủ để hệ $Ax = b$ có nghiệm là hạng ma trận hệ số bằng hạng ma trận mở rộng."
  },
  {
    "id": "T5-06",
    "topic": "he-pttt",
    "topicLabel": "Hệ PTTT (Gauss & Cramer)",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE Ch.II",
    "stem": "Cho hệ Cramer $\\begin{cases} x + 2y = 5 \\\\ 3x - y = 1 \\end{cases}$. Giá trị $x$ tính theo quy tắc Cramer là:",
    "options": [
      "$x = 1$",
      "$x = 2$",
      "$x = -1$",
      "$x = 3$"
    ],
    "answerIndex": 0,
    "explanation": "$D = \\begin{vmatrix} 1 & 2 \\\\ 3 & -1 \\end{vmatrix} = -7$, $D_x = \\begin{vmatrix} 5 & 2 \\\\ 1 & -1 \\end{vmatrix} = -7 \\Rightarrow x = \\frac{D_x}{D} = 1$."
  },
  {
    "id": "T5-07",
    "topic": "he-pttt",
    "topicLabel": "Hệ PTTT (Gauss & Cramer)",
    "difficulty": "Vận dụng",
    "source": "Tổng hợp HNUE 2021",
    "stem": "Hệ thuần nhất $\\begin{cases} m x + y + z = 0 \\\\ x + m y + z = 0 \\\\ x + y + m z = 0 \\end{cases}$ chỉ có nghiệm tầm thường khi và chỉ khi:",
    "options": [
      "$m \\ne 1$ và $m \\ne -2$",
      "$m = 1$ hoặc $m = -2$",
      "$m \\ne 0$",
      "$m \\ne -1$"
    ],
    "answerIndex": 0,
    "explanation": "Hệ chỉ có nghiệm tầm thường $\\Leftrightarrow \\det(A) = (m+2)(m-1)^2 \\ne 0 \\Leftrightarrow m \\ne 1$ và $m \\ne -2$."
  },
  {
    "id": "T5-08",
    "topic": "he-pttt",
    "topicLabel": "Hệ PTTT (Gauss & Cramer)",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE Ch.II",
    "stem": "Hệ $3$ phương trình, $5$ ẩn có $\\text{rank}(A) = \\text{rank}(A \\mid b) = 3$. Tập nghiệm phụ thuộc vào bao nhiêu tham số tự do?",
    "options": [
      "$2$",
      "$3$",
      "$5$",
      "$0$"
    ],
    "answerIndex": 0,
    "explanation": "Số tham số tự do bằng $n - \\text{rank}(A) = 5 - 3 = 2$."
  },
  {
    "id": "T5-09",
    "topic": "he-pttt",
    "topicLabel": "Hệ PTTT (Gauss & Cramer)",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE Ch.II",
    "stem": "Với giá trị nào của $m$ thì hệ $\\begin{cases} x + y = 2 \\\\ 2x + 2y = m \\end{cases}$ vô nghiệm?",
    "options": [
      "$m \\ne 4$",
      "$m = 4$",
      "$m = 2$",
      "Không có $m$ nào"
    ],
    "answerIndex": 0,
    "explanation": "Ta có $\\text{rank}(A) = 1$. Để hệ vô nghiệm cần $\\text{rank}(A \\mid b) = 2 \\Leftrightarrow m \\ne 4$."
  },
  {
    "id": "T5-10",
    "topic": "he-pttt",
    "topicLabel": "Hệ PTTT (Gauss & Cramer)",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE Ch.II",
    "stem": "Hệ thuần nhất $Ax = 0$ có $4$ phương trình và $5$ ẩn thì:",
    "options": [
      "Luôn có nghiệm không tầm thường",
      "Chỉ có nghiệm tầm thường",
      "Có thể vô nghiệm",
      "Có nghiệm duy nhất khi $\text{rank}(A)=4$"
    ],
    "answerIndex": 0,
    "explanation": "Vì $\\text{rank}(A) \\le 4 < 5$ (số ẩn), hệ luôn có ít nhất $5 - 4 = 1$ ẩn tự do nên luôn có vô số nghiệm (có nghiệm không tầm thường)."
  },
  {
    "id": "T5-11",
    "topic": "he-pttt",
    "topicLabel": "Hệ PTTT (Gauss & Cramer)",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE Ch.II",
    "stem": "Nghiệm của hệ $\\begin{cases} x + y + z = 6 \\\\ x - y + 2z = 5 \\\\ 2x + y - z = 1 \\end{cases}$ là:",
    "options": [
      "$(1, 2, 3)$",
      "$(2, 1, 3)$",
      "$(1, 3, 2)$",
      "$(3, 2, 1)$"
    ],
    "answerIndex": 0,
    "explanation": "Thay hoặc khử Gauss: $1+2+3=6$, $1-2+6=5$, $2+2-3=1$, nghiệm duy nhất $(1, 2, 3)$."
  },
  {
    "id": "T5-12",
    "topic": "he-pttt",
    "topicLabel": "Hệ PTTT (Gauss & Cramer)",
    "difficulty": "Đề thi HNUE",
    "source": "Đề 73316 - Câu 4B",
    "stem": "Đoạn mạch gồm $R_1 = 36\\Omega$ nối tiếp với mạch rẽ song song $R_2 = 90\\Omega, R_3 = 60\\Omega$, hiệu điện thế $U = 60\\text{V}$. Lập hệ Định luật Kirchhoff tìm cường độ dòng điện $(I_1, I_2, I_3)$:",
    "options": [
      "$(I_1, I_2, I_3) = \\left(\\frac{5}{6}, \\frac{1}{3}, \\frac{1}{2}\\right)\\text{ A}$",
      "$(I_1, I_2, I_3) = \\left(1, \\frac{1}{2}, \\frac{1}{2}\\right)\\text{ A}$",
      "$(I_1, I_2, I_3) = \\left(\\frac{5}{6}, \\frac{1}{2}, \\frac{1}{3}\\right)\\text{ A}$",
      "$(I_1, I_2, I_3) = \\left(\\frac{2}{3}, \\frac{1}{3}, \\frac{1}{3}\\right)\\text{ A}$"
    ],
    "answerIndex": 0,
    "explanation": "Hệ: $I_1 - I_2 - I_3 = 0$, $90I_2 - 60I_3 = 0$, $36I_1 + 90I_2 = 60$. Giải ra $I_1 = \\frac{5}{6}\\text{A}$, $I_2 = \\frac{1}{3}\\text{A}$, $I_3 = \\frac{1}{2}\\text{A}$."
  },
  {
    "id": "T5-13",
    "topic": "he-pttt",
    "topicLabel": "Hệ PTTT (Gauss & Cramer)",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE Ch.II",
    "stem": "Cho hệ $\\begin{cases} x + y + z = 1 \\\\ x + 2y + 3z = 2 \\\\ 2x + 3y + mz = 3 \\end{cases}$. Hệ có nghiệm duy nhất khi và chỉ khi:",
    "options": [
      "$m \\ne 4$",
      "$m = 4$",
      "$m \\ne 0$",
      "$m \\ne 3$"
    ],
    "answerIndex": 0,
    "explanation": "$\\det(A) = \\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 2 & 3 & m \\end{vmatrix} = m - 4$. Hệ có nghiệm duy nhất $\\Leftrightarrow m \\ne 4$."
  },
  {
    "id": "T5-14",
    "topic": "he-pttt",
    "topicLabel": "Hệ PTTT (Gauss & Cramer)",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE Ch.II",
    "stem": "Nếu $x_1, x_2$ là hai nghiệm phân biệt của hệ không thuần nhất $Ax = b$, thì $x_1 - x_2$ là nghiệm của hệ nào?",
    "options": [
      "Hệ thuần nhất $Ax = 0$",
      "Hệ $Ax = 2b$",
      "Hệ $Ax = b$",
      "Không xác định"
    ],
    "answerIndex": 0,
    "explanation": "$A(x_1 - x_2) = Ax_1 - Ax_2 = b - b = 0$, nên $x_1 - x_2$ là nghiệm của hệ thuần nhất liên kết $Ax = 0$."
  },
  {
    "id": "T5-15",
    "topic": "he-pttt",
    "topicLabel": "Hệ PTTT (Gauss & Cramer)",
    "difficulty": "Vận dụng",
    "source": "Bài giảng HNUE Ch.II",
    "stem": "Không gian nghiệm của hệ thuần nhất $Ax = 0$ ($5$ ẩn, $\\text{rank}(A) = 2$) có số chiều bằng:",
    "options": [
      "$3$",
      "$2$",
      "$5$",
      "$0$"
    ],
    "answerIndex": 0,
    "explanation": "Số chiều không gian nghiệm là $n - \\text{rank}(A) = 5 - 2 = 3$."
  },
  {
    "id": "T5-16",
    "topic": "he-pttt",
    "topicLabel": "Hệ PTTT (Gauss & Cramer)",
    "difficulty": "Cơ bản",
    "source": "Bài giảng HNUE Ch.II",
    "stem": "Phép biến đổi nào sau đây **KHÔNG** thuộc phép biến đổi sơ cấp trên hệ phương trình?",
    "options": [
      "Nhân một phương trình với số $0$",
      "Đổi chỗ hai phương trình",
      "Nhân một phương trình với số $k \\ne 0$",
      "Cộng bội của phương trình này vào phương trình khác"
    ],
    "answerIndex": 0,
    "explanation": "Nhân phương trình với $0$ làm mất thông tin phương trình đó, không giữ nguyên tập nghiệm."
  },
  {
    "id": "T5-17",
    "topic": "he-pttt",
    "topicLabel": "Hệ PTTT (Gauss & Cramer)",
    "difficulty": "Đề thi HNUE",
    "source": "Đề K70 - Câu 4B (Hóa học)",
    "stem": "Trong phân tử $M_2X$ có tổng số hạt ($p, n, e$) là $140$, số hạt mang điện nhiều hơn không mang điện là $44$. Số khối của $M$ lớn hơn $X$ là $23$; tổng số hạt trong nguyên tử $M$ nhiều hơn trong $X$ là $34$. Công thức phân tử $M_2X$ là:",
    "options": [
      "$\\text{K}_2\\text{O}$",
      "$\\text{Na}_2\\text{O}$",
      "$\\text{K}_2\\text{S}$",
      "$\\text{Li}_2\\text{O}$"
    ],
    "answerIndex": 0,
    "explanation": "Lập hệ 4 ẩn $(Z_M, N_M, Z_X, N_X)$: $\\begin{cases} 4Z_M + 2N_M + 2Z_X + N_X = 140 \\\\ 4Z_M - 2N_M + 2Z_X - N_X = 44 \\\\ Z_M + N_M - Z_X - N_X = 23 \\\\ 2Z_M + N_M - 2Z_X - N_X = 34 \\end{cases}$. Giải hệ được $Z_M=19$ ($\\text{K}$), $Z_X=8$ ($\\text{O}$) $\\Rightarrow \\text{K}_2\\text{O}$."
  },
  {
    "id": "T5-18",
    "topic": "he-pttt",
    "topicLabel": "Hệ PTTT (Gauss & Cramer)",
    "difficulty": "Đề thi HNUE",
    "source": "Đề K70 (Đề 3) - Câu 4B (Hóa học)",
    "stem": "Hòa tan hoàn toàn $13{,}4\\text{ g}$ hỗn hợp $X$ gồm $\\text{Mg, Al, Fe}$ vào $\\text{H}_2\\text{SO}_4$ đặc nóng dư thu $12{,}32\\text{ lít SO}_2$ (đktc); mặt khác cho $13{,}4\\text{ g}$ $X$ tác dụng $\\text{HCl}$ dư thu $11{,}2\\text{ lít H}_2$ (đktc). Khối lượng $(\\text{Mg}, \\text{Al}, \\text{Fe})$ lần lượt là:",
    "options": [
      "$(2{,}4\\text{ g};\\; 5{,}4\\text{ g};\\; 5{,}6\\text{ g})$",
      "$(4{,}8\\text{ g};\\; 2{,}7\\text{ g};\\; 5{,}9\\text{ g})$",
      "$(2{,}4\\text{ g};\\; 2{,}7\\text{ g};\\; 8{,}3\\text{ g})$",
      "$(3{,}6\\text{ g};\\; 4{,}2\\text{ g};\\; 5{,}6\\text{ g})$"
    ],
    "answerIndex": 0,
    "explanation": "Đặt số mol là $(x, y, z)$, hệ bảo toàn khối lượng & electron: $\\begin{cases} 24x + 27y + 56z = 13{,}4 \\\\ 2x + 3y + 3z = 2\\cdot 0{,}55 = 1{,}1 \\\\ 2x + 3y + 2z = 2\\cdot 0{,}5 = 1{,}0 \\end{cases} \\Rightarrow x=0{,}1;\\; y=0{,}2;\\; z=0{,}1 \\Rightarrow (2{,}4\\text{ g};\\; 5{,}4\\text{ g};\\; 5{,}6\\text{ g})$."
  },
  {
    "id": "T5-19",
    "topic": "he-pttt",
    "topicLabel": "Hệ PTTT (Gauss & Cramer)",
    "difficulty": "Vận dụng",
    "source": "Ứng dụng Hệ PTTT (Hóa học)",
    "stem": "Dùng hệ phương trình tuyến tính thuần nhất cân bằng phản ứng $a\\,\\text{FeS}_2 + b\\,\\text{O}_2 \\to c\\,\\text{Fe}_2\\text{O}_3 + d\\,\\text{SO}_2$. Bộ hệ số nguyên dương nhỏ nhất $(a, b, c, d)$ là:",
    "options": [
      "$(4, 11, 2, 8)$",
      "$(2, 5, 1, 4)$",
      "$(4, 10, 2, 8)$",
      "$(2, 11, 1, 4)$"
    ],
    "answerIndex": 0,
    "explanation": "Bảo toàn nguyên tố $\\text{Fe, S, O}$ cho hệ thuần nhất: $\\begin{cases} a - 2c = 0 \\\\ 2a - d = 0 \\\\ 2b - 3c - 2d = 0 \\end{cases}$. Chọn $c = 2 \\Rightarrow a = 4, d = 8, b = 11$."
  },
  {
    "id": "T5-20",
    "topic": "he-pttt",
    "topicLabel": "Hệ PTTT (Gauss & Cramer)",
    "difficulty": "Vận dụng",
    "source": "Ứng dụng Hệ PTTT (Hóa học)",
    "stem": "Dùng hệ phương trình tuyến tính cân bằng phản ứng $a\\,\\text{Cu} + b\\,\\text{HNO}_3 \\to c\\,\\text{Cu(NO}_3)_2 + d\\,\\text{NO} + e\\,\\text{H}_2\\text{O}$. Bộ hệ số nguyên dương nhỏ nhất $(a, b, c, d, e)$ là:",
    "options": [
      "$(3, 8, 3, 2, 4)$",
      "$(1, 4, 1, 2, 2)$",
      "$(3, 6, 3, 2, 3)$",
      "$(2, 8, 2, 2, 4)$"
    ],
    "answerIndex": 0,
    "explanation": "Hệ bảo toàn $\\text{Cu, H, N, O}$: $a=c$, $b=2e$, $b=2c+d$, $3b=6c+d+e$. Chọn $d=2 \\Rightarrow a=c=3, e=4, b=8$."
  },
  {
    "id": "T6-01",
    "topic": "so-phuc",
    "topicLabel": "Số phức (Bổ sung K76)",
    "difficulty": "Cơ bản",
    "source": "Chuyên đề Số phức K76",
    "stem": "Phần thực và phần ảo của số phức $z = \\frac{1 + 2i}{1 - i}$ lần lượt là:",
    "options": [
      "$-\\frac{1}{2}$ và $\\frac{3}{2}$",
      "$\\frac{1}{2}$ và $\\frac{3}{2}$",
      "$-\\frac{1}{2}$ và $\\frac{1}{2}$",
      "$\\frac{3}{2}$ và $-\\frac{1}{2}$"
    ],
    "answerIndex": 0,
    "explanation": "$z = \\frac{(1+2i)(1+i)}{1 - i^2} = \\frac{1 + 3i - 2}{2} = -\\frac{1}{2} + \\frac{3}{2}i$."
  },
  {
    "id": "T6-02",
    "topic": "so-phuc",
    "topicLabel": "Số phức (Bổ sung K76)",
    "difficulty": "Cơ bản",
    "source": "Chuyên đề Số phức K76",
    "stem": "Dạng lượng giác của số phức $z = 1 - \\sqrt{3}i$ là:",
    "options": [
      "$2\\left(\\cos\\left(-\\frac{\\pi}{3}\\right) + i\\sin\\left(-\\frac{\\pi}{3}\\right)\\right)$",
      "$2\\left(\\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3}\\right)$",
      "$2\\left(\\cos\\frac{2\\pi}{3} + i\\sin\\frac{2\\pi}{3}\\right)$",
      "$\\sqrt{2}\\left(\\cos\\left(-\\frac{\\pi}{6}\\right) + i\\sin\\left(-\\frac{\\pi}{6}\\right)\\right)$"
    ],
    "answerIndex": 0,
    "explanation": "$|z| = 2$, $\\cos\\varphi = \\frac{1}{2}$, $\\sin\\varphi = -\\frac{\\sqrt{3}}{2} \\Rightarrow \\varphi = -\\frac{\\pi}{3}$."
  },
  {
    "id": "T6-03",
    "topic": "so-phuc",
    "topicLabel": "Số phức (Bổ sung K76)",
    "difficulty": "Vận dụng",
    "source": "Chuyên đề Số phức K76",
    "stem": "Giá trị của $(1 + i)^{10}$ bằng:",
    "options": [
      "$32i$",
      "$-32i$",
      "$32$",
      "$-32$"
    ],
    "answerIndex": 0,
    "explanation": "$1+i = \\sqrt{2}(\\cos\\frac{\\pi}{4} + i\\sin\\frac{\\pi}{4}) \\Rightarrow (1+i)^{10} = 32(\\cos\\frac{5\\pi}{2} + i\\sin\\frac{5\\pi}{2}) = 32i$."
  },
  {
    "id": "T6-04",
    "topic": "so-phuc",
    "topicLabel": "Số phức (Bổ sung K76)",
    "difficulty": "Vận dụng",
    "source": "Chuyên đề Số phức K76",
    "stem": "Áp dụng công thức Moivre, giá trị của $(1 - i\\sqrt{3})^6$ là:",
    "options": [
      "$64$",
      "$-64$",
      "$64i$",
      "$-64i$"
    ],
    "answerIndex": 0,
    "explanation": "$1 - i\\sqrt{3} = 2(\\cos(-\\frac{\\pi}{3}) + i\\sin(-\\frac{\\pi}{3})) \\Rightarrow (1 - i\\sqrt{3})^6 = 2^6(\\cos(-2\\pi) + i\\sin(-2\\pi)) = 64$."
  },
  {
    "id": "T6-05",
    "topic": "so-phuc",
    "topicLabel": "Số phức (Bổ sung K76)",
    "difficulty": "Cơ bản",
    "source": "Chuyên đề Số phức K76",
    "stem": "Nghiệm của phương trình bậc hai $z^2 - 2z + 5 = 0$ trên $\\mathbb{C}$ là:",
    "options": [
      "$z = 1 \\pm 2i$",
      "$z = -1 \\pm 2i$",
      "$z = 2 \\pm i$",
      "$z = 1 \\pm 4i$"
    ],
    "answerIndex": 0,
    "explanation": "$\\Delta' = (-1)^2 - 5 = -4 = (2i)^2 \\Rightarrow z = 1 \\pm 2i$."
  },
  {
    "id": "T6-06",
    "topic": "so-phuc",
    "topicLabel": "Số phức (Bổ sung K76)",
    "difficulty": "Vận dụng",
    "source": "Chuyên đề Số phức K76",
    "stem": "Các căn bậc $3$ của số phức $w = -8$ trên $\\mathbb{C}$ là:",
    "options": [
      "$2\\left(\\cos\\frac{\\pi + 2k\\pi}{3} + i\\sin\\frac{\\pi + 2k\\pi}{3}\\right)$ với $k \\in \\{0, 1, 2\\}$",
      "$2\\left(\\cos\\frac{2k\\pi}{3} + i\\sin\\frac{2k\\pi}{3}\\right)$ với $k \\in \\{0, 1, 2\\}$",
      "$8\\left(\\cos\\frac{\\pi + 2k\\pi}{3} + i\\sin\\frac{\\pi + 2k\\pi}{3}\\right)$ với $k \\in \\{0, 1, 2\\}$",
      "Chỉ có duy nhất $z = -2$"
    ],
    "answerIndex": 0,
    "explanation": "$w = -8 = 8(\\cos\\pi + i\\sin\\pi)$, nên các căn bậc $3$ là $2\\left(\\cos\\frac{\\pi + 2k\\pi}{3} + i\\sin\\frac{\\pi + 2k\\pi}{3}\\right)$ với $k=0,1,2$."
  },
  {
    "id": "T6-07",
    "topic": "so-phuc",
    "topicLabel": "Số phức (Bổ sung K76)",
    "difficulty": "Cơ bản",
    "source": "Chuyên đề Số phức K76",
    "stem": "Cho số phức $z$ thỏa mãn $(2 + i)z + 3 - i = 3 + 4i$. Môđun $|z|$ bằng:",
    "options": [
      "$\\sqrt{5}$",
      "$5$",
      "$\\sqrt{3}$",
      "$3$"
    ],
    "answerIndex": 0,
    "explanation": "$(2+i)z = 5i \\Rightarrow z = \\frac{5i(2-i)}{5} = 1 + 2i \\Rightarrow |z| = \\sqrt{1^2 + 2^2} = \\sqrt{5}$."
  },
  {
    "id": "T6-08",
    "topic": "so-phuc",
    "topicLabel": "Số phức (Bổ sung K76)",
    "difficulty": "Cơ bản",
    "source": "Chuyên đề Số phức K76",
    "stem": "Giá trị của lũy thừa $i^{2026}$ bằng:",
    "options": [
      "$-1$",
      "$1$",
      "$i$",
      "$-i$"
    ],
    "answerIndex": 0,
    "explanation": "$2026 = 4 \\cdot 506 + 2 \\Rightarrow i^{2026} = i^2 = -1$."
  },
  {
    "id": "T6-09",
    "topic": "so-phuc",
    "topicLabel": "Số phức (Bổ sung K76)",
    "difficulty": "Cơ bản",
    "source": "Chuyên đề Số phức K76",
    "stem": "Số phức nghịch đảo $z^{-1}$ của $z = 3 + 4i$ là:",
    "options": [
      "$\\frac{3}{25} - \\frac{4}{25}i$",
      "$\\frac{3}{25} + \\frac{4}{25}i$",
      "$\\frac{3}{5} - \\frac{4}{5}i$",
      "$3 - 4i$"
    ],
    "answerIndex": 0,
    "explanation": "$z^{-1} = \\frac{\\bar{z}}{|z|^2} = \\frac{3 - 4i}{3^2 + 4^2} = \\frac{3}{25} - \\frac{4}{25}i$."
  },
  {
    "id": "T6-10",
    "topic": "so-phuc",
    "topicLabel": "Số phức (Bổ sung K76)",
    "difficulty": "Vận dụng",
    "source": "Chuyên đề Số phức K76",
    "stem": "Môđun của số phức $z = \\frac{(1 + i)^4 (3 - 4i)}{2 + i}$ là:",
    "options": [
      "$4\\sqrt{5}$",
      "$2\\sqrt{5}$",
      "$20$",
      "$8\\sqrt{5}$"
    ],
    "answerIndex": 0,
    "explanation": "$|z| = \\frac{|1+i|^4 |3-4i|}{|2+i|} = \\frac{(\\sqrt{2})^4 \\cdot 5}{\\sqrt{5}} = 4\\sqrt{5}$."
  },
  {
    "id": "T6-11",
    "topic": "so-phuc",
    "topicLabel": "Số phức (Bổ sung K76)",
    "difficulty": "Cơ bản",
    "source": "Chuyên đề Số phức K76",
    "stem": "Một acgumen của số phức $z = -2 + 2i$ là:",
    "options": [
      "$\\frac{3\\pi}{4}$",
      "$\\frac{\\pi}{4}$",
      "$-\\frac{\\pi}{4}$",
      "$\\frac{5\\pi}{4}$"
    ],
    "answerIndex": 0,
    "explanation": "$|z| = 2\\sqrt{2}$, $\\cos\\varphi = -\\frac{\\sqrt{2}}{2}$, $\\sin\\varphi = \\frac{\\sqrt{2}}{2}$ (góc phần tư II) $\\Rightarrow \\varphi = \\frac{3\\pi}{4}$."
  },
  {
    "id": "T6-12",
    "topic": "so-phuc",
    "topicLabel": "Số phức (Bổ sung K76)",
    "difficulty": "Vận dụng",
    "source": "Chuyên đề Số phức K76",
    "stem": "Trong $\\mathbb{C}$, phương trình $z^4 - 16 = 0$ có các nghiệm là:",
    "options": [
      "$\\pm 2$ và $\\pm 2i$",
      "Chỉ $\\pm 2$",
      "$\\pm 4$ và $\\pm 4i$",
      "$2 \\pm 2i$"
    ],
    "answerIndex": 0,
    "explanation": "$z^4 - 16 = (z^2 - 4)(z^2 + 4) = 0 \\Leftrightarrow z = \\pm 2$ hoặc $z = \\pm 2i$."
  },
  {
    "id": "T6-13",
    "topic": "so-phuc",
    "topicLabel": "Số phức (Bổ sung K76)",
    "difficulty": "Vận dụng",
    "source": "Chuyên đề Số phức K76",
    "stem": "Tìm số phức $z$ thỏa mãn $z + 2\\bar{z} = 6 - 3i$:",
    "options": [
      "$2 + 3i$",
      "$2 - 3i$",
      "$-2 + 3i$",
      "$3 + 2i$"
    ],
    "answerIndex": 0,
    "explanation": "Đặt $z = x + yi \\Rightarrow (x + yi) + 2(x - yi) = 3x - yi = 6 - 3i \\Rightarrow x = 2, y = 3 \\Rightarrow z = 2 + 3i$."
  },
  {
    "id": "T6-14",
    "topic": "so-phuc",
    "topicLabel": "Số phức (Bổ sung K76)",
    "difficulty": "Vận dụng",
    "source": "Chuyên đề Số phức K76",
    "stem": "Số phức $z = (\\sqrt{3} + i)^n$ là một số thực khi và chỉ khi ($n \\in \\mathbb{Z}^+$):",
    "options": [
      "$n$ chia hết cho $6$",
      "$n$ chia hết cho $3$",
      "$n$ chia hết cho $2$",
      "$n$ chia hết cho $4$"
    ],
    "answerIndex": 0,
    "explanation": "$\\sqrt{3}+i = 2(\\cos\\frac{\\pi}{6} + i\\sin\\frac{\\pi}{6}) \\Rightarrow z = 2^n(\\cos\\frac{n\\pi}{6} + i\\sin\\frac{n\\pi}{6})$. $z \\in \\mathbb{R} \\Leftrightarrow \\sin\\frac{n\\pi}{6} = 0 \\Leftrightarrow n \\vdots 6$."
  },
  {
    "id": "T6-15",
    "topic": "so-phuc",
    "topicLabel": "Số phức (Bổ sung K76)",
    "difficulty": "Cơ bản",
    "source": "Chuyên đề Số phức K76",
    "stem": "Tập hợp điểm biểu diễn số phức $z$ thỏa mãn $|z - 1 + 2i| = 3$ trên mặt phẳng phức là:",
    "options": [
      "Đường tròn tâm $I(1, -2)$, bán kính $R = 3$",
      "Đường tròn tâm $I(-1, 2)$, bán kính $R = 3$",
      "Đường tròn tâm $I(1, -2)$, bán kính $R = 9$",
      "Đường thẳng đi qua $(1, -2)$"
    ],
    "answerIndex": 0,
    "explanation": "$|z - (1 - 2i)| = 3$ là quỹ tích điểm cách $I(1, -2)$ một khoảng bằng $3$."
  },
  {
    "id": "T6-16",
    "topic": "so-phuc",
    "topicLabel": "Số phức (Bổ sung K76)",
    "difficulty": "Vận dụng",
    "source": "Chuyên đề Số phức K76",
    "stem": "Hai căn bậc hai của số phức $w = 2i$ là:",
    "options": [
      "$\\pm (1 + i)$",
      "$\\pm (1 - i)$",
      "$\\pm \\sqrt{2}i$",
      "$\\pm 2i$"
    ],
    "answerIndex": 0,
    "explanation": "Vì $(1+i)^2 = 1 + 2i - 1 = 2i$, nên hai căn bậc hai của $2i$ là $\\pm(1 + i)$."
  },
  {
    "id": "T6-17",
    "topic": "so-phuc",
    "topicLabel": "Số phức (Bổ sung K76)",
    "difficulty": "Vận dụng",
    "source": "Chuyên đề Số phức K76",
    "stem": "Cho phương trình $z^2 + bz + c = 0$ ($b, c \\in \\mathbb{R}$) nhận $z_1 = 2 - 3i$ làm một nghiệm. Giá trị của $b + c$ là:",
    "options": [
      "$9$",
      "$17$",
      "$-9$",
      "$13$"
    ],
    "answerIndex": 0,
    "explanation": "Vì hệ số thực nên nghiệm còn lại là $z_2 = 2 + 3i$. Theo Viète: $b = -(z_1+z_2) = -4$, $c = z_1 z_2 = 4 + 9 = 13 \\Rightarrow b + c = 9$."
  },
  {
    "id": "T6-18",
    "topic": "so-phuc",
    "topicLabel": "Số phức (Bổ sung K76)",
    "difficulty": "Cơ bản",
    "source": "Chuyên đề Số phức K76",
    "stem": "Tính tổng $S = 1 + i + i^2 + i^3 + \\dots + i^{2025}$:",
    "options": [
      "$1 + i$",
      "$0$",
      "$1$",
      "$i$"
    ],
    "answerIndex": 0,
    "explanation": "Mỗi nhóm $4$ số liên tiếp $i^k + i^{k+1} + i^{k+2} + i^{k+3} = 0$. Có $2026$ số hạng $= 506 \\times 4 + 2$, còn dư $1 + i$ (hoặc $i^{2024} + i^{2025} = 1 + i$)."
  }
];
