# Test Report

<The goal of this document is to explain how the application was tested, detailing how the test cases were defined and
what they cover>

# Contents

- [Test Report](#test-report)
- [Contents](#contents)
- [Dependency graph](#dependency-graph)
- [Integration approach](#integration-approach)
- [Tests](#tests)
- [Coverage](#coverage)
    - [Coverage of FR](#coverage-of-fr)
    - [Coverage white box](#coverage-white-box)

# Dependency graph

![alt text](DependencyGraph.jpg)

# Integration approach

Strategia bottom up:

- step 1: Unit tests (*Repository.mock.test.ts, *Repository.db.test.ts)
- step 2: Integration tests (*Controller.integration.test.ts, *Routes.mock.integration.ts)
- step 3: End-to-end tests (*.e2e.test.ts)

# Tests

| Test case name                         | Object(s) tested | Test level  | Technique used | #tests  |
|:---------------------------------------|:-----------------|:------------|:---------------|:--------|
| UserRepository.mock.test               | Repository       | Unit        | White box      | 6       |
| UserRepository.db.test                 | Repository       | Unit        | White box      | 3       |
| NetworkRepository.mock.test            | Repository       | Unit        | White box      | 17      |
| NetworkRepository.db.test              | Repository       | Unit        | White box      | 9       |
| GatewayRepository.mock.test            | Repository       | Unit        | White box      | 21      |
| SensorRepository.mock.test             | Repository       | Unit        | White box      | 26      |
| MeasurementRepository.mock.test        | Repository       | Unit        | White box      | 21      |
| userController.integration.test        | Controller       | Integration | White box      | 5       |
| networkController.integration.test     | Controller       | Integration | White box      | 13      |
| gatewayController.integration.test     | Controller       | Integration | White box      | 7       |
| sensorController.integration.test      | Controller       | Integration | White box      | 14      |
| measurementController.integration.test | Controller       | Integration | White box      | 23      |
| userRoutes.integration.test            | Routes           | Integration | White box      | 20      |
| networkRoutes.integration.test         | Routes           | Integration | White box      | 21      |
| gatewayRoutes.integration.test         | Routes           | Integration | White box      | 19      |
| sensorRoutes.integration.test          | Routes           | Integration | White box      | 27      |
| measurementRoutes.integration.test     | Routes           | Integration | White box      | 42      |
| authentication.e2e.test                | Routes           | End-to-end  | Black box      | 6       |
| user.e2e.test                          | Routes           | End-to-end  | Black box      | 21      |
| network.e2e.test                       | Routes           | End-to-end  | Black box      | 29      |
| gateway.e2e.test                       | Routes           | End-to-end  | Black box      | 20      |
| sensor.e2e.test                        | Routes           | End-to-end  | Black box      | 21      |
| measurement.e2e.test                   | Routes           | End-to-end  | Black box      | 56      |
| **Total**                              |                  |             |                | **447** |

# Coverage

## Coverage of FR

| Functional Requirement or scenario | Description                                                      | Test(s)                 | #tests |
|:-----------------------------------|:-----------------------------------------------------------------|-------------------------|:-------|
| FR1                                | Authentication                                                   | authentication*.test.ts | 6      |
| FR2.1                              | Retrieve all users                                               | user*.test.ts           | 10     |
| FR2.2                              | Create a new user                                                | user*.test.ts           | 19     |
| FR2.3                              | Retrieve a specific user                                         | user*.test.ts           | 14     |
| FR2.4                              | Delete a user                                                    | user*.test.ts           | 12     |
| FR3.1                              | Retrieve all network                                             | network*.test.ts        | 14     |
| FR3.2                              | Create a new network                                             | network*.test.ts        | 20     |
| FR3.3                              | Retrieve a specific network                                      | network*.test.ts        | 16     |
| FR3.4                              | Update a network                                                 | network*.test.ts        | 24     |
| FR3.5                              | Delete a specific network                                        | network*.test.ts        | 15     |
| FR4.1                              | Retrieve all gateways of a network                               | gateway*.test.ts        | 10     |
| FR4.2                              | Create a new gateway for a network                               | gateway*.test.ts        | 18     |
| FR4.3                              | Retrieve a specific gateway                                      | gateway*.test.ts        | 11     |
| FR4.4                              | Update a gateway                                                 | gateway*.test.ts        | 18     |
| FR4.5                              | Delete a specific gateway                                        | gateway*.test.ts        | 10     |
| FR5.1                              | Retrieve all sensors of a gateway                                | sensor*.test.ts         | 13     |
| FR5.2                              | Create a new sensor for a gateway                                | sensor*.test.ts         | 26     |
| FR5.3                              | Retrieve a specific sensor                                       | sensor*.test.ts         | 11     |  
| FR5.4                              | Update a sensor                                                  | sensor*.test.ts         | 25     |  
| FR5.5                              | Delete a specific sensor                                         | sensor*.test.ts         | 13     |
| FR6.1                              | Retrieve measurements for a set of sensors of a specific network | measurement*.test.ts    | 26     |
| FR6.2                              | Retrieve statistics for a set of sensors of a specific network   | measurement*.test.ts    | 16     |
| FR6.3                              | Retrieve outliers for a set of sensors of a specific network     | measurement*.test.ts    | 16     |
| FR6.4                              | Store measurements for a specific sensor                         | measurement*.test.ts    | 23     |
| FR6.5                              | Retrieve measurements for a specific sensor                      | measurement*.test.ts    | 25     |
| FR6.6                              | Retrieve statistics for a specific sensor                        | measurement*.test.ts    | 18     |
| FR6.7                              | Retrieve outliers for a specific sensor                          | measurement*.test.ts    | 18     |

## Coverage white box

![alt text](Coverage.png)
