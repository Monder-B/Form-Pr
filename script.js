// البيانات الخاصة بالبلديات لكل ولاية
const communesData = {
    alger: [
        { value: 'bab_ezzouar', text: 'باب الزوار' },
        { value: 'hydra', text: 'حيدرة' },
        { value: 'bir_mourad_rais', text: 'بئر مراد رايس' },
        { value: 'kouba', text: 'القبة' },
        { value: 'cheraga', text: 'الشراقة' }
    ],
    oran: [
        { value: 'oran_centre', text: 'وهران الوسطى' },
        { value: 'bir_el_djir', text: 'بئر الجير' },
        { value: 'es_senia', text: 'السانية' },
        { value: 'arzew', text: 'أرزيو' },
        { value: 'ain_turk', text: 'عين الترك' }
    ],
    constantine: [
        { value: 'constantine_centre', text: 'قسنطينة الوسطى' },
        { value: 'el_khroub', text: 'الخروب' },
        { value: 'ain_smara', text: 'عين السمارة' },
        { value: 'zighoud_youcef', text: 'زيغود يوسف' },
        { value: 'didouche_mourad', text: 'ديدوش مراد' }
    ],
    setif: [
        { value: 'setif_centre', text: 'سطيف الوسطى' },
        { value: 'el_eulma', text: 'العلمة' },
        { value: 'ain_azel', text: 'عين أزال' },
        { value: 'bougaa', text: 'بوقاعة' },
        { value: 'ain_oulmene', text: 'عين ولمان' }
    ],
    tebessa: [
    { value: 'tebessa', text: 'تبسة' },
    { value: 'cheria', text: 'الشريعة' },
    { value: 'bir_el_ater', text: 'بئر العاتر' },
    { value: 'el_aouinet', text: 'العوينات' },
    { value: 'el_houidjbet', text: 'الحويجبات' },
    { value: 'el_kouif', text: 'الكويف' },
    { value: 'morsott', text: 'مرسط' },
    { value: 'negrine', text: 'نقرين' },
    { value: 'bir_mokkadem', text: 'بئر مقدم' },
    { value: 'boukhadra', text: 'بوخضرة' },
    { value: 'bedjene', text: 'بجن' },
    { value: 'el_ogla', text: 'العقلة' },
    { value: 'el_mezeraa', text: 'المزرعة' },
    { value: 'el_meridj', text: 'المريج' },
    { value: 'el_ma_labiodh', text: 'الماء الأبيض' },
    { value: 'fkirina', text: 'فكيرينة' },
    { value: 'hammamet', text: 'الحمامات' },
    { value: 'ogla_melh', text: 'العقلة المالحة' },
    { value: 'saf_saf_el_ouesra', text: 'صفصاف الوسرة' },
    { value: 'stah_guentis', text: 'سطح قنطيس' },
    { value: 'telidjene', text: 'تليجان' },
    { value: 'thlidjene', text: 'ثليجان' },
    { value: 'um_ali', text: 'أم علي' },
    { value: 'zuidj', text: 'الزويج' },
    { value: 'ain_zarga', text: 'عين الزرقاء' },
    { value: 'boulhaf_dir', text: 'بولحاف الدير' },
    { value: 'ferkane', text: 'فركان' },
    { value: 'guorriguer', text: 'قوريقير' }
],
souk_ahras: [
    { value: 'souk_ahras', text: 'سوق أهراس' },
    { value: 'sedrata', text: 'سدراتة' },
    { value: 'hanencha', text: 'حنانشة' },
    { value: 'm_daourouch', text: 'مداوروش' },
    { value: 'ouled_driss', text: 'أولاد إدريس' },
    { value: 'bir_bouhouche', text: 'بئر بوحوش' },
    { value: 'taoura', text: 'تاورة' },
    { value: 'zouabi', text: 'الزوابي' },
    { value: 'ouillen', text: 'ويلان' },
    { value: 'sidi_fredj', text: 'سيدي فرج' },
    { value: 'khedara', text: 'الخذارة' },
    { value: 'terraguelt', text: 'ترقالت' },
    { value: 'merahna', text: 'مراحنا' },
    { value: 'ouled_moumen', text: 'أولاد مومن' },
    { value: 'ragouba', text: 'الراقوبة' },
    { value: 'mechroha', text: 'المشروحة' },
    { value: 'safl_el_oued', text: 'سافل الواد' },
    { value: 'ain_soltn', text: 'عين سلطان' },
    { value: 'ain_zana', text: 'عين الزانة' },
    { value: 'tifech', text: 'تيفاش' },
    { value: 'drea', text: 'الدريعة' },
    { value: 'ouled_driss', text: 'أولاد إدريس' },
    { value: 'zaarouria', text: 'الزعرورية' },
    { value: 'bir_bouhouche', text: 'بئر بوحوش' },
    { value: 'ouled_moumen', text: 'أولاد مومن' }
]


};

// الحصول على العناصر
const wilayaSelect = document.getElementById('wilaya');
const communeSelect = document.getElementById('commune');
const form = document.getElementById('registrationForm');
const submitBtn = document.getElementById('submitBtn');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');
const ipAddressInput = document.getElementById('ipAddress');

// رابط الـ Webhook (يجب استبداله بالرابط الحقيقي)
const WEBHOOK_URL = 'https://hook.eu1.make.com/jehniumnp7b2h1bol1p98f5oqtaz9c5s';

/**
 * جلب عنوان IP للمستخدم من خدمة ipify
 */
async function fetchUserIP() {
    try {
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        ipAddressInput.value = data.ip;
        console.log('IP Address fetched:', data.ip);
    } catch (error) {
        console.error('Error fetching IP:', error);
        ipAddressInput.value = 'Unknown';
    }
}

/**
 * تحديث قائمة البلديات بناءً على الولاية المختارة
 */
function updateCommunes() {
    const selectedWilaya = wilayaSelect.value;
    
    // مسح الخيارات السابقة
    communeSelect.innerHTML = '<option value="">-- اختر البلدية --</option>';
    
    if (selectedWilaya && communesData[selectedWilaya]) {
        // تفعيل القائمة المنسدلة للبلديات
        communeSelect.disabled = false;
        
        // إضافة البلديات الخاصة بالولاية المختارة
        communesData[selectedWilaya].forEach(commune => {
            const option = document.createElement('option');
            option.value = commune.value;
            option.textContent = commune.text;
            communeSelect.appendChild(option);
        });
    } else {
        // تعطيل القائمة إذا لم يتم اختيار ولاية
        communeSelect.disabled = true;
        communeSelect.innerHTML = '<option value="">-- اختر الولاية أولاً --</option>';
    }
}

/**
 * جمع بيانات النموذج وتحويلها إلى كائن JSON
 */
function getFormData() {
    return {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value || 'غير محدد',
        wilaya: wilayaSelect.options[wilayaSelect.selectedIndex].text,
        wilayaValue: wilayaSelect.value,
        commune: communeSelect.options[communeSelect.selectedIndex].text,
        communeValue: communeSelect.value,
        ipAddress: ipAddressInput.value,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent
    };
}

/**
 * إرسال البيانات إلى الـ Webhook
 */
async function sendDataToWebhook(formData) {
    const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
    });
    
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return response;
}

/**
 * إظهار رسالة النجاح وإعادة تعيين النموذج
 */
function showSuccessMessage() {
    successMessage.style.display = 'block';
    errorMessage.style.display = 'none';
    form.reset();
    communeSelect.disabled = true;
    communeSelect.innerHTML = '<option value="">-- اختر الولاية أولاً --</option>';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * إظهار رسالة الخطأ
 */
function showErrorMessage() {
    errorMessage.style.display = 'block';
    successMessage.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * تفعيل أو تعطيل زر الإرسال
 */
function setSubmitButtonState(isLoading) {
    if (isLoading) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'جاري الإرسال... <span class="loading"></span>';
    } else {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'إرسال البيانات';
    }
}

/**
 * معالجة إرسال النموذج
 */
async function handleFormSubmit(e) {
    e.preventDefault();
    
    // إخفاء الرسائل السابقة
    successMessage.style.display = 'none';
    errorMessage.style.display = 'none';
    
    // تعطيل زر الإرسال وإظهار مؤشر التحميل
    setSubmitButtonState(true);
    
    try {
        // جمع بيانات النموذج
        const formData = getFormData();
        
        // طباعة البيانات في Console للمراجعة
        console.log('Form Data:', formData);
        
        // إرسال البيانات إلى الـ Webhook
        await sendDataToWebhook(formData);
        
        // عرض رسالة النجاح
        showSuccessMessage();
        
    } catch (error) {
        console.error('Error submitting form:', error);
        // عرض رسالة الخطأ
        showErrorMessage();
    } finally {
        // إعادة تفعيل زر الإرسال
        setSubmitButtonState(false);
    }
}

// إضافة Event Listeners
wilayaSelect.addEventListener('change', updateCommunes);
form.addEventListener('submit', handleFormSubmit);

// جلب IP عند تحميل الصفحة
window.addEventListener('load', fetchUserIP);