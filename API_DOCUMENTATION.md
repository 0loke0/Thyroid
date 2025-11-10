# 🔌 Thyroid Amor - Documentación de API REST

Esta documentación describe la API REST de Thyroid Amor que permite la interoperabilidad con sistemas médicos externos, hospitales y otras aplicaciones de salud.

## 📋 Tabla de contenidos

- [Introducción](#introducción)
- [Autenticación](#autenticación)
- [Endpoints](#endpoints)
- [Modelos de datos](#modelos-de-datos)
- [Códigos de respuesta](#códigos-de-respuesta)
- [Ejemplos de uso](#ejemplos-de-uso)

---

## Introducción

La API REST de Thyroid Amor permite:

- Consultar información sobre enfermedades tiroideas
- Obtener datos de pacientes (con autorización)
- Actualizar registros médicos
- Sincronizar datos entre aplicaciones
- Integración con sistemas hospitalarios

**Base URL**: `https://api.thyroidamor.com/v1`

**Formato**: JSON

**Protocolo**: HTTPS (requerido)

---

## Autenticación

### Bearer Token

Todas las peticiones requieren un token de autenticación en el header:

```http
Authorization: Bearer {token}
```

### Obtener token

**Endpoint**: `POST /auth/login`

**Body**:
```json
{
  "email": "usuario@ejemplo.com",
  "password": "contraseña_segura"
}
```

**Respuesta**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 3600,
  "user": {
    "id": "12345",
    "name": "María García",
    "email": "usuario@ejemplo.com"
  }
}
```

---

## Endpoints

### 1. Información sobre Tiroides

#### Obtener información general

```http
GET /thyroid/info
```

**Respuesta**:
```json
{
  "conditions": [
    {
      "id": "hipotiroidismo",
      "name": "Hipotiroidismo",
      "description": "Condición en la que la tiroides no produce suficientes hormonas",
      "symptoms": ["fatiga", "aumento_peso", "intolerancia_frio"],
      "treatments": ["levotiroxina"]
    },
    {
      "id": "hipertiroidismo",
      "name": "Hipertiroidismo",
      "description": "Producción excesiva de hormonas tiroideas",
      "symptoms": ["perdida_peso", "nerviosismo", "taquicardia"],
      "treatments": ["metimazol", "propiltiouracilo"]
    }
  ]
}
```

#### Obtener información de una condición específica

```http
GET /thyroid/info/{conditionId}
```

**Ejemplo**: `GET /thyroid/info/hipotiroidismo`

---

### 2. Pacientes

#### Obtener datos del paciente

```http
GET /patients/{patientId}
```

**Requiere**: Autorización del paciente

**Respuesta**:
```json
{
  "id": "12345",
  "name": "María García",
  "age": 35,
  "gender": "femenino",
  "condition": "hipotiroidismo",
  "diagnosis_date": "2023-01-15",
  "current_medication": [
    {
      "name": "Levotiroxina",
      "dosage": "75mcg",
      "frequency": "diaria"
    }
  ],
  "last_update": "2025-01-08T10:30:00Z"
}
```

#### Actualizar datos del paciente

```http
PUT /patients/{patientId}
```

**Body**:
```json
{
  "weight": 68.5,
  "height": 165,
  "blood_pressure": "120/80",
  "notes": "Paciente reporta mejoría"
}
```

---

### 3. Síntomas

#### Registrar síntomas

```http
POST /patients/{patientId}/symptoms
```

**Body**:
```json
{
  "date": "2025-01-08",
  "mood": "bien",
  "energy_level": 7,
  "symptoms": ["fatiga_leve", "dolor_cuello"],
  "notes": "Mejor que ayer"
}
```

**Respuesta**:
```json
{
  "id": "symptom_789",
  "patient_id": "12345",
  "created_at": "2025-01-08T14:20:00Z",
  "status": "registered"
}
```

#### Obtener historial de síntomas

```http
GET /patients/{patientId}/symptoms?from=2025-01-01&to=2025-01-31
```

**Parámetros**:
- `from`: Fecha de inicio (formato: YYYY-MM-DD)
- `to`: Fecha de fin (formato: YYYY-MM-DD)
- `limit`: Número máximo de resultados (default: 50)

**Respuesta**:
```json
{
  "patient_id": "12345",
  "period": {
    "from": "2025-01-01",
    "to": "2025-01-31"
  },
  "symptoms": [
    {
      "date": "2025-01-08",
      "mood": "bien",
      "energy_level": 7,
      "symptoms": ["fatiga_leve"]
    },
    {
      "date": "2025-01-07",
      "mood": "regular",
      "energy_level": 5,
      "symptoms": ["fatiga", "dolor_cuello"]
    }
  ]
}
```

---

### 4. Medicamentos

#### Obtener medicamentos del paciente

```http
GET /patients/{patientId}/medications
```

**Respuesta**:
```json
{
  "patient_id": "12345",
  "medications": [
    {
      "id": "med_001",
      "name": "Levotiroxina",
      "dosage": "75mcg",
      "frequency": "diaria",
      "schedule": "08:00",
      "start_date": "2023-01-15",
      "active": true,
      "adherence": {
        "taken_days": 28,
        "missed_days": 2,
        "percentage": 93.3
      }
    }
  ]
}
```

#### Registrar toma de medicamento

```http
POST /patients/{patientId}/medications/{medicationId}/taken
```

**Body**:
```json
{
  "date": "2025-01-08",
  "time": "08:15",
  "notes": "Tomado con desayuno"
}
```

---

### 5. Exámenes médicos

#### Registrar resultados de laboratorio

```http
POST /patients/{patientId}/lab-results
```

**Body**:
```json
{
  "date": "2025-01-05",
  "test_type": "hormones_thyroid",
  "results": {
    "TSH": {
      "value": 2.5,
      "unit": "mIU/L",
      "reference_range": "0.4-4.0"
    },
    "T4_libre": {
      "value": 1.2,
      "unit": "ng/dL",
      "reference_range": "0.8-1.8"
    },
    "T3_libre": {
      "value": 3.1,
      "unit": "pg/mL",
      "reference_range": "2.3-4.2"
    }
  },
  "lab": "Laboratorio Central",
  "doctor": "Dr. Juan Pérez"
}
```

#### Obtener historial de exámenes

```http
GET /patients/{patientId}/lab-results
```

---

### 6. Citas médicas

#### Programar cita

```http
POST /patients/{patientId}/appointments
```

**Body**:
```json
{
  "date": "2025-02-15",
  "time": "10:00",
  "doctor": "Dr. Juan Pérez",
  "specialty": "endocrinología",
  "location": "Hospital Central",
  "type": "consulta_control",
  "notes": "Control trimestral"
}
```

#### Obtener próximas citas

```http
GET /patients/{patientId}/appointments/upcoming
```

---

### 7. Reportes

#### Generar reporte de evolución

```http
GET /patients/{patientId}/reports/evolution?from=2024-01-01&to=2025-01-31
```

**Respuesta**:
```json
{
  "patient_id": "12345",
  "period": {
    "from": "2024-01-01",
    "to": "2025-01-31"
  },
  "summary": {
    "average_energy": 6.5,
    "mood_distribution": {
      "excelente": 20,
      "bien": 150,
      "regular": 80,
      "mal": 15
    },
    "medication_adherence": 92.3,
    "weight_change": -2.5,
    "most_common_symptoms": ["fatiga", "dolor_cuello"]
  },
  "charts": {
    "weight_url": "https://api.thyroidamor.com/charts/weight_12345.png",
    "energy_url": "https://api.thyroidamor.com/charts/energy_12345.png"
  }
}
```

#### Exportar reporte PDF

```http
GET /patients/{patientId}/reports/pdf?from=2024-01-01&to=2025-01-31
```

**Respuesta**: Archivo PDF descargable

---

### 8. Comunidad

#### Obtener publicaciones

```http
GET /community/posts?limit=20&offset=0
```

**Respuesta**:
```json
{
  "posts": [
    {
      "id": "post_001",
      "user": {
        "id": "user_123",
        "name": "María G.",
        "avatar": "👩"
      },
      "content": "Hoy me siento mucho mejor después de ajustar mi medicamento",
      "created_at": "2025-01-08T10:00:00Z",
      "likes": 15,
      "comments": 3
    }
  ],
  "pagination": {
    "total": 150,
    "limit": 20,
    "offset": 0
  }
}
```

---

## Modelos de datos

### Paciente (Patient)

```typescript
interface Patient {
  id: string;
  name: string;
  email: string;
  age: number;
  gender: "masculino" | "femenino" | "otro";
  condition: "hipotiroidismo" | "hipertiroidismo" | "tiroiditis" | "otro";
  diagnosis_date: string; // ISO 8601
  created_at: string; // ISO 8601
  last_update: string; // ISO 8601
}
```

### Síntoma (Symptom)

```typescript
interface Symptom {
  id: string;
  patient_id: string;
  date: string; // YYYY-MM-DD
  mood: "excelente" | "bien" | "regular" | "mal" | "muy-mal";
  energy_level: number; // 1-10
  symptoms: string[]; // Array de síntomas
  notes?: string;
  created_at: string; // ISO 8601
}
```

### Medicamento (Medication)

```typescript
interface Medication {
  id: string;
  patient_id: string;
  name: string;
  dosage: string;
  frequency: string;
  schedule: string; // HH:MM
  start_date: string; // YYYY-MM-DD
  end_date?: string; // YYYY-MM-DD
  active: boolean;
  notes?: string;
}
```

---

## Códigos de respuesta

| Código | Descripción |
|--------|-------------|
| 200 | OK - Petición exitosa |
| 201 | Created - Recurso creado exitosamente |
| 204 | No Content - Petición exitosa sin contenido |
| 400 | Bad Request - Petición malformada |
| 401 | Unauthorized - Token inválido o expirado |
| 403 | Forbidden - Sin permisos para acceder |
| 404 | Not Found - Recurso no encontrado |
| 409 | Conflict - Conflicto con el estado actual |
| 422 | Unprocessable Entity - Datos inválidos |
| 429 | Too Many Requests - Límite de tasa excedido |
| 500 | Internal Server Error - Error del servidor |
| 503 | Service Unavailable - Servicio no disponible |

---

## Ejemplos de uso

### JavaScript (Fetch API)

```javascript
// Obtener información sobre tiroides
async function getThyroidInfo() {
  try {
    const response = await fetch('https://api.thyroidamor.com/v1/thyroid/info', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Error:', error);
  }
}

// Registrar síntomas (requiere autenticación)
async function registerSymptoms(patientId, token) {
  const symptomData = {
    date: new Date().toISOString().split('T')[0],
    mood: 'bien',
    energy_level: 7,
    symptoms: ['fatiga_leve'],
    notes: 'Me siento mejor hoy'
  };

  try {
    const response = await fetch(
      `https://api.thyroidamor.com/v1/patients/${patientId}/symptoms`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(symptomData)
      }
    );

    const data = await response.json();
    console.log('Síntomas registrados:', data);
  } catch (error) {
    console.error('Error:', error);
  }
}
```

### Python (Requests)

```python
import requests
import json

# Configuración
BASE_URL = 'https://api.thyroidamor.com/v1'
TOKEN = 'tu_token_aqui'

headers = {
    'Content-Type': 'application/json',
    'Authorization': f'Bearer {TOKEN}'
}

# Obtener datos del paciente
def get_patient_data(patient_id):
    url = f'{BASE_URL}/patients/{patient_id}'
    response = requests.get(url, headers=headers)

    if response.status_code == 200:
        return response.json()
    else:
        print(f'Error: {response.status_code}')
        return None

# Registrar medicamento tomado
def register_medication_taken(patient_id, medication_id):
    url = f'{BASE_URL}/patients/{patient_id}/medications/{medication_id}/taken'
    data = {
        'date': '2025-01-08',
        'time': '08:15',
        'notes': 'Tomado con desayuno'
    }

    response = requests.post(url, headers=headers, json=data)
    return response.json()
```

### cURL

```bash
# Obtener información sobre hipotiroidismo
curl -X GET https://api.thyroidamor.com/v1/thyroid/info/hipotiroidismo \
  -H "Content-Type: application/json"

# Registrar síntomas (autenticado)
curl -X POST https://api.thyroidamor.com/v1/patients/12345/symptoms \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer tu_token_aqui" \
  -d '{
    "date": "2025-01-08",
    "mood": "bien",
    "energy_level": 7,
    "symptoms": ["fatiga_leve"]
  }'
```

---

## Rate Limiting

La API tiene límites de tasa para prevenir abuso:

- **Límite general**: 100 peticiones por hora
- **Límite de escritura**: 30 peticiones por hora
- **Límite de reportes**: 10 reportes por hora

Headers de respuesta:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1704722400
```

---

## Seguridad

### Mejores prácticas

1. **HTTPS obligatorio**: Todas las peticiones deben usar HTTPS
2. **Tokens seguros**: Guarda tokens de forma segura, nunca en el código
3. **Rotación de tokens**: Los tokens expiran cada hora
4. **CORS configurado**: Solo dominios autorizados pueden acceder
5. **Validación de datos**: Todos los datos son validados en el servidor

### Privacidad

- Los datos del paciente son **confidenciales**
- Solo el paciente y médicos autorizados pueden acceder
- Cumplimiento con **HIPAA** y **GDPR**
- Logs auditables de todos los accesos

---

## Webhooks

Thyroid Amor puede enviar notificaciones a tu sistema:

### Configurar webhook

```http
POST /webhooks
```

**Body**:
```json
{
  "url": "https://tu-sistema.com/webhook",
  "events": ["symptom.created", "medication.missed", "appointment.upcoming"],
  "secret": "tu_secreto_para_verificar_firma"
}
```

### Eventos disponibles

- `symptom.created` - Nuevo síntoma registrado
- `medication.taken` - Medicamento tomado
- `medication.missed` - Medicamento no tomado a tiempo
- `appointment.upcoming` - Cita próxima (24h antes)
- `lab_result.added` - Nuevo resultado de laboratorio

---

## Soporte

Para dudas o problemas con la API:

- **Email**: api-support@thyroidamor.com
- **Documentación**: https://docs.thyroidamor.com
- **Status**: https://status.thyroidamor.com

---

**Versión de la API**: v1.0
**Última actualización**: Enero 2025
