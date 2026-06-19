const basePrices = { A: 35000, B: 35000, C: 45000 };

let selectedQtys = { A: 0, B: 0, C: 0 };
let currentSpeed = 'reguler'; 

function changeQty(courseType, change) {
    let currentQty = selectedQtys[courseType];
    let newQty = currentQty + change;
    
    if (newQty >= 0 && newQty <= 10) {
        selectedQtys[courseType] = newQty;
        document.getElementById(`qty${courseType}`).innerText = newQty;
        calculateTotal();
    }
}

function setSpeed(speedMode) {
    currentSpeed = speedMode;
    document.getElementById('speedReguler').classList.remove('active');
    document.getElementById('speedExpres').classList.remove('active');
    
    if (speedMode === 'reguler') {
        document.getElementById('speedReguler').classList.add('active');
    } else {
        document.getElementById('speedExpres').classList.add('active');
    }
    calculateTotal();
}

function calculateTotal() {
    let baseSubtotal = 0;
    let totalItemsCount = 0;
    let totalDiscount = 0;
    let breakdownHtml = '';
    
    for (let key in selectedQtys) {
        let qty = selectedQtys[key];
        if (qty > 0) {
            let pricePerCourse = basePrices[key];
            
            if (currentSpeed === 'expres') {
                pricePerCourse += 10000;
            }
            
            let currentSub = pricePerCourse * qty;
            baseSubtotal += currentSub;
            totalItemsCount += qty;
            
            let courseDiscount = 0;
            if (key === 'A') {
                let multiplier = Math.floor(qty / 2);
                courseDiscount = multiplier * 5000;
            } else {
                if (qty > 1) {
                    courseDiscount = 5000;
                }
            }
            totalDiscount += courseDiscount;

            breakdownHtml += `
                <div class="detail-row auto-layout-h">
                    <span class="text-muted">Course ${key} (${qty}x) ${currentSpeed === 'expres' ? '+ Expres' : ''}</span>
                    <span class="text-white">Rp${currentSub.toLocaleString('id-ID')}</span>
                </div>
            `;
        }
    }
    
    if (totalItemsCount === 0) {
        document.getElementById('totalPriceDisplay').innerText = "Rp0";
        document.getElementById('finalTotalDisplay').innerText = "Rp0";
        document.getElementById('priceSummaryText').innerText = "Belum ada course dipilih";
        document.getElementById('breakdownContainer').innerHTML = '<div class="detail-row"><span class="text-muted">Silakan tambah kuantitas course...</span></div>';
        return;
    }
    
    let finalTotal = baseSubtotal - totalDiscount;
    
    if (totalDiscount > 0) {
        breakdownHtml += `
            <div class="detail-row auto-layout-h text-green">
                <span>Total Potongan Diskon</span>
                <span>-Rp${totalDiscount.toLocaleString('id-ID')}</span>
            </div>
        `;
    }
    
    document.getElementById('priceSummaryText').innerText = `Total pesanan: ${totalItemsCount} course • Paket ${currentSpeed.toUpperCase()}`;
    document.getElementById('breakdownContainer').innerHTML = breakdownHtml;
    document.getElementById('totalPriceDisplay').innerText = `Rp${finalTotal.toLocaleString('id-ID')}`;
    document.getElementById('finalTotalDisplay').innerText = `Rp${finalTotal.toLocaleString('id-ID')}`;
}

function sendWhatsAppOrder() {
    let orderDetails = [];
    let totalQty = 0;
    
    for (let key in selectedQtys) {
        if (selectedQtys[key] > 0) {
            orderDetails.push(`- Course ${key}: ${selectedQtys[key]}x`);
            totalQty += selectedQtys[key];
        }
    }
    
    if (totalQty === 0) {
        alert("Pilih minimal 1 jenis course dulu, bro!");
        return;
    }
    
    let finalPriceText = document.getElementById('finalTotalDisplay').innerText;
    let msg = `Halo BeeFluent! Gua mau order Jasa Asistensi Kursus Gabungan:%0A%0A` +
              `*Rincian Pilihan:*%0A` + orderDetails.join('%0A') + `%0A%0A` +
              `*Mode Pengerjaan:* ${currentSpeed.toUpperCase()}%0A` +
              `*Total Estimasi Biaya:* ${finalPriceText}%0A%0A` +
              `Tolong di-konfirmasi ketersediaan slotnya ya admin!`;
                  
    window.open(`https://wa.me/6285545807539?text=${msg}`, '_blank');
}

document.addEventListener("DOMContentLoaded", function() {
    calculateTotal();
    
    const wrapper = document.getElementById('testimonialWrapper');
    const dots = document.querySelectorAll('#sliderDots .dot');
    const prevBtn = document.getElementById('prevTesti');
    const nextBtn = document.getElementById('nextTesti');
    let currentIndex = 0;

    function showTesti(index) {
        if (index < 0) currentIndex = 4;
        else if (index > 4) currentIndex = 0;
        else currentIndex = index;
        
        wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
        document.querySelector('#sliderDots .dot.active').classList.remove('active');
        dots[currentIndex].classList.add('active');
    }

    if(nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => showTesti(currentIndex + 1));
        prevBtn.addEventListener('click', () => showTesti(currentIndex - 1));
    }
    dots.forEach((dot, idx) => dot.addEventListener('click', () => showTesti(idx)));

    const faqHeaders = document.querySelectorAll(".accordion-header");
    faqHeaders.forEach(header => {
        header.addEventListener("click", () => {
            const item = header.parentElement;
            const isActive = item.classList.contains("active");
            document.querySelectorAll(".accordion-item.active").forEach(el => el.classList.remove("active"));
            if(!isActive) item.classList.add("active");
        });
    });
});