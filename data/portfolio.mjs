// Public website content. Update this file, then run `node scripts/build.mjs`.
export const profile = {
  name: "Byeong Gwon Lee",
  koreanName: "이병권",
  role: "3D Vision Researcher",
  affiliation: "Korea Electronics Technology Institute (KETI)",
  fields:
    "3D Reconstruction · 3D Gaussian Splatting · Multi-View Stereo · Depth Estimation · SLAM",
  bio: [
    "I am a researcher at the Korea Electronics Technology Institute (KETI), building 3D representations of the physical world for <strong>Digital Twins</strong> and <strong>Physical AI</strong>.",
    "My research turns images into geometry: online 3D Gaussian Splatting, multi-view stereo, monocular depth priors, and SLAM. I received my M.S. in Computer Science and Artificial Intelligence from Dongguk University, advised by Prof. Soohwan Song.",
  ],
  email: "lee971009@naver.com",
  links: [
    ["CV", "cv/cv.pdf"],
    [
      "Google Scholar",
      "https://scholar.google.co.kr/citations?user=VLyJXToAAAAJ&hl=en",
    ],
    ["GitHub", "https://github.com/lbg030"],
    ["LinkedIn", "https://www.linkedin.com/in/byeonggwon-lee-3a2b5133b/"],
    ["ORCID", "https://orcid.org/0009-0006-7065-4263"],
  ],
};
export const news = [
  ["Sep 2026", "Joined KETI as a Researcher, working on Digital Twin and Physical AI."],
  ["2026", "M2Depth accepted to <em>IEEE Transactions on Multimedia</em>."],
  ["Aug 2026", "M2Depth preprint released on <a href=\"https://arxiv.org/abs/2608.20788\">arXiv</a>."],
  ["Feb 2026", "Received my M.S. from Dongguk University."],
  ["Nov 2025", "Stereo-GS published in <em>Electronics</em>."],
  ["Aug 2025", "Presented online 3D Gaussian Splatting with novel view selection at IJCAI 2025, Montreal."],
  ["2025", "MVS-GS published in <em>IEEE Access</em>."],
];
export const service = [
  ["Reviewer", "Pattern Recognition (Elsevier) · Displays (Elsevier)"],
  [
    "Patents",
    "System and Method for 3D Modeling Using Online Multi-view Stereo — Korean and PCT international applications (principal inventor)",
  ],
];
export const skills = [
  ["Geometry", "SLAM, Multi-View Stereo, Gaussian Splatting, bundle adjustment, COLMAP, OpenMVS"],
  ["Learning", "Python, PyTorch, C/C++, CUDA"],
  ["Vision", "Depth estimation, detection, segmentation, few-shot learning"],
  ["Infrastructure", "Linux, Git, Docker, Kubernetes"],
];
export const experience = [
  { organization: "KETI", role: "Researcher", date: "Sep. 2026 – Present" },
  {
    organization: "StradVision",
    role: "Researcher",
    date: "Jul. 2026 – Jul. 2026",
  },
  {
    organization: "MotifDrive",
    role: "Researcher",
    date: "May 2026 – Jul. 2026",
  },
  {
    organization: "RTM AI Image",
    role: "2D Computer Vision Researcher",
    date: "Sep. 2022 – Feb. 2024",
    description:
      "Manufacturing defect detection, image segmentation, model optimization, and few-shot auto labeling. Progressed from research intern to data scientist.",
  },
];
export const education = [
  {
    organization: "Dongguk University",
    degree: "M.S. in Computer Science and Artificial Intelligence",
    date: "Mar. 2024 – Feb. 2026",
    description: "Advisor: Prof. Soohwan Song",
    thesis:
      "Thesis: Online 3D Gaussian Splatting Modeling with Novel View Selection",
  },
  {
    organization: "Hanyang University ERICA",
    degree: "B.S. in Software Engineering",
    date: "Mar. 2020 – Feb. 2023",
  },
];
export const publications = [
  {
    id: "ijcai",
    title: "Online 3D Gaussian Splatting Modeling with Novel View Selection",
    venue: "IJCAI 2025",
    year: "2025",
    badge: "Oral",
    status: "Published",
    role: "First Author",
    authors: "Byeonggwon Lee, Junkyu Park, Khang Truong Giang, Soohwan Song",
    venueFull: "International Joint Conference on Artificial Intelligence (IJCAI), 2025",
    image: "ijcai-thumbnail.png",
    summary:
      "Selecting informative views to improve the completeness of online 3D Gaussian Splatting models.",
    links: [
      ["Paper", "https://doi.org/10.24963/ijcai.2025/148"],
      ["arXiv", "https://arxiv.org/abs/2508.14014"],
      ["Code", "https://github.com/lbg030/MVS-GS"],
      ["Poster", "poster/IJCAI2025_Poster_v2.pdf"],
      [
        "Slides",
        "https://github.com/lbg030/lbg030.github.io/releases/download/Final/Montreal_Presentation_V4.pptx",
      ],
      ["Video", "demo.html?v=ijcai"],
    ],
  },
  {
    id: "mvs-gs",
    title:
      "MVS-GS: High-Quality 3D Gaussian Splatting Mapping via Online Multi-View Stereo",
    venue: "IEEE Access",
    year: "2025",
    status: "Published",
    role: "First Author",
    authors:
      "Byeonggwon Lee, Junkyu Park, Khang Truong Giang, Sungho Jo, Soohwan Song",
    venueFull: "IEEE Access, 2025",
    image: "mvs-gs-thumbnail.png",
    summary:
      "Bringing dense multi-view geometry into online Gaussian Splatting for high-quality 3D mapping.",
    links: [
      [
        "Paper",
        "https://doi.org/10.1109/ACCESS.2025.3583156",
      ],
      ["arXiv", "https://arxiv.org/abs/2412.19130"],
      ["Code", "https://github.com/lbg030/MVS-GS"],
      ["Video", "demo.html?v=mvsgs"],
    ],
  },
  {
    id: "stereo-gs",
    title:
      "Stereo-GS: Online 3D Gaussian Splatting Mapping Using Stereo Depth Estimation",
    venue: "MDPI Electronics",
    year: "2025",
    status: "Published",
    role: "Co-first Author",
    authors: "Junkyu Park*, Byeonggwon Lee*, Sanggi Lee, Soohwan Song",
    venueFull: "Electronics (MDPI), 2025",
    note: "* Equal contribution",
    image: "stereo-gs-thumbnail.png",
    summary:
      "Integrating stereo depth estimation into online Gaussian Splatting mapping.",
    links: [
      ["Paper", "https://www.mdpi.com/2079-9292/14/22/4436"],
      ["Code", "https://github.com/lbg030/Stereo-GS"],
    ],
  },
  {
    id: "m2depth",
    title:
      "M2Depth: Unifying Monocular Depth Foundation Priors with Multi-View Stereo",
    venue: "IEEE TMM",
    venueFull: "IEEE Transactions on Multimedia (TMM), accepted, to appear",
    badge: "To appear",
    year: "", // set to the publication year once the DOI is issued
    image: "M2depth_thumbnail.png",
    status: "Accepted",
    role: "First Author",
    authors:
      "Byeonggwon Lee, Sanggi Lee, Siwoo Lee, Khang Truong Giang, Soohwan Song",
    summary:
      "Bidirectional refinement between monocular depth foundation priors and multi-view stereo, combining learned structure with multi-view geometry.",
    links: [
      ["arXiv", "https://arxiv.org/abs/2608.20788"],
      ["Code (coming soon)", "https://github.com/lbg030/M2depth"],
    ],
  },
  // Hidden from the public website and generated CV; uncomment to restore.
  // {
  //   id: "m2slam",
  //   title:
  //     "M2SLAM: Coupling Multi-View Stereo with Monocular SLAM for Precise 3D Reconstruction",
  //   venue: "IEEE Transactions on Robotics (T-RO)",
  //   year: "2026",
  //   status: "Under Review",
  //   role: "First Author",
  //   summary:
  //     "Coupling monocular SLAM and multi-view stereo for dense 3D reconstruction and 3D Gaussian Splatting.",
  //   links: [],
  // },
];
export const projects = [
  {
    id: "drone",
    title: "From drone imagery to a 3D map.",
    fullTitle: "Online/Offline Real-Time 3D Reconstruction Using Drone Imagery",
    organization: "Mobility One Inc.",
    date: "Oct. 2024 – Apr. 2025",
    image: "project1_thumbnail.png",
    alt: "Drone imagery and reconstructed scene from the online and offline mapping project",
    tags: "SLAM / Multi-View Stereo / Gaussian Splatting",
    problem:
      "Reconstruct aerial scenes while balancing online processing and offline geometric quality.",
    approach:
      "Combine SLAM camera tracking with multi-view stereo in an online/offline reconstruction pipeline.",
    contribution:
      "Adaptive keyframe selection, hierarchical bundle adjustment, and loop closure for pose drift correction.",
    result:
      "Completed delivery to Mobility One and secured a follow-up project.",
    links: [
      ["Related paper", "publications.html#mvs-gs"],
      ["Video", "demo.html?v=mvsgs"],
    ],
  },
  {
    id: "diffusion",
    title: "Reconstructing what the camera missed.",
    fullTitle: "3D Reconstruction with Diffusion-based Inpainting",
    organization: "Mobility One Inc.",
    date: "Jun. 2025 – Dec. 2025",
    image: "project2_thumbnail.png",
    alt: "Diffusion-assisted completion pipeline for drone-based 3D reconstruction",
    tags: "COLMAP / OpenMVS / Diffusion",
    problem:
      "Sparse drone viewpoints leave incomplete regions in reconstructed 3D models.",
    approach:
      "Use COLMAP and OpenMVS with diffusion-based image interpolation and inpainting.",
    contribution:
      "A geometric constraint filter checks generated imagery for consistency before reconstruction.",
    result:
      "Reconstructed missing mesh regions without additional image capture.",
    links: [],
  },
];
export const industryProjects = [
  [
    "Daeduck Electronics",
    "Mar. 2023 – Apr. 2023",
    "Multi-focus (top/bottom) image defect detection proof of concept.",
  ],
  [
    "AI Voucher Project",
    "May 2023 – Dec. 2023",
    "Defect object detection model and equipment integration through a C++ SDK.",
  ],
  [
    "Daeduck Electronics",
    "Apr. 2023 – Jun. 2023",
    "Multi-angle image defect detection proof of concept.",
  ],
  [
    "Seobaujeok",
    "Mar. 2023 – Dec. 2023",
    "High-resolution cosmetic container defect inspection.",
  ],
];
