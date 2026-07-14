# Requirements Document - GeoControl

Date: 19/04

Version: v3.7 - Versione finale da consegnare 

| Version number | Change                                                                       |
| :------------: | :--------------------------------------------------------------------------- |
|      v1.0      | Versione originale del file                                                  |
|      v1.1      | Definizione di Business model e Stakeholder                                  |
|     v1.1.1     | Aggiunta di StakeHolders e modifiche minori                                  |
|      v1.2      | Aggiunta Context diagram                                                     |
|      v1.3      | Aggiunta di attori e interfacce                                              |
|     v1.3.1     | Cambiamenti a attori e interfacce                                            |
|      v1.4      | Sketch dei requisiti funzionali                                              |
|      v1.5      | Miglioramenti generali                                                       |
|     v1.5.1     | Modifica dei requisiti funzionali                                            |
|      v1.6      | Aggiustamento requisiti non funzionali                                       |
|     v1.6.1     | Rimozione di bug visivi                                                      |
|      v2.0      | Modifica requisiti funzionali                                                |
|    v2.0.12     | Modifiche varie a requisiti funzionali e non funzionali                      |
|      v2.1      | Ultimazione tabelle requisiti funzionali e non funzionali                    |
|      v2.2      | Aggiunta Storie Admin                                                        |
|      v2.3      | Aggiunta Storie Operator                                                     |
|      v2.4      | Aggiunta Storie Viewer                                                       |
|      v2.5      | Aggiunte context diagram                                                     |
|     v2.5.1     | Modifica del context diagram (eliminazione sensori)                          |
|     v2.5.2     | Modifiche visive documento                                                   |
|      v2.6      | Consolidazione requisiti funzionali e non funzionali e sketch degli use case |
|     v2.6.1     | Modifiche a use case e scenari                                               |
|      v2.7      | Finalizzazione storie e sketch del glossario                                 |
|     v2.7.1     | Modifica glossario                                                           |
|     v2.7.2     | Finalizzazione glossario                                                     |
|      v3.0      | Aggiunta di Gantt                                                            |
|      v3.1      | Modifica Estimation                                                          |
|      v3.2      | Miglioramenti a requirements (correzione indici storie)                      |
|      v3.3      | Miglioramento file estimation (riviste alcune stime)                         |
|      v3.4      | Miglioramenti a requirements                                                 |
|      v3.4.1    | Miglioramenti sulle stime di estimation                                      |
|      v3.5      | System diagram, deployment diagram e revisione finale use case               |
|      v3.5.1    | Aggiustamenti al Glossario                                                   |
|      v3.6      | Rifinitura Estimtion e Gantt                                                 |
|      v3.7      | Versione finale da consegnare                                                |

# Contents

- [Requirements Document - GeoControl](#requirements-document---geocontrol)
- [Contents](#contents)
- [Informal description](#informal-description)
- [Business model](#business-model)
- [Stakeholders](#stakeholders)
- [Context Diagram and interfaces](#context-diagram-and-interfaces)
    - [Context Diagram](#context-diagram)
    - [Interfaces](#interfaces)
- [Stories and personas](#stories-and-personas)
- [Functional and non functional requirements](#functional-and-non-functional-requirements)
    - [Functional Requirements](#functional-requirements)
    - [Non Functional Requirements](#non-functional-requirements)
- [Use case diagram and use cases](#use-case-diagram-and-use-cases)
    - [Use case diagram](#use-case-diagram)
        - [Use case 1, UC1](#use-case-1---uc1-autenticazione)
        - [Use case 2, UC2](#use-case-2---uc2-recupero-di-tutti-gli-utenti)
        - [Use case 3, UC3](#use-case-3---uc3-creazione-di-un-nuovo-utente)
        - [Use case 4, UC4](#use-case-4---uc4-recupero-di-uno-specifico-utente)
        - [Use case 5, UC5](#use-case-5---uc5-cancellazione-di-un-utente)
        - [Use case 6, UC6](#use-case-6---uc6-recupero-di-tutte-le-reti)
        - [Use case 7, UC7](#use-case-7---uc7-creazione-di-una-nuova-rete)
        - [Use case 8, UC8](#use-case-8---uc8-recupero-di-una-rete-specifica)
        - [Use case 9, UC9](#use-case-9---uc9-aggiornamento-di-una-rete)
        - [Use case 10, UC10](#use-case-10---uc10-cancellazione-di-una-rete)
        - [Use case 11, UC11](#use-case-11---uc11-recupero-di-tutti-i-gateway-di-una-rete)
        - [Use case 12, UC12](#use-case-12---uc12-creazione-di-un-nuovo-gateway-per-una-rete)
        - [Use case 13, UC13](#use-case-13---uc13-recupero-di-uno-specifico-gateway)
        - [Use case 14, UC14](#use-case-14---uc14-aggiornamento-di-una-gateway)
        - [Use case 15, UC15](#use-case-15---uc15-cancellazione-di-un-gateway)
        - [Use case 16, UC16](#use-case-16---uc16-recupero-di-tutti-i-sensori-di-un-gateway)
        - [Use case 17, UC17](#use-case-17---uc17-creazione-di-un-nuovo-sensore-per-un-gateway)
        - [Use case 18, UC18](#use-case-18---uc18-recupero-uno-specifico-sensore)
        - [Use case 19, UC19](#use-case-19---uc19-aggiornamento-di-un-sensore)
        - [Use case 20, UC20](#use-case-20---uc20-cancellazione-di-un-sensore)
        - [Use case 21, UC21](#use-case-21---uc21-recupero-delle-misure-per-un-insieme-di-sensori-di-una-specifica-rete)
        - [Use case 22, UC22](#use-case-22---uc22-recupero-delle-statistiche-per-un-insieme-di-sensori-di-una-specifica-rete)
        - [Use case 23, UC23](#use-case-23---uc23-recupero-degli-outlier-per-un-insieme-di-sensori-di-una-specifica-rete)
        - [Use case 24, UC24](#use-case-24---uc24-memorizzazione-delle-misure-per-un-sensore)
        - [Use case 25, UC25](#use-case-25---uc25-recupero-delle-misure-per-uno-specifico-sensore)
        - [Use case 26, UC26](#use-case-26---uc26-recupero-delle-statistiche-per-uno-specifico-sensore)
        - [Use case 27, UC27](#use-case-27---uc27-recupero-degli-outlier-per-un-insieme-di-sensori-di-una-specifica-rete)
- [Glossary](#glossary)
- [System Design](#system-design)
- [Deployment Diagram](#deployment-diagram)

# Informal description

GeoControl is a software system designed for monitoring physical and environmental variables in various contexts: from
hydro geological analyses of mountain areas to the surveillance of historical buildings, and even the control of
internal
parameters (such as temperature or lighting) in residential or working environments.

# Business Model

Il modello scelto è quello del Private-as-a-Service (PaaS). GeoControl è stato commissionato dall'Unione delle Comunità
Montane del Piemonte,
che si occupa di rappresentare gli enti a livello regionale presso gli organi competenti per l’esame dei provvedimenti
di interesse montano. L'investimento
iniziale è stato coperto da fondi pubblici; in futuro, si prevede un ritorno economico attraverso l'uso del servizio da
parte di aziende private o altri enti pubblici
che hanno necessità di monitorare costantemente parametri ambientali (es.: temperatura, umidità, illuminazione).
Il software è fornito come Software-as-a-Service (SaaS), con un canone annuale per l'utilizzo della piattaforma.

# Stakeholders

|              Stakeholder name              | Description                                                                                                                                            |
| :----------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Unione delle Comunità Montane del Piemonte | Rappresenta gli enti a livello regionale presso gli organi competenti per l’esame dei provvedimenti di interesse montano. È il committente del sistema |
|              Admin di sistema              | Si occupa di mantenere operativo il sistema, monitorandone l'operatività e tenendo traccia di eventuali bug                                            |
|              Clienti privati               | Acquistano le licenze direttamente dal reparto vendite                                                                                                 |
|              Clienti pubblici              | Acquistano le licenze solo in seguito ad una gara d'appalto                                                                                            |
|           Produttori di sensori            | Forniscono i sensori ai clienti e la documentazione degli stessi                                                                                       |
|           Produttori di gateway            | Forniscono l'hardware necessario per gestire i gateway e la documentazione per gestirli                                                                |
|              Reparto vendite               | Si occupa di ricevere i pagamenti dai privati, di partecipare agli appalti pubblici e di fornire/revocare le licenze                                   |

# Context Diagram and interfaces

## Context Diagram

![alt text](Context.png)

## Interfaces

|  Actor   | Logical Interface | Physical Interface                                         |
| :------: | :---------------- | :--------------------------------------------------------- |
|  Admin   | GUI e terminale   | PC                                                         |
|  Viewer  | GUI               | PC, smartphone                                             |
| Operator | GUI               | PC, smartphone, attrezzatura per manutenzione sensoristica |
| Gateway  | Network           | Trasmissione via etere                                     |

# Stories and personas

## Persona 1 - Admin

Persona: Elisabetta fa parte del team di sviluppatori di GeoControl e si occupa della gestione degli utenti. Elisabetta
gestisce l'inserimento, la cancellazione e la modifica degli account degli Operator e Viewer registrati, concordemente
con l'Accordo per il trattamento di dati personali, ai sensi dell’art. 28 del GDPR.

### Storia 1.1

Alessandro è un nuovo membro del team di sviluppo software di GeoControl. Elisabetta, dopo essersi loggata come Admin,
accede da PC all'interfaccia Admin. Inserisce i dati di Alessandro, specificando:

- l’username (ad esempio "Convertino_Alessandro");
- la password (ad esempio "admin");
- il suo ruolo (in questo caso, dal menu a tendina selezionerà la voce "Admin").
  Dopo aver compilato i campi e salvato le modifiche, controlla da terminale la lista di utenti che hanno account di
  Admin. Alessandro è stato inserito correttamente e risulta avere accesso alla GUI degli amministratori di GeoControl.

## Persona 2 - Admin

Alessandro, è un Admin del sistema GeoControl presso l'ente che gestisce la rete di monitoraggio. Alessandro vuole
monitorare la sicurezza del sistema, controllare l'accesso degli utenti e gestire i permessi di accesso in modo che il
sistema sia protetto da accessi non autorizzati. Alessandro si occupa anche di garantire a livello software il corretto
funzionamento delle licenze; in particolare, effettua la gestione del rinnovo e della decadenza della loro concessione
controllando che questi cambiamenti si propaghino correttamente sugli account registrati.

### Storia 2.1

L'azienda Brick, un'impresa edile che lavora nel territorio torinese, ha deciso di non rinnovare la licenza di
GeoControl e di richiedere che i dati dei propri impiegati vengano rimossi per motivi aziendali. Alessandro deve
rimuovere i dati personali dei Viewer e degli Operator dell'azienda. Alessandro, dopo aver fatto l’accesso tramite a
GeoControl con il suo account Admin, recupera la lista degli impiegati di Brick loggati in GeoControl, rimuovendone
permanentemente gli account e le informazioni personali memorizzate nel sistema.

## Persona 3 - Operator

Nicolò è un Operator che lavora presso un ente privato del Comune di Bardonecchia, e si occupa della gestione tecnica
dell’infrastruttura monitorata: crea, modifica e rimuove reti, gateway e sensori.

### Storia 3.1

Nicolò è stato incaricato dal suo ente di attivare il monitoraggio per la temperatura ambientale sul monte Thabor. Dopo
un sopralluogo, individua i punti strategici in cui verranno installati i gateway e i sensori. Successivamente,
utilizzando il PC, tramite interfaccia grafica, accede al sistema GeoControl dopo essersi loggato come Operator. Dal
pannello di controllo seleziona l’opzione per creare una nuova rete. Inserisce:

- un codice univoco (ad esempio "NET01");
- un nome (ad esempio "Temp Monte Thabor");
- una breve descrizione (ad esempio "Rete per il monitoraggio della temperatura ambientale sul Monte Thabor").
  Una volta creata la rete, Nicolò può iniziare ad aggiungere, uno alla volta nel sistema, i gateway installati in loco
  e successivamente i sensori collegati attraverso un’interfaccia seriale al proprio gateway.
  Nicolò dal pannello di controllo seleziona l’opzione per creare un nuovo gateway, inserendo:
- l’indirizzo MAC (ad esempio "94:3F:BE:4C:4A:79");
- il nome (ad esempio "GW01");
- la descrizione (ad esempio "on-field aggregation node").
  Una volta conclusa l’operazione di creazione dei gateway, Nicolo procede con l’aggiunta dei sensori, quindi dal
  pannello di controllo, seleziona l’opzione per creare un nuovo sensore per il gateway, inserendo:
- l’indirizzo MAC (ad esempio "94:2B:BE:1C:4B:89");
- il nome (ad esempio "SE-N");
- la descrizione (ad esempio "North sensor");
- la variabile associata al sensore (ad esempio "Temperature");
- l’unità di riferimento associata (ad esempio "°C").
  Una volta conclusa quest’ultima operazione, tutta l’infrastruttura è collegata logicamente nel sistema GeoControl e
  pronta alla raccolta dei dati.

### Storia 3.2

Nicolò è stato incaricato dal suo ente di risolvere un’anomalia della rete “NET01”. Nicolò utilizzando il PC, tramite
interfaccia grafica, accede al sistema GeoControl dopo essersi loggato con il suo profilo utente Operator. Dal pannello
di controllo accede alla rete, visualizza i gateway con relativi sensori e si accorge che il sensore "North sensor" non
sta trasmettendo al proprio gateway nessun dato di temperatura. Dopo aver fatto un sopralluogo, Nicolò si accorge che il
sensore ha subito dei danni dovuti sicuramente alla grandinata del giorno precedente. Quindi, Nicolò sostituisce il
vecchio sensore con un nuovo e una volta tornato in ufficio, prende il PC e accede al sistema loggandosi come Operator.
Attraverso il pannello di controllo accede alla rete, seleziona il sensore "North sensor" e clicca l’opzione " elimina
sensore ". Nicolo a questo punto deve aggiungere il nuovo sensore, seleziona l’opzione per creare un nuovo sensore per
il gateway. Inserisce il mac address, nome, descrizione, variabile e unità.

## Persona 4 - Viewer

Pasquale è un dipendente dell'ente che gestisce la rete di monitoraggio. Egli si occupa di analizzare i dati raccolti
dai sensori tramite l'interfaccia grafica e generare report e statistiche per valutare le condizioni ambientali,
identificandone anomalie o tendenze. Sebbene sul posto di lavoro utilizzi principalmente il PC, Pasquale può anche
accedere al sistema tramite il suo smartphone quando non è in ufficio o a casa.

### Storia 4.1

Pasquale accede ogni giorno al sistema GeoControl tramite il PC e si logga con il suo account Viewer. Dal pannello di
controllo, seleziona l'opzione per visualizzare i dati di temperatura raccolti dai sensori. Tramite le interfacce
esposte dal sistema può calcolare la media e la varianza in uno specifico intervallo temporale, oltre a identificare
valori anomali.

### Storia 4.2

Pasquale è stato incaricato dal suo superiore di analizzare i dati di inquinamento da PM10 dopo l'incendio di un
condominio. Egli accede al sistema GeoControl tramite il PC e si logga con il suo account utente. Dal pannello di
controllo, seleziona l'opzione per visualizzare i dati di inquinamento da PM10 raccolti dal sensore più vicino al luogo
dell'accaduto. Non avendo conoscenze tecniche, l'interfaccia grafica gli permette di selezionare il sensore desiderato,
generando una richiesta specifica al sistema GeoControl contenente l'indirizzo MAC del sensore, il MAC del gateway e il
codice della rete.

# Functional and non functional requirements

## Functional Requirements

|     ID     | Description                                                                         |
| :--------: | :---------------------------------------------------------------------------------- |
| <u>FR1</u> | <u>Login e autorizzazione utenti (con credenziali e rilascio token)</u>             |
|   <u>FR2   | <u>Gestione utenti</u>                                                              |
|   FR2.1    | Creazione account                                                                   |
|   FR2.2    | Eliminazione account                                                                |
|   FR2.3    | Visualizzazione utenti                                                              |
|   FR2.4    | Visualizzazione di uno specifico utente                                             |
| <u>FR3<u>  | Gestione della topologia e sincronizzazione</u>                                     |
|   FR3.1    | Gestione della rete                                                                 |
|  FR3.1.1   | Creazione di una rete                                                               |
|  FR3.1.2   | Modifica di una rete                                                                |
|  FR3.1.3   | Eliminazione di una rete                                                            |
|  FR3.1.4   | Visualizzazione di tutte le reti                                                    |
|  FR3.1.5   | Visualizzazione di una specifica rete                                               |
|   FR3.2    | Gestione del gateway                                                                |
|  FR3.2.1   | Creazione di un gateway                                                             |
|  FR3.2.2   | Modifica di un gateway                                                              |
|  FR3.2.3   | Eliminazione di un gateway                                                          |
|  FR3.2.4   | Visualizzazione di tutti i gateway di una rete                                      |
|  FR3.2.5   | Visualizzazione di uno specifico gateway                                            |
|   FR3.3    | Gestione del sensore                                                                |
|  FR3.3.1   | Creazione di un sensore per un gateway                                              |
|  FR3.3.2   | Modifica di un sensore                                                              |
|  FR3.3.3   | Eliminazione di un sensore                                                          |
|  FR3.3.4   | Visualizzazione di tutti i sensori di un gateway                                    |
|  FR3.3.5   | Visualizzazione di uno specifico sensore                                            |
|   <u>FR4   | <u>Raccolta delle misure e memorizzazione</u>                                       |
|   FR4.1    | Memorizzazione delle misure per uno specifico sensore                               |
|   FR4.2    | Raccolta delle misure                                                               |
|  FR4.2.1   | Raccolta delle misure di uno specifico sensore                                      |
|  FR4.2.2   | Raccolta delle misure da un insieme di sensori per una specifica Network            |
|  FR4.2.3   | Conversione dal fuso orario locale di un sensore ad ISO 8601 (fuso orario UTC)      |
|   <u>FR5   | <u>Elaborazione dei dati e analisi statistica</u>                                   |
|   FR5.1    | Visualizzazione statistiche                                                         |
|  FR5.1.1   | Visualizzare le statistiche di uno specifico sensore                                |
|  FR5.1.2   | Visualizzare solo le statistiche di un insieme di sensori per una specifica Network |
|   FR5.2    | Visualizzazione outliers                                                            |
|  FR5.2.1   | Visualizzare solo gli outliers di uno specifico sensore                             |
|  FR5.2.2   | Visualizzare solo gli outliers di un insieme di sensori per una specifica Network   |

## Non Functional Requirements

|  ID  | Type (efficiency, reliability, ..) | Description                                                                                                                                                             |     Refers to      |
|:----:|:----------------------------------:|:------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:------------------:|
| NFR1 |             Sicurezza              | Le password degli utenti devono essere protette (hashing e salating)  prima di essere memorizzate                                                                       |        FR1         |
| NFR2 |             Usabilità              | L'interfaccia utente deve essere semplice e intuitiva,in modo che gli utenti possano navigare e completare le operazioni senza difficoltà e con un training minimo.     | FR1, FR2, FR3, FR4 |
| NFR3 |             Conformità             | Il sistema deve rispettare la normativa GDPR per il trattamento dei dati sensibili degli utenti, offrendo la possibilità di cancellare i dati su richiesta dell'utente. |        FR1         |
| NFR4 |              Dominio               | Il sistema converte e memorizza i timestamp in ISO 8601 usando il fuso orario UTC                                                                                       |      FR3, FR4      |
| NFR5 |             Sicurezza              | Tutte le operazioni di gestione della topologia devono essere accessibili solo da utente Operator o Admin                                                               |      FR1, FR2      |
| NFR6 |            Performance             | L'operazione di modifica, creazione o eliminazione di una rete, gateway o sensore deve essere completata in meno di 3 secondi                                           |        FR2         |
| NFR7 |            Performance             | Il calcolo delle statistiche deve avvenire entro 3 secondi.                                                                                                             |        FR4         |
| NFR8 |            Affidabilità            | Non più di sei misure per anno per sensore possono andare perse                                                                                                         |        FR4         |

# Use case diagram and use cases

## Use case diagram

![alt text](UCD2.png)

### Use case 1 - UC1 Autenticazione

|   Actors Involved    | Admin, Operator, Viewer                    |
|:--------------------:|:-------------------------------------------|
|     Precondition     | L'utente ha un account                     |
|    Post condition    | -                                          |
| Nominal Scenario 1.1 | Token generato con successo                |
| Exceptions      1.2  | Inserimento dei dati non validi            |
| Exceptions      1.3  | Inserimento username e password non validi |
| Exceptions      1.4  | Utente non trovato                         |
| Exceptions      1.5  | Errore interno del server                  |
|                      |                                            |

##### Scenario 1.1

|  Scenario 1.1  | L'utente ha un account                                              |
|:--------------:|:--------------------------------------------------------------------|
|  Precondition  | L'utente ha un account                                              |
| Post condition | Viene generato un token                                             |
|     Step#      | Description                                                         |
|       1        | L'utente tramite interfaccia grafica, inserisce username e password |
|       2        | L'utente ha effettuato con successo il login                        |
|       3        | L'utente riceve un token                                            |

##### Scenario 1.2

|  Scenario 1.2  | Inserimento dei dati non validi                                                |
|:--------------:|:-------------------------------------------------------------------------------|
|  Precondition  | L'utente ha un account                                                         |
| Post condition | L'utente non ha effettuato il login                                            |
|     Step#      | Description                                                                    |
|       1        | L'utente tramite interfaccia grafica, inserisce username e password non validi |
|       2        | L'utente visualizza il messaggio d'errore                                      |

##### Scenario 1.3

|  Scenario 1.3  | Inserimento username e password non validi                                     |
|:--------------:|:-------------------------------------------------------------------------------|
|  Precondition  | L'utente ha un account                                                         |
| Post condition | L'utente non ha effettuato il login                                            |
|     Step#      | Description                                                                    |
|       1        | L'utente tramite interfaccia grafica, inserisce username e password non validi |
|       2        | L'utente visualizza un messaggio d'errore                                      |

##### Scenario 1.4

|  Scenario 1.4  | Utente non trovato                                                  |
|:--------------:|:--------------------------------------------------------------------|
|  Precondition  | L'utente ha un account                                              |
| Post condition | L'utente non ha effettuato il login                                 |
|     Step#      | Description                                                         |
|       1        | L'utente tramite interfaccia grafica, inserisce username e password |
|       2        | L'utente visualizza un messaggio d'errore                           |

##### Scenario 1.5

|  Scenario 1.5  | Errore interno del server                                           |
|:--------------:|:--------------------------------------------------------------------|
|  Precondition  | L'utente ha un account                                              |
| Post condition | L'utente non ha effettuato il login                                 |
|     Step#      | Description                                                         |
|       1        | L'utente tramite interfaccia grafica, inserisce username e password |
|       2        | L'utente visualizza un messaggio d'errore                           |

### Use case 2 - UC2 Recupero di tutti gli utenti

|   Actors Involved    | Admin                            |
|:--------------------:|:---------------------------------|
|     Precondition     | L'utente è loggato               |
|    Post condition    | -                                |
| Nominal Scenario 2.1 | Lista degli utenti               |
| Exceptions      2.2  | Utente non autorizzato           |
| Exceptions      2.3  | Utente con permessi insufficenti |
| Exceptions      2.4  | Errore interno del server        |
|                      |                                  |

##### Scenario 2.1

|  Scenario 2.1  | Lista degli utenti                                                   |
|:--------------:|:---------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                   |
| Post condition | Lista degli utenti                                                   |
|     Step#      | Description                                                          |
|       1        | L'utente tramite interfaccia grafica, recupera la lista degli utenti |

##### Scenario 2.2

|  Scenario 2.2  | Utente non autorizzato                                                      |
|:--------------:|:----------------------------------------------------------------------------|
|  Precondition  | -                                                                           |
| Post condition | Non viene recuperata la lista degli utenti                                  |
|     Step#      | Description                                                                 |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                          |
|       3        | il sistema fornisce un messaggio d'errore all'utente                        |

##### Scenario 2.3

|  Scenario 2.3  | Utente con permessi insufficenti                                             |
|:--------------:|:-----------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato come Viewer/Operator                                      |
| Post condition | Non viene recuperata la lista degli utenti                                   |
|     Step#      | Description                                                                  |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere come Viewer/Operator |
|       2        | Il sistema fornisce un messaggio d'errore all'utente                         |

##### Scenario 2.4

|  Scenario 2.4  | Errore interno del server                               |
|:--------------:|:--------------------------------------------------------|
|  Precondition  | L'utente è loggato                                      |
| Post condition | Non viene recuperata la lista degli utenti              |
|     Step#      | Description                                             |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere |
|       2        | Si verifica un errore interno del server                |
|       3        | Il sistema fornisce un messaggio d'errore all'utente    |
|                |                                                         |

### Use case 3 - UC3 Creazione di un nuovo utente

|   Actors Involved    | Admin                             |
|:--------------------:|:----------------------------------|
|     Precondition     | L'utente è loggato                |
|    Post condition    | -                                 |
| Nominal Scenario 3.1 | Creazione di un utente            |
| Exceptions      3.2  | Dati inseriti non validi          |
| Exceptions      3.3  | Utente non autorizzato            |
| Exceptions      3.4  | Utente con permessi insufficienti |
| Exceptions      3.5  | Errore interno del server         |
| Exceptions      3.6  | Username già esistente            |
|                      |                                   |

##### Scenario 3.1

|  Scenario 3.1  | Creazione di un utente                                                            |
|:--------------:|:----------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                |
| Post condition | Utente creato                                                                     |
|     Step#      | Description                                                                       |
|       1        | L'utente tramite interfaccia grafica, specifica i dati per creare un nuovo utente |
|       2        | Il sistema ha inserito un nuovo utente                                            |

##### Scenario 3.2

|  Scenario 3.2  | Dati inseriti non validi                                                          |
|:--------------:|:----------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                |
| Post condition | L'utente non è stato creato                                                       |
|     Step#      | Description                                                                       |
|       1        | L'utente tramite interfaccia grafica, specifica i dati per creare un nuovo utente |
|       2        | I dati inseriti non sono validi                                                   |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                              |

##### Scenario 3.3

|  Scenario 3.3  | Utente non autorizzato                                                      |
|:--------------:|:----------------------------------------------------------------------------|
|  Precondition  | -                                                                           |
| Post condition | L'utente non è stato creato                                                 |
|     Step#      | Description                                                                 |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                          |
|       3        | il sistema fornisce un messaggio d'errore all'utente                        |

##### Scenario 3.4

|  Scenario 3.4  | Utente con permessi insufficenti                                             |
|:--------------:|:-----------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato come Viewer/Operator                                      |
| Post condition | L'utente non è stato creato                                                  |
|     Step#      | Description                                                                  |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere come Viewer/Operator |
|       2        | Il sistema fornisce un messaggio d'errore all'utente                         |

##### Scenario 3.5

|  Scenario 3.5  | Errore interno del server                               |
|:--------------:|:--------------------------------------------------------|
|  Precondition  | L'utente è loggato                                      |
| Post condition | L'utente non è stato creato                             |
|     Step#      | Description                                             |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere |
|       2        | Si verifica un errore interno del server                |
|       3        | Il sistema fornisce un messaggio d'errore all'utente    |

##### Scenario 3.6

|  Scenario 3.6  | Username già esistente                                                            |
|:--------------:|:----------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                |
| Post condition | L'utente non è stato creato                                                       |
|     Step#      | Description                                                                       |
|       1        | L'utente tramite interfaccia grafica, specifica i dati per creare un nuovo utente |
|       2        | Lo username è già esistente                                                       |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                              |

### Use case 4 - UC4 Recupero di uno specifico utente

|   Actors Involved    | Admin                                |
|:--------------------:|:-------------------------------------|
|     Precondition     | L'utente è loggato                   |
|    Post condition    | -                                    |
| Nominal Scenario 4.1 | Visualizzazione di un singolo utente |
| Exceptions      4.2  | Utente non autorizzato               |
| Exceptions      4.3  | Utente con permessi insufficienti    |
| Exceptions      4.4  | Utente non trovato                   |
| Exceptions      4.5  | Errore interno del server            |

##### Scenario 4.1

|  Scenario 4.1  | Visualizzazione di un singolo utente                                                     |
|:--------------:|:-----------------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                       |
| Post condition | Utente visualizzato                                                                      |
|     Step#      | Description                                                                              |
|       1        | L'admin tramite interfaccia grafica, specifica i dati dell'utente che vuole visualizzare |
|       2        | Il sistema recupera l'utente                                                             |

##### Scenario 4.2

|  Scenario 4.2  | Utente non autorizzato                                                      |
|:--------------:|:----------------------------------------------------------------------------|
|  Precondition  | -                                                                           |
| Post condition | Utente non visualizzato                                                     |
|     Step#      | Description                                                                 |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                          |
|       3        | il sistema fornisce un messaggio d'errore all'utente                        |

##### Scenario 4.3

|  Scenario 4.3  | Utente con permessi insufficenti                                             |
|:--------------:|:-----------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato come Viewer/Operator                                      |
| Post condition | Utente non visualizzato                                                      |
|     Step#      | Description                                                                  |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere come Viewer/Operator |
|       2        | Il sistema fornisce un messaggio d'errore all'utente                         |

##### Scenario 4.4

|  Scenario 4.4  | Utente non trovato                                                                       |
|:--------------:|:-----------------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                       |
| Post condition | Utente non visualizzato                                                                  |
|     Step#      | Description                                                                              |
|       1        | L'admin tramite interfaccia grafica, specifica i dati dell'utente che vuole visualizzare |
|       2        | Il sistema non recupera l'utente                                                         |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                                     |

##### Scenario 4.5

|  Scenario 4.5  | Errore interno del server                               |
|:--------------:|:--------------------------------------------------------|
|  Precondition  | L'utente è loggato                                      |
| Post condition | Utente non visualizzato                                 |
|     Step#      | Description                                             |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere |
|       2        | Si verifica un errore interno del server                |
|       3        | Il sistema fornisce un messaggio d'errore all'utente    |

### Use case 5 - UC5 Cancellazione di un utente

|   Actors Involved    | Admin                             |
|:--------------------:|:----------------------------------|
|     Precondition     | L'utente è loggato                |
|    Post condition    | -                                 |
| Nominal Scenario 5.1 | Eliminazione di un utente         |
| Exceptions      5.2  | Utente non autorizzato            |
| Exceptions      5.3  | Utente con permessi insufficienti |
| Exceptions      5.4  | Utente non trovato                |
| Exceptions      5.5  | Errore interno del server         |

##### Scenario 5.1

|  Scenario 5.1  | Eliminazione di un utente                                                              |
|:--------------:|:---------------------------------------------------------------------------------------|
|  Precondition  | L'utente si è loggato                                                                  |
| Post condition | Utente eliminato                                                                       |
|     Step#      | Description                                                                            |
|       1        | L'utente tramite interfaccia grafica, specifica i dati dell'utente che vuole eliminare |
|       2        | Il sistema elimina l'utente                                                            |

##### Scenario 5.2

|  Scenario 5.2  | Utente non autorizzato                                                      |
|:--------------:|:----------------------------------------------------------------------------|
|  Precondition  | -                                                                           |
| Post condition | Utente non eliminato                                                        |
|     Step#      | Description                                                                 |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                          |
|       3        | il sistema fornisce un messaggio d'errore all'utente                        |

##### Scenario 5.3

|  Scenario 5.3  | Utente con permessi insufficenti                                             |
|:--------------:|:-----------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato come Viewer/Operator                                      |
| Post condition | Utente non eliminato                                                         |
|     Step#      | Description                                                                  |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere come Viewer/Operator |
|       2        | Il sistema fornisce un messaggio d'errore all'utente                         |

##### Scenario 5.4

|  Scenario 5.4  | Utente non trovato                                                                    |
|:--------------:|:--------------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                    |
| Post condition | Utente non eliminato                                                                  |
|     Step#      | Description                                                                           |
|       1        | L'admin tramite interfaccia grafica, specifica i dati dell'utente che vuole eliminare |
|       2        | Il sistema non recupera l'utente                                                      |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                                  |

##### Scenario 5.5

|  Scenario 5.5  | Errore interno del server                               |
|:--------------:|:--------------------------------------------------------|
|  Precondition  | L'utente è loggato                                      |
| Post condition | Utente non eliminato                                    |
|     Step#      | Description                                             |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere |
|       2        | Si verifica un errore interno del server                |
|       3        | Il sistema fornisce un messaggio d'errore all'utente    |

### Use case 6 - UC6 Recupero di tutte le reti

|   Actors Involved    | Admin, Viewer, Operator   |
|:--------------------:|:--------------------------|
|     Precondition     | L'utente è loggato        |
|    Post condition    | -                         |
| Nominal Scenario 6.1 | Recupero di tutte le reti |
| Exceptions      6.2  | Utente non autorizzato    |
| Exceptions      6.3  | Errore interno del server |

##### Scenario 6.1

|  Scenario 6.1  | Recupero di tutte le reti                                            |
|:--------------:|:---------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                   |
| Post condition | Lista delle reti                                                     |
|     Step#      | Description                                                          |
|       1        | L'utente tramite interfaccia grafica, visualizza la lista delle reti |

##### Scenario 6.2

|  Scenario 6.2  | Utente non autorizzato                                                      |
|:--------------:|:----------------------------------------------------------------------------|
|  Precondition  | -                                                                           |
| Post condition | Lista delle reti non visualizzata                                           |
|     Step#      | Description                                                                 |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                          |
|       3        | il sistema fornisce un messaggio d'errore all'utente                        |

##### Scenario 6.3

|  Scenario 6.3  | Errore interno del server                               |
|:--------------:|:--------------------------------------------------------|
|  Precondition  | L'utente è loggato                                      |
| Post condition | Lista delle reti non visualizzata                       |
|     Step#      | Description                                             |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere |
|       2        | Si verifica un errore interno del server                |
|       3        | Il sistema fornisce un messaggio d'errore all'utente    |

### Use case 7 - UC7 Creazione di una nuova rete

|   Actors Involved    | Admin, Operator                   |
|:--------------------:|:----------------------------------|
|     Precondition     | L'utente è loggato                |
|    Post condition    | -                                 |
| Nominal Scenario 7.1 | Creazione di una nuova rete       |
| Exceptions      7.2  | Dati inseriti non validi          |
| Exceptions      7.3  | Utente non autorizzato            |
| Exceptions      7.4  | Utente con permessi insufficienti |
| Exceptions      7.5  | Codice della rete già utilizzato  |
| Exceptions      7.6  | Errore interno del server         |

##### Scenario 7.1

|  Scenario 7.1  | Creazione di una nuova rete                                                      |
|:--------------:|:---------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                               |
| Post condition | Rete creata                                                                      |
|     Step#      | Description                                                                      |
|       1        | L'utente tramite interfaccia grafica, specifica i dati per creare una nuova rete |
|       2        | Il sistema ha creato una nuova rete                                              |

##### Scenario 7.2

|  Scenario 7.2  | Dati inseriti non validi                                                         |
|:--------------:|:---------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                               |
| Post condition | Rete non creata                                                                  |
|     Step#      | Description                                                                      |
|       1        | L'utente tramite interfaccia grafica, specifica i dati per creare una nuova rete |
|       2        | I dati inseriti non sono validi                                                  |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                             |

##### Scenario 7.3

|  Scenario 7.3  | Utente non autorizzato                                                      |
|:--------------:|:----------------------------------------------------------------------------|
|  Precondition  | -                                                                           |
| Post condition | Rete non creata                                                             |
|     Step#      | Description                                                                 |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                          |
|       3        | il sistema fornisce un messaggio d'errore all'utente                        |

##### Scenario 7.4

|  Scenario 7.4  | Utente con permessi insufficienti                                   |
|:--------------:|:--------------------------------------------------------------------|
|  Precondition  | L'utente è loggato come Viewer                                      |
| Post condition | Rete non creata                                                     |
|     Step#      | Description                                                         |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere come Viewer |
|       2        | Il sistema fornisce un messaggio d'errore all'utente                |

##### Scenario 7.5

|  Scenario 7.5  | Codice della rete già utilizzato                                                 |
|:--------------:|:---------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                               |
| Post condition | Rete non creata                                                                  |
|     Step#      | Description                                                                      |
|       1        | L'utente tramite interfaccia grafica, specifica i dati per creare una nuova rete |
|       2        | Il codice della rete è già esistente                                             |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                             |

##### Scenario 7.6

|  Scenario 7.6  | Errore interno del server                               |
|:--------------:|:--------------------------------------------------------|
|  Precondition  | L'utente è loggato                                      |
| Post condition | Rete non creata                                         |
|     Step#      | Description                                             |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere |
|       2        | Si verifica un errore interno del server                |
|       3        | Il sistema fornisce un messaggio d'errore all'utente    |

### Use case 8 - UC8 Recupero di una rete specifica

|   Actors Involved    | Admin, Operator, Viewer        |
|:--------------------:|:-------------------------------|
|     Precondition     | L'utente è loggato             |
|    Post condition    | -                              |
| Nominal Scenario 8.1 | Recupero di una rete specifica |
| Exceptions      8.2  | Utente non autorizzato         |
| Exceptions      8.3  | Rete non trovata               |
| Exceptions      8.4  | Errore interno del server      |

##### Scenario 8.1

|  Scenario 8.1  | Recupero di una rete specifica                                                    |
|:--------------:|:----------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                |
| Post condition | Rete visualizzata                                                                 |
|     Step#      | Description                                                                       |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da visualizzare |
|       2        | Il sistema recupera la rete                                                       |

##### Scenario 8.2

|  Scenario 8.2  | Utente non autorizzato                                                      |
|:--------------:|:----------------------------------------------------------------------------|
|  Precondition  | -                                                                           |
| Post condition | Rete non creata                                                             |
|     Step#      | Description                                                                 |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                          |
|       3        | il sistema fornisce un messaggio d'errore all'utente                        |

##### Scenario 8.3

|  Scenario 8.3  | Rete non trovata                                                                  |
|:--------------:|:----------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                |
| Post condition | Rete non visualizzata                                                             |
|     Step#      | Description                                                                       |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da visualizzare |
|       2        | Il sistema non recupera la rete                                                   |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                              |

##### Scenario 8.4

|  Scenario 8.4  | Errore interno del server                               |
|:--------------:|:--------------------------------------------------------|
|  Precondition  | L'utente è loggato                                      |
| Post condition | Rete non visualizzata                                   |
|     Step#      | Description                                             |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere |
|       2        | Si verifica un errore interno del server                |
|       3        | Il sistema fornisce un messaggio d'errore all'utente    |
|                |                                                         |

### Use case 9 - UC9 Aggiornamento di una rete

|   Actors Involved    | Admin, Operator                     |
|:--------------------:|:------------------------------------|
|     Precondition     | L'utente è loggato                  |
|    Post condition    | -                                   |
| Nominal Scenario 9.1 | Aggiornamento di una rete specifica |
| Exceptions      9.2  | Utente non autorizzato              |
| Exceptions      9.3  | Utente con permessi insufficienti   |
| Exceptions      9.4  | Rete non trovata                    |
| Exceptions      9.5  | Codice della rete già esistente     |
| Exceptions      9.6  | Errore interno del server           |

##### Scenario 9.1

|  Scenario 9.1  | Aggiornamento di una rete specifica                                             |
|:--------------:|:--------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                              |
| Post condition | Rete aggiornata                                                                 |
|     Step#      | Description                                                                     |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da aggiornare |
|       2        | Il sistema recupera la rete                                                     |
|       3        | L'utente modifica i dati della rete                                             |
|       4        | Il sistema ha aggiornato la rete                                                |

##### Scenario 9.2

|  Scenario 9.2  | Utente non autorizzato                                                      |
|:--------------:|:----------------------------------------------------------------------------|
|  Precondition  | -                                                                           |
| Post condition | Rete non aggiornata                                                         |
|     Step#      | Description                                                                 |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                          |
|       3        | il sistema fornisce un messaggio d'errore all'utente                        |
|                |                                                                             |

##### Scenario 9.3

|  Scenario 9.3  | Utente con permessi insufficenti                                    |
|:--------------:|:--------------------------------------------------------------------|
|  Precondition  | L'utente è loggato come Viewer                                      |
| Post condition | Rete non aggiornata                                                 |
|     Step#      | Description                                                         |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere come Viewer |
|       2        | Il sistema fornisce un messaggio d'errore all'utente                |

##### Scenario 9.4

|  Scenario 9.4  | Rete non trovata                                                                |
|:--------------:|:--------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                              |
| Post condition | Rete non aggiornata                                                             |
|     Step#      | Description                                                                     |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da aggiornare |
|       2        | Il sistema non recupera la rete                                                 |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                            |

##### Scenario 9.5

|  Scenario 9.5  | Codice della rete già esistente                                                 |
|:--------------:|:--------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                              |
| Post condition | Rete non aggiornata                                                             |
|     Step#      | Description                                                                     |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da aggiornare |
|       2        | Il sistema recupera la rete                                                     |
|       3        | L'utente modifica i dati                                                        |
|       4        | Il codice della rete è già esistente                                            |
|       5        | Il sistema fornisce un messaggio d'errore all'utente                            |

##### Scenario 9.6

|  Scenario 9.6  | Errore interno del server                               |
|:--------------:|:--------------------------------------------------------|
|  Precondition  | L'utente è loggato                                      |
| Post condition | Rete non aggiornata                                     |
|     Step#      | Description                                             |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere |
|       2        | Si verifica un errore interno del server                |
|       3        | Il sistema fornisce un messaggio d'errore all'utente    |

### Use case 10 - UC10 Cancellazione di una rete

|    Actors Involved    | Admin, operator                   |
| :-------------------: | :-------------------------------- |
|     Precondition      | L'utente è loggato                |
|    Post condition     | -                                 |
| Nominal Scenario 10.1 | Eliminazione di una rete          |
| Exceptions      10.2  | Utente non autorizzato            |
| Exceptions      10.3  | Utente con permessi insufficienti |
| Exceptions      10.4  | Rete non trovata                  |
| Exceptions      10.5  | Errore interno del server         |

##### Scenario 10.1

| Scenario 10.1  | Eliminazione di una rete                                                       |
|:--------------:|:-------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                             |
| Post condition | Rete non eliminata                                                             |
|     Step#      | Description                                                                    |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da eliminare |
|       2        | Il sistema ha eliminato la rete                                                |

##### Scenario 10.2

| Scenario 10.2  | Utente non autorizzato                                                      |
| :------------: | :-------------------------------------------------------------------------- |
|  Precondition  | -                                                                           |
| Post condition | Rete non eliminata                                                          |
|     Step#      | Description                                                                 |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                          |
|       3        | il sistema fornisce un messaggio d'errore all'utente                        |

##### Scenario 10.3

| Scenario 10.3  | Utente con permessi insufficienti                                   |
|:--------------:|:--------------------------------------------------------------------|
|  Precondition  | L'utente è loggato come Viewer                                      |
| Post condition | Rete non eliminata                                                  |
|     Step#      | Description                                                         |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere come Viewer |
|       2        | Il sistema fornisce un messaggio d'errore all'utente                |

##### Scenario 10.4

| Scenario 10.4  | Rete non trovata                                                                |
|:--------------:|:--------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                              |
| Post condition | Rete non eliminata                                                              |
|     Step#      | Description                                                                     |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da aggiornare |
|       2        | Il sistema non recupera la rete                                                 |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                            |

##### Scenario 10.5

| Scenario 10.5  | Errore interno del server                               |
|:--------------:|:--------------------------------------------------------|
|  Precondition  | L'utente è loggato                                      |
| Post condition | Rete non eliminata                                      |
|     Step#      | Description                                             |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere |
|       2        | Si verifica un errore interno del server                |
|       3        | Il sistema fornisce un messaggio d'errore all'utente    |

### Use case 11 - UC11 Recupero di tutti i gateway di una rete

|    Actors Involved    | Admin, Operator, Viewer                 |
|:---------------------:|:----------------------------------------|
|     Precondition      | L'utente è loggato                      |
|    Post condition     | -                                       |
| Nominal Scenario 11.1 | Recupero di tutti i gateway di una rete |
| Exceptions      11.2  | Utente non autorizzato                  |
| Exceptions      11.3  | Rete non trovata                        |
| Exceptions      11.4  | Errore interno del server               |

##### Scenario 11.1

| Scenario 11.1  | Recupero di tutti i gateway di una rete                                           |
|:--------------:|:----------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                |
| Post condition | Gateway di una rete recuperati                                                    |
|     Step#      | Description                                                                       |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da visualizzare |
|       2        | Il sistema recupera la rete                                                       |
|       3        | L'utente tramite interfaccia grafica visualizza i gateway                         |

##### Scenario 11.2

| Scenario 11.2  | Utente non autorizzato                                                      |
|:--------------:|:----------------------------------------------------------------------------|
|  Precondition  | -                                                                           |
| Post condition | Gateway di una rete non recuperati                                          |
|     Step#      | Description                                                                 |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                          |
|       3        | il sistema fornisce un messaggio d'errore all'utente                        |

##### Scenario 11.3

| Scenario 11.3  | Rete non trovata                                                                  |
|:--------------:|:----------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                |
| Post condition | Gateway di una rete non recuperati                                                |
|     Step#      | Description                                                                       |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da visualizzare |
|       2        | Il sistema non recupera la rete                                                   |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                              |

##### Scenario 11.4

| Scenario 11.4  | Errore interno del server                               |
|:--------------:|:--------------------------------------------------------|
|  Precondition  | L'utente è loggato                                      |
| Post condition | Gateway di una rete non recuperati                      |
|     Step#      | Description                                             |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere |
|       2        | Si verifica un errore interno del server                |
|       3        | Il sistema fornisce un messaggio d'errore all'utente    |

### Use case 12 - UC12 Creazione di un nuovo gateway per una rete

|    Actors Involved    | Admin, Operator                            |
| :-------------------: | :----------------------------------------- |
|     Precondition      | L'utente è loggato                         |
|    Post condition     | -                                          |
| Nominal Scenario 12.1 | Creazione di un nuovo gateway per una rete |
| Exceptions      12.2  | Dati inseriti non validi                   |
| Exceptions      12.3  | Utente non autorizzato                     |
| Exceptions      12.4  | Utente con permessi insufficienti          |
| Exceptions      12.5  | Rete non trovata                           |
| Exceptions      12.6  | MAC address del gateway già esistente      |
| Exceptions      12.7  | Errore interno del server                  |

##### Scenario 12.1

| Scenario 12.1  | Creazione di un nuovo gateway per una rete                                        |
|:--------------:|:----------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                |
| Post condition | Gateway per una rete creato                                                       |
|     Step#      | Description                                                                       |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da visualizzare |
|       2        | Il sistema recupera la rete                                                       |
|       3        | L'utente tramite interfaccia grafica, specifica i dati del gateway da creare      |
|       4        | Il sistema ha creato un nuovo gateway                                             |

##### Scenario 12.2

| Scenario 12.2  | Dati inseriti non validi                                                          |
|:--------------:|:----------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                |
| Post condition | Gateway per una rete non creato                                                   |
|     Step#      | Description                                                                       |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da visualizzare |
|       2        | Il sistema recupera la rete                                                       |
|       3        | L'utente tramite interfaccia grafica, specifica i dati del gateway da creare      |
|       4        | I dati inseriti non sono validi                                                   |
|       5        | Il sistema fornisce un messaggio d'errore all'utente                              |

##### Scenario 12.3

| Scenario 12.3  | Utente non autorizzato                                                      |
|:--------------:|:----------------------------------------------------------------------------|
|  Precondition  | -                                                                           |
| Post condition | Gateway per una rete non creato                                             |
|     Step#      | Description                                                                 |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                          |
|       3        | il sistema fornisce un messaggio d'errore all'utente                        |

##### Scenario 12.4

| Scenario 12.4  | Utente con permessi insufficienti                                   |
|:--------------:|:--------------------------------------------------------------------|
|  Precondition  | L'utente è loggato come Viewer                                      |
| Post condition | Gateway per una rete non creato                                     |
|     Step#      | Description                                                         |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere come Viewer |
|       2        | Il sistema fornisce un messaggio d'errore all'utente                |

##### Scenario 12.5

| Scenario 12.5  | Rete non trovata                                                                  |
|:--------------:|:----------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                |
| Post condition | Gateway per una rete non creato                                                   |
|     Step#      | Description                                                                       |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da visualizzare |
|       2        | Il sistema non recupera la rete                                                   |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                              |

##### Scenario 12.6

| Scenario 12.6  | MAC address del gateway già esistente                                             |
|:--------------:|:----------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                |
| Post condition | Gateway per una rete non creato                                                   |
|     Step#      | Description                                                                       |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da visualizzare |
|       2        | Il sistema recupera la rete                                                       |
|       3        | L'utente tramite interfaccia grafica, specifica i dati del gateway da creare      |
|       4        | Il mac address è già esistente                                                    |
|       5        | Il sistema fornisce un messaggio d'errore all'utente                              |

##### Scenario 12.7

| Scenario 12.7  | Errore interno del server                               |
| :------------: | :------------------------------------------------------ |
|  Precondition  | L'utente è loggato                                      |
| Post condition | Gateway per una rete non creato                         |
|     Step#      | Description                                             |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere |
|       2        | Si verifica un errore interno del server                |
|       3        | Il sistema fornisce un messaggio d'errore all'utente    |

### Use case 13 - UC13 Recupero di uno specifico gateway

|    Actors Involved    | Admin, Operator, Viewer   |
|:---------------------:|:--------------------------|
|     Precondition      | L'utente è loggato        |
|    Post condition     | -                         |
| Nominal Scenario 13.1 | Recupero di un gateway    |
| Exceptions      13.2  | Utente non autorizzato    |
| Exceptions      13.3  | Rete non trovata          |
| Exceptions      13.4  | Gateway non trovato       |
| Exceptions      13.5  | Errore interno del server |

##### Scenario 13.1

| Scenario 13.1  | Recupero di un gateway                                                             |
|:--------------:|:-----------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                 |
| Post condition | Gateway recuperato                                                                 |
|     Step#      | Description                                                                        |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da visualizzare  |
|       2        | Il sistema recupera la rete                                                        |
|       3        | L'utente tramite interfaccia grafica, specifica i dati del gateway da visualizzare |
|       4        | Il sistema ha recuperato il gateway                                                |

##### Scenario 13.2

| Scenario 13.2  | Utente non autorizzato                                                      |
|:--------------:|:----------------------------------------------------------------------------|
|  Precondition  | -                                                                           |
| Post condition | Gateway non recuperato                                                      |
|     Step#      | Description                                                                 |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                          |
|       3        | il sistema fornisce un messaggio d'errore all'utente                        |

##### Scenario 13.3

| Scenario 13.3  | Rete non trovata                                                                  |
|:--------------:|:----------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                |
| Post condition | Gateway non recuperato                                                            |
|     Step#      | Description                                                                       |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da visualizzare |
|       2        | Il sistema non recupera la rete                                                   |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                              |

##### Scenario 13.4

| Scenario 13.4  | Gateway non trovato                                                                |
|:--------------:|:-----------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                 |
| Post condition | Gateway non recuperato                                                             |
|     Step#      | Description                                                                        |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da visualizzare  |
|       2        | Il sistema recupera la rete                                                        |
|       3        | L'utente tramite interfaccia grafica, specifica i dati del gateway da visualizzare |
|       4        | Il sistema non recupera la rete                                                    |
|       5        | Il sistema fornisce all'utente un messaggio d'errore                               |

##### Scenario 13.5

| Scenario 13.5  | Errore interno del server                               |
|:--------------:|:--------------------------------------------------------|
|  Precondition  | L'utente è loggato                                      |
| Post condition | Gateway non recuperato                                  |
|     Step#      | Description                                             |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere |
|       2        | Si verifica un errore interno del server                |
|       3        | Il sistema fornisce un messaggio d'errore all'utente    |
|                |                                                         |

### Use case 14 - UC14 Aggiornamento di una gateway

|    Actors Involved    | Admin, Operator                       |
|:---------------------:|:--------------------------------------|
|     Precondition      | L'utente è loggato                    |
|    Post condition     | -                                     |
| Nominal Scenario 14.1 | Aggiornamento di un gateway           |
| Exceptions      14.2  | Dati inseriti non validi              |
| Exceptions      14.3  | Utente non autorizzato                |
| Exceptions      14.4  | Utente con permessi insufficienti     |
| Exceptions      14.5  | Rete non trovata                      |
| Exceptions      14.6  | Gateway non trovato                   |
| Exceptions      14.7  | Mac address del gateway già esistente |
| Exceptions      14.8  | Errore interno del server             |

##### Scenario 14.1

| Scenario 14.1  | Aggiornamento di un gateway                                                         |
|:--------------:|:------------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                  |
| Post condition | Gateway aggiornato                                                                  |
|     Step#      | Description                                                                         |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da aggiornare     |
|       2        | Il sistema recupera la rete                                                         |
|       3        | L'utente tramite interfaccia grafica, specifica i dati dell gateway da visualizzare |
|       4        | Il sistema ha recuperato il gateway                                                 |
|       5        | L'utente modifica i dati del gateway                                                |
|       6        | Il sistema ha aggiornato il gateway                                                 |

##### Scenario 14.2

| Scenario 14.2  | Dati inseriti non validi                                                           |
| :------------: | :--------------------------------------------------------------------------------- |
|  Precondition  | L'utente è loggato                                                                 |
| Post condition | Gateway non aggiornato                                                             |
|     Step#      | Description                                                                        |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da aggiornare    |
|       2        | Il sistema recupera la rete                                                        |
|       3        | L'utente tramite interfaccia grafica, specifica i dati del gateway da visualizzare |
|       4        | Il sistema ha recuperato il gateway                                                |
|       5        | L'utente modifica i dati del gateway                                               |
|       6        | I dati inseriti non sono validi                                                    |
|       7        | Il sistema restituisce all'utente un messaggio d'errore                            |

##### Scenario 14.3

| Scenario 14.3  | Utente non autorizzato                                                      |
|:--------------:|:----------------------------------------------------------------------------|
|  Precondition  | -                                                                           |
| Post condition | Gateway non aggiornato                                                      |
|     Step#      | Description                                                                 |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                          |
|       3        | il sistema fornisce un messaggio d'errore all'utente                        |
|                |                                                                             |

##### Scenario 14.4

| Scenario 14.4  | Utente con permessi insufficienti                                   |
|:--------------:|:--------------------------------------------------------------------|
|  Precondition  | L'utente è loggato come Viewer                                      |
| Post condition | Gateway non aggiornato                                              |
|     Step#      | Description                                                         |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere come Viewer |
|       2        | Il sistema fornisce un messaggio d'errore all'utente                |

##### Scenario 14.5

| Scenario 14.5  | Rete non trovata                                                                  |
|:--------------:|:----------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                |
| Post condition | Gateway non aggiornato                                                            |
|     Step#      | Description                                                                       |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da visualizzare |
|       2        | Il sistema non recupera la rete                                                   |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                              |

##### Scenario 14.6

| Scenario 14.6  | Gateway non trovato                                                                |
|:--------------:|:-----------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                 |
| Post condition | Gateway non aggiornato                                                             |
|     Step#      | Description                                                                        |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da visualizzare  |
|       2        | Il sistema recupera la rete                                                        |
|       3        | L'utente tramite interfaccia grafica, specifica i dati del gateway da visualizzare |
|       4        | Il sistema non recupera la rete                                                    |
|       5        | Il sistema fornisce all'utente un messaggio d'errore                               |

##### Scenario 14.7

| Scenario 14.7  | Mac address già esistente                                                           |
|:--------------:|:------------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                  |
| Post condition | Gateway non aggiornato                                                              |
|     Step#      | Description                                                                         |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da aggiornare     |
|       2        | Il sistema recupera la rete                                                         |
|       3        | L'utente tramite interfaccia grafica, specifica i dati dell gateway da visualizzare |
|       4        | Il sistema ha recuperato il gateway                                                 |
|       5        | L'utente modifica i dati del gateway                                                |
|       6        | Il mac address è già esistente                                                      |
|       7        | Il sistema fornisce all'utente un messaggio d'errore                                |

##### Scenario 14.8

| Scenario 14.8  | Errore interno del server                               |
|:--------------:|:--------------------------------------------------------|
|  Precondition  | L'utente è loggato                                      |
| Post condition | Gateway non recuperato                                  |
|     Step#      | Description                                             |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere |
|       2        | Si verifica un errore interno del server                |
|       3        | Il sistema fornisce un messaggio d'errore all'utente    |

### Use case 15 - UC15 Cancellazione di un gateway

|    Actors Involved    | Admin, Operator                   |
|:---------------------:|:----------------------------------|
|     Precondition      | L'utente è loggato                |
|    Post condition     | -                                 |
| Nominal Scenario 15.1 | Eliminazione di un gateway        |
| Exceptions      15.2  | Utente non autorizzato            |
| Exceptions      15.3  | Utente con permessi insufficienti |
| Exceptions      15.4  | Rete non trovata                  |
| Exceptions      15.5  | Gateway non trovata               |
| Exceptions      15.6  | Errore interno del server         |
|                       |                                   |

##### Scenario 15.1

| Scenario 15.1  | Eliminazione di un gateway                                                        |
|:--------------:|:----------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                |
| Post condition | Gateway eliminato                                                                 |
|     Step#      | Description                                                                       |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da visualizzare |
|       2        | Il sistema recupera la rete                                                       |
|       3        | L'utente tramite interfaccia grafica, specifica i dati del gateway da eliminare   |
|       4        | Il sistema ha eliminato il gateway                                                |

##### Scenario 15.2

| Scenario 15.2  | Utente non autorizzato                                                      |
|:--------------:|:----------------------------------------------------------------------------|
|  Precondition  | -                                                                           |
| Post condition | Gateway non eliminato                                                       |
|     Step#      | Description                                                                 |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                          |
|       3        | il sistema fornisce un messaggio d'errore all'utente                        |

##### Scenario 15.3

| Scenario 15.3  | Utente con permessi insufficienti                                   |
|:--------------:|:--------------------------------------------------------------------|
|  Precondition  | L'utente è loggato come Viewer                                      |
| Post condition | Gateway non eliminato                                               |
|     Step#      | Description                                                         |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere come Viewer |
|       2        | Il sistema fornisce un messaggio d'errore all'utente                |

##### Scenario 15.4

| Scenario 15.4  | Rete non trovata                                                                  |
|:--------------:|:----------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                |
| Post condition | Gateway non eliminato                                                             |
|     Step#      | Description                                                                       |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da visualizzare |
|       2        | Il sistema non recupera la rete                                                   |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                              |

##### Scenario 15.5

| Scenario 15.5  | Gateway non trovato                                                               |
|:--------------:|:----------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                |
| Post condition | Gateway non eliminato                                                             |
|     Step#      | Description                                                                       |
|       1        | L'utente tramite interfaccia grafica, specifica i dati della rete da visualizzare |
|       2        | Il sistema recupera la rete                                                       |
|       3        | L'utente tramite interfaccia grafica, specifica i dati del gateway da eliminare   |
|       4        | Il sistema non recupera la rete                                                   |
|       5        | Il sistema fornisce all'utente un messaggio d'errore                              |

##### Scenario 15.6

| Scenario 15.6  | Errore interno del server                               |
|:--------------:|:--------------------------------------------------------|
|  Precondition  | L'utente è loggato                                      |
| Post condition | Gateway non eliminato                                   |
|     Step#      | Description                                             |
|       1        | L'utente tramite interfaccia grafica, prova ad accedere |
|       2        | Si verifica un errore interno del server                |
|       3        | Il sistema fornisce un messaggio d'errore all'utente    |

### Use case 16 - UC16 Recupero di tutti i sensori di un gateway

|    Actors Involved    | Admin, Operator, Viewer          |
|:---------------------:|:---------------------------------|
|     Precondition      | L'utente è loggato               |
|    Post condition     | -                                |
| Nominal Scenario 16.1 | Sensori recuperati correttamente |
|    Exception 16.2     | Utente non autorizzato           |
|    Exception 16.3     | Rete/gateway non trovato         |
|    Exception 16.4     | Errore interno del server        |

##### Scenario 16.1

| Scenario 16.1  | Sensori recuperati correttamente                        |
|:--------------:|:--------------------------------------------------------|
|  Precondition  | L'utente è loggato                                      |
| Post condition | Vengono restituiti i sensori richiesti dall'utente      |
|     Step#      | Description                                             |
|       1        | L'utente tramite interfaccia grafica specifica una rete |
|       2        | Il sistema trova la rete                                |
|       3        | Il sistema trova il gateway nella rete                  |
|       4        | Il sistema fornisce i sensori all'utente                |

##### Scenario 16.2

| Scenario 16.2  | Utente non autorizzato                                                     |
|:--------------:|:---------------------------------------------------------------------------|
|  Precondition  | -                                                                          |
| Post condition | I sensori richiesti dall'utente non vengono restituiti                     |
|     Step#      | Description                                                                |
|       1        | L'utente tramite interfaccia grafica prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                         |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                       |

##### Scenario 16.3

| Scenario 16.3  | Rete/gateway non trovato                                         |
|:--------------:|:-----------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                               |
| Post condition | I sensori richiesti dall'utente non vengono restituiti           |
|     Step#      | Description                                                      |
|       1        | L'utente tramite interfaccia grafica specifica sensore e gateway |
|       2        | Il sistema non trova sensore/gateway                             |
|       3        | Il sistema fornisce un messaggio d'errore all'utente             |

##### Scenario 16.4

| Scenario 16.4  | Errore interno del server                              |
|:--------------:|:-------------------------------------------------------|
|  Precondition  | L'utente è loggato                                     |
| Post condition | I sensori richiesti dall'utente non vengono restituiti |
|     Step#      | Description                                            |
|       1        | L'utente tramite interfaccia grafica prova ad accedere |
|       2        | Si verifica un errore interno del server               |
|       3        | Il sistema fornisce un messaggio d'errore all'utente   |

### Use case 17 - UC17 Creazione di un nuovo sensore per un gateway

|    Actors Involved    | Admin, Operator                      |
| :-------------------: | :----------------------------------- |
|     Precondition      | L'utente è loggato                   |
|    Post condition     | -                                    |
| Nominal Scenario 17.1 | Sensore creato correttamente         |
|    Exception 17.2     | Dati inseriti non validi             |
|    Exception 17.3     | Utente non autorizzato               |
|    Exception 17.4     | Utente con permessi insufficienti    |
|    Exception 17.5     | Rete/gateway non trovato             |
|    Exception 17.6     | Indirizzo mac del sensore già in uso |
|    Exception 17.7     | Errore interno del server            |

##### Scenario 17.1

| Scenario 17.1  | Sensore creato correttamente                                                             |
|:--------------:|:-----------------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                       |
| Post condition | Viene creato il sensore                                                                  |
|     Step#      | Description                                                                              |
|       1        | L'utente tramite interfaccia grafica specifica una rete e i dati del sensore da inserire |
|       2        | Il sistema trova la rete                                                                 |
|       3        | Il sistema trova il gateway nella rete                                                   |
|       4        | Il sistema inserisce il sensore                                                          |

##### Scenario 17.2

| Scenario 17.2  | Dati inseriti non validi                                                                      |
|:--------------:|:----------------------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                            |
| Post condition | Non viene creato il sensore                                                                   |
|     Step#      | Description                                                                                   |
|       1        | L'utente tramite interfaccia grafica specifica rete, gateway e i dati del sensore da inserire |
|       2        | I dati inseriti non sono validi                                                               |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                                          |

##### Scenario 17.3

| Scenario 17.3  | Utente non autorizzato                                                     |
|:--------------:|:---------------------------------------------------------------------------|
|  Precondition  | -                                                                          |
| Post condition | Non viene creato il sensore                                                |
|     Step#      | Description                                                                |
|       1        | L'utente tramite interfaccia grafica prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                         |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                       |

##### Scenario 17.4

| Scenario 17.4  | Utente con permessi insufficienti                                  |
|:--------------:|:-------------------------------------------------------------------|
|  Precondition  | L'utente è loggato come Viewer                                     |
| Post condition | Non viene creato il sensore                                        |
|     Step#      | Description                                                        |
|       1        | L'utente tramite interfaccia grafica prova ad accedere come Viewer |
|       2        | Il sistema fornisce un messaggio d'errore all'utente               |

##### Scenario 17.5

| Scenario 17.5  | Rete/gateway non trovato                                         |
|:--------------:|:-----------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                               |
| Post condition | I sensori richiesti dall'utente non vengono restituiti           |
|     Step#      | Description                                                      |
|       1        | L'utente tramite interfaccia grafica specifica sensore e gateway |
|       2        | Il sistema non trova sensore/gateway                             |
|       3        | Il sistema fornisce un messaggio d'errore all'utente             |

##### Scenario 17.6

| Scenario 17.6  | Indirizzo mac del sensore già in uso                                                          |
|:--------------:|:----------------------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                            |
| Post condition | I sensori richiesti dall'utente non vengono restituiti                                        |
|     Step#      | Description                                                                                   |
|       1        | L'utente tramite interfaccia grafica specifica rete, gateway e i dati del sensore da inserire |
|       2        | Il sistema trova la rete                                                                      |
|       3        | Il sistema trova il gateway nella rete                                                        |
|       4        | Il sistema non inserisce il sensore perché il nuovo indirizzo mac è già in uso                |
|       5        | Il sistema fornisce un messaggio d'errore all'utente                                          |

##### Scenario 17.7

| Scenario 17.7  | Errore interno del server                              |
|:--------------:|:-------------------------------------------------------|
|  Precondition  | L'utente è loggato                                     |
| Post condition | I sensori richiesti dall'utente non vengono restituiti |
|     Step#      | Description                                            |
|       1        | L'utente tramite interfaccia grafica prova ad accedere |
|       2        | Si verifica un errore interno del server               |
|       3        | Il sistema fornisce un messaggio d'errore all'utente   |

### Use case 18 - UC18 Recupero uno specifico sensore

|    Actors Involved    | Admin, Operator, Viewer          |
|:---------------------:|:---------------------------------|
|     Precondition      | L'utente è loggato               |
|    Post condition     | -                                |
| Nominal Scenario 18.1 | Sensore recuperato correttamente |
|    Exception 18.2     | Utente non autorizzato           |
|    Exception 18.3     | Rete/gateway/sensore non trovato |
|    Exception 18.4     | Errore interno del server        |

##### Scenario 18.1

| Scenario 18.1  | Sensore recuperato correttamente                                       |
|:--------------:|:-----------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                     |
| Post condition | Viene restituito il sensori richiesto dall'utente                      |
|     Step#      | Description                                                            |
|       1        | L'utente tramite interfaccia grafica specifica rete, gateway e sensore |
|       2        | Il sistema trova la rete                                               |
|       3        | Il sistema trova il gateway nella rete                                 |
|       4        | Il sistema trova il sensore collegato al gateway                       |
|       5        | Il sistema fornisce il sensore all'utente                              |

##### Scenario 18.2

| Scenario 18.2  | Utente non autorizzato                                                     |
|:--------------:|:---------------------------------------------------------------------------|
|  Precondition  | -                                                                          |
| Post condition | Il sensore richiesto dall'utente non viene restituito                      |
|     Step#      | Description                                                                |
|       1        | L'utente tramite interfaccia grafica prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                         |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                       |

##### Scenario 18.3

| Scenario 18.3  | Rete/gateway/sensore non trovato                                       |
|:--------------:|:-----------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                     |
| Post condition | Il sensore richiesto dall'utente non viene restituito                  |
|     Step#      | Description                                                            |
|       1        | L'utente tramite interfaccia grafica specifica rete, gateway e sensore |
|       2        | Il sistema non trova rete/gateway/sensore                              |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                   |

##### Scenario 18.4

| Scenario 18.4  | Errore interno del server                              |
|:--------------:|:-------------------------------------------------------|
|  Precondition  | L'utente è loggato                                     |
| Post condition | Il sensore richiesto dall'utente non viene restituito  |
|     Step#      | Description                                            |
|       1        | L'utente tramite interfaccia grafica prova ad accedere |
|       2        | Si verifica un errore interno del server               |
|       3        | Il sistema fornisce un messaggio d'errore all'utente   |

### Use case 19 - UC19 Aggiornamento di un sensore

|    Actors Involved    | Admin, Operator                      |
|:---------------------:|:-------------------------------------|
|     Precondition      | L'utente è loggato                   |
|    Post condition     | -                                    |
| Nominal Scenario 19.1 | Sensore aggiornato correttamente     |
|    Exception 19.2     | Dati inseriti non validi             |
|    Exception 19.3     | Utente non autorizzato               |
|    Exception 19.4     | Utente con permessi insufficienti    |
|    Exception 19.5     | Rete/gateway/sensore non trovato     |
|    Exception 19.6     | Indirizzo mac del sensore già in uso |
|    Exception 19.7     | Errore interno del server            |

##### Scenario 19.1

| Scenario 19.1  | Sensore aggiornato correttamente                                                                         |
|:--------------:|:---------------------------------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                                       |
| Post condition | Viene aggiornato il sensore                                                                              |
|     Step#      | Description                                                                                              |
|       1        | L'utente tramite interfaccia grafica specifica rete, gateway, sensore e i dati del sensore da aggiornare |
|       2        | Il sistema trova la rete                                                                                 |
|       3        | Il sistema trova il gateway nella rete                                                                   |
|       4        | Il sistema trova il sensore collegato al gateway                                                         |
|       5        | Il sistema aggiorna il sensore                                                                           |

##### Scenario 19.2

| Scenario 19.2  | Dati inseriti non validi                                                                                 |
|:--------------:|:---------------------------------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                                       |
| Post condition | Non viene aggiornato il sensore                                                                          |
|     Step#      | Description                                                                                              |
|       1        | L'utente tramite interfaccia grafica specifica rete, gateway, sensore e i dati del sensore da aggiornare |
|       2        | I dati inseriti non sono validi                                                                          |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                                                     |

##### Scenario 19.3

| Scenario 19.3  | Utente non autorizzato                                                     |
|:--------------:|:---------------------------------------------------------------------------|
|  Precondition  | -                                                                          |
| Post condition | Non viene aggiornato il sensore                                            |
|     Step#      | Description                                                                |
|       1        | L'utente tramite interfaccia grafica prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                         |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                       |

##### Scenario 19.4

| Scenario 19.4  | Utente con permessi insufficienti                                  |
|:--------------:|:-------------------------------------------------------------------|
|  Precondition  | L'utente è loggato come Viewer                                     |
| Post condition | Non viene aggiornato il sensore                                    |
|     Step#      | Description                                                        |
|       1        | L'utente tramite interfaccia grafica prova ad accedere come Viewer |
|       2        | Il sistema fornisce un messaggio d'errore all'utente               |

##### Scenario 19.5

| Scenario 19.5  | Rete/gateway/sensore non trovato                                                                         |
|:--------------:|:---------------------------------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                                       |
| Post condition | Non viene aggiornato il sensore                                                                          |
|     Step#      | Description                                                                                              |
|       1        | L'utente tramite interfaccia grafica specifica rete, gateway, sensore e i dati del sensore da aggiornare |
|       2        | Il sistema non trova sensore/gateway/rete                                                                |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                                                     |

##### Scenario 19.6

| Scenario 19.6  | Indirizzo mac del sensore già in uso                                                                     |
|:--------------:|:---------------------------------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                                       |
| Post condition | Non viene aggiornato il sensore                                                                          |
|     Step#      | Description                                                                                              |
|       1        | L'utente tramite interfaccia grafica specifica rete, gateway, sensore e i dati del sensore da aggiornare |
|       2        | Il sistema trova la rete                                                                                 |
|       3        | Il sistema trova il gateway nella rete                                                                   |
|       4        | Il sistema trova il sensore collegato al gateway                                                         |
|       5        | Il sistema non aggiorna il sensore perché il nuovo indirizzo mac è già in uso                            |
|       6        | Il sistema fornisce un messaggio d'errore all'utente                                                     |

##### Scenario 19.7

| Scenario 19.7  | Errore interno del server                              |
|:--------------:|:-------------------------------------------------------|
|  Precondition  | L'utente è loggato                                     |
| Post condition | Non viene aggiornato il sensore                        |
|     Step#      | Description                                            |
|       1        | L'utente tramite interfaccia grafica prova ad accedere |
|       2        | Si verifica un errore interno del server               |
|       3        | Il sistema fornisce un messaggio d'errore all'utente   |

### Use case 20 - UC20 Cancellazione di un sensore

|    Actors Involved    | Admin, Operator                   |
|:---------------------:|:----------------------------------|
|     Precondition      | L'utente è loggato                |
|    Post condition     | -                                 |
| Nominal Scenario 20.1 | Sensore eliminato correttamente   |
|    Exception 20.2     | Utente non autorizzato            |
|    Exception 20.3     | Utente con permessi insufficienti |
|    Exception 20.4     | Rete/gateway/sensore non trovato  |
|    Exception 20.5     | Errore interno del server         |

##### Scenario 20.1

| Scenario 20.1  | Sensore eliminato correttamente                                                                         |
|:--------------:|:--------------------------------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                                      |
| Post condition | Viene eliminato il sensore                                                                              |
|     Step#      | Description                                                                                             |
|       1        | L'utente tramite interfaccia grafica specifica rete, gateway, sensore e i dati del sensore da eliminare |
|       2        | Il sistema trova la rete                                                                                |
|       3        | Il sistema trova il gateway nella rete                                                                  |
|       4        | Il sistema trova il sensore collegato al gateway                                                        |
|       5        | Il sistema elimina il sensore                                                                           |

##### Scenario 20.2

| Scenario 20.2  | Utente non autorizzato                                                     |
|:--------------:|:---------------------------------------------------------------------------|
|  Precondition  | -                                                                          |
| Post condition | Non viene elimnato il sensore                                              |
|     Step#      | Description                                                                |
|       1        | L'utente tramite interfaccia grafica prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                         |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                       |

##### Scenario 20.3

| Scenario 20.3  | Utente con permessi insufficienti                                  |
|:--------------:|:-------------------------------------------------------------------|
|  Precondition  | L'utente è loggato come Viewer                                     |
| Post condition | Non viene eliminato il sensore                                     |
|     Step#      | Description                                                        |
|       1        | L'utente tramite interfaccia grafica prova ad accedere come Viewer |
|       2        | Il sistema fornisce un messaggio d'errore all'utente               |

##### Scenario 20.4

| Scenario 20.4  | Rete/gateway/sensore non trovato                                                   |
|:--------------:|:-----------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                 |
| Post condition | Non viene eliminato il sensore                                                     |
|     Step#      | Description                                                                        |
|       1        | L'utente tramite interfaccia grafica specifica rete, gateway, sensore da eliminare |
|       2        | Il sistema non trova sensore/gateway/rete                                          |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                               |

##### Scenario 20.5

| Scenario 20.5  | Errore interno del server                              |
|:--------------:|:-------------------------------------------------------|
|  Precondition  | L'utente è loggato                                     |
| Post condition | Non viene eliminato il sensore                         |
|     Step#      | Description                                            |
|       1        | L'utente tramite interfaccia grafica prova ad accedere |
|       2        | Si verifica un errore interno del server               |
|       3        | Il sistema fornisce un messaggio d'errore all'utente   |

### Use case 21 - UC21 Recupero delle misure per un insieme di sensori di una specifica rete

|    Actors Involved    | Admin, Operator, Viewer         |
|:---------------------:|:--------------------------------|
|     Precondition      | L'utente è loggato              |
|    Post condition     | -                               |
| Nominal Scenario 21.1 | Misure recuperate correttamente |
|    Exception 21.2     | Utente non autorizzato          |
|    Exception 21.3     | Rete non trovata                |
|    Exception 21.4     | Errore interno del server       |

##### Scenario 21.1

| Scenario 21.1  | Misure recuperate correttamente                               |
|:--------------:|:--------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                            |
| Post condition | Vengono restituite le misure richieste dall'utente            |
|     Step#      | Description                                                   |
|       1        | L'utente tramite interfaccia grafica specifica rete e gateway |
|       2        | Il sistema trova la rete                                      |
|       3        | Il sistema fornisce le misure dei sensori all'utente          |

##### Scenario 21.2

| Scenario 21.2  | Utente non autorizzato                                                     |
|:--------------:|:---------------------------------------------------------------------------|
|  Precondition  | -                                                                          |
| Post condition | Le misure richieste dall'utente non vengono restituite                     |
|     Step#      | Description                                                                |
|       1        | L'utente tramite interfaccia grafica prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                         |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                       |

##### Scenario 21.3

| Scenario 21.3  | Rete non trovata                                        |
|:--------------:|:--------------------------------------------------------|
|  Precondition  | L'utente è loggato                                      |
| Post condition | Le misure richieste dall'utente non vengono restituite  |
|     Step#      | Description                                             |
|       1        | L'utente tramite interfaccia grafica specifica una rete |
|       2        | Il sistema non trova la rete                            |
|       3        | Il sistema fornisce un messaggio d'errore all'utente    |

##### Scenario 21.4

| Scenario 21.4  | Errore interno del server                              |
|:--------------:|:-------------------------------------------------------|
|  Precondition  | L'utente è loggato                                     |
| Post condition | Le misure richieste dall'utente non vengono restituite |
|     Step#      | Description                                            |
|       1        | L'utente tramite interfaccia grafica prova ad accedere |
|       2        | Si verifica un errore interno del server               |
|       3        | Il sistema fornisce un messaggio d'errore all'utente   |

### Use case 22 - UC22 Recupero delle statistiche per un insieme di sensori di una specifica rete

|    Actors Involved    | Admin, Operator, Viewer              |
|:---------------------:|:-------------------------------------|
|     Precondition      | L'utente è loggato                   |
|    Post condition     | -                                    |
| Nominal Scenario 22.1 | Statistiche recuperate correttamente |
|    Exception 22.2     | Utente non autorizzato               |
|    Exception 22.3     | Rete non trovata                     |
|    Exception 22.4     | Errore interno del server            |

##### Scenario 22.1

| Scenario 22.1  | Statistiche recuperate correttamente                      |
|:--------------:|:----------------------------------------------------------|
|  Precondition  | L'utente è loggato                                        |
| Post condition | Vengono restituite le statistiche richieste dall'utente   |
|     Step#      | Description                                               |
|       1        | L'utente tramite interfaccia grafica specifica una rete   |
|       2        | Il sistema trova la rete                                  |
|       3        | Il sistema calcola le statistiche sulle misure            |
|       4        | Il sistema fornisce le statistiche dei sensori all'utente |

##### Scenario 22.2

| Scenario 22.2  | Utente non autorizzato                                                     |
|:--------------:|:---------------------------------------------------------------------------|
|  Precondition  | -                                                                          |
| Post condition | Le statistiche richieste dall'utente non vengono restituite                |
|     Step#      | Description                                                                |
|       1        | L'utente tramite interfaccia grafica prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                         |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                       |

##### Scenario 22.3

| Scenario 22.3  | Rete non trovata                                            |
|:--------------:|:------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                          |
| Post condition | Le statistiche richieste dall'utente non vengono restituite |
|     Step#      | Description                                                 |
|       1        | L'utente tramite interfaccia grafica specifica una rete     |
|       2        | Il sistema non trova la rete                                |
|       3        | Il sistema fornisce un messaggio d'errore all'utente        |

##### Scenario 22.4

| Scenario 22.4  | Errore interno del server                                   |
|:--------------:|:------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                          |
| Post condition | Le statistiche richieste dall'utente non vengono restituite |
|     Step#      | Description                                                 |
|       1        | L'utente tramite interfaccia grafica prova ad accedere      |
|       2        | Si verifica un errore interno del server                    |
|       3        | Il sistema fornisce un messaggio d'errore all'utente        |

### Use case 23 - UC23 Recupero degli outlier per un insieme di sensori di una specifica rete

|    Actors Involved    | Admin, Operator, Viewer          |
|:---------------------:|:---------------------------------|
|     Precondition      | L'utente è loggato               |
|    Post condition     | -                                |
| Nominal Scenario 23.1 | Outlier recuperati correttamente |
|    Exception 23.2     | Utente non autorizzato           |
|    Exception 23.3     | Rete non trovata                 |
|    Exception 23.4     | Errore interno del server        |

##### Scenario 23.1

| Scenario 23.1  | Outlier recuperati correttamente                        |
|:--------------:|:--------------------------------------------------------|
|  Precondition  | L'utente è loggato                                      |
| Post condition | Vengono restituiti gli outlier richiesti dall'utente    |
|     Step#      | Description                                             |
|       1        | L'utente tramite interfaccia grafica specifica una rete |
|       2        | Il sistema trova la rete                                |
|       3        | Il sistema calcola le statistiche sulle misure          |
|       4        | Il sistema individua gli outlier                        |
|       5        | Il sistema fornisce gli outlier dei sensori all'utente  |

##### Scenario 23.2

| Scenario 23.2  | Utente non autorizzato                                                     |
|:--------------:|:---------------------------------------------------------------------------|
|  Precondition  | -                                                                          |
| Post condition | Gli outlier richiesti dall'utente non vengono restituiti                   |
|     Step#      | Description                                                                |
|       1        | L'utente tramite interfaccia grafica prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                         |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                       |

##### Scenario 23.3

| Scenario 23.3  | Rete non trovata                                         |
|:--------------:|:---------------------------------------------------------|
|  Precondition  | L'utente è loggato                                       |
| Post condition | Gli outlier richiesti dall'utente non vengono restituiti |
|     Step#      | Description                                              |
|       1        | L'utente tramite interfaccia grafica specifica una rete  |
|       2        | Il sistema non trova la rete                             |
|       3        | Il sistema fornisce un messaggio d'errore all'utente     |

##### Scenario 23.4

| Scenario 23.4  | Errore interno del server                                |
|:--------------:|:---------------------------------------------------------|
|  Precondition  | L'utente è loggato                                       |
| Post condition | Gli outlier richiesti dall'utente non vengono restituiti |
|     Step#      | Description                                              |
|       1        | L'utente tramite interfaccia grafica prova ad accedere   |
|       2        | Si verifica un errore interno del server                 |
|       3        | Il sistema fornisce un messaggio d'errore all'utente     |

### Use case 24 - UC24 Memorizzazione delle misure per un sensore

|    Actors Involved    | Admin, Operator                   |
|:---------------------:|:----------------------------------|
|     Precondition      | L'utente è loggato                |
|    Post condition     | -                                 |
| Nominal Scenario 24.1 | Misure create correttamente       |
|    Exception 24.2     | Dati inseriti non validi          |
|    Exception 24.3     | Utente non autorizzato            |
|    Exception 24.4     | Utente con permessi insufficienti |
|    Exception 24.5     | Rete/gateway/sensore non trovato  |
|    Exception 24.6     | Errore interno del server         |

##### Scenario 24.1

| Scenario 24.1  | Misure create correttamente                                                                |
|:--------------:|:-------------------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                         |
| Post condition | Vengono memorizzate le misure                                                              |
|     Step#      | Description                                                                                |
|       1        | L'utente tramite interfaccia grafica specifica rete, gateway, sensore e misure da inserire |
|       2        | Il sistema trova la rete                                                                   |
|       3        | Il sistema trova il gateway nella rete                                                     |
|       4        | Il sistema trova il sensore                                                                |
|       5        | Il sistema inserisce le misure del sensore                                                 |

##### Scenario 24.2

| Scenario 24.2  | Dati inseriti non validi                                                                   |
|:--------------:|:-------------------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                         |
| Post condition | Non vengono memorizzate le misure                                                          |
|     Step#      | Description                                                                                |
|       1        | L'utente tramite interfaccia grafica specifica rete, gateway, sensore e misure da inserire |
|       2        | Le misure da inserire non sono valide                                                      |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                                       |

##### Scenario 24.3

| Scenario 24.3  | Utente non autorizzato                                                     |
|:--------------:|:---------------------------------------------------------------------------|
|  Precondition  | -                                                                          |
| Post condition | Non vengono memorizzate le misure                                          |
|     Step#      | Description                                                                |
|       1        | L'utente tramite interfaccia grafica prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                         |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                       |

##### Scenario 24.4

| Scenario 24.4  | Utente con permessi insufficienti                                  |
|:--------------:|:-------------------------------------------------------------------|
|  Precondition  | L'utente è loggato come Viewer                                     |
| Post condition | Non vengono memorizzate le misure                                  |
|     Step#      | Description                                                        |
|       1        | L'utente tramite interfaccia grafica prova ad accedere come Viewer |
|       2        | Il sistema fornisce un messaggio d'errore all'utente               |

##### Scenario 24.5

| Scenario 24.5  | Rete/gateway/sensore non trovato                                                           |
|:--------------:|:-------------------------------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                                         |
| Post condition | Non vengono memorizzate le misure                                                          |
|     Step#      | Description                                                                                |
|       1        | L'utente tramite interfaccia grafica specifica rete, gateway, sensore e misure da inserire |
|       2        | Il sistema non trova sensore/gateway/rete                                                  |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                                       |

##### Scenario 24.6

| Scenario 24.6  | Errore interno del server                              |
|:--------------:|:-------------------------------------------------------|
|  Precondition  | L'utente è loggato                                     |
| Post condition | Non vengono memorizzate le misure                      |
|     Step#      | Description                                            |
|       1        | L'utente tramite interfaccia grafica prova ad accedere |
|       2        | Si verifica un errore interno del server               |
|       3        | Il sistema fornisce un messaggio d'errore all'utente   |

### Use case 25 - UC25 Recupero delle misure per uno specifico sensore

|    Actors Involved    | Admin, Operator, Viewer          |
|:---------------------:|:---------------------------------|
|     Precondition      | L'utente è loggato               |
|    Post condition     | -                                |
| Nominal Scenario 25.1 | Misure recuperate correttamente  |
|    Exception 25.2     | Utente non autorizzato           |
|    Exception 25.3     | Rete/gateway/sensore non trovato |
|    Exception 25.4     | Errore interno del server        |

##### Scenario 25.1

| Scenario 25.1  | Misure recuperate correttamente                                        |
|:--------------:|:-----------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                     |
| Post condition | Vengono restituite le misure richieste dall'utente                     |
|     Step#      | Description                                                            |
|       1        | L'utente tramite interfaccia grafica specifica rete, gateway e sensore |
|       2        | Il sistema trova la rete                                               |
|       3        | Il sistema trova il gateway nella rete                                 |
|       3        | Il sistema trova il sensore collegato al gateway                       |
|       3        | Il sistema fornisce le misure del sensore all'utente                   |

##### Scenario 25.2

| Scenario 25.2  | Utente non autorizzato                                                     |
|:--------------:|:---------------------------------------------------------------------------|
|  Precondition  | -                                                                          |
| Post condition | Le misure richieste dall'utente non vengono restituite                     |
|     Step#      | Description                                                                |
|       1        | L'utente tramite interfaccia grafica prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                         |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                       |

##### Scenario 25.3

| Scenario 25.3  | Rete/gateway/sensore non trovato                                       |
|:--------------:|:-----------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                     |
| Post condition | Le misure richieste dall'utente non vengono restituite                 |
|     Step#      | Description                                                            |
|       1        | L'utente tramite interfaccia grafica specifica rete, gateway e sensore |
|       2        | Il sistema non trova rete/gateway/sensore                              |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                   |

##### Scenario 25.4

| Scenario 25.4  | Errore interno del server                              |
|:--------------:|:-------------------------------------------------------|
|  Precondition  | L'utente è loggato                                     |
| Post condition | Le misure richieste dall'utente non vengono restituite |
|     Step#      | Description                                            |
|       1        | L'utente tramite interfaccia grafica prova ad accedere |
|       2        | Si verifica un errore interno del server               |
|       3        | Il sistema fornisce un messaggio d'errore all'utente   |

### Use case 26 - UC26 Recupero delle statistiche per uno specifico sensore

|    Actors Involved    | Admin, Operator, Viewer              |
|:---------------------:|:-------------------------------------|
|     Precondition      | L'utente è loggato                   |
|    Post condition     | -                                    |
| Nominal Scenario 26.1 | Statistiche recuperate correttamente |
|    Exception 26.2     | Utente non autorizzato               |
|    Exception 26.3     | Rete/gateway/sensore non trovato     |
|    Exception 26.4     | Errore interno del server            |

##### Scenario 26.1

| Scenario 26.1  | Statistiche recuperate correttamente                                   |
|:--------------:|:-----------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                     |
| Post condition | Vengono restituite le statistiche richieste dall'utente                |
|     Step#      | Description                                                            |
|       1        | L'utente tramite interfaccia grafica specifica rete, gateway e sensore |
|       2        | Il sistema trova la rete                                               |
|       3        | Il sistema trova il gateway nella rete                                 |
|       4        | Il sistema trova il sensore collegato al gateway                       |
|       5        | Il sistema calcola le statistiche sulle misure                         |
|       6        | Il sistema fornisce le statistiche del sensore all'utente              |

##### Scenario 26.2

| Scenario 26.2  | Utente non autorizzato                                                     |
|:--------------:|:---------------------------------------------------------------------------|
|  Precondition  | -                                                                          |
| Post condition | Le statistiche richieste dall'utente non vengono restituite                |
|     Step#      | Description                                                                |
|       1        | L'utente tramite interfaccia grafica prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                         |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                       |

##### Scenario 26.3

| Scenario 26.3  | Rete non trovata                                                       |
|:--------------:|:-----------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                     |
| Post condition | Le statistiche richieste dall'utente non vengono restituite            |
|     Step#      | Description                                                            |
|       1        | L'utente tramite interfaccia grafica specifica rete, gateway e sensore |
|       2        | Il sistema non trova rete/gateway/sensore                              |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                   |

##### Scenario 26.4

| Scenario 26.4  | Errore interno del server                                   |
|:--------------:|:------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                          |
| Post condition | Le statistiche richieste dall'utente non vengono restituite |
|     Step#      | Description                                                 |
|       1        | L'utente tramite interfaccia grafica prova ad accedere      |
|       2        | Si verifica un errore interno del server                    |
|       3        | Il sistema fornisce un messaggio d'errore all'utente        |

### Use case 27 - UC27 Recupero degli outlier per un insieme di sensori di una specifica rete

|    Actors Involved    | Admin, Operator, Viewer          |
|:---------------------:|:---------------------------------|
|     Precondition      | L'utente è loggato               |
|    Post condition     | -                                |
| Nominal Scenario 27.1 | Outlier recuperati correttamente |
|    Exception 27.2     | Utente non autorizzato           |
|    Exception 27.3     | Rete/gateway/sensore non trovato |
|    Exception 27.4     | Errore interno del server        |

##### Scenario 23.1

| Scenario 27.1  | Outlier recuperati correttamente                                       |
|:--------------:|:-----------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                     |
| Post condition | Vengono restituiti gli outlier richiesti dall'utente                   |
|     Step#      | Description                                                            |
|       1        | L'utente tramite interfaccia grafica specifica rete, gateway e sensore |
|       2        | Il sistema trova la rete                                               |
|       3        | Il sistema trova il gateway nella rete                                 |
|       4        | Il sistema trova il sensore collegato al gateway                       |
|       5        | Il sistema calcola le statistiche sulle misure                         |
|       6        | Il sistema individua gli outlier                                       |
|       7        | Il sistema fornisce gli outlier dei sensori all'utente                 |

##### Scenario 27.2

| Scenario 27.2  | Utente non autorizzato                                                     |
|:--------------:|:---------------------------------------------------------------------------|
|  Precondition  | -                                                                          |
| Post condition | Gli outlier richiesti dall'utente non vengono restituiti                   |
|     Step#      | Description                                                                |
|       1        | L'utente tramite interfaccia grafica prova ad accedere con un token errato |
|       2        | Il sistema non identifica il token                                         |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                       |

##### Scenario 27.3

| Scenario 27.3  | Rete non trovata                                                       |
|:--------------:|:-----------------------------------------------------------------------|
|  Precondition  | L'utente è loggato                                                     |
| Post condition | Gli outlier richiesti dall'utente non vengono restituiti               |
|     Step#      | Description                                                            |
|       1        | L'utente tramite interfaccia grafica specifica rete, gateway e sensore |
|       2        | Il sistema non trova rete/gateway/sensore                              |
|       3        | Il sistema fornisce un messaggio d'errore all'utente                   |

##### Scenario 27.4

| Scenario 27.4  | Errore interno del server                                |
|:--------------:|:---------------------------------------------------------|
|  Precondition  | L'utente è loggato                                       |
| Post condition | Gli outlier richiesti dall'utente non vengono restituiti |
|     Step#      | Description                                              |
|       1        | L'utente tramite interfaccia grafica prova ad accedere   |
|       2        | Si verifica un errore interno del server                 |
|       3        | Il sistema fornisce un messaggio d'errore all'utente     |

# Glossary

![alt text](Glossariov4.png)

# System Design

![alt text](system.png)

# Deployment Diagram

![alt text](deployment.png)
