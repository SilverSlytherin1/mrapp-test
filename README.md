# Task Management API

Una semplice API REST per gestire utenti e le loro attività (to-do list), realizzata con Node.js, TypeScript, Express, Prisma e PostgreSQL.

## 🛠️ Scelte Tecniche

### Stack Tecnologico

- **Node.js + TypeScript**: Fornisce type safety e miglior sviluppo dell'API
- **Express.js**: Framework HTTP maturo e leggero con grande ecosistema
- **Prisma ORM**: Scelto per:
  - Eccellente supporto TypeScript
  - Schema-first approach con migrations automatiche
  - Type-safe database queries
  - Ottima developer experience
- **PostgreSQL**: Database relazionale affidabile e ricco di funzionalità
- **JWT**: Per l'autenticazione stateless
- **bcryptjs**: Per l'hashing sicuro delle password
- **Joi**: Per la validazione degli input
- **Jest + Supertest**: Per testing unitario e di integrazione

### Architettura

Il progetto segue una **architettura a livelli** (layered architecture):

```
src/
├── controllers/     # Request handlers e response formatting
├── services/       # Business logic e data processing
├── middleware/     # Authentication, error handling, validation
├── routes/         # API route definitions
├── utils/          # Utilities (JWT, validation, swagger)
├── types/          # TypeScript type definitions
└── server.ts       # Application entry point
```

**Vantaggi dell'architettura scelta:**
- Separazione chiara delle responsabilità
- Facilità di testing e manutenzione  
- Scalabilità e riusabilità del codice
- Principi SOLID applicati

## 🚀 Avvio Rapido

### Prerequisiti

- Node.js 18+
- PostgreSQL 12+
- npm o yarn

### Installazione Locale

1. **Clona il repository**
   ```bash
   git clone <your-repo-url>
   cd mrapp-test
   ```

2. **Installa le dipendenze**
   ```bash
   npm install
   ```

3. **Configura le variabili d'ambiente**
   ```bash
   cp .env.example .env
   ```
   
   Modifica il file `.env` con i tuoi parametri:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/mrapp_test"
   JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
   JWT_EXPIRES_IN="7d"
   PORT=3000
   NODE_ENV=development
   ```

4. **Configura il database**
   ```bash
   # Genera il Prisma client
   npm run db:generate
   
   # Applica le migrations
   npm run db:migrate
   ```

5. **Avvia l'applicazione**
   ```bash
   # Modalità sviluppo
   npm run dev
   
   # Modalità produzione
   npm run build
   npm start
   ```

### Avvio con Docker

1. **Clona e configura**
   ```bash
   git clone <your-repo-url>
   cd mrapp-test
   ```

2. **Avvia con Docker Compose**
   ```bash
   docker-compose up --build
   ```

Questo comando avvia:
- PostgreSQL su porta 5432
- API su porta 3000
- Adminer (GUI database) su porta 8080

## 📋 API Endpoints

### Base URL
```
Local: http://localhost:3000
API Docs: http://localhost:3000/api-docs
```

### Autenticazione

| Metodo | Endpoint | Descrizione | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Registrazione utente | No |
| POST | `/api/auth/login` | Login utente | No |

### Gestione Utenti

| Metodo | Endpoint | Descrizione | Auth |
|--------|----------|-------------|------|
| GET | `/api/users/profile` | Ottieni profilo utente | Sì |
| PUT | `/api/users/profile` | Aggiorna profilo utente | Sì |

### Gestione Task

| Metodo | Endpoint | Descrizione | Auth |
|--------|----------|-------------|------|
| GET | `/api/tasks` | Lista tutti i task | Sì |
| GET | `/api/tasks/:id` | Ottieni task per ID | Sì |
| POST | `/api/tasks` | Crea nuovo task | Sì |
| PUT | `/api/tasks/:id` | Aggiorna task | Sì |
| DELETE | `/api/tasks/:id` | Elimina task | Sì |
| GET | `/api/tasks/statistics` | Statistiche task | Sì |

### Esempi di Richieste

**Registrazione:**
```json
POST /api/auth/register
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Creazione Task:**
```json
POST /api/tasks
Authorization: Bearer <token>
{
  "title": "Completare il progetto",
  "description": "Finire l'implementazione dell'API"
}
```

**Aggiornamento Task:**
```json
PUT /api/tasks/:id
Authorization: Bearer <token>
{
  "completed": true
}
```

## 🧪 Testing

### Esecuzione dei Test

```bash
# Esegui tutti i test
npm test

# Test in modalità watch
npm run test:watch

# Test con coverage
npm run test:coverage
```

### Struttura dei Test

Il progetto include test per:

- **Autenticazione**: Registrazione, login, validazione
- **Gestione Task**: CRUD operations, authorization
- **Gestione Utenti**: Profile management
- **Middleware**: Authentication, error handling

I test sono organizzati in:
```
tests/
├── setup.ts          # Test configuration
├── auth.test.ts       # Authentication tests
├── user.test.ts       # User management tests
└── task.test.ts       # Task management tests
```

### Coverage

I test coprono:
- ✅ Endpoint principali (auth, users, tasks)
- ✅ Validazione input
- ✅ Autenticazione e autorizzazione
- ✅ Error handling
- ✅ Business logic dei servizi

## 📚 Documentazione API

La documentazione completa è disponibile via Swagger UI:

```
http://localhost:3000/api-docs
```

Include:
- Descrizione dettagliata di ogni endpoint
- Schemi request/response
- Esempi di utilizzo
- Modelli di dati

## 🔒 Sicurezza

### Misure Implementate

- **Password Hashing**: bcrypt con salt rounds = 12
- **JWT Authentication**: Token con scadenza configurabile
- **Input Validation**: Validazione rigorosa con Joi
- **CORS**: Configurato per ambiente di sviluppo/produzione
- **Helmet**: Headers di sicurezza HTTP
- **Rate Limiting**: Implementabile con express-rate-limit

### Best Practices

- Secrets in variabili d'ambiente
- Validazione di tutti gli input utente
- Autorizzazione per task ownership
- Error handling senza leak di informazioni

## 🗄️ Database

### Schema

```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String
  name      String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  tasks     Task[]
}

model Task {
  id          String   @id @default(cuid())
  title       String
  description String?
  completed   Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  userId      String
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}
```

### Migrations

```bash
# Crea nuova migration
npm run db:migrate

# Reset database (solo development)
npx prisma migrate reset

# Visualizza database
npm run db:studio
```

## 🛠️ Sviluppo

### Scripts Disponibili

```bash
npm run dev        # Avvia in modalità sviluppo
npm run build      # Build per produzione
npm run start      # Avvia build di produzione
npm test           # Esegui test
npm run db:migrate # Applica migrations
npm run db:studio  # Apri Prisma Studio
```

### Struttura del Progetto

```
├── src/
│   ├── controllers/    # API controllers
│   ├── services/      # Business logic
│   ├── middleware/    # Custom middleware
│   ├── routes/        # Route definitions
│   ├── utils/         # Utilities
│   ├── types/         # TypeScript types
│   └── server.ts      # App entry point
├── tests/             # Test suite
├── prisma/           # Database schema & migrations
├── docker-compose.yml # Docker configuration
└── Dockerfile        # Docker build file
```

## 🚢 Deployment

### Variabili d'Ambiente Produzione

```env
NODE_ENV=production
DATABASE_URL=postgresql://...
JWT_SECRET=<strong-secret>
JWT_EXPIRES_IN=7d
PORT=3000
```

### Docker Deployment

1. **Build dell'immagine**
   ```bash
   docker build -t mrapp-api .
   ```

2. **Avvio con Docker Compose**
   ```bash
   docker-compose -f docker-compose.yml up -d
   ```

### Considerazioni per la Produzione

- Usa un database gestito (AWS RDS, Google Cloud SQL, etc.)
- Configura reverse proxy (Nginx)
- Implementa logging strutturato
- Monitora performance e errori
- Configura backup automatici

## 📈 Possibili Miglioramenti

### Funzionalità

- [ ] Paginazione per liste di task
- [ ] Filtri e ricerca avanzata
- [ ] Task condivisi tra utenti
- [ ] Notifiche e promemoria
- [ ] Upload di file allegati

### Tecnici

- [ ] Rate limiting
- [ ] Caching con Redis
- [ ] Logging strutturato (Winston)
- [ ] Monitoring (Prometheus/Grafana)
- [ ] CI/CD pipeline
- [ ] End-to-end tests

### Performance

- [ ] Database indexing ottimizzato
- [ ] Query optimization
- [ ] Response compression
- [ ] CDN per static assets

## 🤝 Contributing

1. Fork il progetto
2. Crea un feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit le modifiche (`git commit -m 'Add some AmazingFeature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Apri una Pull Request

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

## ⭐ Caratteristiche Bonus Implementate

✅ **Validazione dati in input**: Joi schemas per tutte le API  
✅ **Documentazione API**: Swagger/OpenAPI completo  
✅ **Esecuzione in Docker**: docker-compose per sviluppo e produzione  
✅ **Architettura ben strutturata**: Layered architecture con separazione delle responsabilità  
✅ **Testing completo**: Unit e integration tests con buona coverage  
✅ **Sicurezza**: JWT, bcrypt, input validation, CORS  
✅ **TypeScript**: Type safety completa in tutto il progetto