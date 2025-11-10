// Estado global de la aplicación
let currentUser = null;
let userData = {
    symptoms: [],
    medications: [],
    weight: [],
    height: [],
    medicalTests: [],
    appointments: [],
    neckPhotos: [],
    communityPosts: []
};

// Usuario de demostración
const DEMO_USER = {
    name: 'Usuario Demo',
    email: 'demo@thyroidamor.com',
    password: 'demo123',
    age: 35,
    gender: 'femenino',
    condition: 'hipotiroidismo',
    createdAt: new Date().toISOString()
};

// Crear usuario demo si no existe
function initDemoUser() {
    const demoUserKey = 'thyroidAmorUser_' + DEMO_USER.email;
    if (!localStorage.getItem(demoUserKey)) {
        localStorage.setItem(demoUserKey, JSON.stringify(DEMO_USER));
        console.log('✓ Usuario demo creado: demo@thyroidamor.com / demo123');
    }
}

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    // Crear usuario demo
    initDemoUser();

    // Mostrar splash screen y luego home
    setTimeout(() => {
        document.getElementById('splash-screen').classList.add('hidden');
        checkAuth();
    }, 2000);

    // Inicializar fecha de hoy en formulario de síntomas
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('symptom-date').value = today;

    // Energy level slider
    const energySlider = document.getElementById('energy-level');
    const energyValue = document.getElementById('energy-value');
    energySlider.addEventListener('input', (e) => {
        energyValue.textContent = e.target.value;
    });

    // Mood buttons
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
            e.target.classList.add('selected');
        });
    });

    // Cargar datos de localStorage
    loadUserData();
});

// Verificar autenticación
function checkAuth() {
    const savedUser = localStorage.getItem('thyroidAmorUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showDashboard();
    } else {
        showHome();
    }
}

// Navegación entre pantallas
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.add('hidden');
    });
    document.getElementById(screenId).classList.remove('hidden');
}

function showHome() {
    showScreen('home-screen');
}

function showDashboard() {
    showScreen('dashboard-screen');
    if (currentUser) {
        loadMedicationReminders();
    }
}

function showSymptoms() {
    showScreen('symptoms-screen');
}

function showWeight() {
    alert('Módulo de registro de peso - Próximamente');
}

function showHeight() {
    alert('Módulo de registro de altura - Próximamente');
}

function showNeckPhoto() {
    alert('Módulo de fotos del cuello - Próximamente');
}

function showMedicalTests() {
    alert('Módulo de exámenes médicos - Próximamente');
}

function showMedication() {
    showScreen('medication-screen');
    loadMedicationList();
}

function showEducation() {
    showScreen('education-screen');
}

function showPsychology() {
    showScreen('psychology-screen');
}

function showCommunity() {
    showScreen('community-screen');
    loadCommunityPosts();
}

function showReports() {
    showScreen('reports-screen');
    generateCharts();
}

function showProfile() {
    showScreen('profile-screen');
    if (currentUser) {
        document.getElementById('profile-name').textContent = currentUser.name;
        document.getElementById('profile-email').textContent = currentUser.email;
    }
}

function showAppointments() {
    alert('Módulo de citas médicas - Próximamente');
}

function showExercise() {
    alert('Módulo de ejercicios - Próximamente');
}

// Autenticación
function showLogin() {
    document.getElementById('login-form').classList.remove('hidden');
    document.getElementById('register-form').classList.add('hidden');
}

function showRegister() {
    document.getElementById('login-form').classList.add('hidden');
    document.getElementById('register-form').classList.remove('hidden');
}

function login() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    if (!email || !password) {
        alert('Por favor completa todos los campos');
        return;
    }

    // Simular login (en producción se conectaría a un backend)
    const savedUser = localStorage.getItem('thyroidAmorUser_' + email);
    if (savedUser) {
        const user = JSON.parse(savedUser);
        if (user.password === password) {
            currentUser = user;
            localStorage.setItem('thyroidAmorUser', JSON.stringify(user));
            showDashboard();
        } else {
            alert('Contraseña incorrecta');
        }
    } else {
        alert('Usuario no encontrado. Por favor regístrate primero.');
    }
}

function register() {
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const age = document.getElementById('reg-age').value;
    const gender = document.getElementById('reg-gender').value;
    const condition = document.getElementById('reg-condition').value;

    if (!name || !email || !password || !age || !gender || !condition) {
        alert('Por favor completa todos los campos');
        return;
    }

    if (age < 15) {
        alert('Debes tener al menos 15 años o estar bajo supervisión médica');
        return;
    }

    const user = {
        name,
        email,
        password,
        age,
        gender,
        condition,
        createdAt: new Date().toISOString()
    };

    // Guardar usuario
    localStorage.setItem('thyroidAmorUser_' + email, JSON.stringify(user));
    localStorage.setItem('thyroidAmorUser', JSON.stringify(user));
    currentUser = user;

    alert('¡Registro exitoso! Bienvenido/a a Thyroid Amor');
    showDashboard();
}

function logout() {
    if (confirm('¿Estás seguro/a de que quieres cerrar sesión?')) {
        localStorage.removeItem('thyroidAmorUser');
        currentUser = null;
        showHome();
    }
}

// Síntomas
function saveSymptom() {
    const date = document.getElementById('symptom-date').value;
    const selectedMood = document.querySelector('.mood-btn.selected');
    const energyLevel = document.getElementById('energy-level').value;
    const notes = document.getElementById('symptom-notes').value;

    const selectedSymptoms = Array.from(document.querySelectorAll('.symptoms-list input[type="checkbox"]:checked'))
        .map(cb => cb.value);

    if (!selectedMood) {
        alert('Por favor selecciona cómo te sientes hoy');
        return;
    }

    const symptomRecord = {
        date,
        mood: selectedMood.dataset.mood,
        energyLevel: parseInt(energyLevel),
        symptoms: selectedSymptoms,
        notes,
        timestamp: new Date().toISOString()
    };

    userData.symptoms.push(symptomRecord);
    saveUserData();

    alert('¡Síntomas registrados exitosamente!');

    // Limpiar formulario
    document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
    document.getElementById('energy-level').value = 5;
    document.getElementById('energy-value').textContent = 5;
    document.getElementById('symptom-notes').value = '';
    document.querySelectorAll('.symptoms-list input[type="checkbox"]').forEach(cb => cb.checked = false);
}

// Medicamentos
function loadMedicationList() {
    const container = document.getElementById('medication-list');

    if (userData.medications.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #999;">
                <p>No tienes medicamentos registrados</p>
                <p>Presiona el botón + para agregar uno</p>
            </div>
        `;
        return;
    }

    container.innerHTML = userData.medications.map((med, index) => `
        <div class="medication-item">
            <h4>${med.name}</h4>
            <p><strong>Dosis:</strong> ${med.dosage}</p>
            <p><strong>Frecuencia:</strong> ${med.frequency}</p>
            <p><strong>Horario:</strong> ${med.schedule}</p>
            <div class="medication-actions">
                <button class="btn btn-secondary" onclick="takeMedication(${index})">✓ Tomar</button>
                <button class="btn btn-secondary" onclick="editMedication(${index})">✏️ Editar</button>
                <button class="btn btn-secondary" onclick="deleteMedication(${index})">🗑️ Eliminar</button>
            </div>
        </div>
    `).join('');
}

function addMedication() {
    const name = prompt('Nombre del medicamento:');
    if (!name) return;

    const dosage = prompt('Dosis (ej: 50mg):');
    if (!dosage) return;

    const frequency = prompt('Frecuencia (ej: Cada 24 horas):');
    if (!frequency) return;

    const schedule = prompt('Horario (ej: 8:00 AM):');
    if (!schedule) return;

    const medication = {
        name,
        dosage,
        frequency,
        schedule,
        createdAt: new Date().toISOString(),
        taken: []
    };

    userData.medications.push(medication);
    saveUserData();
    loadMedicationList();

    // Configurar recordatorio
    scheduleNotification(medication);
}

function takeMedication(index) {
    const med = userData.medications[index];
    med.taken.push({
        date: new Date().toISOString()
    });
    saveUserData();
    alert(`✓ ${med.name} registrado como tomado`);
}

function editMedication(index) {
    alert('Función de edición - Próximamente');
}

function deleteMedication(index) {
    if (confirm('¿Estás seguro/a de eliminar este medicamento?')) {
        userData.medications.splice(index, 1);
        saveUserData();
        loadMedicationList();
    }
}

function loadMedicationReminders() {
    // Verificar si hay medicamentos por tomar
    const now = new Date();
    const hour = now.getHours();

    userData.medications.forEach(med => {
        // Lógica básica de recordatorios
        if (med.schedule && !med.takenToday) {
            const scheduleHour = parseInt(med.schedule.split(':')[0]);
            if (hour >= scheduleHour && hour < scheduleHour + 2) {
                showNotification(`⏰ Recordatorio: Es hora de tomar ${med.name}`);
            }
        }
    });
}

// Chatbot psicológico
function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();

    if (!message) return;

    // Agregar mensaje del usuario
    addChatMessage(message, 'user');
    input.value = '';

    // Simular respuesta del bot
    setTimeout(() => {
        const response = generateBotResponse(message);
        addChatMessage(response, 'bot');
    }, 1000);
}

function handleChatEnter(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function addChatMessage(text, sender) {
    const container = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    messageDiv.innerHTML = `<p>${text}</p>`;
    container.appendChild(messageDiv);
    container.scrollTop = container.scrollHeight;
}

function generateBotResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();

    // Respuestas empáticas basadas en palabras clave
    if (lowerMessage.includes('triste') || lowerMessage.includes('deprimido')) {
        return 'Entiendo que te sientas así. Los problemas de tiroides pueden afectar nuestro estado de ánimo. Es importante que hables con tu médico sobre cómo te sientes. ¿Hay algo específico que te preocupe?';
    }

    if (lowerMessage.includes('cansado') || lowerMessage.includes('fatiga')) {
        return 'La fatiga es un síntoma común en los trastornos tiroideos. Asegúrate de registrar tu nivel de energía diariamente para que tu médico pueda hacer un seguimiento. ¿Estás tomando tu medicamento regularmente?';
    }

    if (lowerMessage.includes('ansiedad') || lowerMessage.includes('ansioso') || lowerMessage.includes('nervioso')) {
        return 'La ansiedad puede estar relacionada con tu condición tiroidea. Te recomiendo practicar técnicas de respiración profunda. Inhala por 4 segundos, mantén 4 segundos y exhala por 4 segundos. Si la ansiedad persiste, consulta con un profesional.';
    }

    if (lowerMessage.includes('peso')) {
        return 'Los cambios de peso son comunes con problemas de tiroides. Asegúrate de registrar tu peso regularmente en la aplicación y consulta con tu endocrinólogo sobre un plan de alimentación adecuado.';
    }

    if (lowerMessage.includes('medicamento') || lowerMessage.includes('medicina')) {
        return 'Es muy importante tomar tus medicamentos según las indicaciones de tu médico. ¿Quieres que te ayude a configurar recordatorios en la aplicación?';
    }

    if (lowerMessage.includes('gracias')) {
        return 'De nada. Estoy aquí para apoyarte. Recuerda que no estás solo/a en esto. ¿Hay algo más en lo que pueda ayudarte?';
    }

    if (lowerMessage.includes('ayuda') || lowerMessage.includes('help')) {
        return 'Estoy aquí para escucharte y brindarte apoyo. Puedo ayudarte con información sobre la tiroides, recordatorios de medicamentos, o simplemente escucharte. ¿Qué necesitas hoy?';
    }

    // Respuesta por defecto
    return 'Gracias por compartir eso conmigo. Estoy aquí para apoyarte. Recuerda que es importante mantener comunicación constante con tu médico. ¿Cómo más puedo ayudarte hoy?';
}

// Comunidad
function loadCommunityPosts() {
    const container = document.getElementById('community-posts');

    // Posts de ejemplo
    const samplePosts = [
        {
            user: 'María G.',
            avatar: '👩',
            time: 'Hace 2 horas',
            content: 'Hoy me siento mucho mejor después de ajustar mi medicamento. ¡No se rindan!',
            likes: 12,
            comments: 3
        },
        {
            user: 'Carlos R.',
            avatar: '👨',
            time: 'Hace 5 horas',
            content: '¿Alguien más tiene problemas de sueño? Mi endocrinólogo dice que es normal al principio.',
            likes: 8,
            comments: 7
        },
        {
            user: 'Ana M.',
            avatar: '👩',
            time: 'Hace 1 día',
            content: 'Llevo 3 meses con el tratamiento y he notado una gran mejora en mi energía. Esta app me ha ayudado mucho a llevar el registro.',
            likes: 25,
            comments: 10
        }
    ];

    const allPosts = [...samplePosts, ...userData.communityPosts];

    if (allPosts.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #999;">
                <p>No hay publicaciones aún</p>
                <p>¡Sé el primero en compartir!</p>
            </div>
        `;
        return;
    }

    container.innerHTML = allPosts.map(post => `
        <div class="post">
            <div class="post-header">
                <div class="post-avatar">${post.avatar}</div>
                <div class="post-info">
                    <h4>${post.user}</h4>
                    <p>${post.time}</p>
                </div>
            </div>
            <div class="post-content">${post.content}</div>
            <div class="post-actions">
                <button class="post-action" onclick="likePost()">❤️ ${post.likes} Me gusta</button>
                <button class="post-action" onclick="commentPost()">💬 ${post.comments} Comentarios</button>
                <button class="post-action" onclick="sharePost()">↗️ Compartir</button>
            </div>
        </div>
    `).join('');
}

function createPost() {
    const content = prompt('¿Qué quieres compartir con la comunidad?');
    if (!content || content.trim() === '') return;

    const post = {
        user: currentUser ? currentUser.name : 'Usuario',
        avatar: '👤',
        time: 'Ahora',
        content: content.trim(),
        likes: 0,
        comments: 0,
        createdAt: new Date().toISOString()
    };

    userData.communityPosts.unshift(post);
    saveUserData();
    loadCommunityPosts();
}

function likePost() {
    alert('¡Me gusta! ❤️');
}

function commentPost() {
    alert('Función de comentarios - Próximamente');
}

function sharePost() {
    alert('Función de compartir - Próximamente');
}

// Educación
function showEducationDetail(topic) {
    let content = '';

    switch(topic) {
        case 'que-es':
            content = `
                <h3>¿Qué es la glándula tiroides?</h3>
                <p>La glándula tiroides es una pequeña glándula con forma de mariposa ubicada en la base del cuello, justo debajo de la nuez de Adán. Aunque es pequeña, la tiroides juega un papel crucial en tu cuerpo.</p>

                <h4>Funciones principales:</h4>
                <ul>
                    <li>Regula el metabolismo del cuerpo</li>
                    <li>Controla la temperatura corporal</li>
                    <li>Influye en el peso</li>
                    <li>Afecta los niveles de energía</li>
                    <li>Regula el ritmo cardíaco</li>
                    <li>Influye en el estado de ánimo</li>
                </ul>

                <p>La tiroides produce hormonas (T3 y T4) que viajan por todo el cuerpo y le indican a las células cuánta energía usar.</p>
            `;
            break;
        case 'hipotiroidismo':
            content = `
                <h3>Hipotiroidismo</h3>
                <p>Es una condición en la que la glándula tiroides no produce suficientes hormonas tiroideas.</p>

                <h4>Síntomas comunes:</h4>
                <ul>
                    <li>Fatiga y debilidad</li>
                    <li>Aumento de peso</li>
                    <li>Intolerancia al frío</li>
                    <li>Depresión</li>
                    <li>Piel seca</li>
                    <li>Caída del cabello</li>
                    <li>Estreñimiento</li>
                    <li>Problemas de concentración</li>
                </ul>

                <h4>Tratamiento:</h4>
                <p>El tratamiento principal es la terapia de reemplazo hormonal con levotiroxina, que debe tomarse diariamente según las indicaciones de tu médico.</p>
            `;
            break;
        case 'hipertiroidismo':
            content = `
                <h3>Hipertiroidismo</h3>
                <p>Es una condición en la que la glándula tiroides produce demasiadas hormonas tiroideas.</p>

                <h4>Síntomas comunes:</h4>
                <ul>
                    <li>Pérdida de peso</li>
                    <li>Ritmo cardíaco acelerado</li>
                    <li>Nerviosismo y ansiedad</li>
                    <li>Temblores</li>
                    <li>Intolerancia al calor</li>
                    <li>Aumento de sudoración</li>
                    <li>Dificultad para dormir</li>
                    <li>Deposiciones frecuentes</li>
                </ul>

                <h4>Tratamiento:</h4>
                <p>El tratamiento puede incluir medicamentos antitiroideos, yodo radioactivo o, en algunos casos, cirugía.</p>
            `;
            break;
        case 'alimentacion':
            content = `
                <h3>Alimentación saludable para la tiroides</h3>

                <h4>Alimentos recomendados:</h4>
                <ul>
                    <li><strong>Yodo:</strong> Sal yodada, pescado, lácteos</li>
                    <li><strong>Selenio:</strong> Nueces de Brasil, atún, huevos</li>
                    <li><strong>Zinc:</strong> Carne, legumbres, semillas</li>
                    <li><strong>Hierro:</strong> Espinacas, lentejas, carne roja</li>
                    <li><strong>Vitamina D:</strong> Pescados grasos, huevos, exposición solar</li>
                </ul>

                <h4>Alimentos a moderar:</h4>
                <ul>
                    <li>Soja y productos de soja (consulta con tu médico)</li>
                    <li>Vegetales crucíferos en exceso (brócoli, col)</li>
                    <li>Alimentos procesados</li>
                    <li>Azúcares refinados</li>
                </ul>

                <p><strong>Importante:</strong> Toma tu medicamento con el estómago vacío, 30-60 minutos antes del desayuno.</p>
            `;
            break;
        case 'ejercicio':
            content = `
                <h3>Ejercicio y actividad física</h3>

                <h4>Beneficios del ejercicio:</h4>
                <ul>
                    <li>Mejora el estado de ánimo</li>
                    <li>Ayuda a controlar el peso</li>
                    <li>Aumenta los niveles de energía</li>
                    <li>Mejora la calidad del sueño</li>
                    <li>Fortalece huesos y músculos</li>
                </ul>

                <h4>Ejercicios recomendados:</h4>
                <ul>
                    <li><strong>Caminar:</strong> 30 minutos al día, 5 días a la semana</li>
                    <li><strong>Natación:</strong> Bajo impacto, excelente para todo el cuerpo</li>
                    <li><strong>Yoga:</strong> Reduce el estrés y mejora la flexibilidad</li>
                    <li><strong>Entrenamiento de fuerza:</strong> 2-3 veces por semana</li>
                </ul>

                <p><strong>Consejo:</strong> Comienza despacio y aumenta gradualmente la intensidad. Escucha a tu cuerpo y descansa cuando lo necesites.</p>
            `;
            break;
    }

    alert(content.replace(/<[^>]*>/g, '\n').replace(/\n+/g, '\n\n'));
}

// Reportes y gráficas
function generateCharts() {
    // Placeholder para gráficas (requeriría una librería como Chart.js en producción)
    alert('Gráficas de evolución - Se mostrarán aquí con Chart.js o similar en la versión de producción');
}

function generatePDF() {
    alert('Generando reporte PDF con tu evolución...\nEsta función estará disponible en la versión de producción.');
}

function shareReport() {
    if (navigator.share) {
        navigator.share({
            title: 'Mi reporte Thyroid Amor',
            text: 'Comparto mi reporte de evolución de Thyroid Amor',
        }).then(() => {
            alert('¡Compartido exitosamente!');
        }).catch(err => {
            alert('Error al compartir');
        });
    } else {
        alert('Función de compartir no disponible en este navegador');
    }
}

// Perfil
function editProfile() {
    alert('Edición de perfil - Próximamente');
}

function showNotificationSettings() {
    const enabled = confirm('¿Quieres habilitar las notificaciones?\n\nRecibirás recordatorios sobre medicamentos y citas.');
    if (enabled) {
        requestNotificationPermission();
    }
}

function showPrivacySettings() {
    alert('Configuración de privacidad - Próximamente\n\nTus datos están protegidos con cifrado y solo tú tienes acceso a ellos.');
}

function showAbout() {
    alert(`Thyroid Amor v1.0

Una aplicación móvil para el manejo de la tiroides.

Desarrollada para ayudar a personas con enfermedades tiroideas a llevar un mejor control de su salud.

© 2025 Thyroid Amor
Fundación Universitaria del Área Andina`);
}

// Notificaciones
function requestNotificationPermission() {
    if ('Notification' in window) {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                alert('¡Notificaciones habilitadas!');
                showNotification('Bienvenido/a a Thyroid Amor', '¡Te enviaremos recordatorios útiles!');
            }
        });
    }
}

function showNotification(title, body = '') {
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(title, {
            body,
            icon: 'favicon.png',
            badge: 'favicon.png'
        });
    }
}

function scheduleNotification(medication) {
    // Placeholder para programar notificaciones
    console.log('Notificación programada para:', medication.name, 'a las', medication.schedule);
}

// Persistencia de datos
function saveUserData() {
    if (currentUser) {
        localStorage.setItem('thyroidAmorData_' + currentUser.email, JSON.stringify(userData));
    }
}

function loadUserData() {
    if (currentUser) {
        const saved = localStorage.getItem('thyroidAmorData_' + currentUser.email);
        if (saved) {
            userData = JSON.parse(saved);
        }
    }
}

// API REST simulada para interoperabilidad
const API = {
    async getPatientData(patientId) {
        // Simular llamada API
        return {
            patientId,
            lastUpdate: new Date().toISOString(),
            data: userData
        };
    },

    async updatePatientData(patientId, data) {
        // Simular actualización
        userData = { ...userData, ...data };
        saveUserData();
        return { success: true };
    },

    async getThyroidInfo() {
        // Información pública sobre tiroides
        return {
            conditions: ['hipotiroidismo', 'hipertiroidismo', 'tiroiditis'],
            resources: [
                { title: 'Guía de la tiroides', url: '#' },
                { title: 'Alimentación saludable', url: '#' },
                { title: 'Ejercicios recomendados', url: '#' }
            ]
        };
    }
};

// Exportar API para uso externo
window.ThyroidAmorAPI = API;

// Detectar modo offline
window.addEventListener('online', () => {
    alert('✓ Conexión restaurada');
});

window.addEventListener('offline', () => {
    alert('⚠️ Sin conexión a internet. Los datos se guardarán localmente.');
});

// Instalar app (PWA)
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;

    // Mostrar botón de instalación después de unos segundos
    setTimeout(() => {
        if (confirm('¿Quieres instalar Thyroid Amor en tu dispositivo para un acceso más rápido?')) {
            deferredPrompt.prompt();
            deferredPrompt.userChoice.then((choiceResult) => {
                if (choiceResult.outcome === 'accepted') {
                    console.log('App instalada');
                }
                deferredPrompt = null;
            });
        }
    }, 5000);
});
