// DOM Elements
const darkModeToggle = document.getElementById('darkModeToggle');
const darkModeToggleMobile = document.getElementById('darkModeToggleMobile');
const languageToggle = document.getElementById('languageToggle');
const languageToggleMobile = document.getElementById('languageToggleMobile');
const colorPickerPreview = document.getElementById('colorPickerPreview');
const downloadButton = document.getElementById('downloadButton');
const downloadButtonMobile = document.getElementById('downloadButtonMobile');
const resetButton = document.getElementById('resetButton');
const resetButtonMobile = document.getElementById('resetButtonMobile');
const cvLeftSide = document.getElementById('cvLeftSide');
const photoUpload = document.getElementById('photoUpload');
const photoPreview = document.getElementById('photoPreview');
const cvPhotoPreview = document.getElementById('cvPhotoPreview');
const deleteCertificationsSection = document.getElementById('deleteCertificationsSection');
const certificationsSection = document.getElementById('certificationsSection');
const cvCertificationsSection = document.getElementById('cvCertificationsSection');

// Input elements
const fullNameInput = document.getElementById('fullName');
const jobTitleInput = document.getElementById('jobTitle');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const addressInput = document.getElementById('address');
const profileInput = document.getElementById('profile');

// Container elements for dynamic content
const experienceContainer = document.getElementById('experienceContainer');
const educationContainer = document.getElementById('educationContainer');
const skillsContainer = document.getElementById('skillsContainer');
const languagesContainer = document.getElementById('languagesContainer');
const interestsContainer = document.getElementById('interestsContainer');
const certificationsContainer = document.getElementById('certificationsContainer');

// Preview elements
const cvFullName = document.getElementById('cvFullName');
const cvJobTitle = document.getElementById('cvJobTitle');
const cvEmail = document.getElementById('cvEmail');
const cvPhone = document.getElementById('cvPhone');
const cvAddress = document.getElementById('cvAddress');
const cvProfile = document.getElementById('cvProfile');
const cvExperience = document.getElementById('cvExperience');
const cvEducation = document.getElementById('cvEducation');
const cvSkills = document.getElementById('cvSkills');
const cvLanguages = document.getElementById('cvLanguages');
const cvInterests = document.getElementById('cvInterests');
const cvCertifications = document.getElementById('cvCertifications');

// Language state
let isFrench = true;

// Dark mode state
let isDarkMode = false;

// Auto-save state
let autoSaveTimeout = null;
const AUTO_SAVE_DELAY = 1000; // 1 second

// Language texts
const frenchTexts = {
    inputTitle: "Remplissez vos informations",
    photoTitle: "Photo de Profil",
    personalInfoTitle: "Informations Personnelles",
    profileTitle: "Profil",
    experienceTitle: "Expériences Professionnelles",
    educationTitle: "Formation",
    skillsTitle: "Compétences",
    languagesTitle: "Langues",
    interestsTitle: "Centres d'intérêt",
    certificationsTitle: "Certifications",
    addExperienceText: "Ajouter une expérience",
    addEducationText: "Ajouter une formation",
    addSkillText: "Ajouter une compétence",
    addLanguageText: "Ajouter une langue",
    addInterestText: "Ajouter un centre d'intérêt",
    addCertificationText: "Ajouter une certification",
    previewTitle: "Aperçu du CV",
    cvPersonalInfoTitle: "Informations Personnelles",
    cvSkillsTitle: "Compétences",
    cvLanguagesTitle: "Langues",
    cvInterestsTitle: "Centres d'intérêt",
    cvProfileTitle: "Profil",
    cvExperienceTitle: "Expériences Professionnelles",
    cvEducationTitle: "Formation",
    cvCertificationsTitle: "Certifications",
    downloadText: "Télécharger",
    resetText: "Réinitialiser",
    resetConfirmation: "Êtes-vous sûr de vouloir tout réinitialiser ? Toutes vos données seront perdues.",
    resetSuccess: "CV réinitialisé avec succès"
};

const englishTexts = {
    inputTitle: "Fill in your information",
    photoTitle: "Profile Photo",
    personalInfoTitle: "Personal Information",
    profileTitle: "Profile",
    experienceTitle: "Work Experience",
    educationTitle: "Education",
    skillsTitle: "Skills",
    languagesTitle: "Languages",
    interestsTitle: "Interests",
    certificationsTitle: "Certifications",
    addExperienceText: "Add experience",
    addEducationText: "Add education",
    addSkillText: "Add skill",
    addLanguageText: "Add language",
    addInterestText: "Add interest",
    addCertificationText: "Add certification",
    previewTitle: "CV Preview",
    cvPersonalInfoTitle: "Personal Information",
    cvSkillsTitle: "Skills",
    cvLanguagesTitle: "Languages",
    cvInterestsTitle: "Interests",
    cvProfileTitle: "Profile",
    cvExperienceTitle: "Work Experience",
    cvEducationTitle: "Education",
    cvCertificationsTitle: "Certifications",
    downloadText: "Download",
    resetText: "Reset",
    resetConfirmation: "Are you sure you want to reset everything? All your data will be lost.",
    resetSuccess: "CV reset successfully"
};

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Set up event listeners
    setupEventListeners();

    // Load saved data from localStorage
    loadSavedData();

    // Initialize with sample data if no saved data
    if (!localStorage.getItem('cvData')) {
        initializeSampleData();
    }
});

// Set up all event listeners
function setupEventListeners() {
    // Dark mode toggle
    darkModeToggle.addEventListener('click', toggleDarkMode);
    darkModeToggleMobile.addEventListener('click', toggleDarkMode);

    // Language toggle
    languageToggle.addEventListener('click', toggleLanguage);
    languageToggleMobile.addEventListener('click', toggleLanguage);

    // Color picker - seulement celui de preview
    colorPickerPreview.addEventListener('input', updateCvColor);
    colorPickerPreview.addEventListener('change', updateCvColor);
    colorPickerPreview.addEventListener('blur', function() {
        updateCvColor();
    });
    colorPickerPreview.addEventListener('mouseup', function() {
        setTimeout(updateCvColor, 100);
    });

    // Download button
    downloadButton.addEventListener('click', downloadCv);
    downloadButtonMobile.addEventListener('click', downloadCv);

    // Reset button
    resetButton.addEventListener('click', confirmReset);
    resetButtonMobile.addEventListener('click', confirmReset);

    // Photo upload
    photoUpload.addEventListener('change', handlePhotoUpload);

    // Delete certifications section
    deleteCertificationsSection.addEventListener('click', function() {
        certificationsSection.style.display = 'none';
        cvCertificationsSection.style.display = 'none';
        scheduleAutoSave();
    });

    // Personal info inputs - real-time updates with auto-save
    fullNameInput.addEventListener('input', function() {
        updateCvPreview();
        scheduleAutoSave();
    });
    jobTitleInput.addEventListener('input', function() {
        updateCvPreview();
        scheduleAutoSave();
    });
    emailInput.addEventListener('input', function() {
        updateCvPreview();
        scheduleAutoSave();
    });
    phoneInput.addEventListener('input', function() {
        updateCvPreview();
        scheduleAutoSave();
    });
    addressInput.addEventListener('input', function() {
        updateCvPreview();
        scheduleAutoSave();
    });
    profileInput.addEventListener('input', function() {
        updateCvPreview();
        scheduleAutoSave();
    });

    // Add buttons
    document.getElementById('addExperience').addEventListener('click', function() {
        addExperienceField();
        scheduleAutoSave();
    });
    document.getElementById('addEducation').addEventListener('click', function() {
        addEducationField();
        scheduleAutoSave();
    });
    document.getElementById('addSkill').addEventListener('click', function() {
        addSkillField();
        scheduleAutoSave();
    });
    document.getElementById('addLanguage').addEventListener('click', function() {
        addLanguageField();
        scheduleAutoSave();
    });
    document.getElementById('addInterest').addEventListener('click', function() {
        addInterestField();
        scheduleAutoSave();
    });
    document.getElementById('addCertification').addEventListener('click', function() {
        addCertificationField();
        scheduleAutoSave();
    });

    // Auto-save on page unload
    window.addEventListener('beforeunload', saveDataToLocalStorage);
}

// Reset functionality
function confirmReset() {
    if (confirm(isFrench ? frenchTexts.resetConfirmation : englishTexts.resetConfirmation)) {
        resetCV();
    }
}

function resetCV() {
    // 1. Réinitialiser tous les champs de formulaire
    resetAllFormFields();
    
    // 2. Réinitialiser la preview
    resetPreview();
    
    // 3. Réinitialiser les couleurs
    resetColors();
    
    // 4. Supprimer les données sauvegardées
    localStorage.removeItem('cvData');
    
    // 5. Réinitialiser avec les données d'exemple
    initializeSampleData();
    
    // 6. Montrer une confirmation
    showNotification(isFrench ? frenchTexts.resetSuccess : englishTexts.resetSuccess, 'success');
}

function resetAllFormFields() {
    // Réinitialiser tous les inputs
    const allInputs = document.querySelectorAll('input, textarea');
    allInputs.forEach(input => {
        if (input.type !== 'color' && input.type !== 'file') {
            input.value = '';
        }
    });
    
    // Réinitialiser les conteneurs dynamiques
    experienceContainer.innerHTML = '';
    educationContainer.innerHTML = '';
    skillsContainer.innerHTML = '';
    languagesContainer.innerHTML = '';
    interestsContainer.innerHTML = '';
    certificationsContainer.innerHTML = '';
    
    // Réinitialiser la photo
    photoPreview.innerHTML = '<i class="fas fa-user text-4xl text-gray-400"></i>';
    cvPhotoPreview.innerHTML = '<i class="fas fa-user text-4xl text-white/70"></i>';
    
    // Réafficher les sections cachées
    certificationsSection.style.display = 'block';
    cvCertificationsSection.style.display = 'block';
}

function resetPreview() {
    cvFullName.textContent = 'Votre Nom';
    cvJobTitle.textContent = 'Titre Professionnel';
    cvEmail.textContent = 'email@example.com';
    cvPhone.textContent = '+33 1 23 45 67 89';
    cvAddress.textContent = 'Paris, France';
    cvProfile.textContent = 'Description de votre profil professionnel...';
    
    // Réinitialiser les sections dynamiques
    cvExperience.innerHTML = `
        <div class="cv-experience-item">
            <div class="cv-item-header">
                <h4 class="cv-item-title">Entreprise</h4>
                <span class="cv-item-date">Date de début - Date de fin</span>
            </div>
            <p class="cv-item-subtitle">Poste</p>
            <ul class="cv-item-description">
                <li>Description des responsabilités et réalisations...</li>
            </ul>
        </div>
    `;
    
    cvEducation.innerHTML = `
        <div class="cv-education-item">
            <div class="cv-item-header">
                <h4 class="cv-item-title">Diplôme</h4>
                <span class="cv-item-date">Date de début - Date de fin</span>
            </div>
            <p class="cv-item-subtitle">Établissement</p>
            <ul class="cv-item-description">
                <li>Description de la formation, projets ou réalisations...</li>
            </ul>
        </div>
    `;
    
    cvSkills.innerHTML = `
        <li class="cv-list-item">
            <i class="fas fa-circle cv-bullet"></i>
            <span>${isFrench ? 'Compétence 1' : 'Skill 1'}</span>
        </li>
    `;
    
    cvLanguages.innerHTML = `
        <li class="cv-list-item">
            <i class="fas fa-circle cv-bullet"></i>
            <span>${isFrench ? 'Français' : 'French'}</span>
        </li>
    `;
    
    cvInterests.innerHTML = `
        <li class="cv-list-item">
            <i class="fas fa-circle cv-bullet"></i>
            <span>${isFrench ? 'Intérêt 1' : 'Interest 1'}</span>
        </li>
    `;
    
    cvCertifications.innerHTML = `
        <div class="cv-certification-item">
            <div class="cv-item-header">
                <h4 class="cv-item-title">${isFrench ? 'Nom de la certification' : 'Certification Name'}</h4>
                <span class="cv-item-date">${isFrench ? "Date d'obtention" : 'Date Obtained'}</span>
            </div>
            <p class="cv-item-subtitle">${isFrench ? 'Organisme' : 'Organization'}</p>
        </div>
    `;
}

function resetColors() {
    colorPickerPreview.value = '#023047';
    updateCvColor();
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    
    notification.className = `
        fixed top-24 left-1/2 transform -translate-x-1/2 
        px-6 py-4 rounded-xl shadow-2xl z-50 
        text-white font-semibold
        flex items-center justify-center space-x-3
        bg-mainColor
        border border-white/10
        min-w-72 text-center
        transition-all duration-200 ease-out
        opacity-0 scale-90
    `;
    
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check' : 'info'}-circle text-lg mr-3"></i>
        <span class="text-sm">${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Apparition douce
    setTimeout(() => {
        notification.classList.remove('opacity-0', 'scale-90');
        notification.classList.add('opacity-100', 'scale-100');
    }, 10);
    
    // Disparition après 2.5 secondes
    setTimeout(() => {
        if (notification.parentElement) {
            notification.classList.remove('opacity-100', 'scale-100');
            notification.classList.add('opacity-0', 'scale-90');
            
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 200);
        }
    }, 2500);
}

// Auto-save functionality
function scheduleAutoSave() {
    // Clear existing timeout
    if (autoSaveTimeout) {
        clearTimeout(autoSaveTimeout);
    }
    
    // Set new timeout
    autoSaveTimeout = setTimeout(saveDataToLocalStorage, AUTO_SAVE_DELAY);
}

// Save all data to localStorage
function saveDataToLocalStorage() {
    const cvData = {
        // Personal info
        fullName: fullNameInput.value,
        jobTitle: jobTitleInput.value,
        email: emailInput.value,
        phone: phoneInput.value,
        address: addressInput.value,
        profile: profileInput.value,
        
        // Photo
        photo: photoPreview.querySelector('img') ? photoPreview.querySelector('img').src : null,
        
        // Color
        color: colorPickerPreview.value,
        
        // Language and theme
        isFrench: isFrench,
        isDarkMode: isDarkMode,
        
        // Experience
        experiences: getExperienceData(),
        
        // Education
        education: getEducationData(),
        
        // Skills
        skills: getSkillsData(),
        
        // Languages
        languages: getLanguagesData(),
        
        // Interests
        interests: getInterestsData(),
        
        // Certifications
        certifications: getCertificationsData(),
        
        // Section visibility
        certificationsVisible: certificationsSection.style.display !== 'none'
    };
    
    localStorage.setItem('cvData', JSON.stringify(cvData));
    console.log('CV data saved to localStorage');
}

// Load saved data from localStorage
function loadSavedData() {
    const savedData = localStorage.getItem('cvData');
    if (savedData) {
        const cvData = JSON.parse(savedData);
        
        // Personal info
        fullNameInput.value = cvData.fullName || '';
        jobTitleInput.value = cvData.jobTitle || '';
        emailInput.value = cvData.email || '';
        phoneInput.value = cvData.phone || '';
        addressInput.value = cvData.address || '';
        profileInput.value = cvData.profile || '';
        
        // Photo - FIXED: Properly restore the image on reload
        if (cvData.photo) {
            // Update input preview
            photoPreview.innerHTML = '';
            const img = document.createElement('img');
            img.src = cvData.photo;
            img.className = 'photo-preview';
            img.style.objectFit = 'cover';
            img.style.width = '100%';
            img.style.height = '100%';
            photoPreview.appendChild(img);

            // Update CV preview
            cvPhotoPreview.innerHTML = '';
            const cvImg = document.createElement('img');
            cvImg.src = cvData.photo;
            cvImg.className = 'photo-preview';
            cvImg.style.objectFit = 'cover';
            cvImg.style.width = '100%';
            cvImg.style.height = '100%';
            cvPhotoPreview.appendChild(cvImg);
        }
        
        // Color
        if (cvData.color) {
            colorPickerPreview.value = cvData.color;
            updateCvColor();
        }
        
        // Language and theme
        if (cvData.isFrench !== undefined) {
            isFrench = cvData.isFrench;
            if (!isFrench) {
                toggleLanguage(); // Switch to English if needed
            }
        }
        
        if (cvData.isDarkMode) {
            toggleDarkMode(); // Switch to dark mode if needed
        }
        
        // Experience
        if (cvData.experiences && cvData.experiences.length > 0) {
            experienceContainer.innerHTML = '';
            cvData.experiences.forEach(exp => {
                addExperienceField(exp);
            });
        }
        
        // Education
        if (cvData.education && cvData.education.length > 0) {
            educationContainer.innerHTML = '';
            cvData.education.forEach(edu => {
                addEducationField(edu);
            });
        }
        
        // Skills
        if (cvData.skills && cvData.skills.length > 0) {
            skillsContainer.innerHTML = '';
            cvData.skills.forEach(skill => {
                addSkillField(skill);
            });
        }
        
        // Languages
        if (cvData.languages && cvData.languages.length > 0) {
            languagesContainer.innerHTML = '';
            cvData.languages.forEach(language => {
                addLanguageField(language);
            });
        }
        
        // Interests
        if (cvData.interests && cvData.interests.length > 0) {
            interestsContainer.innerHTML = '';
            cvData.interests.forEach(interest => {
                addInterestField(interest);
            });
        }
        
        // Certifications
        if (cvData.certifications && cvData.certifications.length > 0) {
            certificationsContainer.innerHTML = '';
            cvData.certifications.forEach(cert => {
                addCertificationField(cert);
            });
        }
        
        // Section visibility
        if (cvData.certificationsVisible === false) {
            certificationsSection.style.display = 'none';
            cvCertificationsSection.style.display = 'none';
        }
        
        // Update preview
        updateCvPreview();
        
        console.log('CV data loaded from localStorage');
    }
}

// Get experience data
function getExperienceData() {
    const experiences = [];
    const experienceItems = experienceContainer.querySelectorAll('.experience-item');
    
    experienceItems.forEach(item => {
        experiences.push({
            company: item.querySelector('.experience-company').value,
            position: item.querySelector('.experience-position').value,
            startDate: item.querySelector('.experience-start').value,
            endDate: item.querySelector('.experience-end').value,
            description: item.querySelector('.experience-description').value
        });
    });
    
    return experiences;
}

// Get education data
function getEducationData() {
    const education = [];
    const educationItems = educationContainer.querySelectorAll('.education-item');
    
    educationItems.forEach(item => {
        education.push({
            degree: item.querySelector('.education-degree').value,
            school: item.querySelector('.education-school').value,
            startDate: item.querySelector('.education-start').value,
            endDate: item.querySelector('.education-end').value,
            description: item.querySelector('.education-description-text').value
        });
    });
    
    return education;
}

// Get skills data
function getSkillsData() {
    const skills = [];
    const skillItems = skillsContainer.querySelectorAll('.skill-item');
    
    skillItems.forEach(item => {
        const skillValue = item.querySelector('.skill-input').value;
        if (skillValue) {
            skills.push(skillValue);
        }
    });
    
    return skills;
}

// Get languages data
function getLanguagesData() {
    const languages = [];
    const languageItems = languagesContainer.querySelectorAll('.language-item');
    
    languageItems.forEach(item => {
        const languageValue = item.querySelector('.language-input').value;
        if (languageValue) {
            languages.push(languageValue);
        }
    });
    
    return languages;
}

// Get interests data
function getInterestsData() {
    const interests = [];
    const interestItems = interestsContainer.querySelectorAll('.interest-item');
    
    interestItems.forEach(item => {
        const interestValue = item.querySelector('.interest-input').value;
        if (interestValue) {
            interests.push(interestValue);
        }
    });
    
    return interests;
}

// Get certifications data
function getCertificationsData() {
    const certifications = [];
    const certificationItems = certificationsContainer.querySelectorAll('.certification-item');
    
    certificationItems.forEach(item => {
        certifications.push({
            name: item.querySelector('.certification-name').value,
            organization: item.querySelector('.certification-organization').value,
            date: item.querySelector('.certification-date').value
        });
    });
    
    return certifications;
}

// Toggle dark mode
function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    const body = document.body;
    const icons = document.querySelectorAll('#darkModeToggle i, #darkModeToggleMobile i');

    if (isDarkMode) {
        body.classList.add('dark-mode');
        icons.forEach(icon => {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        });
    } else {
        body.classList.remove('dark-mode');
        icons.forEach(icon => {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        });
    }
    
    scheduleAutoSave();
}

// Toggle language
function toggleLanguage() {
    isFrench = !isFrench;
    const texts = isFrench ? frenchTexts : englishTexts;

    // Update all text elements
    Object.keys(texts).forEach(key => {
        const elements = document.querySelectorAll(`#${key}`);
        elements.forEach(element => {
            if (element) {
                element.textContent = texts[key];
            }
        });
    });

    // Update language toggle button
    const langTexts = document.querySelectorAll('#languageToggle span, #languageToggleMobile span');
    langTexts.forEach(langText => {
        langText.textContent = isFrench ? 'FR' : 'EN';
    });

    // Update CV preview with new language
    updateCvPreview();
    
    scheduleAutoSave();
}

// Update CV color based on color picker
function updateCvColor() {
    const color = colorPickerPreview.value;

    if (color) {
        // Seulement changer la couleur de fond de la sidebar
        cvLeftSide.style.backgroundColor = color;
    }
    
    scheduleAutoSave();
}

// Handle photo upload
function handlePhotoUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            // Update input preview
            photoPreview.innerHTML = '';
            const img = document.createElement('img');
            img.src = e.target.result;
            img.className = 'photo-preview';
            img.style.objectFit = 'cover';
            img.style.width = '100%';
            img.style.height = '100%';
            photoPreview.appendChild(img);

            // Update CV preview
            cvPhotoPreview.innerHTML = '';
            const cvImg = document.createElement('img');
            cvImg.src = e.target.result;
            cvImg.className = 'photo-preview';
            cvImg.style.objectFit = 'cover';
            cvImg.style.width = '100%';
            cvImg.style.height = '100%';
            cvPhotoPreview.appendChild(cvImg);
            
            scheduleAutoSave();
        };
        reader.readAsDataURL(file);
    }
}

// Download CV as PDF
function downloadCv() {
    const cvContainer = document.getElementById('cvForDownload');
    
    // Show loading state
    const downloadText = document.getElementById('downloadText');
    const downloadTextMobile = document.getElementById('downloadTextMobile');
    const originalText = downloadText.textContent;
    const originalTextMobile = downloadTextMobile.textContent;

    downloadText.textContent = isFrench ? 'Génération...' : 'Generating...';
    downloadTextMobile.textContent = isFrench ? 'Génération...' : 'Generating...';

    // Disable buttons during generation to prevent multiple clicks
    downloadButton.disabled = true;
    downloadButtonMobile.disabled = true;

    // Create a clean copy for PDF generation
    const element = document.createElement('div');
    element.innerHTML = cvContainer.innerHTML;
    
    // Apply PDF-specific styling with mobile compatibility
    element.style.width = '210mm';
    element.style.minHeight = '297mm';
    element.style.margin = '0';
    element.style.padding = '0';
    element.style.fontFamily = 'Arial, Helvetica, sans-serif';
    element.style.backgroundColor = '#ffffff';
    
    // Enhanced styling for mobile compatibility
    const allElements = element.querySelectorAll('*');
    allElements.forEach(el => {
        // Ensure consistent styling
        el.style.boxSizing = 'border-box';
        el.style.maxWidth = '100%';
        
        // Fix text rendering
        el.style.webkitFontSmoothing = 'antialiased';
        el.style.mozOsxFontSmoothing = 'grayscale';
    });

    // Fix left sidebar colors
    const leftSide = element.querySelector('#cvLeftSide');
    if (leftSide) {
        leftSide.style.backgroundColor = colorPickerPreview.value;
        // Ensure text is visible
        leftSide.querySelectorAll('*').forEach(el => {
            el.style.color = '#ffffff';
            el.style.fill = '#ffffff';
        });
    }
    
    // Fix right side text color
    const rightSide = element.querySelector('.cv-main-content');
    if (rightSide) {
        rightSide.querySelectorAll('*').forEach(el => {
            el.style.color = '#000000';
            el.style.fill = '#000000';
        });
    }

    // Handle images - ensure they're loaded
    const images = element.querySelectorAll('img');
    let imagesLoaded = 0;
    const totalImages = images.length;

    function checkAllImagesLoaded() {
        imagesLoaded++;
        if (imagesLoaded === totalImages) {
            generatePDF();
        }
    }

    // If no images, generate immediately
    if (totalImages === 0) {
        generatePDF();
    } else {
        images.forEach(img => {
            if (img.complete) {
                checkAllImagesLoaded();
            } else {
                img.onload = checkAllImagesLoaded;
                img.onerror = checkAllImagesLoaded; // Continue even if image fails
            }
        });
    }

    function generatePDF() {
        const options = {
            margin: [0, 0, 0, 1],
            filename: 'mon-cv.pdf',
            image: { 
                type: 'jpeg', 
                quality: 0.95 // Slightly lower quality for mobile
            },
            html2canvas: { 
                scale: window.innerWidth < 768 ? 1.5 : 2, // Lower scale on mobile
                useCORS: true,
                logging: false,
                backgroundColor: '#ffffff',
                width: 210 * 3.78,
                height: 297 * 3.78,
                scrollX: 0,
                scrollY: 0,
                windowWidth: document.documentElement.scrollWidth,
                windowHeight: document.documentElement.scrollHeight,
                onclone: function(clonedDoc) {
                    // Ensure all styles are applied in the clone
                    const clonedElement = clonedDoc.querySelector('.cv-container');
                    if (clonedElement) {
                        clonedElement.style.width = '100%';
                        clonedElement.style.height = 'auto';
                    }
                }
            },
            jsPDF: { 
                unit: 'mm', 
                format: 'a4', 
                orientation: 'portrait',
                compress: true
            }
        };

        // Add a small delay to ensure everything is ready (especially for mobile)
        setTimeout(() => {
            html2pdf()
                .set(options)
                .from(element)
                .save()
                .then(() => {
                    // Success
                    downloadText.textContent = originalText;
                    downloadTextMobile.textContent = originalTextMobile;
                    downloadButton.disabled = false;
                    downloadButtonMobile.disabled = false;
                    showNotification(isFrench ? 'PDF téléchargé avec succès!' : 'PDF downloaded successfully!', 'success');
                })
                .catch((error) => {
                    console.error('Error generating PDF:', error);
                    
                    // Restore button states
                    downloadText.textContent = originalText;
                    downloadTextMobile.textContent = originalTextMobile;
                    downloadButton.disabled = false;
                    downloadButtonMobile.disabled = false;
                    
                    // Enhanced fallback for mobile
                    tryMobileFallback();
                });
        }, 500);
    }
}

// Enhanced mobile fallback
function tryMobileFallback() {
    if (window.innerWidth < 768) {
        // Mobile-specific fallback
        if (isFrench) {
            showNotification('Génération PDF en cours... Utilisez l\'option "Imprimer" de votre navigateur si nécessaire', 'info');
            
            // Auto-trigger print after a delay
            setTimeout(() => {
                if (confirm('Si le PDF ne se télécharge pas, utilisez la fonction d\'impression de votre navigateur et sélectionnez "Enregistrer au format PDF". Voulez-vous ouvrir le menu d\'impression maintenant ?')) {
                    window.print();
                }
            }, 2000);
        } else {
            showNotification('PDF generation in progress... Use browser print function if needed', 'info');
            
            setTimeout(() => {
                if (confirm('If PDF doesn\'t download, use your browser\'s print function and select "Save as PDF". Open print dialog now?')) {
                    window.print();
                }
            }, 2000);
        }
    } else {
        // Desktop fallback
        if (isFrench) {
            alert('Utilisez la fonction d\'impression de votre navigateur (Ctrl+P) et sélectionnez "Enregistrer au format PDF"');
        } else {
            alert('Use your browser\'s print function (Ctrl+P) and select "Save as PDF"');
        }
    }
}

// Fallback method using browser print
function tryFallbackDownload() {
    if (isFrench) {
        alert('Utilisez la fonction d\'impression de votre navigateur (Ctrl+P) et sélectionnez "Enregistrer au format PDF"');
    } else {
        alert('Use your browser\'s print function (Ctrl+P) and select "Save as PDF"');
    }
}

// Fallback method
function tryFallbackDownload() {
    if (isFrench) {
        alert('Utilisez la fonction d\'impression de votre navigateur (Ctrl+P) et sélectionnez "Enregistrer au format PDF"');
    } else {
        alert('Use your browser\'s print function (Ctrl+P) and select "Save as PDF"');
    }
}

// Update CV preview with input values
function updateCvPreview() {
    // Personal info
    cvFullName.textContent = fullNameInput.value || 'Votre Nom';
    cvJobTitle.textContent = jobTitleInput.value || 'Titre Professionnel';
    cvEmail.textContent = emailInput.value || 'email@example.com';
    cvPhone.textContent = phoneInput.value || '+33 1 23 45 67 89';
    cvAddress.textContent = addressInput.value || 'Paris, France';
    cvProfile.textContent = profileInput.value || 'Description de votre profil professionnel...';

    // Update experience
    updateExperiencePreview();

    // Update education
    updateEducationPreview();

    // Update skills
    updateSkillsPreview();

    // Update languages
    updateLanguagesPreview();

    // Update interests
    updateInterestsPreview();

    // Update certifications
    updateCertificationsPreview();
}

// Add experience field
function addExperienceField(data = {}) {
    const experienceItem = document.createElement('div');
    experienceItem.className = 'experience-item mb-4 p-4 border border-gray-200 rounded-md';
    experienceItem.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Entreprise</label>
                <input type="text" class="experience-company w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-mainColor focus:border-mainColor" value="${data.company || ''}">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Poste</label>
                <input type="text" class="experience-position w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-mainColor focus:border-mainColor" value="${data.position || ''}">
            </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Date de début</label>
                <input type="text" class="experience-start w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-mainColor focus:border-mainColor" placeholder="MM/AAAA" value="${data.startDate || ''}">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Date de fin</label>
                <input type="text" class="experience-end w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-mainColor focus:border-mainColor" placeholder="MM/AAAA ou Présent" value="${data.endDate || ''}">
            </div>
        </div>
        <div class="description-with-bullet">
            <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea class="experience-description w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-mainColor focus:border-mainColor" rows="3" placeholder="Décrivez vos responsabilités et réalisations...">${data.description || ''}</textarea>
        </div>
        <button class="remove-experience mt-2 btn-danger text-white px-3 py-1 rounded-md text-sm">${isFrench ? 'Supprimer' : 'Remove'}</button>
    `;

    experienceContainer.appendChild(experienceItem);

    // Add event listener to the remove button
    const removeButton = experienceItem.querySelector('.remove-experience');
    removeButton.addEventListener('click', function() {
        experienceItem.remove();
        updateExperiencePreview();
        scheduleAutoSave();
    });

    // Add event listeners to inputs for live preview and auto-save
    const inputs = experienceItem.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            updateExperiencePreview();
            scheduleAutoSave();
        });
    });
    
    updateExperiencePreview();
}

// Update experience preview
function updateExperiencePreview() {
    cvExperience.innerHTML = '';

    const experienceItems = experienceContainer.querySelectorAll('.experience-item');

    if (experienceItems.length === 0) {
        const emptyItem = document.createElement('div');
        emptyItem.className = 'cv-experience-item';
        emptyItem.innerHTML = `
            <div class="cv-item-header">
                <h4 class="cv-item-title">Entreprise</h4>
                <span class="cv-item-date">Date de début - Date de fin</span>
            </div>
            <p class="cv-item-subtitle">Poste</p>
            <ul class="cv-item-description">
                <li>Description des responsabilités et réalisations...</li>
            </ul>
        `;
        cvExperience.appendChild(emptyItem);
        return;
    }

    experienceItems.forEach(item => {
        const company = item.querySelector('.experience-company').value;
        const position = item.querySelector('.experience-position').value;
        const startDate = item.querySelector('.experience-start').value;
        const endDate = item.querySelector('.experience-end').value;
        const description = item.querySelector('.experience-description').value;

        if (company || position || startDate || endDate || description) {
            const experienceItem = document.createElement('div');
            experienceItem.className = 'cv-experience-item';

            let dateText = '';
            if (startDate && endDate) {
                dateText = `${startDate} - ${endDate}`;
            } else if (startDate) {
                dateText = `${startDate} - ${isFrench ? 'Présent' : 'Present'}`;
            }

            // Create bullet points for description - FIXED: Added bullet points
            let descriptionHTML = '';
            if (description) {
                const descriptionLines = description.split('\n').filter(line => line.trim() !== '');
                descriptionHTML = '<ul class="cv-item-description">';
                descriptionLines.forEach(line => {
                    descriptionHTML += `<li>${line}</li>`;
                });
                descriptionHTML += '</ul>';
            }

            experienceItem.innerHTML = `
                <div class="cv-item-header">
                    <h4 class="cv-item-title">${company || 'Entreprise'}</h4>
                    ${dateText ? `<span class="cv-item-date">${dateText}</span>` : ''}
                </div>
                ${position ? `<p class="cv-item-subtitle">${position}</p>` : ''}
                ${descriptionHTML}
            `;

            cvExperience.appendChild(experienceItem);
        }
    });
}

// Add education field
function addEducationField(data = {}) {
    const educationItem = document.createElement('div');
    educationItem.className = 'education-item mb-4 p-4 border border-gray-200 rounded-md';
    educationItem.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Diplôme</label>
                <input type="text" class="education-degree w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-mainColor focus:border-mainColor" value="${data.degree || ''}">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Établissement</label>
                <input type="text" class="education-school w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-mainColor focus:border-mainColor" value="${data.school || ''}">
            </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Date de début</label>
                <input type="text" class="education-start w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-mainColor focus:border-mainColor" placeholder="MM/AAAA" value="${data.startDate || ''}">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Date de fin</label>
                <input type="text" class="education-end w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-mainColor focus:border-mainColor" placeholder="MM/AAAA" value="${data.endDate || ''}">
            </div>
        </div>
        <div class="education-description">
            <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea class="education-description-text w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-mainColor focus:border-mainColor" rows="3" placeholder="Décrivez votre formation, projets, ou réalisations...">${data.description || ''}</textarea>
        </div>
        <button class="remove-education mt-2 btn-danger text-white px-3 py-1 rounded-md text-sm">${isFrench ? 'Supprimer' : 'Remove'}</button>
    `;

    educationContainer.appendChild(educationItem);

    // Add event listener to the remove button
    const removeButton = educationItem.querySelector('.remove-education');
    removeButton.addEventListener('click', function() {
        educationItem.remove();
        updateEducationPreview();
        scheduleAutoSave();
    });

    // Add event listeners to inputs for live preview and auto-save
    const inputs = educationItem.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            updateEducationPreview();
            scheduleAutoSave();
        });
    });
    
    updateEducationPreview();
}

// Update education preview
function updateEducationPreview() {
    cvEducation.innerHTML = '';

    const educationItems = educationContainer.querySelectorAll('.education-item');

    if (educationItems.length === 0) {
        const emptyItem = document.createElement('div');
        emptyItem.className = 'cv-education-item';
        emptyItem.innerHTML = `
            <div class="cv-item-header">
                <h4 class="cv-item-title">Diplôme</h4>
                <span class="cv-item-date">Date de début - Date de fin</span>
            </div>
            <p class="cv-item-subtitle">Établissement</p>
            <ul class="cv-item-description">
                <li>Description de la formation, projets ou réalisations...</li>
            </ul>
        `;
        cvEducation.appendChild(emptyItem);
        return;
    }

    educationItems.forEach(item => {
        const degree = item.querySelector('.education-degree').value;
        const school = item.querySelector('.education-school').value;
        const startDate = item.querySelector('.education-start').value;
        const endDate = item.querySelector('.education-end').value;
        const description = item.querySelector('.education-description-text').value;

        if (degree || school || startDate || endDate || description) {
            const educationItem = document.createElement('div');
            educationItem.className = 'cv-education-item';

            let dateText = '';
            if (startDate && endDate) {
                dateText = `${startDate} - ${endDate}`;
            } else if (startDate) {
                dateText = startDate;
            } else if (endDate) {
                dateText = endDate;
            }

            // Create bullet points for description - FIXED: Added bullet points
            let descriptionHTML = '';
            if (description) {
                const descriptionLines = description.split('\n').filter(line => line.trim() !== '');
                descriptionHTML = '<ul class="cv-item-description">';
                descriptionLines.forEach(line => {
                    descriptionHTML += `<li>${line}</li>`;
                });
                descriptionHTML += '</ul>';
            }

            educationItem.innerHTML = `
                <div class="cv-item-header">
                    <h4 class="cv-item-title">${degree || 'Diplôme'}</h4>
                    ${dateText ? `<span class="cv-item-date">${dateText}</span>` : ''}
                </div>
                ${school ? `<p class="cv-item-subtitle">${school}</p>` : ''}
                ${descriptionHTML}
            `;

            cvEducation.appendChild(educationItem);
        }
    });
}

// Add skill field
function addSkillField(skill = '') {
    const skillItem = document.createElement('div');
    skillItem.className = 'skill-item mb-2 flex items-center';
    skillItem.innerHTML = `
        <input type="text" class="skill-input w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-mainColor focus:border-mainColor" placeholder="${isFrench ? 'Compétence' : 'Skill'}" value="${skill}">
        <button class="remove-skill ml-2 btn-danger text-white px-2 py-1 rounded-md text-sm">X</button>
    `;

    skillsContainer.appendChild(skillItem);

    // Add event listener to the remove button
    const removeButton = skillItem.querySelector('.remove-skill');
    removeButton.addEventListener('click', function() {
        skillItem.remove();
        updateSkillsPreview();
        scheduleAutoSave();
    });

    // Add event listener to input for live preview and auto-save
    const input = skillItem.querySelector('.skill-input');
    input.addEventListener('input', function() {
        updateSkillsPreview();
        scheduleAutoSave();
    });
    
    updateSkillsPreview();
}

// Update skills preview
function updateSkillsPreview() {
    cvSkills.innerHTML = '';

    const skillItems = skillsContainer.querySelectorAll('.skill-item');

    if (skillItems.length === 0) {
        const emptyItem = document.createElement('li');
        emptyItem.className = 'cv-list-item';
        emptyItem.innerHTML = `
            <i class="fas fa-circle cv-bullet"></i>
            <span>${isFrench ? 'Compétence 1' : 'Skill 1'}</span>
        `;
        cvSkills.appendChild(emptyItem);
        return;
    }

    skillItems.forEach(item => {
        const skill = item.querySelector('.skill-input').value;

        if (skill) {
            const skillItem = document.createElement('li');
            skillItem.className = 'cv-list-item';
            skillItem.innerHTML = `
                <i class="fas fa-circle cv-bullet"></i>
                <span>${skill}</span>
            `;
            cvSkills.appendChild(skillItem);
        }
    });
}

// Add language field
function addLanguageField(language = '') {
    const languageItem = document.createElement('div');
    languageItem.className = 'language-item mb-2 flex items-center';
    languageItem.innerHTML = `
        <input type="text" class="language-input w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-mainColor focus:border-mainColor" placeholder="${isFrench ? 'Langue' : 'Language'}" value="${language}">
        <button class="remove-language ml-2 btn-danger text-white px-2 py-1 rounded-md text-sm">X</button>
    `;

    languagesContainer.appendChild(languageItem);

    // Add event listener to the remove button
    const removeButton = languageItem.querySelector('.remove-language');
    removeButton.addEventListener('click', function() {
        languageItem.remove();
        updateLanguagesPreview();
        scheduleAutoSave();
    });

    // Add event listener to input for live preview and auto-save
    const input = languageItem.querySelector('.language-input');
    input.addEventListener('input', function() {
        updateLanguagesPreview();
        scheduleAutoSave();
    });
    
    updateLanguagesPreview();
}

// Update languages preview
function updateLanguagesPreview() {
    cvLanguages.innerHTML = '';

    const languageItems = languagesContainer.querySelectorAll('.language-item');

    if (languageItems.length === 0) {
        const emptyItem = document.createElement('li');
        emptyItem.className = 'cv-list-item';
        emptyItem.innerHTML = `
            <i class="fas fa-circle cv-bullet"></i>
            <span>${isFrench ? 'Français' : 'French'}</span>
        `;
        cvLanguages.appendChild(emptyItem);
        return;
    }

    languageItems.forEach(item => {
        const language = item.querySelector('.language-input').value;

        if (language) {
            const languageItem = document.createElement('li');
            languageItem.className = 'cv-list-item';
            languageItem.innerHTML = `
                <i class="fas fa-circle cv-bullet"></i>
                <span>${language}</span>
            `;
            cvLanguages.appendChild(languageItem);
        }
    });
}

// Add interest field
function addInterestField(interest = '') {
    const interestItem = document.createElement('div');
    interestItem.className = 'interest-item mb-2 flex items-center';
    interestItem.innerHTML = `
        <input type="text" class="interest-input w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-mainColor focus:border-mainColor" placeholder="${isFrench ? "Centre d'intérêt" : "Interest"}" value="${interest}">
        <button class="remove-interest ml-2 btn-danger text-white px-2 py-1 rounded-md text-sm">X</button>
    `;

    interestsContainer.appendChild(interestItem);

    // Add event listener to the remove button
    const removeButton = interestItem.querySelector('.remove-interest');
    removeButton.addEventListener('click', function() {
        interestItem.remove();
        updateInterestsPreview();
        scheduleAutoSave();
    });

    // Add event listener to input for live preview and auto-save
    const input = interestItem.querySelector('.interest-input');
    input.addEventListener('input', function() {
        updateInterestsPreview();
        scheduleAutoSave();
    });
    
    updateInterestsPreview();
}

// Update interests preview
function updateInterestsPreview() {
    cvInterests.innerHTML = '';

    const interestItems = interestsContainer.querySelectorAll('.interest-item');

    if (interestItems.length === 0) {
        const emptyItem = document.createElement('li');
        emptyItem.className = 'cv-list-item';
        emptyItem.innerHTML = `
            <i class="fas fa-circle cv-bullet"></i>
            <span>${isFrench ? 'Intérêt 1' : 'Interest 1'}</span>
        `;
        cvInterests.appendChild(emptyItem);
        return;
    }

    interestItems.forEach(item => {
        const interest = item.querySelector('.interest-input').value;

        if (interest) {
            const interestItem = document.createElement('li');
            interestItem.className = 'cv-list-item';
            interestItem.innerHTML = `
                <i class="fas fa-circle cv-bullet"></i>
                <span>${interest}</span>
            `;
            cvInterests.appendChild(interestItem);
        }
    });
}

// Add certification field
function addCertificationField(data = {}) {
    const certificationItem = document.createElement('div');
    certificationItem.className = 'certification-item mb-4 p-4 border border-gray-200 rounded-md';
    certificationItem.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">${isFrench ? 'Nom de la certification' : 'Certification Name'}</label>
                <input type="text" class="certification-name w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-mainColor focus:border-mainColor" value="${data.name || ''}">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">${isFrench ? 'Organisme' : 'Organization'}</label>
                <input type="text" class="certification-organization w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-mainColor focus:border-mainColor" value="${data.organization || ''}">
            </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">${isFrench ? "Date d\\'obtention" : 'Date Obtained'}</label>
                <input type="text" class="certification-date w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-mainColor focus:border-mainColor" placeholder="MM/AAAA" value="${data.date || ''}">
            </div>
        </div>
        <button class="remove-certification mt-2 btn-danger text-white px-3 py-1 rounded-md text-sm">${isFrench ? 'Supprimer' : 'Remove'}</button>
    `;

    certificationsContainer.appendChild(certificationItem);

    // Add event listener to the remove button
    const removeButton = certificationItem.querySelector('.remove-certification');
    removeButton.addEventListener('click', function() {
        certificationItem.remove();
        updateCertificationsPreview();
        scheduleAutoSave();
    });

    // Add event listeners to inputs for live preview and auto-save
    const inputs = certificationItem.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            updateCertificationsPreview();
            scheduleAutoSave();
        });
    });
    
    updateCertificationsPreview();
}

// Update certifications preview
function updateCertificationsPreview() {
    cvCertifications.innerHTML = '';

    const certificationItems = certificationsContainer.querySelectorAll('.certification-item');

    if (certificationItems.length === 0) {
        const emptyItem = document.createElement('div');
        emptyItem.className = 'cv-certification-item';
        emptyItem.innerHTML = `
            <div class="cv-item-header">
                <h4 class="cv-item-title">${isFrench ? 'Nom de la certification' : 'Certification Name'}</h4>
                <span class="cv-item-date">${isFrench ? "Date d\\'obtention" : 'Date Obtained'}</span>
            </div>
            <p class="cv-item-subtitle">${isFrench ? 'Organisme' : 'Organization'}</p>
        `;
        cvCertifications.appendChild(emptyItem);
        return;
    }

    certificationItems.forEach(item => {
        const name = item.querySelector('.certification-name').value;
        const organization = item.querySelector('.certification-organization').value;
        const date = item.querySelector('.certification-date').value;

        if (name || organization || date) {
            const certificationItem = document.createElement('div');
            certificationItem.className = 'cv-certification-item';

            certificationItem.innerHTML = `
                <div class="cv-item-header">
                    <h4 class="cv-item-title">${name || (isFrench ? 'Nom de la certification' : 'Certification Name')}</h4>
                    ${date ? `<span class="cv-item-date">${date}</span>` : ''}
                </div>
                ${organization ? `<p class="cv-item-subtitle">${organization}</p>` : ''}
            `;

            cvCertifications.appendChild(certificationItem);
        }
    });
}

// Initialize with sample data
function initializeSampleData() {
    // Add initial fields for sections that need them
    addSkillField();
    addLanguageField();
    addInterestField();

    // Set sample data
    fullNameInput.value = 'Jean Dupont';
    jobTitleInput.value = 'Développeur Full Stack';
    emailInput.value = 'jean.dupont@email.com';
    phoneInput.value = '+33 1 23 45 67 89';
    addressInput.value = 'Paris, France';
    profileInput.value = 'Développeur full stack passionné avec 5 ans d\'expérience dans la création d\'applications web modernes. Compétent en JavaScript, React, Node.js et bases de données.';

    // Add event listeners to existing experience inputs for live preview
    const existingExperienceInputs = document.querySelectorAll('.experience-item input, .experience-item textarea');
    existingExperienceInputs.forEach(input => {
        input.addEventListener('input', function() {
            updateExperiencePreview();
            scheduleAutoSave();
        });
    });

    // Add event listeners to existing education inputs for live preview
    const existingEducationInputs = document.querySelectorAll('.education-item input, .education-item textarea');
    existingEducationInputs.forEach(input => {
        input.addEventListener('input', function() {
            updateEducationPreview();
            scheduleAutoSave();
        });
    });

    // Update the preview
    updateCvPreview();
    
    // Save initial data
    scheduleAutoSave();
}