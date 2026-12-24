(() => {
  const STORAGE_KEY = "glass_profile_data_v1";

  const PROJECT_DETAILS = {
    shop: {
      title: "Shop Dịch Vụ Số",
      img: "assets/project-shop.jpg",
      desc: "Website bán hàng và quản lý sản phẩm số hiện đại với danh mục trực quan, bộ lọc nhanh, thẻ thao tác gọn gàng và tối ưu hoàn toàn trên thiết bị di động.",
      tags: ["UI/UX Design", "Responsive", "E-Commerce", "JavaScript"],
    },
    portal: {
      title: "Cổng Tiện Ích Web",
      img: "assets/project-portal.jpg",
      desc: "Hệ thống cổng dịch vụ trực tuyến tích hợp biểu mẫu gửi yêu cầu nhanh, bảng theo dõi trạng thái xử lý theo thời gian thực và thống kê hiệu suất trực quan.",
      tags: ["Web App", "REST API", "Data Table", "Clean UI"],
    },
    dashboard: {
      title: "Dịch Vụ Social",
      img: "assets/project-dashboard.jpg",
      desc: "Bảng điều khiển quản lý chiến dịch mạng xã hội với biểu đồ tăng trưởng, lịch đăng bài và khu vực theo dõi tương tác đa nền tảng rõ ràng, dễ dùng.",
      tags: ["Dashboard", "Analytics", "Chart UI", "Social Media"],
    },
    landing: {
      title: "Creative Landing Page",
      img: "assets/project-landing.jpg",
      desc: "Trang giới thiệu studio sáng tạo theo phong cách tối giản, chú trọng nhịp điệu typography, khoảng trắng thoáng đãng và trải nghiệm cuộn mượt mà.",
      tags: ["Landing Page", "Brand Identity", "Typography", "SEO"],
    },
  };

  const DEFAULT_PROFILE = {
    name: "Nguyễn Trung Tùng Nhật",
    role: "Freelancer • Developer & Designer",
    email: "nguyentrungtungnhat@gmail.com",
    phone: "0968751xxx",
    dob: "17/01/2008",
    address: "Hà Nội, Việt Nam",
    bio1: "Mình là một Freelancer tự do, đang hoạt động trong các lĩnh vực Thiết kế giao diện (UI/UX), Lập trình Web và Social Media.",
    bio2: "Hiện tại mình vừa học vừa làm cũng như không ngừng trau dồi bản thân để ngày càng hoàn thiện hơn. Đối với mình, mỗi ngày chỉ cần tiến bộ thêm một chút thì tương lai chắc chắn sẽ tốt đẹp hơn.",
    fb: "https://facebook.com/NhatVaNhungNoiBuon.171",
    ig: "https://instagram.com/yungng4t.zz",
    avatar: "assets/avatar.jpg",
  };

  const tabs = Array.from(document.querySelectorAll(".nav-tab"));
  const panes = Array.from(document.querySelectorAll(".tab-pane"));
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  // ---- Tab Navigation ----
  const TAB_HASH = {
    about: "ban-than",
    education: "hoc-van",
    goals: "muc-tieu",
    hobbies: "so-thich",
  };
  const HASH_TO_TAB = Object.fromEntries(
    Object.entries(TAB_HASH).map(([k, v]) => [v, k])
  );

  function activateTab(tabKey, updateHash = true) {
    if (!TAB_HASH[tabKey]) tabKey = "about";

    tabs.forEach((btn) => {
      const isMatch = btn.dataset.tab === tabKey;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });

    panes.forEach((pane) => {
      const isMatch = pane.id === `pane-${tabKey}`;
      pane.classList.toggle("is-active", isMatch);
    });

    if (updateHash && history.replaceState) {
      history.replaceState(null, "", `#${TAB_HASH[tabKey]}`);
    }
  }

  tabs.forEach((btn, idx) => {
    btn.addEventListener("click", () => activateTab(btn.dataset.tab));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        const next = tabs[(idx + 1) % tabs.length];
        next.focus();
        activateTab(next.dataset.tab);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
        prev.focus();
        activateTab(prev.dataset.tab);
      }
    });
  });

  // Restore tab from hash
  const initialHash = window.location.hash.replace("#", "");
  if (HASH_TO_TAB[initialHash]) {
    activateTab(HASH_TO_TAB[initialHash], false);
  }

  // ---- Copy Email / Phone ----
  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(`Đã sao chép ${label}: ${text}`))
        .catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand("copy");
      showToast(`Đã sao chép ${label}: ${text}`);
    } catch {
      showToast(`${label}: ${text}`);
    }
    temp.remove();
  }

  document.getElementById("copy-email").addEventListener("click", () => {
    copyText(document.getElementById("profile-email").textContent.trim(), "email");
  });

  document.getElementById("copy-phone").addEventListener("click", () => {
    copyText(document.getElementById("profile-phone").textContent.trim(), "SĐT");
  });

  // ---- Project Detail Modal ----
  const projectModal = document.getElementById("project-modal");
  const modalImg = document.getElementById("modal-project-img");
  const modalTitle = document.getElementById("modal-project-title");
  const modalDesc = document.getElementById("modal-project-desc");
  const modalTags = document.getElementById("modal-project-tags");

  function openProjectModal(key) {
    const item = PROJECT_DETAILS[key];
    if (!item) return;
    modalTitle.textContent = item.title;
    modalImg.src = item.img;
    modalImg.alt = item.title;
    modalDesc.textContent = item.desc;
    modalTags.innerHTML = "";
    item.tags.forEach((tag) => {
      const chip = document.createElement("span");
      chip.className = "modal-tag";
      chip.textContent = tag;
      modalTags.appendChild(chip);
    });
    projectModal.classList.add("is-open");
  }

  function closeProjectModal() {
    projectModal.classList.remove("is-open");
  }

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => openProjectModal(card.dataset.project));
  });

  document.getElementById("close-project-modal").addEventListener("click", closeProjectModal);
  document.getElementById("btn-close-project-ok").addEventListener("click", closeProjectModal);
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  // ---- Profile Customization (localStorage) ----
  function loadProfile() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_PROFILE };
      return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
    } catch {
      return { ...DEFAULT_PROFILE };
    }
  }

  let currentProfile = loadProfile();
  let pendingAvatar = currentProfile.avatar;

  function applyProfile(data) {
    document.getElementById("profile-name").textContent = data.name;
    document.getElementById("footer-name").textContent = data.name;
    document.getElementById("profile-role").textContent = data.role;
    document.getElementById("profile-email").textContent = data.email;
    document.getElementById("profile-phone").textContent = data.phone;
    document.getElementById("profile-dob").textContent = data.dob;
    document.getElementById("profile-address").textContent = data.address;
    document.getElementById("profile-bio-1").textContent = data.bio1;
    document.getElementById("profile-bio-2").textContent = data.bio2;
    document.getElementById("profile-avatar").src = data.avatar || DEFAULT_PROFILE.avatar;
    document.getElementById("social-fb").href = data.fb || "#";
    document.getElementById("social-ig").href = data.ig || "#";
    document.getElementById("social-mail").href = data.email ? `mailto:${data.email}` : "#";
    document.title = `${data.name} — Trang Giới Thiệu Bản Thân`;
  }

  applyProfile(currentProfile);
  document.getElementById("current-year").textContent = String(new Date().getFullYear());

  const editModal = document.getElementById("edit-modal");
  const editForm = document.getElementById("edit-profile-form");
  const editAvatarPreview = document.getElementById("edit-avatar-preview");
  const inputAvatar = document.getElementById("input-avatar");

  function openEditModal() {
    pendingAvatar = currentProfile.avatar;
    editAvatarPreview.src = currentProfile.avatar || DEFAULT_PROFILE.avatar;
    document.getElementById("input-name").value = currentProfile.name;
    document.getElementById("input-role").value = currentProfile.role;
    document.getElementById("input-email").value = currentProfile.email;
    document.getElementById("input-phone").value = currentProfile.phone;
    document.getElementById("input-dob").value = currentProfile.dob;
    document.getElementById("input-address").value = currentProfile.address;
    document.getElementById("input-bio-1").value = currentProfile.bio1;
    document.getElementById("input-bio-2").value = currentProfile.bio2;
    document.getElementById("input-fb").value = currentProfile.fb;
    document.getElementById("input-ig").value = currentProfile.ig;
    inputAvatar.value = "";
    editModal.classList.add("is-open");
  }

  function closeEditModal() {
    editModal.classList.remove("is-open");
  }

  document.getElementById("btn-edit-profile").addEventListener("click", openEditModal);
  document.getElementById("close-edit-modal").addEventListener("click", closeEditModal);
  editModal.addEventListener("click", (e) => {
    if (e.target === editModal) closeEditModal();
  });

  inputAvatar.addEventListener("change", () => {
    const file = inputAvatar.files && inputAvatar.files[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      showToast("Vui lòng chọn ảnh nhỏ hơn 3 MB");
      inputAvatar.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      pendingAvatar = String(reader.result);
      editAvatarPreview.src = pendingAvatar;
    };
    reader.readAsDataURL(file);
  });

  editForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const updated = {
      name: document.getElementById("input-name").value.trim() || DEFAULT_PROFILE.name,
      role: document.getElementById("input-role").value.trim() || DEFAULT_PROFILE.role,
      email: document.getElementById("input-email").value.trim(),
      phone: document.getElementById("input-phone").value.trim(),
      dob: document.getElementById("input-dob").value.trim(),
      address: document.getElementById("input-address").value.trim(),
      bio1: document.getElementById("input-bio-1").value.trim(),
      bio2: document.getElementById("input-bio-2").value.trim(),
      fb: document.getElementById("input-fb").value.trim(),
      ig: document.getElementById("input-ig").value.trim(),
      avatar: pendingAvatar || DEFAULT_PROFILE.avatar,
    };
    currentProfile = updated;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      showToast("Đã cập nhật (ảnh quá lớn để lưu lâu dài)");
      applyProfile(updated);
      closeEditModal();
      return;
    }
    applyProfile(updated);
    closeEditModal();
    showToast("Đã lưu thông tin cá nhân!");
  });

  document.getElementById("btn-reset-profile").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    currentProfile = { ...DEFAULT_PROFILE };
    pendingAvatar = DEFAULT_PROFILE.avatar;
    applyProfile(currentProfile);
    closeEditModal();
    showToast("Đã đặt lại thông tin mặc định!");
  });

  // Escape closes modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      closeEditModal();
    }
  });
})();
