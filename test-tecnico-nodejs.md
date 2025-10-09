# Test Tecnico – Node.js / TypeScript (Senior Developer)

---

### **1. Cosa sono i Decorators in TypeScript**

I *decorators* sono funzioni speciali che permettono di modificare o estendere il comportamento di classi, metodi o proprietà.  
Sono utili per implementare logiche trasversali come logging, validazione o dependency injection.  
Framework come **NestJS** o **Angular** li usano in modo estensivo.

**Esempio pratico:**
```typescript
function LogExecutionTime(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value;
  descriptor.value = async function (...args: any[]) {
    const start = Date.now();
    const result = await original.apply(this, args);
    console.log(`${propertyKey} executed in ${Date.now() - start}ms`);
    return result;
  };
  return descriptor;
}

class UserService {
  @LogExecutionTime
  async getUserData(id: string) {
    await new Promise(r => setTimeout(r, 200));
    return { id, name: 'Alice' };
  }
}
```

In questo esempio il decorator logga automaticamente il tempo di esecuzione del metodo, senza bisogno di riscrivere la stessa logica in ogni funzione.

---

### **2. Come implementare un middleware globale e quando usarlo**

Un middleware globale intercetta tutte le richieste prima che arrivino alle route.  
Serve per gestire logiche comuni come logging, autenticazione, validazione o error handling.

**Esempio (Express):**
```typescript
import express from "express";
const app = express();

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});
```

È consigliato usarlo quando una logica è *cross-cutting*, cioè deve essere eseguita in modo coerente per tutte le richieste (es. tracciamento, sicurezza, CORS, ecc.).

---

### **3. Un errore o difficoltà incontrata con Node.js**

In un servizio che gestiva upload su S3 ho avuto un **memory leak**: la memoria cresceva nel tempo fino al crash del processo.  
Usando **clinic.js** e gli strumenti di profiling di Chrome, ho scoperto che alcuni stream non venivano chiusi correttamente in caso di errore.

Ho risolto usando `pipeline()` di Node, che gestisce automaticamente la chiusura e la propagazione degli errori:

```typescript
import { pipeline } from "stream/promises";
await pipeline(sourceStream, transformStream, destinationStream);
```

Dopo questa modifica, il consumo di memoria si è stabilizzato.  
È stato un caso interessante che mi ha fatto capire quanto sia importante gestire correttamente gli stream in ambienti long-running.

---

### **4. Ottimizzazione delle performance di una API molto trafficata**

Quando devo ottimizzare un’API Node.js ad alto traffico, parto sempre dal monitoraggio delle metriche chiave:

- **Response time (p95/p99)**  
- **Throughput (req/s)**  
- **CPU e memoria**  
- **Event loop lag**  
- **GC activity**

**Strumenti usati:**
- Datadog / Elastic APM per tracing e metriche
- Prometheus + Grafana per il monitoraggio
- k6 o Artillery per test di carico

**Strategia applicata in un caso reale:**
1. Analisi delle query lente tramite APM  
2. Implementazione di cache Redis per i dati più richiesti  
3. Ottimizzazione del connection pool PostgreSQL  
4. Abilitazione di **gzip compression**, **etag** e **HTTP keep-alive**  
5. Esecuzione in **cluster mode con PM2** per sfruttare tutti i core CPU  

Il risultato è stato un miglioramento del throughput di circa il **40%** con la stessa infrastruttura hardware.
