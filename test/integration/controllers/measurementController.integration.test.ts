import { MeasurementRepository } from "@repositories/MeasurementRepository"
import { Measurement } from "@dto/Measurement";
import { Measurements } from "@dto/Measurements";
import { create } from "domain";
import { getAllMeasurementsOfNetwork, getAllMeasurementsOfSensor, getAllNetworkStats, getAllOutliersOfNetwork, getAllOutliersOfSensor, getAllStatsOfSensor, storeMeasurements } from "@controllers/measurementController";
import { Not } from "typeorm";
import { NotFoundError } from "@models/errors/NotFoundError";

jest.mock("@repositories/MeasurementRepository");

describe("MeasurementController integration", () => {
    const mockedNetworkDAO = {
        code: "NET00",
        name: "Test Network",
        description: "Test Description",
        gateways: []
    };
    const mockedGatewayDAO = {
        macAddress: "AA:BB:CC:DD:EE:FF",
        name: "Test Gateway",
        description: "Test Description",
        network: mockedNetworkDAO,
        sensors: []
    };
    const mockedSensorDAO = {
        macAddress: "11:22:33:44:55:66",
        name: "Test Sensor",
        description: "Test Sensor Description",
        variable: "temperature",
        unit: "Celsius",
        gateway: mockedGatewayDAO,
        measurements: []
    };
    const mockedMeasurement1DAO = {
        createdAt: new Date("2023-10-01T12:00:00Z"),
        value: 2,
        isOutlier: false,
        sensorMacAddress: mockedSensorDAO.macAddress,
        sensor: mockedSensorDAO
    };
    const mockedMeasurement2DAO = {
        createdAt: new Date("2023-10-01T13:00:00Z"),
        value: 3,
        isOutlier: false,
        sensorMacAddress: mockedSensorDAO.macAddress,
        sensor: mockedSensorDAO
    };
    const mockedMeasurement3DAO = {
        createdAt: new Date("2024-10-02T14:00:00Z"),
        value: 4,
        isOutlier: false,
        sensorMacAddress: mockedSensorDAO.macAddress,
        sensor: mockedSensorDAO
    };
    const mockedMeasurement4DAO = {
        createdAt: new Date("2024-10-03T15:00:00Z"),
        value: 5,
        isOutlier: false,
        sensorMacAddress: mockedSensorDAO.macAddress,
        sensor: mockedSensorDAO
    };
    const mockedMeasurement5DAO = {
        createdAt: new Date("2024-10-04T16:00:00Z"),
        value: 6,
        isOutlier: false,
        sensorMacAddress: mockedSensorDAO.macAddress,
        sensor: mockedSensorDAO
    };
    const mockedMeasurement6DAO = {
        createdAt: new Date("2024-10-05T17:00:00Z"),
        value: 100,
        isOutlier: true,
        sensorMacAddress: mockedSensorDAO.macAddress,
        sensor: mockedSensorDAO
    };
    const mockedMeasurementDTO1: Measurement = {
        createdAt: mockedMeasurement1DAO.createdAt,
        value: mockedMeasurement1DAO.value,
        isOutlier: mockedMeasurement1DAO.isOutlier,
    };
    const mockedMeasurementDTO2: Measurement = {
        createdAt: mockedMeasurement2DAO.createdAt,
        value: mockedMeasurement2DAO.value,
        isOutlier: mockedMeasurement2DAO.isOutlier,
    };
    const mockedMeasurementDTO3: Measurement = {
        createdAt: mockedMeasurement3DAO.createdAt,
        value: mockedMeasurement3DAO.value,
        isOutlier: mockedMeasurement3DAO.isOutlier,
    };
    const mockedMeasurementDTO4: Measurement = {
        createdAt: mockedMeasurement4DAO.createdAt,
        value: mockedMeasurement4DAO.value,
        isOutlier: mockedMeasurement4DAO.isOutlier,
    };
    const mockedMeasurementDTO5: Measurement = {
        createdAt: mockedMeasurement5DAO.createdAt,
        value: mockedMeasurement5DAO.value,
        isOutlier: mockedMeasurement5DAO.isOutlier,
    };
    const mockedMeasurementDTO6: Measurement = {
        createdAt: mockedMeasurement6DAO.createdAt,
        value: mockedMeasurement6DAO.value,
        isOutlier: mockedMeasurement6DAO.isOutlier,
    };
    const mockedMeasurementsDTO: Measurements = {
        sensorMacAddress: mockedSensorDAO.macAddress,
        stats: {
            mean: 2.5,
            variance: 0.25,
            upperThreshold: 3.5,
            lowerThreshold: 1.5,
            startDate: mockedMeasurement1DAO.createdAt,
            endDate: mockedMeasurement2DAO.createdAt
        },
        measurements: [mockedMeasurementDTO1, mockedMeasurementDTO2],
    };
    const mockedAllMeasurementsDTO: Measurements = {
        sensorMacAddress: mockedSensorDAO.macAddress,
        stats: {
            mean: 20,
            variance: 1281.6666666666667,
            upperThreshold: 91.6007448750826,
            lowerThreshold: -51.6007448750826,
            startDate: mockedMeasurement1DAO.createdAt,
            endDate: mockedMeasurement6DAO.createdAt
        },
        measurements: [mockedMeasurementDTO1, mockedMeasurementDTO2,
            mockedMeasurementDTO3, mockedMeasurementDTO4,
            mockedMeasurementDTO5, mockedMeasurementDTO6]
    };
    

    it("storeMeasurements: repository integration", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            storeMeasurements: jest.fn()
            .mockResolvedValue([mockedMeasurement1DAO, mockedMeasurement2DAO])
    }));

        const result = storeMeasurements(
            mockedNetworkDAO.code,
            mockedGatewayDAO.macAddress,
            mockedSensorDAO.macAddress,
            [mockedMeasurementDTO1, mockedMeasurementDTO2]
        );

        expect(result).resolves.toBeUndefined();
    });

    it("storeMeasurements: repository integration with empty array", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            storeMeasurements: jest.fn()
            .mockResolvedValue([])
        }));

        const result = storeMeasurements(
            mockedNetworkDAO.code,
            mockedGatewayDAO.macAddress,
            mockedSensorDAO.macAddress,
            []
        );

        expect(result).resolves.toBeUndefined();
    });

    it("storeMeasurements: repository throws NotFoundError (network)", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            storeMeasurements: jest.fn()
            .mockRejectedValue(new NotFoundError("Network with code 'NET01' not found"))
        }));
        const result = storeMeasurements(
            "NET01",
            mockedGatewayDAO.macAddress,
            mockedSensorDAO.macAddress,
            [mockedMeasurementDTO1, mockedMeasurementDTO2]
        );
        expect(result).rejects.toThrow(NotFoundError);
    });

    it("storeMeasurements: repository throws NotFoundError (gateway)", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            storeMeasurements: jest.fn()
            .mockRejectedValue(new NotFoundError("Gateway with macAddress '22:22:22:22:22:22' not found"))
        }));
        const result = storeMeasurements(
            mockedNetworkDAO.code,
            "22:22:22:22:22:22",
            mockedSensorDAO.macAddress,
            [mockedMeasurementDTO1, mockedMeasurementDTO2]
        );
        expect(result).rejects.toThrow(NotFoundError);
    });

    it("storeMeasurements: repository throws NotFoundError (sensor)", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            storeMeasurements: jest.fn()
            .mockRejectedValue(new NotFoundError("Sensor with macAddress '33:33:33:33:33:33' not found"))
        }));
        const result = storeMeasurements(
            mockedNetworkDAO.code,
            mockedGatewayDAO.macAddress,
            "33:33:33:33:33:33",
            [mockedMeasurementDTO1, mockedMeasurementDTO2]
        );
        expect(result).rejects.toThrow(NotFoundError);
    });
    
    it("getAllMeasurementsOfSensor: repository integration", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getAllMeasurementsOfSensor: jest.fn()
            .mockResolvedValue([mockedMeasurement1DAO, mockedMeasurement2DAO])
        }));

        const result = await getAllMeasurementsOfSensor(
            mockedNetworkDAO.code,
            mockedGatewayDAO.macAddress,
            mockedSensorDAO.macAddress,
            "2023-10-01T12:00:00Z",
            "2023-10-01T13:00:00Z",
        );

        expect(result).toEqual(mockedMeasurementsDTO);
    });

    it("getAllMeasurementsOfSensor: repository integration with empty array", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getAllMeasurementsOfSensor: jest.fn()
            .mockResolvedValue([])
        }));
        const result = await getAllMeasurementsOfSensor(
            mockedNetworkDAO.code,
            mockedGatewayDAO.macAddress,
            mockedSensorDAO.macAddress,
            "2025-10-01T12:00:00Z",
            "2026-10-01T13:00:00Z",
        );
        expect(result).toEqual({
            sensorMacAddress: mockedSensorDAO.macAddress,
            stats: {
                "endDate": new Date("2026-10-01T13:00:00Z"),
                "lowerThreshold": 0,
                "mean": 0,
                "startDate": new Date("2025-10-01T12:00:00Z"),
                "upperThreshold": 0,
                "variance": 0
            }
        });
    });

    it("getAllMeasurementsOfSensor: repository integration without dates", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getAllMeasurementsOfSensor: jest.fn()
            .mockResolvedValue([mockedMeasurement1DAO,
                                mockedMeasurement2DAO,
                                mockedMeasurement3DAO,
                                mockedMeasurement4DAO,
                                mockedMeasurement5DAO,
                                mockedMeasurement6DAO])
        }));

        const result = await getAllMeasurementsOfSensor(
            mockedNetworkDAO.code,
            mockedGatewayDAO.macAddress,
            mockedSensorDAO.macAddress,
        );

        expect(result).toEqual(mockedAllMeasurementsDTO);
    });


    it("getAllStatsOfSensor: repository integration", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getAllMeasurementsOfSensor: jest.fn()
            .mockResolvedValue([mockedMeasurement1DAO, mockedMeasurement2DAO])
        }));

        const result = await getAllStatsOfSensor(
            mockedNetworkDAO.code,
            mockedGatewayDAO.macAddress,
            mockedSensorDAO.macAddress,
            "2023-10-01T12:00:00Z",
            "2023-10-01T13:00:00Z",
        );

        expect(result).toEqual(mockedMeasurementsDTO.stats);
    });

    it("getAllStatsOfSensor: repository integration with empty array", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getAllMeasurementsOfSensor: jest.fn()
            .mockResolvedValue([])
        }));
        const result = await getAllStatsOfSensor(
            mockedNetworkDAO.code,
            mockedGatewayDAO.macAddress,
            mockedSensorDAO.macAddress,
            "2025-10-01T12:00:00Z",
            "2026-10-01T13:00:00Z",
        );
        expect(result).toEqual({
            "endDate": new Date("2026-10-01T13:00:00Z"),
            "startDate": new Date("2025-10-01T12:00:00Z"),
            mean: 0,
            variance: 0,
            upperThreshold: 0,
            lowerThreshold: 0,
        });
    });
    
    it("getAllStatsOfSensor: repository integration without dates", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getAllMeasurementsOfSensor: jest.fn()
            .mockResolvedValue([mockedMeasurement1DAO,
                                mockedMeasurement2DAO,
                                mockedMeasurement3DAO,
                                mockedMeasurement4DAO,
                                mockedMeasurement5DAO,
                                mockedMeasurement6DAO])
        }));
        const result = await getAllStatsOfSensor(
            mockedNetworkDAO.code,
            mockedGatewayDAO.macAddress,
            mockedSensorDAO.macAddress,
        );
        expect(result).toEqual(mockedAllMeasurementsDTO.stats);
    });

    it("getAllOutliersOfSensor: repository integration", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getAllMeasurementsOfSensor: jest.fn()
            .mockResolvedValue([mockedMeasurement1DAO,
                                mockedMeasurement2DAO,
                                mockedMeasurement3DAO,
                                mockedMeasurement4DAO,
                                mockedMeasurement5DAO,
                                mockedMeasurement6DAO])

        }));

        const result = await getAllOutliersOfSensor(
            mockedNetworkDAO.code,
            mockedGatewayDAO.macAddress,
            mockedSensorDAO.macAddress,
        );

        expect(result).toEqual(
            {
                sensorMacAddress: mockedAllMeasurementsDTO.sensorMacAddress,
                stats: mockedAllMeasurementsDTO.stats,
                measurements: [
                    mockedMeasurementDTO6
                ]
            }
        );
});

it("getAllOutliersOfSensor: repository integration with empty array", async () => {
    (MeasurementRepository as jest.Mock).mockImplementation(() => ({
        getAllMeasurementsOfSensor: jest.fn()
        .mockResolvedValue([])
    }));
    const result = await getAllOutliersOfSensor(
        mockedNetworkDAO.code,
        mockedGatewayDAO.macAddress,
        mockedSensorDAO.macAddress,
        "2025-10-01T12:00:00Z",
        "2026-10-01T13:00:00Z",
    );
    expect(result).toEqual({
        sensorMacAddress: mockedSensorDAO.macAddress,
        stats: {
            "endDate": new Date("2026-10-01T13:00:00Z"),
            "lowerThreshold": 0,
            "mean": 0,
            "startDate": new Date("2025-10-01T12:00:00Z"),
            "upperThreshold": 0,
            "variance": 0
        }
    });
});

it("getAllOutliersOfSensor: repository integration without dates", async () => {
    (MeasurementRepository as jest.Mock).mockImplementation(() => ({
        getAllMeasurementsOfSensor: jest.fn()
        .mockResolvedValue([mockedMeasurement1DAO,
                            mockedMeasurement2DAO,
                            mockedMeasurement3DAO,
                            mockedMeasurement4DAO,
                            mockedMeasurement5DAO,
                            mockedMeasurement6DAO])
    }));
    const result = await getAllOutliersOfSensor(
        mockedNetworkDAO.code,
        mockedGatewayDAO.macAddress,
        mockedSensorDAO.macAddress,
    );
        expect(result).toEqual({
            sensorMacAddress: mockedAllMeasurementsDTO.sensorMacAddress,
            stats: mockedAllMeasurementsDTO.stats,
            measurements: [
                mockedMeasurementDTO6
            ]
        });
    });

    it("getAllMeasurementsOfNetwork: repository integration", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getAllMeasurementsOfNetwork: jest.fn()
            .mockResolvedValue([mockedMeasurement1DAO, mockedMeasurement2DAO]),
            getValidSensorMacs: jest.fn()
            .mockResolvedValue([mockedSensorDAO.macAddress])
        }));

        const result = await getAllMeasurementsOfNetwork(
            mockedNetworkDAO.code,
            [mockedSensorDAO.macAddress],
            "2023-10-01T12:00:00Z",
            "2023-10-01T13:00:00Z",
        );

        expect(result).toEqual([mockedMeasurementsDTO]);
    });

    it("getAllMeasurementsOfNetwork: repository integration with empty array", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getAllMeasurementsOfNetwork: jest.fn()
            .mockResolvedValue([]),
            getValidSensorMacs: jest.fn()
            .mockResolvedValue([mockedSensorDAO.macAddress])
        }));
        const result = await getAllMeasurementsOfNetwork(
            mockedNetworkDAO.code,
            [mockedSensorDAO.macAddress],
            "2025-10-01T12:00:00Z",
            "2026-10-01T13:00:00Z",
        );
        expect(result).toEqual([{
            sensorMacAddress: mockedSensorDAO.macAddress
        }]);
    });

    it("getAllMeasurementsOfNetwork: repository integration without dates", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getAllMeasurementsOfNetwork: jest.fn()
            .mockResolvedValue([mockedMeasurement1DAO,
                                mockedMeasurement2DAO,
                                mockedMeasurement3DAO,
                                mockedMeasurement4DAO,
                                mockedMeasurement5DAO,
                                mockedMeasurement6DAO]),
            getValidSensorMacs: jest.fn()
            .mockResolvedValue([mockedSensorDAO.macAddress])
        }));
        const result = await getAllMeasurementsOfNetwork(
            mockedNetworkDAO.code,
            [mockedSensorDAO.macAddress],
        );
        expect(result).toEqual([mockedAllMeasurementsDTO]);
    });
    

    //come da esempio non devere ritornare il campo measurements del DTO
    it("getAllNetworkStats: repository integration", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getAllMeasurementsOfNetwork: jest.fn()
            .mockResolvedValue([mockedMeasurement1DAO, mockedMeasurement2DAO]),
            getValidSensorMacs: jest.fn()
            .mockResolvedValue([mockedSensorDAO.macAddress])
        }));

        const result = await getAllNetworkStats(
            mockedNetworkDAO.code,
            [mockedSensorDAO.macAddress],
            "2023-10-01T12:00:00Z",
            "2023-10-01T13:00:00Z",
        );

        expect(result).toEqual([
            {
                sensorMacAddress: mockedMeasurementsDTO.sensorMacAddress,
                stats: mockedMeasurementsDTO.stats
            }]);
    });

    it("getAllNetworkStats: repository integration with empty array", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getAllMeasurementsOfNetwork: jest.fn()
            .mockResolvedValue([]),
            getValidSensorMacs: jest.fn()
            .mockResolvedValue([mockedSensorDAO.macAddress])
        }));
        const result = await getAllNetworkStats(
            mockedNetworkDAO.code,
            [mockedSensorDAO.macAddress],
            "2025-10-01T12:00:00Z",
            "2026-10-01T13:00:00Z",
        );
            expect(result).toEqual([{
                sensorMacAddress: mockedSensorDAO.macAddress
            }]);
        });

        it("getAllNetworkStats: repository integration without dates", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getAllMeasurementsOfNetwork: jest.fn()
            .mockResolvedValue([mockedMeasurement1DAO,
                                mockedMeasurement2DAO,
                                mockedMeasurement3DAO,
                                mockedMeasurement4DAO,
                                mockedMeasurement5DAO,
                                mockedMeasurement6DAO]),
            getValidSensorMacs: jest.fn()
            .mockResolvedValue([mockedSensorDAO.macAddress])
        }));
        const result = await getAllNetworkStats(
            mockedNetworkDAO.code,
            [mockedSensorDAO.macAddress],
        );
        expect(result).toEqual([{
            sensorMacAddress: mockedAllMeasurementsDTO.sensorMacAddress,
            stats: mockedAllMeasurementsDTO.stats
        }]);
    });
    

    it("getAllOutliersOfNetwork: repository integration", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getAllMeasurementsOfNetwork: jest.fn()
            .mockResolvedValue([mockedMeasurement1DAO,
                                mockedMeasurement2DAO,
                                mockedMeasurement3DAO,
                                mockedMeasurement4DAO,
                                mockedMeasurement5DAO,
                                mockedMeasurement6DAO]),
            getValidSensorMacs: jest.fn()
            .mockResolvedValue([mockedSensorDAO.macAddress])
        }));

        const result = await getAllOutliersOfNetwork(
            mockedNetworkDAO.code,
            [mockedSensorDAO.macAddress],
        );

        expect(result).toEqual([
            {
                sensorMacAddress: mockedAllMeasurementsDTO.sensorMacAddress,
                stats: mockedAllMeasurementsDTO.stats,
                measurements: [
                    mockedMeasurementDTO6
                ]
            }
        ]);
    });

    it("getAllOutliersOfNetwork: repository integration with empty array", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getAllMeasurementsOfNetwork: jest.fn()
            .mockResolvedValue([]),
            getValidSensorMacs: jest.fn()
            .mockResolvedValue([mockedSensorDAO.macAddress])
        }));
        const result = await getAllOutliersOfNetwork(
            mockedNetworkDAO.code,
            [mockedSensorDAO.macAddress],
            "2025-10-01T12:00:00Z",
            "2026-10-01T13:00:00Z",
        );
        expect(result).toEqual([{
            sensorMacAddress: mockedSensorDAO.macAddress
        }]);
    });

    it("getAllOutliersOfNetwork: repository integration without dates", async () => {
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getAllMeasurementsOfNetwork: jest.fn()
            .mockResolvedValue([mockedMeasurement1DAO,
                                mockedMeasurement2DAO,
                                mockedMeasurement3DAO,
                                mockedMeasurement4DAO,
                                mockedMeasurement5DAO,
                                mockedMeasurement6DAO]),
            getValidSensorMacs: jest.fn()
            .mockResolvedValue([mockedSensorDAO.macAddress])
        }));
        const result = await getAllOutliersOfNetwork(
            mockedNetworkDAO.code,
            [mockedSensorDAO.macAddress],
        );
        expect(result).toEqual([
            {
                sensorMacAddress: mockedAllMeasurementsDTO.sensorMacAddress,
                stats: mockedAllMeasurementsDTO.stats,
                measurements: [
                    mockedMeasurementDTO6
                ]
            }
        ]);
    });

})