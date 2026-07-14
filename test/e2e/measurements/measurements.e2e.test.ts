import { generateToken } from "@services/authService";
import { afterAllE2e, beforeAllE2e, TEST_USERS } from "@test/e2e/lifecycle";
import { app } from "@app";
import request from "supertest";

const sensorMacs = ["11:11:22:22:00", "22:22:33:33:00", "33:33:44:44:00"];
const startDate = "2022-01-01T00:00:00Z";
const endDate = "2024-12-31T23:59:59Z";
const expectedMeasurements = [
    {createdAt: new Date("2023-10-01T10:00:00Z"), value: 25.0},
    {createdAt: new Date("2023-10-01T11:00:00Z"), value: 26.0},
    {createdAt: new Date("2023-11-01T10:30:00Z"), value: 24.5},
    {createdAt: new Date("2023-11-01T11:30:00Z"), value: 25.0},
    {createdAt: new Date("2023-12-01T10:15:00Z"), value: 23.5},
    {createdAt: new Date("2023-12-01T11:15:00Z"), value: 27.0},
    {createdAt: new Date("2023-12-01T12:15:00Z"), value: 100.0}
];
const expectedStats = [{mean: 35.86, variance: 686.77, upperThreshold: 88.27, lowerThreshold: -16.56}];
const expectedOutliers = [{createdAt: new Date("2023-12-01T12:15:00Z"), value: 100.0}];
const newMeasurements = [{"createdAt": "2025-02-18T17:00:00+01:00", "value": 23.2},
                        {"createdAt": "2025-02-18T18:00:00+01:00", "value": 24.5}];

describe("GET /networks/{networkCode}/measurements (e2e)", () => {
    let tokenAdmin: string;
    let tokenOperator: string;
    let tokenViewer: string;

    beforeAll(async () => {
        await beforeAllE2e();
            tokenAdmin = generateToken(TEST_USERS.admin);
            tokenOperator = generateToken(TEST_USERS.operator);
            tokenViewer = generateToken(TEST_USERS.viewer);
        });
    
    afterAll(async () => {
        await afterAllE2e();
    });

    it("gets measurements for network (admin)", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/measurements")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({sensorMacs, startDate, endDate});

        expect(res.status).toBe(200);
        expect(res.body.length).toBe(sensorMacs.length);

        const actualSensorMacs = res.body.map((s: any) => s.sensorMacAddress);
        expect(actualSensorMacs.sort()).toEqual(sensorMacs.sort());
        
        const actualMeasurements = res.body.flatMap((s: any) =>
            Array.isArray(s.measurements)
                ? s.measurements.map((m: any) => ({
                    createdAt: new Date(m.createdAt),
                    value: m.value
                }))
                : []
        );

        expect(actualMeasurements).toEqual(expect.arrayContaining(expectedMeasurements));
        expect(actualMeasurements.length).toBe(expectedMeasurements.length);
    });

    it("gets measurements for network (operator)", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/measurements")
            .set("Authorization", `Bearer ${tokenOperator}`)
            .query({sensorMacs, startDate, endDate});

        expect(res.status).toBe(200);
        expect(res.body.length).toBe(sensorMacs.length);

        const actualSensorMacs = res.body.map((s: any) => s.sensorMacAddress);
        expect(actualSensorMacs.sort()).toEqual(sensorMacs.sort());
        
        const actualMeasurements = res.body.flatMap((s: any) =>
            Array.isArray(s.measurements)
                ? s.measurements.map((m: any) => ({
                    createdAt: new Date(m.createdAt),
                    value: m.value
                }))
                : []
        );

        expect(actualMeasurements).toEqual(expect.arrayContaining(expectedMeasurements));
        expect(actualMeasurements.length).toBe(expectedMeasurements.length);
    });

    it("gets measurements for network (viewer)", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/measurements")
            .set("Authorization", `Bearer ${tokenViewer}`)
            .query({sensorMacs, startDate, endDate});

        expect(res.status).toBe(200);
        expect(res.body.length).toBe(sensorMacs.length);

        const actualSensorMacs = res.body.map((s: any) => s.sensorMacAddress);
        expect(actualSensorMacs.sort()).toEqual(sensorMacs.sort());
        
        const actualMeasurements = res.body.flatMap((s: any) =>
            Array.isArray(s.measurements)
                ? s.measurements.map((m: any) => ({
                    createdAt: new Date(m.createdAt),
                    value: m.value
                }))
                : []
        );

        expect(actualMeasurements).toEqual(expect.arrayContaining(expectedMeasurements));
        expect(actualMeasurements.length).toBe(expectedMeasurements.length);
    });

    it("gets measurements for network - invalid dates", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/measurements")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({sensorMacs, startDate: "invalid-date", endDate: "invalid-date"});

        expect(res.status).toBe(400);
    });

    it("gets measurements for network - invalid token", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/measurements")
            .query({sensorMacs, startDate, endDate});

        expect(res.status).toBe(401);
    });

    it("gets measurements for network - network not found", async () => {
        const res = await request(app)
            .get("/api/v1/networks/INVALID/measurements")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({sensorMacs, startDate, endDate});

        expect(res.status).toBe(404);
    });

    it("gets measurements for network - no measurements found", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET002/measurements")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);
        expect(res.body.length).toBe(0);
    });

});

describe("GET /networks/{networkCode}/stats (e2e)", () => {
    let tokenAdmin: string;
    let tokenOperator: string;
    let tokenViewer: string;

    beforeAll(async () => {
        await beforeAllE2e();
            tokenAdmin = generateToken(TEST_USERS.admin);
            tokenOperator = generateToken(TEST_USERS.operator);
            tokenViewer = generateToken(TEST_USERS.viewer);
        });
    
    afterAll(async () => {
        await afterAllE2e();
    });

    it("gets stats for network (admin)", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/stats")
                .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);
        expect(res.body.length).toBe(sensorMacs.length);

        const actualSensorMacs = res.body.map((s: any) => s.sensorMacAddress);
        expect(actualSensorMacs.sort()).toEqual(sensorMacs.sort());
        
        const mapStats = res.body.map((m: any) => ({
            mean: m.stats?.mean,
            variance: m.stats?.variance,
            upperThreshold: m.stats?.upperThreshold,
            lowerThreshold: m.stats?.lowerThreshold
        }));

        const actualStats = mapStats.find(s =>
            s.mean !== undefined &&
            s.variance !== undefined &&
            s.upperThreshold !== undefined &&
            s.lowerThreshold !== undefined
        );

        expect(actualStats.mean).toBeCloseTo(expectedStats[0].mean, 2);
        expect(actualStats.variance).toBeCloseTo(expectedStats[0].variance, 2);
        expect(actualStats.upperThreshold).toBeCloseTo(expectedStats[0].upperThreshold, 2);
        expect(actualStats.lowerThreshold).toBeCloseTo(expectedStats[0].lowerThreshold, 2);
    });

    it("gets stats for network (operator)", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/stats")
                .set("Authorization", `Bearer ${tokenOperator}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);
        expect(res.body.length).toBe(sensorMacs.length);

        const actualSensorMacs = res.body.map((s: any) => s.sensorMacAddress);
        expect(actualSensorMacs.sort()).toEqual(sensorMacs.sort());
        
        const mapStats = res.body.map((m: any) => ({
            mean: m.stats?.mean,
            variance: m.stats?.variance,
            upperThreshold: m.stats?.upperThreshold,
            lowerThreshold: m.stats?.lowerThreshold
        }));

        const actualStats = mapStats.find(s =>
            s.mean !== undefined &&
            s.variance !== undefined &&
            s.upperThreshold !== undefined &&
            s.lowerThreshold !== undefined
        );

        expect(actualStats.mean).toBeCloseTo(expectedStats[0].mean, 2);
        expect(actualStats.variance).toBeCloseTo(expectedStats[0].variance, 2);
        expect(actualStats.upperThreshold).toBeCloseTo(expectedStats[0].upperThreshold, 2);
        expect(actualStats.lowerThreshold).toBeCloseTo(expectedStats[0].lowerThreshold, 2);
    });

    it("gets stats for network (viewer)", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/stats")
                .set("Authorization", `Bearer ${tokenViewer}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);
        expect(res.body.length).toBe(sensorMacs.length);

        const actualSensorMacs = res.body.map((s: any) => s.sensorMacAddress);
        expect(actualSensorMacs.sort()).toEqual(sensorMacs.sort());
        
        const mapStats = res.body.map((m: any) => ({
            mean: m.stats?.mean,
            variance: m.stats?.variance,
            upperThreshold: m.stats?.upperThreshold,
            lowerThreshold: m.stats?.lowerThreshold
        }));

        const actualStats = mapStats.find(s =>
            s.mean !== undefined &&
            s.variance !== undefined &&
            s.upperThreshold !== undefined &&
            s.lowerThreshold !== undefined
        );

        expect(actualStats.mean).toBeCloseTo(expectedStats[0].mean, 2);
        expect(actualStats.variance).toBeCloseTo(expectedStats[0].variance, 2);
        expect(actualStats.upperThreshold).toBeCloseTo(expectedStats[0].upperThreshold, 2);
        expect(actualStats.lowerThreshold).toBeCloseTo(expectedStats[0].lowerThreshold, 2);
    });

    it("gets stats for network - invalid dates", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/stats")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate: "invalid-date", endDate: "invalid-date"});

        expect(res.status).toBe(400);
    });

    it("gets stats for network - invalid token", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/stats")
            .query({startDate, endDate});

        expect(res.status).toBe(401);
    });

    it("gets stats for network - network not found", async () => {
        const res = await request(app)
            .get("/api/v1/networks/INVALID/stats")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(404);
    });

    it("gets stats for network - no stats found", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET002/stats")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);
        expect(res.body.length).toBe(0);
    });

});

describe("GET /networks/{networkCode}/outliers (e2e)", () => {
    let tokenAdmin: string;
    let tokenOperator: string;
    let tokenViewer: string;

    beforeAll(async () => {
        await beforeAllE2e();
            tokenAdmin = generateToken(TEST_USERS.admin);
            tokenOperator = generateToken(TEST_USERS.operator);
            tokenViewer = generateToken(TEST_USERS.viewer);
        });
    
    afterAll(async () => {
        await afterAllE2e();
    });

    it("gets outliers for network (admin)", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/outliers")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);
        expect(res.body.length).toBe(sensorMacs.length);

        const actualSensorMacs = res.body.map((s: any) => s.sensorMacAddress);
        expect(actualSensorMacs.sort()).toEqual(sensorMacs.sort());
        
        const actualMeasurements = res.body.flatMap((s: any) =>
            Array.isArray(s.measurements)
                ? s.measurements.map((m: any) => ({
                    createdAt: new Date(m.createdAt),
                    value: m.value
                }))
                : []
        );

        expect(actualMeasurements).toEqual(expect.arrayContaining(expectedOutliers));
        expect(actualMeasurements.length).toBe(expectedOutliers.length);
    });

    it("gets outliers for network (operator)", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/outliers")
            .set("Authorization", `Bearer ${tokenOperator}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);
        expect(res.body.length).toBe(sensorMacs.length);

        const actualSensorMacs = res.body.map((s: any) => s.sensorMacAddress);
        expect(actualSensorMacs.sort()).toEqual(sensorMacs.sort());
        
        const actualMeasurements = res.body.flatMap((s: any) =>
            Array.isArray(s.measurements)
                ? s.measurements.map((m: any) => ({
                    createdAt: new Date(m.createdAt),
                    value: m.value
                }))
                : []
        );

        expect(actualMeasurements).toEqual(expect.arrayContaining(expectedOutliers));
        expect(actualMeasurements.length).toBe(expectedOutliers.length);
    });

    it("gets outliers for network (viewer)", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/outliers")
            .set("Authorization", `Bearer ${tokenViewer}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);
        expect(res.body.length).toBe(sensorMacs.length);

        const actualSensorMacs = res.body.map((s: any) => s.sensorMacAddress);
        expect(actualSensorMacs.sort()).toEqual(sensorMacs.sort());
        
        const actualMeasurements = res.body.flatMap((s: any) =>
            Array.isArray(s.measurements)
                ? s.measurements.map((m: any) => ({
                    createdAt: new Date(m.createdAt),
                    value: m.value
                }))
                : []
        );

        expect(actualMeasurements).toEqual(expect.arrayContaining(expectedOutliers));
        expect(actualMeasurements.length).toBe(expectedOutliers.length);
    });

    it("gets outliers for network - invalid dates", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/outliers")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate: "invalid-date", endDate: "invalid-date"});

        expect(res.status).toBe(400);
    });

    it("gets outliers for network - invalid token", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/outliers")
            .query({startDate, endDate});

        expect(res.status).toBe(401);
    });

    it("gets outliers for network - network not found", async () => {
        const res = await request(app)
            .get("/api/v1/networks/INVALID/outliers")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(404);
    });

    it("gets outliers for network - no outliers found", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET002/outliers")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);
        expect(res.body.length).toBe(0);
    });

});

describe("POST /networks/{networkCode}/gateways/{gatewayMac}/sensors/{sensorMac}/measurements (e2e)", () => {
    let tokenAdmin: string;
    let tokenOperator: string;
    let tokenViewer: string;

    beforeAll(async () => {
        await beforeAllE2e();
            tokenAdmin = generateToken(TEST_USERS.admin);
            tokenOperator = generateToken(TEST_USERS.operator);
            tokenViewer = generateToken(TEST_USERS.viewer);
        });
    
    afterAll(async () => {
        await afterAllE2e();
    });

    it("stores measurements for sensor (admin)", async () => {
        const res = await request(app)
            .post("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00/measurements")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send(newMeasurements);

        expect(res.status).toBe(201);
    });

    it("stores measurements for sensor (operator)", async () => {
        const res = await request(app)
            .post("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00/measurements")
            .set("Authorization", `Bearer ${tokenOperator}`)
            .send(newMeasurements);

        expect(res.status).toBe(201);
    });

    it("stores measurements for sensor (viewer) - insufficent rights", async () => {
        const res = await request(app)
            .post("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00/measurements")
            .set("Authorization", `Bearer ${tokenViewer}`)
            .send(newMeasurements);

        expect(res.status).toBe(403);
    });

    it("stores measurements for sensor - invalid dates", async () => {
        const res = await request(app)
            .post("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00/measurements")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send([{createdAt: "invalid-date", value: 23.2}]);

        expect(res.status).toBe(400);
    });

    it("stores measurements for sensor - invalid token", async () => {
        const res = await request(app)
            .post("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00/measurements")
            .send(newMeasurements);

        expect(res.status).toBe(401);
    });

    it("stores measurements for sensor - network not found", async () => {
        const res = await request(app)
            .post("/api/v1/networks/INVALID/gateways/00:11:22:33:44/sensors/11:11:22:22:00/measurements")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send(newMeasurements);

        expect(res.status).toBe(404);
    });

    it("stores measurements for sensor - gateway not found", async () => {
        const res = await request(app)
            .post("/api/v1/networks/NET001/gateways/INVALID/sensors/11:11:22:22:00/measurements")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send(newMeasurements);

        expect(res.status).toBe(404);
    });

    it("stores measurements for sensor - sensor not found", async () => {
        const res = await request(app)
            .post("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/INVALID/measurements")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send(newMeasurements);

        expect(res.status).toBe(404);
    });

});

describe("GET /networks/{networkCode}/gateways/{gatewayMac}/sensors/{sensorMac}/measurements (e2e)", () => {
    let tokenAdmin: string;
    let tokenOperator: string;
    let tokenViewer: string;

    beforeAll(async () => {
        await beforeAllE2e();
            tokenAdmin = generateToken(TEST_USERS.admin);
            tokenOperator = generateToken(TEST_USERS.operator);
            tokenViewer = generateToken(TEST_USERS.viewer);
        });
    
    afterAll(async () => {
        await afterAllE2e();
    });

    it("gets measurements for sensor (admin)", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00/measurements")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);
    
        expect(res.body.sensorMacAddress).toBe("11:11:22:22:00");
        expect(res.body.measurements.length).toBe(expectedMeasurements.length);

        const actualMeasurements = res.body.measurements.map((m: any) => ({
            createdAt: new Date(m.createdAt),
            value: m.value
        }));

        expect(actualMeasurements).toEqual(expect.arrayContaining(expectedMeasurements));
        expect(actualMeasurements.length).toBe(expectedMeasurements.length);

        expect(res.body.stats).toBeDefined();
        expect(res.body.stats.mean).toBeCloseTo(expectedStats[0].mean, 2);
        expect(res.body.stats.variance).toBeCloseTo(expectedStats[0].variance, 2);
        expect(res.body.stats.upperThreshold).toBeCloseTo(expectedStats[0].upperThreshold, 2);
        expect(res.body.stats.lowerThreshold).toBeCloseTo(expectedStats[0].lowerThreshold, 2);
    });

    it("gets measurements for sensor (operator)", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00/measurements")
            .set("Authorization", `Bearer ${tokenOperator}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);
        
        expect(res.body.sensorMacAddress).toBe("11:11:22:22:00");
        expect(res.body.measurements.length).toBe(expectedMeasurements.length);

        const actualMeasurements = res.body.measurements.map((m: any) => ({
            createdAt: new Date(m.createdAt),
            value: m.value
        }));

        expect(actualMeasurements).toEqual(expect.arrayContaining(expectedMeasurements));
        expect(actualMeasurements.length).toBe(expectedMeasurements.length);

        expect(res.body.stats).toBeDefined();
        expect(res.body.stats.mean).toBeCloseTo(expectedStats[0].mean, 2);
        expect(res.body.stats.variance).toBeCloseTo(expectedStats[0].variance, 2);
        expect(res.body.stats.upperThreshold).toBeCloseTo(expectedStats[0].upperThreshold, 2);
        expect(res.body.stats.lowerThreshold).toBeCloseTo(expectedStats[0].lowerThreshold, 2);
    });

    it("gets measurements for sensor (viewer)", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00/measurements")
            .set("Authorization", `Bearer ${tokenViewer}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);

                expect(res.body.sensorMacAddress).toBe("11:11:22:22:00");
        expect(res.body.measurements.length).toBe(expectedMeasurements.length);

        const actualMeasurements = res.body.measurements.map((m: any) => ({
            createdAt: new Date(m.createdAt),
            value: m.value
        }));

        expect(actualMeasurements).toEqual(expect.arrayContaining(expectedMeasurements));
        expect(actualMeasurements.length).toBe(expectedMeasurements.length);

        expect(res.body.stats).toBeDefined();
        expect(res.body.stats.mean).toBeCloseTo(expectedStats[0].mean, 2);
        expect(res.body.stats.variance).toBeCloseTo(expectedStats[0].variance, 2);
        expect(res.body.stats.upperThreshold).toBeCloseTo(expectedStats[0].upperThreshold, 2);
        expect(res.body.stats.lowerThreshold).toBeCloseTo(expectedStats[0].lowerThreshold, 2);
    });

    it("gets measurements for sensor - invalid dates", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00/measurements")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate: "invalid-date", endDate: "invalid-date"});

        expect(res.status).toBe(400);
    });

    it("gets measurements for sensor - invalid token", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00/measurements")
            .query({startDate, endDate});

        expect(res.status).toBe(401);
    });

    it("gets measurements for sensor - network not found", async () => {
        const res = await request(app)
            .get("/api/v1/networks/INVALID/gateways/00:11:22:33:44/sensors/11:11:22:22:00/measurements")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(404);
    });

    it("gets measurements for sensor - gateway not found", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/INVALID/sensors/11:11:22:22:00/measurements")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});
        expect(res.status).toBe(404);
    });

    it("gets measurements for sensor - sensor not found", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/INVALID/measurements")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(404);
    });

    it("gets measurements for sensor - no measurements found", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/22:22:33:33:00/measurements")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);
        expect(res.body.sensorMacAddress).toBe("22:22:33:33:00");
        expect(res.body.measurements).toBeUndefined;
        expect(res.body.stats).toBeDefined();
    });

});

describe("GET /networks/{networkCode}/gateways/{gatewayMac}/sensors/{sensorMac}/stats (e2e)", () => {
    let tokenAdmin: string;
    let tokenOperator: string;
    let tokenViewer: string;

    beforeAll(async () => {
        await beforeAllE2e();
            tokenAdmin = generateToken(TEST_USERS.admin);
            tokenOperator = generateToken(TEST_USERS.operator);
            tokenViewer = generateToken(TEST_USERS.viewer);
        });
    
    afterAll(async () => {
        await afterAllE2e();
    });

    it("gets stats for sensor (admin)", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00/stats")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);
        
        expect(res.body.mean).toBeCloseTo(expectedStats[0].mean, 2);
        expect(res.body.variance).toBeCloseTo(expectedStats[0].variance, 2);
        expect(res.body.upperThreshold).toBeCloseTo(expectedStats[0].upperThreshold, 2);
        expect(res.body.lowerThreshold).toBeCloseTo(expectedStats[0].lowerThreshold, 2);
    });

    it("gets stats for sensor (operator)", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00/stats")
            .set("Authorization", `Bearer ${tokenOperator}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);
        
        expect(res.body.mean).toBeCloseTo(expectedStats[0].mean, 2);
        expect(res.body.variance).toBeCloseTo(expectedStats[0].variance, 2);
        expect(res.body.upperThreshold).toBeCloseTo(expectedStats[0].upperThreshold, 2);
        expect(res.body.lowerThreshold).toBeCloseTo(expectedStats[0].lowerThreshold, 2);
    });

    it("gets stats for sensor (viewer)", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00/stats")
            .set("Authorization", `Bearer ${tokenViewer}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);
        
        expect(res.body.mean).toBeCloseTo(expectedStats[0].mean, 2);
        expect(res.body.variance).toBeCloseTo(expectedStats[0].variance, 2);
        expect(res.body.upperThreshold).toBeCloseTo(expectedStats[0].upperThreshold, 2);
        expect(res.body.lowerThreshold).toBeCloseTo(expectedStats[0].lowerThreshold, 2);
    });

    it("gets stats for sensor - invalid dates", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00/stats")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate: "invalid-date", endDate: "invalid-date"});

        expect(res.status).toBe(400);
    });

    it("gets stats for sensor - invalid token", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00/stats")
            .query({startDate, endDate});

        expect(res.status).toBe(401);
    });

    it("gets stats for sensor - network not found", async () => {
        const res = await request(app)
            .get("/api/v1/networks/INVALID/gateways/00:11:22:33:44/sensors/11:11:22:22:00/stats")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(404);
    });

    it("gets stats for sensor - gateway not found", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/INVALID/sensors/11:11:22:22:00/stats")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(404);
    });

    it("gets stats for sensor - sensor not found", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/INVALID/stats")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(404);
    });

    it("gets stats for sensor - no stats found", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/22:22:33:33:00/stats")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);
        expect(res.body.mean).toEqual(0);
        expect(res.body.variance).toEqual(0);
        expect(res.body.upperThreshold).toEqual(0);
        expect(res.body.lowerThreshold).toEqual(0);
    });

});   

describe("GET /networks/{networkCode}/gateways/{gatewayMac}/sensors/{sensorMac}/outliers (e2e)", () => {
    let tokenAdmin: string;
    let tokenOperator: string;
    let tokenViewer: string;

    beforeAll(async () => {
        await beforeAllE2e();
            tokenAdmin = generateToken(TEST_USERS.admin);
            tokenOperator = generateToken(TEST_USERS.operator);
            tokenViewer = generateToken(TEST_USERS.viewer);
        });
    
    afterAll(async () => {
        await afterAllE2e();
    });

    it("gets outliers for sensor (admin)", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00/outliers")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);
        
        expect(res.body.sensorMacAddress).toBe("11:11:22:22:00");
        expect(res.body.measurements.length).toBe(expectedOutliers.length);

        const actualMeasurements = res.body.measurements.map((m: any) => ({
            createdAt: new Date(m.createdAt),
            value: m.value
        }));

        expect(actualMeasurements).toEqual(expect.arrayContaining(expectedOutliers));
        expect(actualMeasurements.length).toBe(expectedOutliers.length);
    });

    it("gets outliers for sensor (operator)", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00/outliers")
            .set("Authorization", `Bearer ${tokenOperator}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);
        
        expect(res.body.sensorMacAddress).toBe("11:11:22:22:00");
        expect(res.body.measurements.length).toBe(expectedOutliers.length);

        const actualMeasurements = res.body.measurements.map((m: any) => ({
            createdAt: new Date(m.createdAt),
            value: m.value
        }));

        expect(actualMeasurements).toEqual(expect.arrayContaining(expectedOutliers));
        expect(actualMeasurements.length).toBe(expectedOutliers.length);
    });

    it("gets outliers for sensor (viewer)", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00/outliers")
            .set("Authorization", `Bearer ${tokenViewer}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);
        
        expect(res.body.sensorMacAddress).toBe("11:11:22:22:00");
        expect(res.body.measurements.length).toBe(expectedOutliers.length);

        const actualMeasurements = res.body.measurements.map((m: any) => ({
            createdAt: new Date(m.createdAt),
            value: m.value
        }));

        expect(actualMeasurements).toEqual(expect.arrayContaining(expectedOutliers));
        expect(actualMeasurements.length).toBe(expectedOutliers.length);
    });

    it("gets outliers for sensor - invalid dates", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00/outliers")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate: "invalid-date", endDate: "invalid-date"});

        expect(res.status).toBe(400);
    });

    it("gets outliers for sensor - invalid token", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00/outliers")
            .query({startDate, endDate});

        expect(res.status).toBe(401);
    });

    it("gets outliers for sensor - network not found", async () => {
        const res = await request(app)
            .get("/api/v1/networks/INVALID/gateways/00:11:22:33:44/sensors/11:11:22:22:00/outliers")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(404);
    });

    it("gets outliers for sensor - gateway not found", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/INVALID/sensors/11:11:22:22:00/outliers")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(404);
    });

    it("gets outliers for sensor - sensor not found", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/INVALID/outliers")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(404);
    });

    it("gets outliers for sensor - no outliers found", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/22:22:33:33:00/outliers")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .query({startDate, endDate});

        expect(res.status).toBe(200);
        expect(res.body.sensorMacAddress).toBe("22:22:33:33:00");
        expect(res.body.stats).toBeDefined();
        expect(res.body.measurements).toBeUndefined();
    });

});   



