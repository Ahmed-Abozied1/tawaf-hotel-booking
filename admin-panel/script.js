// Admin Panel Script
let currentPage = 1;
let totalPages = 1;
let currentBookings = [];
let currentFilter = 'all';

// Initialize the admin panel
function init() {
    checkAuth();
    setupEventListeners();
    
    // Start auto-refresh if authenticated
    if (localStorage.getItem('ADMIN_TOKEN')) {
        startAutoRefresh();
    }

    // Restore last view (manage hotels) if present
    try {
        const lastView = localStorage.getItem('ADMIN_VIEW');
        if (lastView === 'manage_hotels') {
            showDashboard();
            openManageHotelsView();
        }
    } catch {}
}

// Check if user is authenticated
function checkAuth() {
    const token = localStorage.getItem('ADMIN_TOKEN');
    if (token) {
        // Verify token is still valid before proceeding
        verifyToken(token).then(isValid => {
            if (isValid) {
                showDashboard();
                loadBookings();
                startAutoRefresh(); // Start auto-refresh after successful auth
            } else {
                // Token is invalid, clear it and show login
                localStorage.removeItem('ADMIN_TOKEN');
                showDashboard();
                showLogin();
            }
        }).catch(() => {
            // Error verifying token, clear it and show login
            localStorage.removeItem('ADMIN_TOKEN');
            showDashboard();
            showLogin();
        });
    } else {
        showDashboard();
        showLogin();
    }
}

// Verify token with backend
async function verifyToken(token) {
    try {
        const response = await fetch(`${config.API_BASE_URL}/admin/me`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        return response.ok;
    } catch (error) {
        console.error('Token verification error:', error);
        return false;
    }
}

// Smart auto-refresh function to update data automatically
let __autoRefreshTimer;
let __activityTimer;
function startAutoRefresh() {
    console.log('🔄 Starting smart auto-refresh...');
    
    let lastBookingsCount = 0;
    let lastBookingsHash = '';
    
    // Clear any existing timers to avoid duplicates
    if (__autoRefreshTimer) clearInterval(__autoRefreshTimer);
    if (__activityTimer) clearInterval(__activityTimer);

    // Do an eager initial load immediately
    if (localStorage.getItem('ADMIN_TOKEN')) {
        loadBookings();
    }
    
    // Smart refresh every 3 seconds with change detection
    __autoRefreshTimer = setInterval(async () => {
        if (localStorage.getItem('ADMIN_TOKEN')) {
            try {
                // Get current bookings count
                const response = await fetch(`${config.API_BASE_URL}/admin/bookings`, {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('ADMIN_TOKEN')}`
                    }
                });
                
                if (response.ok) {
                    const data = await response.json();
                    if (data.success) {
                        const newBookings = data.bookings || [];
                        const currentCount = newBookings.length;
                        
                        // Update on any change
                        if (currentCount !== lastBookingsCount) {
                            window.currentBookings = newBookings;
                            renderBookings();
                            updateStats();
                        }
                        lastBookingsCount = currentCount;
                    }
                } else if (response.status === 401) {
                    // Token expired, stop auto-refresh and redirect to login
                    console.log('🔄 Token expired during auto-refresh, stopping...');
                    clearInterval(__autoRefreshTimer);
                    localStorage.removeItem('ADMIN_TOKEN');
                    showNotification('انتهت صلاحية الجلسة', 'error');
                    showLogin();
                }
            } catch (error) {
                console.log('🔄 Auto-refresh error (will retry):', error.message);
            }
        }
    }, 3000);
    
    // Track user activity
    let userActive = true;
    let lastActivity = Date.now();
    const trackActivity = () => { userActive = true; lastActivity = Date.now(); };
    document.addEventListener('mousemove', trackActivity);
    document.addEventListener('keypress', trackActivity);
    document.addEventListener('click', trackActivity);
    document.addEventListener('scroll', trackActivity);
    
    // Light periodic refresh when user is active
    __activityTimer = setInterval(() => {
        const now = Date.now();
        if (userActive && (now - lastActivity) > 30000) {
            userActive = false;
        }
        if (userActive && localStorage.getItem('ADMIN_TOKEN')) {
            loadBookings();
        }
    }, 10000);
}

// Setup event listeners
function setupEventListeners() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Dashboard buttons
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', () => {
            loadBookings();
            showNotification('تم تحديث البيانات', 'success');
        });
    }

    // Add Hotel button
    const addHotelBtn = document.getElementById('addHotelBtn');
    if (addHotelBtn) addHotelBtn.addEventListener('click', openAddHotelModal);

    const manageHotelsBtn = document.getElementById('manageHotelsBtn');
    if (manageHotelsBtn) manageHotelsBtn.addEventListener('click', openManageHotelsView);







    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    // Search functionality
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const searchTerm = document.getElementById('searchInput').value;
            searchBookings(searchTerm);
        });
    }

    // Real-time search as user types
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            const searchTerm = e.target.value;
            
            // Search after 300ms of user stopping typing
            searchTimeout = setTimeout(() => {
                if (searchTerm.trim()) {
                    searchBookings(searchTerm);
                } else {
                    renderBookings();
                    const searchResultsCount = document.getElementById('searchResultsCount');
                    if (searchResultsCount) {
                        searchResultsCount.textContent = '';
                    }
                }
            }, 300);
        });
    }

    // Status filter chips
    const statusChips = document.querySelectorAll('.status-chip');
    statusChips.forEach(chip => {
        chip.addEventListener('click', () => {
            // Remove active class from all chips
            statusChips.forEach(c => c.classList.remove('active'));
            // Add active class to clicked chip
            chip.classList.add('active');
            
            const status = chip.dataset.status;
            currentFilter = status === 'all' ? 'all' : status;
            filterBookings();
        });
    });

    // Modal events
    const closeModal = document.getElementById('closeModal');
    if (closeModal) {
        closeModal.addEventListener('click', closeModalHandler);
    }

    const saveChanges = document.getElementById('saveChanges');
    if (saveChanges) {
        saveChanges.addEventListener('click', saveBookingChanges);
    }

    const openWhatsApp = document.getElementById('openWhatsApp');
    if (openWhatsApp) {
        openWhatsApp.addEventListener('click', openWhatsAppChat);
    }

    // Delete confirmation modal events
    const closeDeleteModal = document.getElementById('closeDeleteModal');
    if (closeDeleteModal) {
        closeDeleteModal.addEventListener('click', closeDeleteModalHandler);
    }

    const cancelDelete = document.getElementById('cancelDelete');
    if (cancelDelete) {
        cancelDelete.addEventListener('click', closeDeleteModalHandler);
    }

    const confirmDelete = document.getElementById('confirmDelete');
    if (confirmDelete) {
        confirmDelete.addEventListener('click', executeDelete);
    }

    // Pagination
    const prevPage = document.getElementById('prevPage');
    if (prevPage) {
        prevPage.addEventListener('click', () => changePage(currentPage - 1));
    }

    const nextPage = document.getElementById('nextPage');
    if (nextPage) {
        nextPage.addEventListener('click', () => changePage(currentPage + 1));
    }

    // Test data button
    const testDataBtn = document.getElementById('testDataBtn');
    if (testDataBtn) {
        testDataBtn.addEventListener('click', testData);
    }
}

// Open Add Hotel modal
function openAddHotelModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 980px;">
            <div class="modal-header">
                <h2 id="hotelModalTitle">إضافة فندق جديد</h2>
                <button class="close-btn" id="closeAddHotel">&times;</button>
            </div>
            <div class="modal-body">
                <div class="form-grid">
                    <div class="form-group"><label>اسم الفندق (عربي)</label><input type="text" id="hotelNameAr" /></div>
                    <div class="form-group"><label>اسم الفندق (إنجليزي)</label><input type="text" id="hotelNameEn" /></div>
                    <div class="form-group"><label>المدينة</label><select id="hotelCity"><option value="makkah">مكة</option><option value="madinah">المدينة</option></select></div>
                    <div class="form-group"><label>عدد النجوم</label><input type="number" id="hotelStars" min="1" max="5" value="4" /></div>
                    <div class="form-group"><label>العنوان (عربي)</label><input type="text" id="hotelAddressAr" /></div>
                    <div class="form-group"><label>العنوان (إنجليزي)</label><input type="text" id="hotelAddressEn" /></div>
                    <div class="form-group"><label>الوصف (عربي)</label><textarea id="hotelDescAr"></textarea></div>
                    <div class="form-group"><label>الوصف (إنجليزي)</label><textarea id="hotelDescEn"></textarea></div>
                    <div class="form-group">
                        <label>رابط موقع الفندق (Google Maps)</label>
                        <input type="text" id="hotelLocationLink" placeholder="https://www.google.com/maps/place/..." />
                        <small style="color: #f59e0b; font-size: 0.85rem; margin-top: 4px; display: block;">
                            ⚠️ تجنب الروابط المختصرة (maps.app.goo.gl) - استخدم الرابط الكامل من Google Maps
                        </small>
                    </div>
                    <div class="form-group"><label>رابط الصورة الرئيسية (Cloudinary)</label>
                        <input type="url" id="mainImageUrl" placeholder="https://res.cloudinary.com/.../main.jpg" />
                    </div>
                    <div class="form-group"><label>روابط صور الفندق (Cloudinary)</label>
                        <textarea id="imagesUrls" rows="3" placeholder='["https://.../1.jpg","https://.../2.jpg"] أو https://.../1.jpg, https://.../2.jpg'></textarea>
                    </div>
                    <div class="form-group"><label>رفع من الجهاز (اختياري)</label>
                        <div id="imagesUploader" class="image-uploader">
                            <div class="add-tile" id="addImageTile">+
                                <input type="file" id="hotelImagesInput" accept="image/*" multiple style="display:none" />
                            </div>
                        </div>
                        <small>لو أضفت روابط Cloudinary سيتم تجاهل الملفات</small>
                    </div>
                </div>
                
                <!-- Amenities Section -->
                <div class="amenities-section">
                    <div class="amenities-header">
                        <h3>المرافق والخدمات</h3>
                        <p class="amenities-subtitle">أضف صور المرافق من Cloudinary (حد أقصى 6 مرافق)</p>
                    </div>
                    <div id="amenitiesContainer" class="amenities-container">
                        <div class="amenity-item">
                            <div class="amenity-inputs">
                                <input type="text" class="amenity-name" placeholder="اسم المرفق (عربي)" />
                                <input type="text" class="amenity-name-en" placeholder="اسم المرفق (إنجليزي)" />
                                <input type="url" class="amenity-image" placeholder="رابط صورة المرفق من Cloudinary" />
                            </div>
                            <button type="button" class="remove-amenity">حذف</button>
                        </div>
                    </div>
                    <button type="button" id="addAmenityBtn" class="add-amenity-btn">+ إضافة مرفق</button>
                </div>
                
                <div class="form-grid">
                    <div class="form-group"><label>السعر قبل الخصم</label><input type="number" id="hotelOriginalPrice" /></div>
                    <div class="form-group"><label>السعر بعد الخصم</label><input type="number" id="hotelDiscountedPrice" /></div>
                    <div class="form-group"><label>المسافة من الحرم (متر)</label><input type="number" id="hotelDistance" /></div>
                    <div class="form-group"><label>وقت الدخول</label><input type="text" id="hotelCheckIn" placeholder="15:00" /></div>
                    <div class="form-group"><label>وقت الخروج</label><input type="text" id="hotelCheckOut" placeholder="12:00" /></div>
                </div>
                <div class="rooms-section">
                    <div class="rooms-header">
                        <h3>الغرف</h3>
                        <button id="addRoomBtn" class="small-btn">+ إضافة غرفة</button>
                    </div>
                    <div id="roomsContainer" class="rooms-container"></div>
                </div>
            </div>
            <div class="modal-footer">
                <button id="submitAddHotel" class="save-btn">حفظ الفندق</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    // Ensure the modal is visible (default CSS sets display: none)
    modal.style.display = 'block';

    document.getElementById('closeAddHotel').addEventListener('click', () => modal.remove());
    document.getElementById('submitAddHotel').addEventListener('click', submitAddHotel);
    const addRoomBtn = document.getElementById('addRoomBtn');
    if (addRoomBtn) addRoomBtn.addEventListener('click', () => addRoomRow());
    if (!window.__EDITING_HOTEL_ID) {
        addRoomRow();
    }
    
    // Amenities event listeners
    const addAmenityBtn = document.getElementById('addAmenityBtn');
    if (addAmenityBtn) addAmenityBtn.addEventListener('click', addAmenityItem);
    
    // Initialize amenities container
    initAmenitiesContainer();

    // Images uploader handlers
    initImagesUploader();
    initMainImageUploader();
}

function addRoomRow(prefill) {
    const container = document.getElementById('roomsContainer');
    const index = container.children.length + 1;
    const row = document.createElement('div');
    row.className = 'room-row';
    row.innerHTML = `
        <div class="room-row-header">
            <strong>غرفة #${index}</strong>
            <button type="button" class="danger-btn remove-room">إزالة</button>
        </div>
        <div class="room-grid">
            <input type="hidden" class="room-id" value="${prefill?.id || ''}">
            <div class="form-group"><label>اسم الغرفة (عربي)</label><input type="text" class="room-name-ar" value="${prefill?.name_ar || ''}"></div>
            <div class="form-group"><label>اسم الغرفة (إنجليزي)</label><input type="text" class="room-name-en" value="${prefill?.name_en || ''}"></div>
            <div class="form-group"><label>السعر قبل الخصم</label><input type="number" class="room-original-price" value="${prefill?.originalPrice ?? prefill?.price ?? ''}"></div>
            <div class="form-group"><label>السعر بعد الخصم</label><input type="number" class="room-discounted-price" value="${prefill?.discountedPrice ?? ''}"></div>
            <div class="form-group"><label>عدد البالغين</label><input type="number" class="room-adults" value="${prefill?.capacity?.adults ?? 2}"></div>
            <div class="form-group"><label>عدد الأطفال</label><input type="number" class="room-children" value="${prefill?.capacity?.children ?? 0}"></div>
            <div class="form-group" style="grid-column: 1 / -1;"><label>الوصف (عربي)</label><textarea class="room-desc-ar">${prefill?.description_ar || ''}</textarea></div>
            <div class="form-group" style="grid-column: 1 / -1;"><label>الوصف (إنجليزي)</label><textarea class="room-desc-en">${prefill?.description_en || ''}</textarea></div>
            <div class="form-group" style="grid-column: 1 / -1;"><label>مرافق الغرفة (بفواصل)</label><input type="text" class="room-amenities" value="${(prefill?.amenities || []).join(', ')}"></div>
            <div class="form-group" style="grid-column: 1 / -1;">
                <label>روابط صور الغرفة (Cloudinary)</label>
                <textarea class="room-images-urls" rows="2" placeholder='["https://.../r1.jpg"] أو https://.../r1.jpg, https://.../r2.jpg'>${(prefill?.images || []).join(', ')}</textarea>
            </div>
            <div class="form-group" style="grid-column: 1 / -1;">
                <label>رفع صور الغرفة من الجهاز (اختياري)</label>
                <div class="image-uploader room-images-uploader">
                    <div class="add-tile add-room-image">+</div>
                </div>
                <input type="hidden" class="room-images" value="${(prefill?.images || []).join(',')}">
                <small>لو أضفت روابط Cloudinary سيتم تجاهل الملفات</small>
            </div>
        </div>
    `;
    container.appendChild(row);
    row.querySelector('.remove-room').addEventListener('click', () => row.remove());

    // Initialize room images uploader (URL-based for now)
    const uploader = row.querySelector('.room-images-uploader');
    const addBtn = row.querySelector('.add-room-image');
    const hidden = row.querySelector('.room-images');
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.multiple = true;
    fileInput.style.display = 'none';
    row.appendChild(fileInput);

    const stateKey = `roomFiles_${index}`;
    row[stateKey] = [];

    const renderRoomImages = () => {
        Array.from(uploader.children).forEach(ch => { if (!ch.classList.contains('add-room-image')) ch.remove(); });
        const files = row[stateKey] || [];
        files.forEach((file, idx) => {
            const url = URL.createObjectURL(file);
            const tile = document.createElement('div');
            tile.className = 'image-tile';
            tile.innerHTML = `<button class="remove-btn" title="حذف">×</button><img src="${url}" alt="room image ${idx+1}" />`;
            tile.querySelector('.remove-btn').addEventListener('click', () => {
                const arr = row[stateKey] || [];
                arr.splice(idx, 1);
                row[stateKey] = arr;
                renderRoomImages();
            });
            uploader.insertBefore(tile, addBtn);
        });
    };

    addBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
        const files = Array.from(e.target.files || []);
        const arr = row[stateKey] || [];
        files.forEach(f => arr.push(f));
        row[stateKey] = arr;
        fileInput.value = '';
        renderRoomImages();
    });

    renderRoomImages();
}

// ===================== Amenities Management =====================
function addAmenityItem() {
    const container = document.getElementById('amenitiesContainer');
    const amenityCount = container.children.length;
    
    if (amenityCount >= 6) {
        showNotification('حد أقصى 6 مرافق مسموح', 'error');
        return;
    }
    
    const amenityItem = document.createElement('div');
    amenityItem.className = 'amenity-item';
    amenityItem.innerHTML = `
        <div class="amenity-inputs">
            <input type="text" class="amenity-name" placeholder="اسم المرفق (عربي)" />
            <input type="text" class="amenity-name-en" placeholder="اسم المرفق (إنجليزي)" />
            <input type="url" class="amenity-image" placeholder="رابط صورة المرفق من Cloudinary" />
        </div>
        <button type="button" class="remove-amenity">حذف</button>
    `;
    
    container.appendChild(amenityItem);
    
    // Add remove event listener
    const removeBtn = amenityItem.querySelector('.remove-amenity');
    removeBtn.addEventListener('click', () => {
        amenityItem.remove();
        updateAddAmenityButton();
    });
    
    updateAddAmenityButton();
}

function initAmenitiesContainer() {
    const container = document.getElementById('amenitiesContainer');
    if (!container) return;
    
    // Add remove event listeners to existing amenities
    const removeBtns = container.querySelectorAll('.remove-amenity');
    removeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.target.closest('.amenity-item').remove();
            updateAddAmenityButton();
        });
    });
    
    updateAddAmenityButton();
}

function updateAddAmenityButton() {
    const container = document.getElementById('amenitiesContainer');
    const addBtn = document.getElementById('addAmenityBtn');
    
    if (!container || !addBtn) return;
    
    const amenityCount = container.children.length;
    addBtn.disabled = amenityCount >= 6;
    addBtn.textContent = amenityCount >= 6 ? 'حد أقصى 6 مرافق' : '+ إضافة مرفق';
}

function collectAmenitiesFromUI() {
    const container = document.getElementById('amenitiesContainer');
    if (!container) return [];
    
    const amenities = [];
    const amenityItems = container.querySelectorAll('.amenity-item');
    
    amenityItems.forEach(item => {
        const nameAr = item.querySelector('.amenity-name')?.value?.trim();
        const nameEn = item.querySelector('.amenity-name-en')?.value?.trim();
        const imageUrl = item.querySelector('.amenity-image')?.value?.trim();
        
        if (nameAr && nameEn && imageUrl) {
            amenities.push({
                name_ar: nameAr,
                name_en: nameEn,
                image: imageUrl
            });
        }
    });
    
    return amenities;
}

function collectRoomsFromUI() {
    const rows = Array.from(document.querySelectorAll('#roomsContainer .room-row'));
    return rows.map((row, idx) => {
        try {
            const getEl = (sel) => row.querySelector(sel);
            const getVal = (sel) => {
                const el = getEl(sel);
                return (el && typeof el.value !== 'undefined') ? String(el.value).trim() : '';
            };
            const getNum = (sel, def = 0) => {
                const n = Number(getVal(sel));
                return isNaN(n) ? def : n;
            };
            const getCsv = (sel) => getVal(sel).split(',').map(s => s.trim()).filter(Boolean);

            let id = getVal('.room-id');
            const name_ar = getVal('.room-name-ar');
            const name_en = getVal('.room-name-en');
            const originalPrice = getNum('.room-original-price');
            const discountedPrice = getNum('.room-discounted-price');
            const adults = getNum('.room-adults', 2);
            const children = getNum('.room-children', 0);
            const description_ar = getVal('.room-desc-ar');
            const description_en = getVal('.room-desc-en');
            const amenities = getCsv('.room-amenities');
            const images = getCsv('.room-images');

            // If no explicit id, derive a stable one from the English or Arabic name
            if (!id) {
                const base = (name_en || name_ar || `room`).toLowerCase().replace(/[^a-z0-9]+/g, '-');
                id = `${base}-${idx + 1}`;
            }
            if (!name_ar || !name_en) return null;

            return {
                id,
                name_ar,
                name_en,
                description_en,
                description_ar,
                originalPrice: isNaN(originalPrice) ? undefined : originalPrice,
                discountedPrice: isNaN(discountedPrice) ? undefined : discountedPrice,
                discount: (!isNaN(originalPrice) && !isNaN(discountedPrice) && originalPrice > 0) ? Math.max(0, Math.round((1 - (discountedPrice / originalPrice)) * 100)) : 0,
                capacity: { adults, children },
                amenities,
                images,
                isAvailable: true
            };
        } catch (e) {
            return null;
        }
    }).filter(Boolean);
}

// --- Custom Images Uploader ---
let selectedImageFiles = [];
let selectedMainImageFile = null;

function initImagesUploader() {
    selectedImageFiles = [];
    const addTile = document.getElementById('addImageTile');
    const fileInput = document.getElementById('hotelImagesInput');
    const grid = document.getElementById('imagesUploader');
    if (!addTile || !fileInput || !grid) return;

    addTile.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
        const files = Array.from(e.target.files || []);
        files.forEach(file => {
            if (selectedImageFiles.length < 4) {
                selectedImageFiles.push(file);
            }
        });
        fileInput.value = '';
        renderImagesGrid();
    });
}

function renderImagesGrid() {
    const grid = document.getElementById('imagesUploader');
    const addTile = document.getElementById('addImageTile');
    if (!grid || !addTile) return;

    // Remove all tiles except addTile
    Array.from(grid.children).forEach(ch => { if (ch !== addTile) ch.remove(); });

    selectedImageFiles.forEach((file, idx) => {
        const url = URL.createObjectURL(file);
        const tile = document.createElement('div');
        tile.className = 'image-tile';
        tile.innerHTML = `
            <button class="remove-btn" title="حذف">×</button>
            <img src="${url}" alt="hotel image ${idx+1}" />
        `;
        tile.querySelector('.remove-btn').addEventListener('click', () => {
            selectedImageFiles.splice(idx, 1);
            renderImagesGrid();
        });
        grid.insertBefore(tile, addTile);
    });

    // Hide add tile if reached 4
    addTile.style.display = selectedImageFiles.length >= 4 ? 'none' : 'flex';
}

function initMainImageUploader() {
    selectedMainImageFile = null;
    const addTile = document.getElementById('addMainImageTile');
    const fileInput = document.getElementById('hotelMainImageInput');
    const grid = document.getElementById('mainImageUploader');
    if (!addTile || !fileInput || !grid) return;

    addTile.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
        const file = (e.target.files || [])[0];
        if (!file) return;
        selectedMainImageFile = file;
        fileInput.value = '';
        renderMainImageGrid();
    });
}

function renderMainImageGrid() {
    const grid = document.getElementById('mainImageUploader');
    const addTile = document.getElementById('addMainImageTile');
    if (!grid || !addTile) return;

    Array.from(grid.children).forEach(ch => { if (ch !== addTile) ch.remove(); });

    if (selectedMainImageFile) {
        const url = URL.createObjectURL(selectedMainImageFile);
        const tile = document.createElement('div');
        tile.className = 'image-tile';
        tile.innerHTML = `
            <button class="remove-btn" title="حذف">×</button>
            <img src="${url}" alt="main image" />
        `;
        tile.querySelector('.remove-btn').addEventListener('click', () => {
            selectedMainImageFile = null;
            renderMainImageGrid();
        });
        grid.insertBefore(tile, addTile);
        addTile.style.display = 'none';
    } else {
        addTile.style.display = 'flex';
    }
}

// Submit Add Hotel
async function submitAddHotel() {
    const token = localStorage.getItem('ADMIN_TOKEN');
    if (!token) {
        showNotification('يرجى تسجيل الدخول أولاً', 'error');
        return;
    }

    try {
        const name_ar = document.getElementById('hotelNameAr').value.trim();
        const name_en = document.getElementById('hotelNameEn').value.trim();
        const city = document.getElementById('hotelCity').value;
        const stars = Number(document.getElementById('hotelStars').value);
        const address_ar = document.getElementById('hotelAddressAr').value.trim();
        const address_en = document.getElementById('hotelAddressEn').value.trim();
        const description_ar = document.getElementById('hotelDescAr').value.trim();
        const description_en = document.getElementById('hotelDescEn').value.trim();
        const locationLink = document.getElementById('hotelLocationLink').value.trim();
        const mainImageUrl = document.getElementById('mainImageUrl')?.value?.trim();
        const imagesUrlsRaw = document.getElementById('imagesUrls')?.value?.trim();
        const amenities = []; // Empty array since we're using amenitiesWithImages now
        const originalPrice = Number(document.getElementById('hotelOriginalPrice').value);
        const discountedPrice = Number(document.getElementById('hotelDiscountedPrice').value);
        const distance = Number(document.getElementById('hotelDistance').value);
        const checkIn = document.getElementById('hotelCheckIn').value.trim();
        const checkOut = document.getElementById('hotelCheckOut').value.trim();
        let rooms = [];
        try {
            rooms = collectRoomsFromUI();
        } catch (e) {
            rooms = [];
        }
        if (!rooms || rooms.length === 0) {
            showNotification('أضف غرفة واحدة على الأقل مع: اسم الغرفة بالعربي والإنجليزي', 'error');
            return;
        }

        // Keep existing id if editing, otherwise generate from English/Arabic name (unique)
        const editingId = window.__EDITING_HOTEL_ID || '';
        let idBase = (name_en || name_ar || 'hotel')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-');
        let id = editingId || idBase;
        // If creating a new hotel, ensure id is unique by probing the API and adding a suffix if needed
        if (!editingId) {
            try {
                const probe = await fetch(`${config.API_BASE_URL}/hotels?hotel_id=${encodeURIComponent(idBase)}`);
                const probeData = await probe.json().catch(() => ({}));
                const exists = Array.isArray(probeData.hotels) && probeData.hotels.length > 0;
                if (exists) {
                    id = `${idBase}-${Date.now()}`;
                }
            } catch {}
        }

        const formData = new FormData();
        formData.append('id', id);
        formData.append('name_en', name_en);
        formData.append('name_ar', name_ar);
        formData.append('description_en', description_en);
        formData.append('description_ar', description_ar);
        formData.append('city', city);
        formData.append('address_en', address_en);
        formData.append('address_ar', address_ar);
        formData.append('locationLink', locationLink);
        formData.append('stars', String(stars));
        formData.append('amenities', JSON.stringify(amenities));
        
        // Collect amenities with images
        const amenitiesWithImages = collectAmenitiesFromUI();
        formData.append('amenitiesWithImages', JSON.stringify(amenitiesWithImages));
        
        formData.append('rooms', JSON.stringify(rooms));
        formData.append('originalPrice', isNaN(originalPrice) ? '' : String(originalPrice));
        formData.append('discountedPrice', isNaN(discountedPrice) ? '' : String(discountedPrice));
        formData.append('discount', (!isNaN(originalPrice) && !isNaN(discountedPrice) && originalPrice > 0) ? String(Math.max(0, Math.round((1 - (discountedPrice/originalPrice)) * 100))) : '0');
        formData.append('distanceFromHaram', String(distance || 0));
        formData.append('checkInTime', checkIn || '15:00');
        formData.append('checkOutTime', checkOut || '12:00');
        if (mainImageUrl) formData.append('mainImageUrl', mainImageUrl);
        if (imagesUrlsRaw) {
            let out = imagesUrlsRaw;
            try {
                const parsed = JSON.parse(imagesUrlsRaw);
                if (Array.isArray(parsed)) out = JSON.stringify(parsed);
            } catch {}
            formData.append('imagesUrls', out);
        }
        // إذا لم تُرسل روابط، استخدم الملفات كخيار احتياطي
        (selectedImageFiles || []).forEach(f => formData.append('images', f));

        // Append per-room files
        const roomRows = Array.from(document.querySelectorAll('#roomsContainer .room-row'));
        roomRows.forEach((row, idx) => {
            const roomUrlsRaw = row.querySelector('.room-images-urls')?.value?.trim();
            if (roomUrlsRaw) {
                let out = roomUrlsRaw;
                try {
                    const parsed = JSON.parse(roomUrlsRaw);
                    if (Array.isArray(parsed)) out = JSON.stringify(parsed);
                } catch {}
                formData.append(`roomImagesUrls_${idx}`, out);
            }
            const stateKey = `roomFiles_${idx+1}`;
            const files = row[stateKey] || [];
            files.forEach(f => formData.append(`roomImages_${idx}`, f));
        });
 
        const response = await fetch(`${config.API_BASE_URL}/admin/hotels`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: formData
        });

        const data = await response.json();
        if (response.ok && data.success) {
            showNotification(editingId ? 'تم تحديث الفندق بنجاح' : 'تم حفظ الفندق بنجاح', 'success');
            window.__EDITING_HOTEL_ID = undefined;
            const modalEl = document.querySelector('.modal');
            if (modalEl) modalEl.remove();
            // Refresh list view if present
            const manageView = document.getElementById('manageHotelsView');
            if (manageView) {
                renderManageHotels();
            }
        } else {
            showNotification(data.message || 'فشل في حفظ الفندق', 'error');
        }
    } catch (error) {
        console.error('Add hotel error:', error);
        showNotification('خطأ في حفظ الفندق. تحقق من بيانات الغرف JSON.', 'error');
    }
}
// ===================== Manage Hotels (List & Edit) =====================
function openManageHotelsView() {
    const container = document.createElement('div');
    container.id = 'manageHotelsView';
    container.innerHTML = `
      <div class="section">
        <div class="section-header">
          <h2>إدارة الفنادق</h2>
          <div class="section-actions">
            <button class="small-btn" id="manageBackBtn">⬅️ عودة للحجوزات</button>
            <button class="small-btn" id="addNewHotelBtn">+ إضافة فندق</button>
          </div>
        </div>
        <div class="hotels-list" id="hotelsList"></div>
      </div>
    `;
    const dashboard = document.getElementById('dashboardSection');
    if (dashboard) dashboard.style.display = 'none';
    document.body.appendChild(container);
    try { localStorage.setItem('ADMIN_VIEW', 'manage_hotels'); } catch {}
    document.getElementById('addNewHotelBtn').addEventListener('click', () => openAddHotelModal());
    const backBtn = document.getElementById('manageBackBtn');
    if (backBtn) backBtn.addEventListener('click', () => {
        const mv = document.getElementById('manageHotelsView');
        if (mv) mv.remove();
        const dash = document.getElementById('dashboardSection');
        if (dash) dash.style.display = 'block';
        try { localStorage.removeItem('ADMIN_VIEW'); } catch {}
    });
    renderManageHotels();
}

async function renderManageHotels() {
    const token = localStorage.getItem('ADMIN_TOKEN');
    const listEl = document.getElementById('hotelsList');
    if (!listEl) return;
    listEl.innerHTML = '<div class="loader">جاري تحميل الفنادق...</div>';
    try {
        const res = await fetch(`${config.API_BASE_URL}/admin/hotels`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.message || 'Failed');

        const hotels = data.hotels || [];
        if (hotels.length === 0) {
            listEl.innerHTML = '<div class="empty">لا توجد فنادق حتى الآن</div>';
            return;
        }
        const makkah = hotels.filter(h => (h.city || '').toLowerCase() === 'makkah');
        const madinah = hotels.filter(h => (h.city || '').toLowerCase() === 'madinah');

        const renderCard = (h) => {
            const thumb = (h.mainImage && String(h.mainImage).startsWith('http'))
              ? h.mainImage
              : (Array.isArray(h.images) && h.images.length && String(h.images[0]).startsWith('http'))
                ? h.images[0]
                : '/images/placeholder-hotel.jpg';
            return `
              <div class="hotel-card">
                <div class="hotel-thumb">
                  <img src="${thumb}" alt="${h.name_ar || h.name_en}"/>
                </div>
                <div class="hotel-card-header">
                  <div class="hotel-title">${h.name_ar || h.name_en} <small>(${h.id})</small></div>
                  <div class="hotel-meta">${h.city === 'makkah' ? 'مكة' : 'المدينة'} • ${h.rooms_count || 0} غرفة • ⭐ ${h.stars || 0}</div>
                </div>
                <div class="hotel-card-actions">
                  <button class="small-btn edit" data-id="${h.id}">تعديل</button>
                  <button class="small-btn delete" data-id="${h.id}">حذف</button>
                </div>
              </div>
            `;
        };

        const sectionHtml = (title, arr) => arr.length ? `
          <div class="hotels-subsection">
            <div class="subsection-title">${title}</div>
            <div class="hotels-list">${arr.map(renderCard).join('')}</div>
          </div>
        ` : '';

        listEl.innerHTML = `
          ${sectionHtml('فنادق مكة', makkah)}
          ${sectionHtml('فنادق المدينة', madinah)}
        `;

        Array.from(listEl.querySelectorAll('button.edit')).forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                // Open modal immediately for instant feedback, then load details
                openEditHotelFast(id);
            });
        });
        Array.from(listEl.querySelectorAll('button.delete')).forEach(btn => {
            btn.addEventListener('click', async () => {
                const id = btn.getAttribute('data-id');
                const name = btn.closest('.hotel-card')?.querySelector('.hotel-title')?.textContent || id;

                // Open delete hotel modal
                const modal = document.getElementById('deleteHotelModal');
                const nameEl = document.getElementById('deleteHotelName');
                const closeBtn = document.getElementById('closeDeleteHotelModal');
                const cancelBtn = document.getElementById('cancelDeleteHotel');
                const confirmBtn = document.getElementById('confirmDeleteHotel');
                if (!modal || !nameEl || !closeBtn || !cancelBtn || !confirmBtn) return;
                nameEl.textContent = name;
                modal.style.display = 'block';

                const cleanup = () => { modal.style.display = 'none'; };
                closeBtn.onclick = cleanup;
                cancelBtn.onclick = cleanup;
                confirmBtn.onclick = async () => {
                    try {
                        const cardEl = btn.closest('.hotel-card');
                        if (cardEl) {
                            cardEl.style.opacity = '0.6';
                        }
                        const res = await fetch(`${config.API_BASE_URL}/admin/hotels/${id}?hard=1`, {
                            method: 'DELETE',
                            headers: {
                                'Authorization': `Bearer ${localStorage.getItem('ADMIN_TOKEN')}`
                            }
                        });
                        let data = await res.json().catch(() => ({}));
                        if (res.ok && data.success) {
                            showNotification('تم حذف الفندق بنجاح', 'success');
                            cleanup();
                            if (cardEl) cardEl.remove();
                            else renderManageHotels();
                        } else {
                            // Fallback to public hotels route if admin route is unavailable
                            const res2 = await fetch(`${config.API_BASE_URL}/hotels/${id}`, {
                                method: 'DELETE',
                                headers: {
                                    'Authorization': `Bearer ${localStorage.getItem('ADMIN_TOKEN')}`
                                }
                            });
                            data = await res2.json().catch(() => ({}));
                            if (res2.ok && data.success) {
                                showNotification('تم حذف الفندق بنجاح', 'success');
                                cleanup();
                                if (cardEl) cardEl.remove();
                                else renderManageHotels();
                            } else {
                                showNotification(data.message || 'فشل حذف الفندق', 'error');
                                if (cardEl) cardEl.style.opacity = '1';
                            }
                        }
                    } catch (e) {
                        showNotification('خطأ في الاتصال أثناء الحذف', 'error');
                    }
                };
            });
        });
    } catch (e) {
        listEl.innerHTML = '<div class="error">فشل تحميل الفنادق</div>';
    }
}

async function fetchHotelDetail(id) {
    try {
        const res = await fetch(`${config.API_BASE_URL}/hotels/detail/${id}`);
        const data = await res.json();
        if (res.ok && data.success) return data.hotel;
    } catch {}
    return null;
}

function openEditHotelModal(hotel) {
    openAddHotelModal();
    window.__EDITING_HOTEL_ID = hotel.id;
    const title = document.getElementById('hotelModalTitle');
    if (title) title.textContent = 'تعديل فندق';
    const submit = document.getElementById('submitAddHotel');
    if (submit) submit.textContent = 'تحديث الفندق';

    // Prefill fields
    const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val ?? ''; };
    setVal('hotelNameAr', hotel.name_ar);
    setVal('hotelNameEn', hotel.name_en);
    const cityEl = document.getElementById('hotelCity'); if (cityEl) cityEl.value = hotel.city;
    setVal('hotelStars', hotel.stars);
    setVal('hotelAddressAr', hotel.address_ar);
    setVal('hotelAddressEn', hotel.address_en);
    setVal('hotelDescAr', hotel.description_ar);
    setVal('hotelDescEn', hotel.description_en);
    setVal('hotelLocationLink', hotel.locationLink);
    setVal('hotelOriginalPrice', hotel.originalPrice);
    setVal('hotelDiscountedPrice', hotel.discountedPrice);
    setVal('hotelDistance', hotel.distanceFromHaram);
    setVal('hotelCheckIn', hotel.checkInTime);
    setVal('hotelCheckOut', hotel.checkOutTime);

    // Images
    const mainImageUrlEl = document.getElementById('mainImageUrl');
    if (mainImageUrlEl && hotel.mainImage) mainImageUrlEl.value = hotel.mainImage;
    const imagesUrlsEl = document.getElementById('imagesUrls');
    if (imagesUrlsEl && Array.isArray(hotel.images)) imagesUrlsEl.value = hotel.images.join(', ');

    // Amenities with images
    const amenitiesContainer = document.getElementById('amenitiesContainer');
    if (amenitiesContainer) {
        amenitiesContainer.innerHTML = '';
        const amenities = hotel.amenitiesWithImages || [];
        if (amenities.length === 0) {
            // Add one empty amenity item if no amenities exist
            addAmenityItem();
        } else {
            amenities.forEach(amenity => {
                addAmenityItem();
                const lastItem = amenitiesContainer.lastElementChild;
                if (lastItem) {
                    lastItem.querySelector('.amenity-name').value = amenity.name_ar || '';
                    lastItem.querySelector('.amenity-name-en').value = amenity.name_en || '';
                    lastItem.querySelector('.amenity-image').value = amenity.image || '';
                }
            });
        }
        updateAddAmenityButton();
    }


    // Rooms
    const container = document.getElementById('roomsContainer');
    if (container) container.innerHTML = '';
    (hotel.rooms || []).forEach(r => addRoomRow({
      id: r.id,
      name_ar: r.name_ar,
      name_en: r.name_en,
      originalPrice: r.originalPrice,
      discountedPrice: r.discountedPrice,
      capacity: r.capacity,
      description_ar: r.description_ar,
      description_en: r.description_en,
      amenities: r.amenities,
      images: r.images
    }));
}

// Attach entry point to window for navigation if needed
window.openManageHotelsView = openManageHotelsView;

// Open edit modal instantly, then hydrate with fetched data
function openEditHotelFast(id) {
    // Open empty modal instantly
    openAddHotelModal();
    const title = document.getElementById('hotelModalTitle');
    if (title) title.textContent = 'تعديل فندق';
    const submit = document.getElementById('submitAddHotel');
    if (submit) submit.textContent = 'تحديث الفندق';
    window.__EDITING_HOTEL_ID = id;

    // Show a tiny loading hint inside the modal body
    const roomsContainer = document.getElementById('roomsContainer');
    if (roomsContainer) roomsContainer.innerHTML = '<div style="padding:8px;color:#6b7280">جاري تحميل بيانات الفندق...</div>';

    // Fetch and hydrate
    fetchHotelDetail(id).then((hotel) => {
        if (!hotel) return;
        const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val ?? ''; };
        setVal('hotelNameAr', hotel.name_ar);
        setVal('hotelNameEn', hotel.name_en);
        const cityEl = document.getElementById('hotelCity'); if (cityEl) cityEl.value = hotel.city;
        setVal('hotelStars', hotel.stars);
        setVal('hotelAddressAr', hotel.address_ar);
        setVal('hotelAddressEn', hotel.address_en);
        setVal('hotelDescAr', hotel.description_ar);
        setVal('hotelDescEn', hotel.description_en);
        setVal('hotelLocationLink', hotel.locationLink);
        setVal('hotelOriginalPrice', hotel.originalPrice);
        setVal('hotelDiscountedPrice', hotel.discountedPrice);
        setVal('hotelDistance', hotel.distanceFromHaram);
        setVal('hotelCheckIn', hotel.checkInTime);
        setVal('hotelCheckOut', hotel.checkOutTime);
        const mainImageUrlEl = document.getElementById('mainImageUrl');
        if (mainImageUrlEl && hotel.mainImage) mainImageUrlEl.value = hotel.mainImage;
        const imagesUrlsEl = document.getElementById('imagesUrls');
        if (imagesUrlsEl && Array.isArray(hotel.images)) imagesUrlsEl.value = hotel.images.join(', ');
        
        // Amenities with images
        const amenitiesContainer = document.getElementById('amenitiesContainer');
        if (amenitiesContainer) {
            amenitiesContainer.innerHTML = '';
            const amenities = hotel.amenitiesWithImages || [];
            if (amenities.length === 0) {
                // Add one empty amenity item if no amenities exist
                addAmenityItem();
            } else {
                amenities.forEach(amenity => {
                    addAmenityItem();
                    const lastItem = amenitiesContainer.lastElementChild;
                    if (lastItem) {
                        lastItem.querySelector('.amenity-name').value = amenity.name_ar || '';
                        lastItem.querySelector('.amenity-name-en').value = amenity.name_en || '';
                        lastItem.querySelector('.amenity-image').value = amenity.image || '';
                    }
                });
            }
            updateAddAmenityButton();
        }

        const container = document.getElementById('roomsContainer');
        if (container) container.innerHTML = '';
        (hotel.rooms || []).forEach(r => addRoomRow({
          id: r.id,
          name_ar: r.name_ar,
          name_en: r.name_en,
          originalPrice: r.originalPrice,
          discountedPrice: r.discountedPrice,
          capacity: r.capacity,
          description_ar: r.description_ar,
          description_en: r.description_en,
          amenities: r.amenities,
          images: r.images
        }));
    });
}


// Handle login
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Show loading state
    const submitBtn = document.querySelector('#loginForm button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'جاري تسجيل الدخول...';
    submitBtn.disabled = true;

    try {
        console.log('🔐 Attempting login...');
        const response = await fetch(`${config.API_BASE_URL}/admin/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password })
        });

        console.log('📥 Login response status:', response.status);

        if (response.ok) {
            const data = await response.json();
            console.log('✅ Login successful, storing token');
            localStorage.setItem('ADMIN_TOKEN', data.token);
            showDashboard();
            loadBookings();
            startAutoRefresh(); // Start auto-refresh after login
            showNotification('تم تسجيل الدخول بنجاح', 'success');
        } else {
            const errorData = await response.json();
            console.error('❌ Login failed:', errorData);
            showNotification(`فشل تسجيل الدخول: ${errorData.message || 'تحقق من البيانات'}`, 'error');
        }
    } catch (error) {
        console.error('❌ Login error:', error);
        showNotification('خطأ في الاتصال بالخادم', 'error');
    } finally {
        // Restore button state
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}











// Load bookings from backend
async function loadBookings() {
    try {
        const token = localStorage.getItem('ADMIN_TOKEN');
        if (!token) {
            showNotification('يرجى تسجيل الدخول أولاً', 'error');
            return;
        }

        console.log('🔄 Loading bookings from backend...');
        console.log('🔗 API URL:', `${config.API_BASE_URL}/admin/bookings`);
        console.log('🔐 Token:', token ? 'Yes' : 'No');
        
        const response = await fetch(`${config.API_BASE_URL}/admin/bookings`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        });

        console.log('📥 Response status:', response.status);
        console.log('📥 Response headers:', response.headers);
        console.log('📥 Response ok:', response.ok);

        if (response.ok) {
            const data = await response.json();
            console.log('📥 Received bookings data:', data);
            
            if (data.success) {
                const newBookings = data.bookings || [];
                const oldCount = currentBookings.length;
                const newCount = newBookings.length;
                
                // Check if there are new bookings
                if (newCount > oldCount) {
                    const addedBookings = newCount - oldCount;
                    console.log(`🆕 Found ${addedBookings} new booking(s)!`);
                    // showNotification(`تم اكتشاف ${addedBookings} حجز جديد!`, 'success'); // Removed notification
                }
                
                currentBookings = newBookings;
                console.log('📊 Processed bookings:', currentBookings.length);
                
                // Log first few bookings to see their structure
                if (currentBookings.length > 0) {
                    console.log('🔍 First booking structure:', currentBookings[0]);
                    console.log('🔍 First booking hotel info:', currentBookings[0].hotel);
                    console.log('🔍 First booking room info:', currentBookings[0].room);
                }
                
                renderBookings();
                updateStats();
            } else {
                console.error('❌ Backend returned error:', data.message);
                showNotification(`فشل في تحميل الحجوزات: ${data.message}`, 'error');
            }
        } else {
            console.error('❌ HTTP error:', response.status);
            try {
                const errorData = await response.json();
                console.error('❌ Error data:', errorData);
                
                // If token is invalid, clear it and redirect to login
                if (response.status === 401 && errorData.message === 'Invalid token') {
                    localStorage.removeItem('ADMIN_TOKEN');
                    showNotification('انتهت صلاحية الجلسة، يرجى تسجيل الدخول مرة أخرى', 'error');
                    showLogin();
                    return;
                }
                
                showNotification(`فشل في تحميل الحجوزات: ${errorData.message}`, 'error');
            } catch (parseError) {
                console.error('❌ Could not parse error response:', parseError);
                showNotification(`فشل في تحميل الحجوزات: HTTP ${response.status}`, 'error');
            }
        }
    } catch (error) {
        console.error('❌ Error loading bookings:', error);
        console.error('❌ Error details:', {
            name: error.name,
            message: error.message,
            stack: error.stack
        });
        showNotification('خطأ في الاتصال بالخادم', 'error');
    }
}

// Render bookings in the table
function renderBookings() {
    const tbody = document.getElementById('bookingsTableBody');
    if (!tbody) return;

    const filtered = filterBookings();
    console.log('🎨 Rendering bookings:', filtered.length);
    
    tbody.innerHTML = '';

    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="10" style="text-align: center; padding: 40px; color: #666;">
                    لا توجد حجوزات حالياً
                </td>
            </tr>
        `;
        return;
    }

    filtered.forEach((booking, index) => {
        console.log(`🎨 Rendering booking ${index + 1}:`, {
            id: booking.bookingId,
            hotel: booking.hotel,
            room: booking.room,
            hotel_id: booking.hotel_id,
            room_id: booking.room_id
        });
        
        const row = document.createElement('tr');
        // Create a simple booking ID (last 6 characters)
        const simpleBookingId = booking.bookingId ? booking.bookingId.slice(-6) : '—';
        
        row.innerHTML = `
            <td><span class="booking-id">${simpleBookingId}</span></td>
            <td>${booking.fullname || '—'}</td>
            <td>${booking.phonenumber || '—'}</td>
            <td><span class="hotel-name">${booking.hotel?.name_ar || booking.hotel?.name_en || '—'}</span></td>
            <td><span class="room-type">${booking.room?.name_ar || booking.room?.name_en || '—'}</span></td>
            <td><span class="date">${formatGregorianDate(booking.check_in_en) || '—'}</td>
            <td><span class="date">${formatGregorianDate(booking.check_out_en) || '—'}</td>
            <td><span class="price">${booking.totalprice ? `${booking.totalprice} ريال` : '—'}</span></td>
            <td>
                <span class="status-badge status-${booking.status || 'pending'}">
                    ${getStatusText(booking.status)}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn view-btn" onclick="viewBooking('${booking.bookingId}')">
                        عرض
                    </button>
                    <button class="action-btn delete-btn" onclick="deleteBooking('${booking.bookingId}')">
                        حذف
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Filter bookings based on current filter
function filterBookings() {
    if (currentFilter === 'all') {
        return currentBookings;
    }
    return currentBookings.filter(booking => booking.status === currentFilter);
}

// Search bookings
function searchBookings(searchTerm) {
    if (!searchTerm.trim()) {
        renderBookings();
        return;
    }

    const searchLower = searchTerm.toLowerCase();
    const filtered = currentBookings.filter(booking => {
        // Search in customer name
        if (booking.fullname?.toLowerCase().includes(searchLower)) return true;
        
        // Search in phone number
        if (booking.phonenumber?.includes(searchTerm)) return true;
        
        // Search in booking ID
        if (booking.bookingId?.toLowerCase().includes(searchLower)) return true;
        
        // Search in hotel name (Arabic and English)
        if (booking.hotel?.name_ar?.toLowerCase().includes(searchLower)) return true;
        if (booking.hotel?.name_en?.toLowerCase().includes(searchLower)) return true;
        
        // Search in room type (Arabic and English)
        if (booking.room?.name_ar?.toLowerCase().includes(searchLower)) return true;
        if (booking.room?.name_en?.toLowerCase().includes(searchLower)) return true;
        
        // Search in hotel city
        if (booking.hotel?.city?.toLowerCase().includes(searchLower)) return true;
        
        return false;
    });

    const tbody = document.getElementById('bookingsTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="10" style="text-align: center; padding: 40px; color: #666;">
                    لا توجد نتائج للبحث: "${searchTerm}"
                </td>
            </tr>
        `;
        return;
    }

    filtered.forEach((booking, index) => {
        console.log(`🔍 Search result ${index + 1}:`, {
            id: booking.bookingId,
            hotel: booking.hotel,
            room: booking.room,
            hotel_id: booking.hotel_id,
            room_id: booking.room_id
        });
        
        const row = document.createElement('tr');
        // Create a simple booking ID (last 6 characters)
        const simpleBookingId = booking.bookingId ? booking.bookingId.slice(-6) : '—';
        
        row.innerHTML = `
            <td><span class="booking-id">${simpleBookingId}</span></td>
            <td>${booking.fullname || '—'}</td>
            <td>${booking.phonenumber || '—'}</td>
            <td><span class="hotel-name">${booking.hotel?.name_ar || booking.hotel?.name_en || '—'}</span></td>
            <td><span class="room-type">${booking.room?.name_ar || booking.room?.name_en || '—'}</span></td>
            <td><span class="date">${formatGregorianDate(booking.check_in_en) || '—'}</td>
            <td><span class="date">${formatGregorianDate(booking.check_out_en) || '—'}</td>
            <td><span class="price">${booking.totalprice ? `${booking.totalprice} ريال` : '—'}</span></td>
            <td>
                <span class="status-badge status-${booking.status || 'pending'}">
                    ${getStatusText(booking.status)}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn view-btn" onclick="viewBooking('${booking.bookingId}')">
                        عرض
                    </button>
                    <button class="action-btn delete-btn" onclick="deleteBooking('${booking.bookingId}')">
                        حذف
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    // Update search results count
    const searchResultsCount = document.getElementById('searchResultsCount');
    if (searchResultsCount) {
        searchResultsCount.textContent = `نتائج البحث: ${filtered.length} حجز`;
    }
}

// Update statistics
function updateStats() {
    const total = currentBookings.length;
    const pending = currentBookings.filter(b => b.status === 'pending').length;
    const confirmed = currentBookings.filter(b => b.status === 'confirmed').length;
    const completed = currentBookings.filter(b => b.status === 'completed').length;

    document.getElementById('totalBookings').textContent = total;
    document.getElementById('pendingBookings').textContent = pending;
    document.getElementById('confirmedBookings').textContent = confirmed;
    document.getElementById('completedBookings').textContent = completed;
}

// Update pagination
function updatePagination() {
    const filteredBookings = filterBookings();
    totalPages = Math.ceil(filteredBookings.length / config.ITEMS_PER_PAGE);
    
    const pageInfo = document.getElementById('pageInfo');
    if (pageInfo) {
        pageInfo.textContent = `صفحة ${currentPage} من ${totalPages}`;
    }

    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    
    if (prevBtn) prevBtn.disabled = currentPage <= 1;
    if (nextBtn) nextBtn.disabled = currentPage >= totalPages;
}

// Change page
function changePage(page) {
    if (page < 1 || page > totalPages) return;
    currentPage = page;
    renderBookings();
    updatePagination();
}

// View booking details
async function viewBooking(bookingId) {
    console.log('👁️ Viewing booking:', bookingId);
    
    try {
        const token = localStorage.getItem('ADMIN_TOKEN');
        console.log('🔐 Token available:', !!token);
        
        const response = await fetch(`${config.API_BASE_URL}/admin/bookings/${bookingId}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        console.log('📥 Response status:', response.status);
        
        if (response.ok) {
            const data = await response.json();
            console.log('📊 Received booking data:', data);
            fillModalData(data.booking);
            openModal();
        } else {
            const errorData = await response.json();
            console.error('❌ Response error:', errorData);
            showNotification(`فشل في تحميل تفاصيل الحجز: ${errorData.message}`, 'error');
        }
    } catch (error) {
        console.error('❌ Error loading booking details:', error);
        showNotification('خطأ في الاتصال بالخادم', 'error');
    }
}

// Delete booking
async function deleteBooking(bookingId) {
    document.getElementById('deleteBookingId').textContent = bookingId;
    document.getElementById('deleteModal').style.display = 'block';
}

// Close delete modal handler
function closeDeleteModalHandler() {
    document.getElementById('deleteModal').style.display = 'none';
}

// Execute delete booking
async function executeDelete() {
    const bookingId = document.getElementById('deleteBookingId').textContent;
    if (!bookingId) return;

    try {
        const token = localStorage.getItem('ADMIN_TOKEN');
        const response = await fetch(`${config.API_BASE_URL}/admin/bookings/${bookingId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (response.ok) {
            showNotification('تم حذف الحجز بنجاح', 'success');
            loadBookings(); // Refresh the list
            closeDeleteModalHandler(); // Close the modal
        } else {
            const errorData = await response.json();
            showNotification(`فشل في حذف الحجز: ${errorData.message}`, 'error');
            closeDeleteModalHandler(); // Close the modal even on error
        }
    } catch (error) {
        console.error('Error deleting booking:', error);
        showNotification('خطأ في الاتصال بالخادم', 'error');
        closeDeleteModalHandler(); // Close the modal even on error
    }
}

// Fill modal with booking data
function fillModalData(booking) {
    console.log('🔍 Filling modal with booking data:', {
        id: booking.bookingId,
        hotel: booking.hotel,
        room: booking.room,
        hotel_id: booking.hotel_id,
        room_id: booking.room_id
    });
    
    // Create a simple booking ID (last 6 characters) for display
    const simpleBookingId = booking.bookingId ? booking.bookingId.slice(-6) : '—';
    
    // Store full booking ID in dataset for API calls
    document.getElementById('modalBookingId').dataset.bookingId = booking.bookingId;
    document.getElementById('modalBookingId').textContent = simpleBookingId;
    
    console.log('🔍 Stored booking ID in dataset:', {
        fullId: booking.bookingId,
        simpleId: simpleBookingId,
        datasetValue: document.getElementById('modalBookingId').dataset.bookingId
    });
    document.getElementById('modalCustomerName').textContent = booking.fullname || '—';
    document.getElementById('modalHotelName').textContent = booking.hotel?.name_ar || booking.hotel?.name_en || '—';
    document.getElementById('modalRoomType').textContent = booking.room?.name_ar || booking.room?.name_en || '—';
    document.getElementById('modalPhone').textContent = booking.phonenumber || '—';
    document.getElementById('modalCheckIn').textContent = formatGregorianDate(booking.check_in_en) || '—';
    document.getElementById('modalCheckOut').textContent = formatGregorianDate(booking.check_out_en) || '—';
    document.getElementById('modalAdults').textContent = booking.numberofadult || '—';
    document.getElementById('modalChildren').textContent = booking.numberofchild || '—';
    document.getElementById('modalRooms').textContent = booking.numberofroom || '—';
    document.getElementById('modalTotalPrice').textContent = booking.totalprice ? `${booking.totalprice} ريال` : '—';
    document.getElementById('modalStatus').value = booking.status || 'pending';
    document.getElementById('modalNotes').value = booking.adminNotes || '';
    
    console.log('✅ Modal filled with data');
}

// Save booking changes
async function saveBookingChanges() {
    const status = document.getElementById('modalStatus').value;
    const notes = document.getElementById('modalNotes').value;
    const bookingId = document.getElementById('modalBookingId').dataset.bookingId;

    console.log('💾 Saving booking changes:', {
        status,
        notes,
        bookingId,
        hasBookingId: !!bookingId
    });

    if (!bookingId) {
        showNotification('خطأ: لم يتم العثور على رقم الحجز', 'error');
        return;
    }

    try {
        const token = localStorage.getItem('ADMIN_TOKEN');
        console.log('🔐 Using token:', token ? 'Yes' : 'No');
        
        const requestBody = { status, adminNotes: notes };
        console.log('📤 Request body:', requestBody);
        
        const response = await fetch(`${config.API_BASE_URL}/admin/bookings/${bookingId}/status`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(requestBody)
        });

        console.log('📥 Response status:', response.status);
        
        if (response.ok) {
            const responseData = await response.json();
            console.log('✅ Response data:', responseData);
            showNotification('تم حفظ التغييرات بنجاح', 'success');
            closeModal();
            loadBookings(); // Refresh the list
        } else {
            const errorData = await response.json();
            console.error('❌ Response error:', errorData);
            showNotification(`فشل في حفظ التغييرات: ${errorData.message}`, 'error');
        }
    } catch (error) {
        console.error('❌ Error saving changes:', error);
        showNotification('خطأ في الاتصال بالخادم', 'error');
    }
}

// Open WhatsApp chat
function openWhatsAppChat() {
    const phone = document.getElementById('modalPhone').textContent;
    if (phone && phone !== '—') {
        const cleanPhone = phone.replace(/\D/g, '');
        const whatsappUrl = `https://wa.me/${cleanPhone}`;
        window.open(whatsappUrl, '_blank');
    } else {
        showNotification('رقم الهاتف غير متاح', 'error');
    }
}

// Show login screen
function showLogin() {
    document.getElementById('loginSection').style.display = 'flex';
    document.getElementById('dashboardSection').style.display = 'none';
}

// Show dashboard
function showDashboard() {
    document.getElementById('loginSection').style.display = 'none';
    document.getElementById('dashboardSection').style.display = 'block';
}


// Open modal
function openModal() {
    document.getElementById('bookingModal').style.display = 'block';
}

// Close modal
function closeModal() {
    document.getElementById('bookingModal').style.display = 'none';
}

// Close modal handler
function closeModalHandler() {
    closeModal();
}

// Handle logout
function handleLogout() {
    // Clear token and stop auto-refresh
    localStorage.removeItem('ADMIN_TOKEN');
    if (__autoRefreshTimer) {
        clearInterval(__autoRefreshTimer);
    }
    if (__activityTimer) {
        clearInterval(__activityTimer);
    }
    
    // Show login screen
    showLogin();
    showNotification('تم تسجيل الخروج بنجاح', 'success');
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
    `;
    
    // Set background color based on type
    switch (type) {
        case 'success':
            notification.style.background = '#4caf50';
            break;
        case 'error':
            notification.style.background = '#f44336';
            break;
        case 'warning':
            notification.style.background = '#ff9800';
            break;
        default:
            notification.style.background = '#2196f3';
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Utility functions
function formatDate(dateString) {
    if (!dateString) return '—';
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString('ar-SA');
    } catch {
        return dateString;
    }
}

function formatDateTime(dateString) {
    if (!dateString) return '—';
    try {
        const date = new Date(dateString);
        return date.toLocaleString('ar-SA');
    } catch {
        return dateString;
    }
}

function getStatusText(status) {
    const statusMap = {
        'pending': 'معلق',
        'confirmed': 'مؤكد',
        'cancelled': 'ملغي',
        'completed': 'مكتمل'
    };
    return statusMap[status] || 'معلق';
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .status-badge {
        padding: 4px 8px;
        border-radius: 12px;
        font-size: 11px;
        font-weight: 600;
        text-align: center;
        min-width: 60px;
        display: inline-block;
    }
    
    .status-pending {
        background: #fff3cd;
        color: #856404;
    }
    
    .status-confirmed {
        background: #d4edda;
        color: #155724;
    }
    
    .status-cancelled {
        background: #f8d7da;
        color: #721c24;
    }
    
    .status-completed {
        background: #d1ecf1;
        color: #0c5460;
    }
`;
document.head.appendChild(style);

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Format date to Gregorian format
function formatGregorianDate(dateString) {
    if (!dateString) return '—';
    
    try {
        const date = new Date(dateString);
        if (isNaN(date.getTime())) return '—';
        
        // Format: DD/MM/YYYY
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear();
        
        return `${day}/${month}/${year}`;
    } catch (error) {
        return '—';
    }
}

// Test data function
async function testData() {
    try {
        console.log('🧪 Testing data from Admin Panel...');
        
        // Test backend health
        console.log('🔍 Testing backend health...');
        const healthResponse = await fetch('http://localhost:5000/api/health');
        const healthData = await healthResponse.json();
        console.log('🏥 Backend health:', healthData);
        
        // Test booking creation data
        console.log('🔍 Testing booking creation data...');
        const bookingTestResponse = await fetch('http://localhost:5000/api/booknows/test');
        const bookingTestData = await bookingTestResponse.json();
        console.log('📊 Booking test data:', bookingTestData);
        
        // Test admin data
        console.log('🔍 Testing admin data...');
        const token = localStorage.getItem('ADMIN_TOKEN');
        if (token) {
            const adminTestResponse = await fetch('http://localhost:5000/api/admin/test-data', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            const adminTestData = await adminTestResponse.json();
            console.log('👑 Admin test data:', adminTestData);
        } else {
            console.log('❌ No admin token found');
        }
        
        // Test current bookings in Admin Panel
        console.log('🔍 Current bookings in Admin Panel:', currentBookings.length);
        if (currentBookings.length > 0) {
            console.log('🔍 First booking in Admin Panel:', currentBookings[0]);
            console.log('🔍 First booking hotel info:', currentBookings[0].hotel);
            console.log('🔍 First booking room info:', currentBookings[0].room);
        }
        
        showNotification('تم اختبار البيانات. راجع Console للتفاصيل.', 'success');
        
    } catch (error) {
        console.error('❌ Test data error:', error);
        showNotification('فشل في اختبار البيانات', 'error');
    }
}
