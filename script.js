document.addEventListener('DOMContentLoaded', () => {
    // ================= 1. MOBILE HAMBURGER MENU =================
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileMenuBtn.addEventListener('click', () => {
        navbar.classList.toggle('open');
    });

    // ปิดเมนูมือถืออัตโนมัติเมื่อคลิกลิงก์
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('open');
        });
    });

    // ================= 2. ACTIVE MENU ON SCROLL =================
    const sections = document.querySelectorAll('section[id], footer[id]');

    function highlightNavOnScroll() {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            const targetLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (targetLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    targetLink.classList.add('active');
                }
            }
        });
    }

    window.addEventListener('scroll', highlightNavOnScroll);

    // ================= 3. BOOKING / ORDER MODAL =================
    const bookingModal = document.getElementById('bookingModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const openBookingBtns = document.querySelectorAll('.open-booking-btn');
    const selectedItemInput = document.getElementById('selectedItem');
    const bookingForm = document.getElementById('bookingForm');

    // เปิด Modal พร้อมใส่ชื่อแพ็กเกจ/สินค้าที่กดเลือก
    openBookingBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const itemName = btn.getAttribute('data-package') || 'แพ็กเกจท่องเที่ยว SAND & SEA TRIPS';
            selectedItemInput.value = itemName;
            bookingModal.classList.add('active');
        });
    });

    // ปิด Modal
    closeModalBtn.addEventListener('click', () => {
        bookingModal.classList.remove('active');
    });

    // ปิด Modal เมื่อคลิกพื้นหลังด้านนอก
    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            bookingModal.classList.remove('active');
        }
    });

    // จัดการเมื่อกดส่งฟอร์มจอง
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('customerName').value;
        const phone = document.getElementById('customerPhone').value;
        const item = selectedItemInput.value;

        alert(`ขอบคุณคุณ ${name}!\nระบบได้รับข้อมูลรายการ "${item}" เรียบร้อยแล้ว\nเจ้าหน้าที่จะติดต่อกลับไปที่เบอร์ ${phone} โดยเร็วที่สุดครับ`);
        
        bookingForm.reset();
        bookingModal.classList.remove('active');
    });

    // ================= 4. BACK TO TOP BUTTON =================
    const backToTopBtn = document.getElementById('backToTopBtn');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});