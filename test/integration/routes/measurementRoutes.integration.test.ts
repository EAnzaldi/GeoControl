import request from "supertest";
import { app } from "@app";
import { Measurement, Measurement as MeasurementDTO } from "@dto/Measurement";
import * as measurementController from "@controllers/measurementController";
import { UnauthorizedError } from "@models/errors/UnauthorizedError";
import { InsufficientRightsError } from "@models/errors/InsufficientRightsError";
import { UserType } from "@models/UserType";
import { NotFoundError } from "@models/errors/NotFoundError";
import { BadRequestError } from "@models/errors/BadRequestError";
import { InternalServerError } from "express-openapi-validator/dist/framework/types";
import { Measurements } from "@models/dto/Measurements";
import e from "express";
import { mock } from "node:test";
import { authenticateUser } from "../../../src/middlewares/authMiddleware";
import * as authService from "../../../src/services/authService";

jest.mock("../../../src/services/authService");
jest.mock("@controllers/measurementController");

const token = "Bearer test-token";
const mockedMeasurement1: Measurement = { createdAt: new Date("2023-10-01T12:00:00Z"), value: 4, isOutlier: false };
const mockedMeasurement2: Measurement = { createdAt: new Date("2023-10-01T12:05:00Z"), value: 25, isOutlier: true };
const mockedMeasurements: Measurements = {
    sensorMacAddress: "AA:BB:CC:DD:EE:FF",
    stats: { mean: 14.5, variance: 110.25, upperThreshold: 35.5, lowerThreshold: -6.5 },
    measurements: [mockedMeasurement1, mockedMeasurement2]
};
    
// Converte le date in formato ISO per il confronto, Date non può essere confrontato direttamente nelle risposte JSON
const expectedMeasurements = {
    ...mockedMeasurements,
    measurements: mockedMeasurements.measurements.map(m => ({
        ...m,
        createdAt: m.createdAt instanceof Date
            ? m.createdAt.toISOString().replace(/\.\d{3}Z$/, "Z")
            : m.createdAt,
    })),
}

const expectedMeasurement1 = {
    ...mockedMeasurement1,
    createdAt: mockedMeasurement1.createdAt.toISOString().replace(/\.\d{3}Z$/, "Z"),
};

const expectedMeasurement2 = {
    ...mockedMeasurement2,
    createdAt: mockedMeasurement2.createdAt.toISOString().replace(/\.\d{3}Z$/, "Z"),
};

describe("MeasurementRoutes integration", () => {

    afterEach(() => {
        jest.clearAllMocks();
    });

    it("should return all measurements", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllMeasurementsOfNetwork as jest.Mock).mockResolvedValue(mockedMeasurements);

        const response = await request(app)
            .get("/api/v1/networks/NET00/measurements")
            .set("Authorization", token);

        expect(response.status).toBe(200);
        expect(response.body).toEqual(expectedMeasurements);
    });

    it("should return measurements with date range", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllMeasurementsOfNetwork as jest.Mock).mockResolvedValue(mockedMeasurements);

        const response = await request(app)
            .get("/api/v1/networks/NET00/measurements")
            .query({ startDate: "2022-10-01T00:00:00Z", endDate: "2024-10-02T00:00:00Z" })
            .set("Authorization", token);

        expect(response.status).toBe(200);
        expect(response.body).toEqual(expectedMeasurements);
    });

    it("should return 400 for invalid date format", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllMeasurementsOfNetwork as jest.Mock).mockRejectedValue(new BadRequestError("request/query/startDate must match format 'date-time'"));

        const response = await request(app)
            .get("/api/v1/networks/NET00/measurements?startDate=invalid-date")
            .set("Authorization", token);

        expect(response.status).toBe(400);
        expect(response.body.message).toBe('request/query/startDate must match format "date-time"');
    });

    it("should return 401 for unauthorized access", async () => {
        (authService.processToken as jest.Mock).mockRejectedValue(new UnauthorizedError("Unauthorized: Invalid token format"));

        const response = await request(app)
            .get("/api/v1/networks/NET00/measurements")
            .set("Authorization", token);

        expect(response.status).toBe(401);
        expect(response.body.message).toBe("Unauthorized: Invalid token format");
    });

    it("should return 404 for non-existent network", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllMeasurementsOfNetwork as jest.Mock).mockRejectedValue(new NotFoundError("Entity not found"));

        const response = await request(app)
            .get("/api/v1/networks/NET00/measurements")
            .set("Authorization", token);

        expect(response.status).toBe(404);
        expect(response.body.message).toBe("Entity not found");
    });

    it("should return 500 for internal server error", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllMeasurementsOfNetwork as jest.Mock)
        .mockRejectedValue(new InternalServerError({ message: "Internal server error" }));

        const response = await request(app)
            .get("/api/v1/networks/NET00/measurements")
            .set("Authorization", token);

        expect(response.status).toBe(500);
        expect(response.body.message).toBe("Internal server error");
    });

    it("should return statistics for a set of sensors of a network", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllNetworkStats as jest.Mock).mockResolvedValue(mockedMeasurements.stats);
        const response = await request(app)
            .get("/api/v1/networks/NET00/stats")
            .query({ sensorMacs: "AA:BB:CC:DD:EE:FF" })
            .set("Authorization", token);

        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockedMeasurements.stats);
    });

    it("should return statistics for a set of sensors of a network with date range", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllNetworkStats as jest.Mock).mockResolvedValue(mockedMeasurements.stats);

        const response = await request(app)
            .get("/api/v1/networks/NET00/stats")
            .query({ sensorMacs: "AA:BB:CC:DD:EE:FF", startDate: "2022-10-01T00:00:00Z", endDate: "2024-10-02T00:00:00Z" })
            .set("Authorization", token);

        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockedMeasurements.stats);
    });

    it("should return 400 for invalid date format", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllNetworkStats as jest.Mock).mockRejectedValue(new BadRequestError("request/query/startDate must match format 'date-time'"));

        const response = await request(app)
            .get("/api/v1/networks/NET00/stats?startDate=invalid-date")
            .set("Authorization", token);

        expect(response.status).toBe(400);
        expect(response.body.message).toBe('request/query/startDate must match format "date-time"');
    });

    it("should return 401 for unauthorized access", async () => {
        (authService.processToken as jest.Mock).mockRejectedValue(new UnauthorizedError("Unauthorized: Invalid token format"));

        const response = await request(app)
            .get("/api/v1/networks/NET00/stats")
            .set("Authorization", token);

        expect(response.status).toBe(401);
        expect(response.body.message).toBe("Unauthorized: Invalid token format");
    });

    it("should return 404 for non-existent network", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllNetworkStats as jest.Mock).mockRejectedValue(new NotFoundError("Entity not found"));

        const response = await request(app)
            .get("/api/v1/networks/NET00/stats")
            .set("Authorization", token);

        expect(response.status).toBe(404);
        expect(response.body.message).toBe("Entity not found");
    });

    it("should return 500 for internal server error", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllNetworkStats as jest.Mock)
            .mockRejectedValue(new InternalServerError({ message: "Internal server error" }));

        const response = await request(app)
            .get("/api/v1/networks/NET00/stats")
            .set("Authorization", token);

        expect(response.status).toBe(500);
        expect(response.body.message).toBe("Internal server error");
    });

    it("should return outliers for a set of sensors of a network", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllOutliersOfNetwork as jest.Mock).mockResolvedValue(mockedMeasurements);

        const response = await request(app)
            .get("/api/v1/networks/NET00/outliers")
            .query({ sensorMacs: "AA:BB:CC:DD:EE:FF" })
            .set("Authorization", token);

        expect(response.status).toBe(200);
        expect(response.body).toEqual(expectedMeasurements);
    });

    it("should return outliers for a set of sensors of a network with date range", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllOutliersOfNetwork as jest.Mock).mockResolvedValue(mockedMeasurements);

        const response = await request(app)
            .get("/api/v1/networks/NET00/outliers")
            .query({ sensorMacs: "AA:BB:CC:DD:EE:FF", startDate: "2022-10-01T00:00:00Z", endDate: "2024-10-02T00:00:00Z" })
            .set("Authorization", token);

        expect(response.status).toBe(200);
        expect(response.body).toEqual(expectedMeasurements);
    });

    it("should return 400 for invalid date format", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllOutliersOfNetwork as jest.Mock).mockRejectedValue(new BadRequestError("request/query/startDate must match format 'date-time'"));

        const response = await request(app)
            .get("/api/v1/networks/NET00/outliers?startDate=invalid-date")
            .set("Authorization", token);

        expect(response.status).toBe(400);
        expect(response.body.message).toBe('request/query/startDate must match format "date-time"');
    });

    it("should return 401 for unauthorized access", async () => {
        (authService.processToken as jest.Mock).mockRejectedValue(new UnauthorizedError("Unauthorized: Invalid token format"));

        const response = await request(app)
            .get("/api/v1/networks/NET00/outliers")
            .set("Authorization", token);

        expect(response.status).toBe(401);
        expect(response.body.message).toBe("Unauthorized: Invalid token format");
    });

    it("should return 404 for non-existent network", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllOutliersOfNetwork as jest.Mock).mockRejectedValue(new NotFoundError("Entity not found"));

        const response = await request(app)
            .get("/api/v1/networks/NET00/outliers")
            .set("Authorization", token);

        expect(response.status).toBe(404);
        expect(response.body.message).toBe("Entity not found");
    });

    it("should return 500 for internal server error", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllOutliersOfNetwork as jest.Mock)
            .mockRejectedValue(new InternalServerError({ message: "Internal server error" }));

        const response = await request(app)
            .get("/api/v1/networks/NET00/outliers")
            .set("Authorization", token);

        expect(response.status).toBe(500);
        expect(response.body.message).toBe("Internal server error");
    });

    it("should store measurements for a sensor", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.storeMeasurements as jest.Mock).mockResolvedValue(undefined);

        const response = await request(app)
            .post("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/measurements")
            .set("Authorization", token)
            .send([expectedMeasurement1, expectedMeasurement2]);

        expect(response.status).toBe(201)
        expect(response.body).toEqual({})
    });

    it("should return 400 for invalid measurement data", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.storeMeasurements as jest.Mock).mockRejectedValue(new BadRequestError("/body/xxx' must have required property 'xxx'"));

        const response = await request(app)
            .post("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/measurements")
            .set("Authorization", token)
            .send([{ createdAt: "invalid-date", value: 10 }]);

        expect(response.status).toBe(400);
        expect(response.body.message).toBe('request/body/0/createdAt must match format "date-time"');
    });

    it("should return 401 for unauthorized access when storing measurements", async () => {
        (authService.processToken as jest.Mock).mockRejectedValue(new UnauthorizedError("Unauthorized: Invalid token format"));

        const response = await request(app)
            .post("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/measurements")
            .set("Authorization", token)
            .send([expectedMeasurement1, expectedMeasurement2]);

        expect(response.status).toBe(401);
        expect(response.body.message).toBe("Unauthorized: Invalid token format");

    });

    it("should return 403 for insufficient rights when storing measurements", async () => {
        (authService.processToken as jest.Mock).mockImplementation(() => {
          throw new InsufficientRightsError("Forbidden: Insufficient rights");
        });
        const response = await request(app)
            .post("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/measurements")
            .set("Authorization", token)
            .send([expectedMeasurement1, expectedMeasurement2]);
        expect(response.status).toBe(403);
        expect(response.body.message).toBe("Forbidden: Insufficient rights");

    });

    it("should return 404 for non-existent network/gateway/sensor", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.storeMeasurements as jest.Mock).mockRejectedValue(new NotFoundError("Entity not found"));
        const response = await request(app)
            .post("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/measurements")
            .set("Authorization", token)
            .send([expectedMeasurement1, expectedMeasurement2]);
        expect(response.status).toBe(404);
        expect(response.body.message).toBe("Entity not found");
    });

    it("should return 500 for internal server error", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.storeMeasurements as jest.Mock)
            .mockRejectedValue(new InternalServerError({ message: "Internal server error" }));

        const response = await request(app)
            .post("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/measurements")
            .set("Authorization", token)
            .send([expectedMeasurement1, expectedMeasurement2]);

        expect(response.status).toBe(500);
        expect(response.body.message).toBe("Internal server error");
    });

    it("should retrieve measurements for a specific sensor", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllMeasurementsOfSensor as jest.Mock).mockResolvedValue(mockedMeasurements);

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/measurements")
            .set("Authorization", token);

        expect(response.status).toBe(200);
        expect(response.body).toEqual(expectedMeasurements);
    });

    it("should retrieve measurements for a specific sensor with date range", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllMeasurementsOfSensor as jest.Mock).mockResolvedValue(mockedMeasurements);

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/measurements")
            .query({ startDate: "2022-10-01T00:00:00Z", endDate: "2024-10-02T00:00:00Z" })
            .set("Authorization", token);

        expect(response.status).toBe(200);
        expect(response.body).toEqual(expectedMeasurements);
    });

    it("should return 400 for invalid date format", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllMeasurementsOfSensor as jest.Mock).mockRejectedValue(new BadRequestError("request/query/startDate must match format 'date-time'"));

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/measurements?startDate=invalid-date")
            .set("Authorization", token);

        expect(response.status).toBe(400);
        expect(response.body.message).toBe('request/query/startDate must match format "date-time"');
    });

    it("should return 401 for unauthorized access", async () => {
        (authService.processToken as jest.Mock).mockRejectedValue(new UnauthorizedError("Unauthorized: Invalid token format"));

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/measurements")
            .set("Authorization", token);

        expect(response.status).toBe(401);
        expect(response.body.message).toBe("Unauthorized: Invalid token format");
    });

    it("should return 404 for non-existent network/gateway/sensor", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllMeasurementsOfSensor as jest.Mock).mockRejectedValue(new NotFoundError("Entity not found"));

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/measurements")
            .set("Authorization", token);

        expect(response.status).toBe(404);
        expect(response.body.message).toBe("Entity not found");
    });

    it("should return 500 for internal server error", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllMeasurementsOfSensor as jest.Mock)
            .mockRejectedValue(new InternalServerError({ message: "Internal server error" }));

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/measurements")
            .set("Authorization", token);

        expect(response.status).toBe(500);
        expect(response.body.message).toBe("Internal server error");
    });

    it("should retrieve statistics for a specific sensor", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllStatsOfSensor as jest.Mock).mockResolvedValue(mockedMeasurements.stats);

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/stats")
            .set("Authorization", token);

        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockedMeasurements.stats);
    });

    it("should retrieve statistics for a specific sensor with date range", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllStatsOfSensor as jest.Mock).mockResolvedValue(mockedMeasurements.stats);

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/stats")
            .query({ startDate: "2022-10-01T00:00:00Z", endDate: "2024-10-02T00:00:00Z" })
            .set("Authorization", token);
        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockedMeasurements.stats);
    });

    it ("should return 400 for invalid date format", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllStatsOfSensor as jest.Mock).mockRejectedValue(new BadRequestError("request/query/startDate must match format 'date-time'"));

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/stats?startDate=invalid-date")
            .set("Authorization", token);

        expect(response.status).toBe(400);
        expect(response.body.message).toBe('request/query/startDate must match format "date-time"');
    });

    it("should return 401 for unauthorized access", async () => {
        (authService.processToken as jest.Mock).mockRejectedValue(new UnauthorizedError("Unauthorized: Invalid token format"));

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/stats")
            .set("Authorization", token);

        expect(response.status).toBe(401);
        expect(response.body.message).toBe("Unauthorized: Invalid token format");
    });

    it("should return 404 for non-existent network/gateway/sensor", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllStatsOfSensor as jest.Mock).mockRejectedValue(new NotFoundError("Entity not found"));

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/stats")
            .set("Authorization", token);

        expect(response.status).toBe(404);
        expect(response.body.message).toBe("Entity not found");
    });

    it("should return 500 for internal server error", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllStatsOfSensor as jest.Mock)
            .mockRejectedValue(new InternalServerError({ message: "Internal server error" }));

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/stats")
            .set("Authorization", token);

        expect(response.status).toBe(500);
        expect(response.body.message).toBe("Internal server error");
    });

    it("should retrieve outliers for a specific sensor", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllOutliersOfSensor as jest.Mock).mockResolvedValue(mockedMeasurements);

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/outliers")
            .set("Authorization", token);

        expect(response.status).toBe(200);
        expect(response.body).toEqual(expectedMeasurements);
    });

    it("should retrieve outliers for a specific sensor with date range", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllOutliersOfSensor as jest.Mock).mockResolvedValue(mockedMeasurements);

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/outliers")
            .query({ startDate: "2022-10-01T00:00:00Z", endDate: "2024-10-02T00:00:00Z" })
            .set("Authorization", token);

        expect(response.status).toBe(200);
        expect(response.body).toEqual(expectedMeasurements);
    });

    it("should return 400 for invalid date format", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllOutliersOfSensor as jest.Mock).mockRejectedValue(new BadRequestError("request/query/startDate must match format 'date-time'"));

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/outliers?startDate=invalid-date")
            .set("Authorization", token);

        expect(response.status).toBe(400);
        expect(response.body.message).toBe('request/query/startDate must match format "date-time"');
    });

    it("should return 401 for unauthorized access", async () => {
        (authService.processToken as jest.Mock).mockRejectedValue(new UnauthorizedError("Unauthorized: Invalid token format"));

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/outliers")
            .set("Authorization", token);

        expect(response.status).toBe(401);
        expect(response.body.message).toBe("Unauthorized: Invalid token format");
    });

    it("should return 404 for non-existent network/gateway/sensor", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllOutliersOfSensor as jest.Mock).mockRejectedValue(new NotFoundError("Entity not found"));

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/outliers")
            .set("Authorization", token);

        expect(response.status).toBe(404);
        expect(response.body.message).toBe("Entity not found");
    });

    it("should return 500 for internal server error", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getAllOutliersOfSensor as jest.Mock)
            .mockRejectedValue(new InternalServerError({ message: "Internal server error" }));

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/CC:DD:EE:FF:00:11/sensors/AA:BB:CC:DD:EE:FF/outliers")
            .set("Authorization", token);

        expect(response.status).toBe(500);
        expect(response.body.message).toBe("Internal server error");
    });

});

// describe("authenticateUser middleware", () => {
//     const mockReq = {
//         headers: { authorization: "Bearer test-token" }
//     } as any;
//     const mockRes = {} as any;
//     let mockNext: jest.Mock;

//     beforeEach(() => {
//         mockNext = jest.fn();
//     });

//     afterEach(() => {
//         jest.clearAllMocks();
//     });

//     it("chiama processToken con i parametri giusti e chiama next()", async () => {
//         (authService.processToken as jest.Mock).mockResolvedValue({ userType: UserType.Admin });

//         const middleware = authenticateUser([UserType.Admin, UserType.Operator]);
//         await middleware(mockReq, mockRes, mockNext);

//         expect(authService.processToken).toHaveBeenCalledWith("Bearer test-token", [UserType.Admin, UserType.Operator]);
//         expect(mockNext).toHaveBeenCalledWith();
//     });

//     it("chiama next(error) se processToken lancia", async () => {
//         const fakeError = new Error("Token error");
//         (authService.processToken as jest.Mock).mockRejectedValue(fakeError);

//         const middleware = authenticateUser([UserType.Admin]);
//         await middleware(mockReq, mockRes, mockNext);

//         expect(authService.processToken).toHaveBeenCalledWith("Bearer test-token", [UserType.Admin]);
//         expect(mockNext).toHaveBeenCalledWith(fakeError);
//     });
// });