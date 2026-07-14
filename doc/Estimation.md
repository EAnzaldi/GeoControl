# Project Estimation

Date: 19/04

Version: 1.8

# Estimation approach

Consider the GeoControl project as described in the swagger, assume that you are going to develop the project
INDEPENDENT of the deadlines of the course, and from scratch

# Estimate by size

###

|                                                                                                         | Estimate    |
| ------------------------------------------------------------------------------------------------------- | ----------- |
| NC = Estimated number of classes to be developed                                                        | 12          |
| A = Estimated average size per class, in LOC                                                            | 250 LOC     |
| S = Estimated size of project, in LOC (= NC \* A)                                                       | 3000 LOC    |
| E = Estimated effort, in person hours (here use productivity 10 LOC per person hour)                    | 300 ph      |
| C = Estimated cost, in euro (here use 1 person hour cost = 30 euro)                                     | 9000 €      |
| Estimated calendar time, in calendar weeks (Assume team of 4 people, 8 hours per day, 5 days per week ) | 2 settimane |

# Estimate by product decomposition

###

| component name       | Estimated effort (person hours) |
| -------------------- | ------------------------------- |
| requirement document | 66 ph                           |
| design document      | 30 ph                           |
| code                 | 220 ph                          |
| unit tests           | 15 ph                           |
| api tests            | 30 ph                           |
| management documents | 15 ph                           |

# Estimate by activity decomposition

###

## Requirements document

| Activity name            | Estimated effort (person hours) |
| ------------------------ | ------------------------------- |
| Business model           | 6 ph                            |
| Stakeholders             | 4 ph                            |
| Context diagram          | 4 ph                            |
| Interfacce               | 4 ph                            |
| Storie e persone         | 10 ph                           |
| Requisiti funzionali     | 12 ph                           |
| Requisiti non funzionali | 4 ph                            |
| Diagramma dei casi d'uso | 4 ph                            |
| Casi d'uso e scenari     | 20 ph                           |
| Glossario                | 4 ph                            |
| System design            | 1.5 ph                          |
| Deployment diagram       | 1.5 ph                          |

## Design document

| Activity name   | Estimated effort (person hours) |
| --------------- | ------------------------------- |
| Design document | 30 ph                           |

## Backend development

| Activity name                       | Estimated effort (person hours) |
| ----------------------------------- | ------------------------------- |
| Implementazione login               | 30 ph                           |
| Implementazione categorie utenti    | 30 ph                           |
| Implementazione gestione topologia  | 30 ph                           |
| Implementazione gestione misure     | 30 ph                           |
| Implementazione calcolo statistiche | 20 ph                           |
| Bug fixing finale                   | 15 ph                           |
| Containerizzazione                  | 25 ph                           |

Nota:
* la configurazione del database non viene svolta dal team, consideriamo solo l'implementazione
* il frontend non viene implementanto dal team, una stima ragionevole potrebbe essere di almeno 100 ph.

## Unit Testing

| Activity name         | Estimated effort (person hours) |
| --------------------- | ------------------------------- |
| Backend unit testing  | 25 ph                           |

## API Testing

| Activity name       | Estimated effort (person hours) |
| ------------------- | ------------------------------- |
| Backend API testing | 25 ph                           |
| Backend E2E testing | 15 ph                           |

## Management documents

| Activity name        | Estimated effort (person hours) |
| -------------------- | ------------------------------- |
| Documento Estimation | 15 ph                           |

###

![alt text](Gantt1.png)

![alt text](Gantt2.png)

![alt text](Gantt3.png)

![alt text](Gantt4.png)

## Milestones

M1: Consegna Requirements, Dipendenza con Task da 1.1 a 1.13. \
M2: Consegna  codice sorgente, Dipendenza con Task da 2.1 a 2.11.\
M3: Consegna  codice sorgente finale, Dipendenza con Task 3.1.\
M4: Consegna  codice sorgente finale in Docker, Dipendenza con Task 4.1. 

## Deliverables

| Deliverable ID | Nome Deliverable                             |
|----------------|----------------------------------------------|
| D1.0           | Schedule organizzativa per gestione autonoma      |
| D1.1           | Business Model                                    |
| D1.2           | Stakeholders                                      |
| D1.3           | Context diagram                                   |
| D1.4           | Interfacce                                        |
| D1.5           | Storie e Personas                                 |
| D1.6           | Requisiti funzionali                              |
| D1.7           | Requisiti non funzionali                          |
| D1.8           | Diagramma casi d'uso                              |
| D1.9           | Casi d'uso e scenari                              |
| D1.10          | Glossario                                         |
| D1.11          | System design                                     |
| D1.12          | Deployment design                                 |
| D1.13          | Estimation                                        |
| D1.14          | Consegna documentazione                           |
|                |                                                   |
| D2.0           | Schedule organizzativa per gestione dei compiti   |
| D2.1           | Implementazione login                             |
| D2.2           | Risultato dei test di login                       |
| D2.3           | Implementazione categorie utenti                  |
| D2.4           | Risultato dei test di categorie e utenti          |
| D2.5           | Implementazione gestione topologia                |
| D2.6           | Risultato dei test di gestione topologia          |
| D2.7           | Implementazione gestione misure                   |
| D2.8           | Risultato dei test di gestione misure             |
| D2.9           | Implementazione calcolo statistiche               |
| D2.10          | Risultati dei test di calcolo statistiche         |
| D2.11          | Risultati dei test E2E                            |
| D2.12          | Consegna codice sorgente                          |
|                |                                                   |
| D3.0           | Schedule organizzativa per gestione autonoma      |
| D3.1           | Codice sorgente finale                            |
| D3.2           | Consegna del codice sorgente finale               |
|                |                                                   |
| D4.0           | Schedule organizzativa per gestione dei compiti   |
|D4.1            | Codice containerizzato                            |
|D4.2            | Consegna progetto Dockerizzato                    |


# Summary

Report here the results of the three estimation approaches. The estimates may differ. Discuss here the possible reasons
for the difference

|                                    | Estimated effort | Estimated duration    |
| ---------------------------------- | ---------------- | --------------------- |
| estimate by size                   | 300 ph           | 2 settimane* (10 gg)  |
| estimate by product decomposition  | 376 ph           | ~2 settimane* (12 gg) |
| estimate by activity decomposition | 365 ph           | ~2 settimane* (11 gg) |

* Assumendo: team di 4 persone, 8 ore al giorno, 5 giorni a settimana

La differenza tra le ph nella tabella è dovuta dal fatto che nella parte relativa alle stime "by size" consideriamo solo il codice e le classi (tralasciando documentazione, estimation, ...), in "by product decomposition" consideriamo tutto ciò relativo al prodotto (requirement document, design document, codice, unit test, API test e management document), in "by activity decomposition" invece consideriamo le attività che, prese singolarmente, sono quelle necessarie allo sviluppo del prodotto.

Per questo motivo è risultata una leggera differenza tra "estimate by size" e "estimate by product decomposition", perché anche se nel primo caso le ore impiegate per il codice sono maggiori, nell'effettivo sono necessarie maggiori ph dovute al fatto che il team dovrà sviluppare anche la parte di documentazione, testing, etc. 
Ciò spiega perche anche se nel secondo caso le ore dovute prettamente al codice sono leggermente inferiori al terzo caso, complessivamente, le ph totali sono superiori.