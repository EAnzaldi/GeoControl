import { NetworkDAO } from "@models/dao/NetworkDAO";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { SensorDAO } from "@models/dao/SensorDAO";
import { MeasurementDAO } from "@models/dao/MeasurementDAO";
import { ConflictError } from "@models/errors/ConflictError";
import { NotFoundError } from "@models/errors/NotFoundError";
import { GatewayRepository } from "@repositories/GatewayRepository";
import { NetworkRepository } from "@repositories/NetworkRepository";
import { SensorRepository } from "@repositories/SensorRepository";
import { MeasurementRepository } from "@repositories/MeasurementRepository";
import {
    closeTestDataSource,
    initializeTestDataSource,
    TestDataSource
} from "@test/setup/test-datasource";

const mockNetworkFind = jest.fn();
const mockGatewayFind = jest.fn();
const mockSensorFind = jest.fn();
const mockMeasurementRetrieve = jest.fn();
const mockMeasurementStore = jest.fn();


jest.mock("@database", () => ({
      AppDataSource: {
        getRepository: (entity: any) => {
            if (entity.name === 'NetworkDAO') {
                return {find: mockNetworkFind};
            }
            if (entity.name === 'GatewayDAO') {
                return {
                    find: mockGatewayFind,
                };
            }
            if (entity.name === 'SensorDAO') {
                return {
                  find: mockSensorFind
                };
            }
            if (entity.name === 'MeasurementDAO') {
                return {
                    find: mockMeasurementRetrieve,
                    save: mockMeasurementStore,
                };
            }
            return {};
        }
    }
}));

//testare utc

describe("MeasurementRepository mocked", () => {
    const repo = new MeasurementRepository();

    beforeEach(() => {
        jest.resetAllMocks();
    });

    it("should retrieve measurements for a set of sensor of a specific network", async () => {

        const network = new NetworkDAO();
        const gateway1 = new GatewayDAO();
        const gateway2 = new GatewayDAO();
        const sensor1 = new SensorDAO();
        const sensor2 = new SensorDAO();
        const measurement1 = new MeasurementDAO();
        const measurement2 = new MeasurementDAO();

        network.code = "NET00";
        gateway1.macAddress = "00:11:22:33:44:55";
        gateway2.macAddress = "66:77:88:99:AA:BB";
        sensor1.macAddress = "AA:BB:CC:DD:EE:FF";

        network.gateways = [gateway1, gateway2];
        gateway1.network = network;
        gateway2.network = network;
        gateway1.sensors = [sensor1];
        gateway2.sensors = [sensor2];
        sensor1.gateway = gateway1;
        sensor2.gateway = gateway2;
        sensor1.measurements = [measurement1];
        sensor2.measurements = [measurement2];
        measurement1.sensor = sensor1;
        measurement2.sensor = sensor2;
        measurement1.createdAt = new Date("2023-01-01T00:00:00Z");
        measurement2.createdAt = new Date("2023-01-02T00:00:00Z");
        measurement1.value = 10;
        measurement2.value = 20;

        mockNetworkFind.mockResolvedValue([network]);
        mockGatewayFind.mockResolvedValue([gateway1, gateway2]);
        mockSensorFind.mockResolvedValue([sensor1, sensor2]);
        mockMeasurementRetrieve.mockResolvedValue([measurement1, measurement2]);

        await expect(repo.getAllMeasurementsOfNetwork(
            network.code, [sensor1.macAddress, sensor2.macAddress],
            new Date("2020-01-01T00:00:00Z"), new Date("2025-01-02T00:00:00Z")
        )).resolves.toEqual([measurement1, measurement2]);
    })

    it("should throw NotFoundError if network does not exist", async () => {
        mockNetworkFind.mockResolvedValue([]);

        await expect(repo.getAllMeasurementsOfNetwork("NET00")).rejects.toThrow(NotFoundError);
    });

    it("should retrieve measurements for every sensor of a specific network", async () => {
        const network = new NetworkDAO();
        const gateway1 = new GatewayDAO();
        const gateway2 = new GatewayDAO();
        const sensor1 = new SensorDAO();
        const sensor2 = new SensorDAO();
        const measurement1 = new MeasurementDAO();
        const measurement2 = new MeasurementDAO();

        network.code = "NET00";
        gateway1.macAddress = "00:11:22:33:44:55";
        gateway2.macAddress = "66:77:88:99:AA:BB";
        sensor1.macAddress = "AA:BB:CC:DD:EE:FF";
        sensor2.macAddress = "FF:EE:DD:CC:BB:AA";

        network.gateways = [gateway1, gateway2];
        gateway1.network = network;
        gateway2.network = network;
        gateway1.sensors = [sensor1];
        gateway2.sensors = [sensor2];
        sensor1.gateway = gateway1;
        sensor2.gateway = gateway2;
        sensor1.measurements = [measurement1];
        sensor2.measurements = [measurement2];
        measurement1.sensor = sensor1;
        measurement2.sensor = sensor2;
        measurement1.createdAt = new Date("2023-01-01T00:00:00Z");
        measurement2.createdAt = new Date("2023-01-02T00:00:00Z");
        measurement1.value = 10;
        measurement2.value = 20;

        mockNetworkFind.mockResolvedValue([network]);
        mockMeasurementRetrieve.mockResolvedValue([measurement1, measurement2]);

        await expect(repo.getAllMeasurementsOfNetwork(network.code)).resolves.toEqual([measurement1, measurement2]);
    });

    it("should not retrieve measurements because out of range", async () => {
        const network = new NetworkDAO();
        const gateway1 = new GatewayDAO();
        const gateway2 = new GatewayDAO();
        const sensor1 = new SensorDAO();
        const sensor2 = new SensorDAO();
        const measurement1 = new MeasurementDAO();
        const measurement2 = new MeasurementDAO();

        network.code = "NET00";
        gateway1.macAddress = "00:11:22:33:44:55";
        gateway2.macAddress = "66:77:88:99:AA:BB";
        sensor1.macAddress = "AA:BB:CC:DD:EE:FF";
        sensor2.macAddress = "FF:EE:DD:CC:BB:AA";

        network.gateways = [gateway1, gateway2];
        gateway1.network = network;
        gateway2.network = network;
        gateway1.sensors = [sensor1];
        gateway2.sensors = [sensor2];
        sensor1.gateway = gateway1;
        sensor2.gateway = gateway2;
        sensor1.measurements = [measurement1];
        sensor2.measurements = [measurement2];
        measurement1.sensor = sensor1;
        measurement2.sensor = sensor2;
        measurement1.createdAt = new Date("2023-01-01T00:00:00Z");
        measurement2.createdAt = new Date("2023-01-02T00:00:00Z");
        measurement1.value = 10;
        measurement2.value = 20;

        mockNetworkFind.mockResolvedValue([network]);
        mockSensorFind.mockResolvedValue([sensor1, sensor2]);
        mockMeasurementRetrieve.mockResolvedValue([]);

        await expect(repo.getAllMeasurementsOfNetwork(
          network.code, [sensor1.macAddress, sensor2.macAddress],
          new Date("2025-01-01T00:00:00Z"), new Date("2025-01-02T00:00:00Z")))
        .resolves.toEqual([]);
    });

    it("should retrieve only one measurement (only one in range)", async () => {
        const network = new NetworkDAO();
        const gateway1 = new GatewayDAO();
        const gateway2 = new GatewayDAO();
        const sensor1 = new SensorDAO();
        const sensor2 = new SensorDAO();
        const measurement1 = new MeasurementDAO();
        const measurement2 = new MeasurementDAO();

        network.code = "NET00";
        gateway1.macAddress = "00:11:22:33:44:55";
        gateway2.macAddress = "66:77:88:99:AA:BB";
        sensor1.macAddress = "AA:BB:CC:DD:EE:FF";
        sensor2.macAddress = "FF:EE:DD:CC:BB:AA";

        network.gateways = [gateway1, gateway2];
        gateway1.network = network;
        gateway2.network = network;
        gateway1.sensors = [sensor1];
        gateway2.sensors = [sensor2];
        sensor1.gateway = gateway1;
        sensor2.gateway = gateway2;
        sensor1.measurements = [measurement1];
        sensor2.measurements = [measurement2];
        measurement1.sensor = sensor1;
        measurement2.sensor = sensor2;
        measurement1.createdAt = new Date("2023-01-01T00:00:00Z");
        measurement2.createdAt = new Date("2024-01-02T00:00:00Z");
        measurement1.value = 10;
        measurement2.value = 20;

        mockNetworkFind.mockResolvedValue([network]);
        mockSensorFind.mockResolvedValue([sensor1, sensor2]);
        mockMeasurementRetrieve.mockResolvedValue([measurement1]);

        await expect(repo.getAllMeasurementsOfNetwork(
          network.code, [sensor1.macAddress, sensor2.macAddress],
          new Date("2023-01-01T00:00:00Z"), new Date("2023-02-01T00:00:00Z")))
        .resolves.toEqual([measurement1]);
    });

    it("should retrieve all measurements of a network >= startDate", async () => {
        const network = new NetworkDAO();
        const gateway = new GatewayDAO();
        const sensor = new SensorDAO();
        const measurement1 = new MeasurementDAO();
        const measurement2 = new MeasurementDAO();

        network.code = "NET00";
        gateway.macAddress = "00:11:22:33:44:55";
        sensor.macAddress = "AA:BB:CC:DD:EE:FF";

        network.gateways = [gateway];
        gateway.network = network;
        gateway.sensors = [sensor];
        sensor.gateway = gateway;

        measurement1.createdAt = new Date("2023-01-01T00:00:00Z");
        measurement2.createdAt = new Date("2025-03-02T00:00:00Z");
        measurement1.value = 10.7;
        measurement2.value = 20.22;

        sensor.measurements = [measurement1, measurement2];
        measurement1.sensor = sensor;
        measurement2.sensor = sensor;

        mockNetworkFind.mockResolvedValue([network]);
        mockGatewayFind.mockResolvedValue([gateway]);
        mockSensorFind.mockResolvedValue([sensor]);
        mockMeasurementRetrieve.mockResolvedValue([measurement1, measurement2]);

        await expect(repo.getAllMeasurementsOfNetwork(network.code, [sensor.macAddress],
            new Date("2022-01-01T00:00:00Z")))
            .resolves.toEqual([measurement1, measurement2]);
    });

    it("should retrieve all measurements of a network <= endDate", async () => {
        const network = new NetworkDAO();
        const gateway = new GatewayDAO();
        const sensor = new SensorDAO();
        const measurement1 = new MeasurementDAO();
        const measurement2 = new MeasurementDAO();

        network.code = "NET00";
        gateway.macAddress = "00:11:22:33:44:55";
        sensor.macAddress = "AA:BB:CC:DD:EE:FF";

        network.gateways = [gateway];
        gateway.network = network;
        gateway.sensors = [sensor];
        sensor.gateway = gateway;

        measurement1.createdAt = new Date("2023-01-01T00:00:00Z");
        measurement2.createdAt = new Date("2025-03-02T00:00:00Z");
        measurement1.value = 10.7;
        measurement2.value = 20.22;

        sensor.measurements = [measurement1, measurement2];
        measurement1.sensor = sensor;
        measurement2.sensor = sensor;

        mockNetworkFind.mockResolvedValue([network]);
        mockGatewayFind.mockResolvedValue([gateway]);
        mockSensorFind.mockResolvedValue([sensor]);
        mockMeasurementRetrieve.mockResolvedValue([measurement1, measurement2]);

        await expect(repo.getAllMeasurementsOfNetwork(network.code, [sensor.macAddress], undefined,
            new Date("2026-01-01T00:00:00Z")))
            .resolves.toEqual([measurement1, measurement2]);
    });

    it("stores measurement for a sensor", async () => {
        const network = new NetworkDAO();
        const gateway = new GatewayDAO();
        const sensor = new SensorDAO();
        const measurement1 = new MeasurementDAO();
        const measurement2 = new MeasurementDAO();

        network.code = "NET00";
        gateway.macAddress = "00:11:22:33:44:55";
        sensor.macAddress = "AA:BB:CC:DD:EE:FF";

        network.gateways = [gateway];
        gateway.network = network;
        gateway.sensors = [sensor];
        sensor.gateway = gateway;

        const date1 = new Date("2023-01-01T00:00:00Z");
        const date2 = new Date("2024-02-02T00:00:00Z");
        const value1 = 15;
        const value2 = 20.5;
        measurement1.createdAt = date1;
        measurement2.createdAt = date2;
        measurement1.value = value1;
        measurement2.value = value2;

        const measurements: Map<Date, number> = new Map();
        measurements.set(date1, value1);
        measurements.set(date2, value2);

        mockNetworkFind.mockResolvedValue([network]);
        mockGatewayFind.mockResolvedValue([gateway]);
        mockSensorFind.mockResolvedValue([sensor]);
        mockMeasurementStore.mockResolvedValue([measurement1, measurement2]);

      await expect(repo.storeMeasurements(network.code, gateway.macAddress, sensor.macAddress, measurements))
        .resolves.toEqual([measurement1, measurement2]);
    });

    it("should throw NotFoundError if network does not exist when storing measurements", async () => {
        mockNetworkFind.mockResolvedValue([]);
        mockGatewayFind.mockResolvedValue([]);
        mockSensorFind.mockResolvedValue([]);

        await expect(repo.storeMeasurements("NET00", "00:11:22:33:44:55", "AA:BB:CC:DD:EE:FF", new Map<Date, number>()))
            .rejects.toThrow(NotFoundError);
    });

    it("should throw NotFoundError if gateway does not exist when storing measurements", async () => {
        const network = new NetworkDAO();

        network.code = "NET00";

        mockNetworkFind.mockResolvedValue([network]);
        mockGatewayFind.mockResolvedValue([]);
        mockSensorFind.mockResolvedValue([]);

        await expect(repo.storeMeasurements("NET00", "00:11:22:33:44:55", "AA:BB:CC:DD:EE:FF", new Map<Date, number>()))
            .rejects.toThrow(NotFoundError);
    });

    it("should throw NotFoundError if sensor does not exist when storing measurements", async () => {
        const network = new NetworkDAO();
        const gateway = new GatewayDAO();

        network.code = "NET00";
        gateway.macAddress = "00:11:22:33:44:55";

        mockNetworkFind.mockResolvedValue([network]);
        mockGatewayFind.mockResolvedValue([gateway]);
        mockSensorFind.mockResolvedValue([]);

        await expect(repo.storeMeasurements("NET00", "00:11:22:33:44:55", "AA:BB:CC:DD:EE:FF", new Map<Date, number>()))
            .rejects.toThrow(NotFoundError);
    });

    it("should retrieve all measurements of a sensor", async () => {
        const network = new NetworkDAO();
        const gateway = new GatewayDAO();
        const sensor = new SensorDAO();
        const measurement1 = new MeasurementDAO();
        const measurement2 = new MeasurementDAO();

        network.code = "NET00";
        gateway.macAddress = "00:11:22:33:44:55";
        sensor.macAddress = "AA:BB:CC:DD:EE:FF";

        network.gateways = [gateway];
        gateway.network = network;
        gateway.sensors = [sensor];
        sensor.gateway = gateway;

        measurement1.createdAt = new Date("2023-01-01T00:00:00Z");
        measurement2.createdAt = new Date("2025-03-02T00:00:00Z");
        measurement1.value = 10.7;
        measurement2.value = 20.22;

        sensor.measurements = [measurement1, measurement2];
        measurement1.sensor = sensor;
        measurement2.sensor = sensor;

        mockNetworkFind.mockResolvedValue([network]);
        mockGatewayFind.mockResolvedValue([gateway]);
        mockSensorFind.mockResolvedValue([sensor]);
        mockMeasurementRetrieve.mockResolvedValue([measurement1, measurement2]);

      await expect(repo.getAllMeasurementsOfSensor(network.code, gateway.macAddress, sensor.macAddress))
          .resolves.toEqual([measurement1, measurement2]);
    });

    it("should throw NotFoundError if sensor does not exist when retrieving measurements", async () => {
        const network = new NetworkDAO();
        const gateway = new GatewayDAO();

        network.code = "NET00";
        gateway.macAddress = "00:11:22:33:44:55";

        mockNetworkFind.mockResolvedValue([network]);
        mockGatewayFind.mockResolvedValue([gateway]);
        mockSensorFind.mockResolvedValue([]);

        await expect(repo.getAllMeasurementsOfSensor(network.code, gateway.macAddress, "AA:BB:CC:DD:EE:FF"))
            .rejects.toThrow(NotFoundError);
    });

    it("should throw NotFoundError if gateway does not exist when retrieving measurements", async () => {
        const network = new NetworkDAO();
        const sensor = new SensorDAO();

        network.code = "NET00";
        sensor.macAddress = "AA:BB:CC:DD:EE:FF";

        mockNetworkFind.mockResolvedValue([network]);
        mockGatewayFind.mockResolvedValue([]);
        mockSensorFind.mockResolvedValue([sensor]);

        await expect(repo.getAllMeasurementsOfSensor(network.code, "00:11:22:33:44:55", sensor.macAddress))
            .rejects.toThrow(NotFoundError);
    });

    it("should throw NotFoundError if network does not exist when retrieving measurements", async () => {
        mockNetworkFind.mockResolvedValue([]);
        mockGatewayFind.mockResolvedValue([]);
        mockSensorFind.mockResolvedValue([]);

        await expect(repo.getAllMeasurementsOfSensor("NET00", "00:11:22:33:44:55", "AA:BB:CC:DD:EE:FF"))
            .rejects.toThrow(NotFoundError);
    });

    it("should retrieve all meaurements of a sensor in range", async () => {
        const network = new NetworkDAO();
        const gateway = new GatewayDAO();
        const sensor = new SensorDAO();
        const measurement1 = new MeasurementDAO();
        const measurement2 = new MeasurementDAO();

        network.code = "NET00";
        gateway.macAddress = "00:11:22:33:44:55";
        sensor.macAddress = "AA:BB:CC:DD:EE:FF";

        network.gateways = [gateway];
        gateway.network = network;
        gateway.sensors = [sensor];
        sensor.gateway = gateway;

        measurement1.createdAt = new Date("2023-01-01T00:00:00Z");
        measurement2.createdAt = new Date("2025-03-02T00:00:00Z");
        measurement1.value = 10.7;
        measurement2.value = 20.22;

        sensor.measurements = [measurement1, measurement2];
        measurement1.sensor = sensor;
        measurement2.sensor = sensor;

        mockNetworkFind.mockResolvedValue([network]);
        mockGatewayFind.mockResolvedValue([gateway]);
        mockSensorFind.mockResolvedValue([sensor]);
        mockMeasurementRetrieve.mockResolvedValue([measurement1]);

        await expect(repo.getAllMeasurementsOfSensor(network.code, gateway.macAddress, sensor.macAddress,
            new Date("2022-01-01T00:00:00Z"), new Date("2023-01-01T00:00:00Z")))
            .resolves.toEqual([measurement1]);
    });

    it("should retrieve all measurements of a sensor >= startDate", async () => {
        const network = new NetworkDAO();
        const gateway = new GatewayDAO();
        const sensor = new SensorDAO();
        const measurement1 = new MeasurementDAO();
        const measurement2 = new MeasurementDAO();

        network.code = "NET00";
        gateway.macAddress = "00:11:22:33:44:55";
        sensor.macAddress = "AA:BB:CC:DD:EE:FF";

        network.gateways = [gateway];
        gateway.network = network;
        gateway.sensors = [sensor];
        sensor.gateway = gateway;

        measurement1.createdAt = new Date("2023-01-01T00:00:00Z");
        measurement2.createdAt = new Date("2025-03-02T00:00:00Z");
        measurement1.value = 10.7;
        measurement2.value = 20.22;

        sensor.measurements = [measurement1, measurement2];
        measurement1.sensor = sensor;
        measurement2.sensor = sensor;

        mockNetworkFind.mockResolvedValue([network]);
        mockGatewayFind.mockResolvedValue([gateway]);
        mockSensorFind.mockResolvedValue([sensor]);
        mockMeasurementRetrieve.mockResolvedValue([measurement1, measurement2]);

        await expect(repo.getAllMeasurementsOfSensor(network.code, gateway.macAddress, sensor.macAddress,
            new Date("2022-01-01T00:00:00Z")))
            .resolves.toEqual([measurement1, measurement2]);
    });

    it("should retrieve all measurements of a sensor <= endDate", async () => {
        const network = new NetworkDAO();
        const gateway = new GatewayDAO();
        const sensor = new SensorDAO();
        const measurement1 = new MeasurementDAO();
        const measurement2 = new MeasurementDAO();

        network.code = "NET00";
        gateway.macAddress = "00:11:22:33:44:55";
        sensor.macAddress = "AA:BB:CC:DD:EE:FF";

        network.gateways = [gateway];
        gateway.network = network;
        gateway.sensors = [sensor];
        sensor.gateway = gateway;

        measurement1.createdAt = new Date("2023-01-01T00:00:00Z");
        measurement2.createdAt = new Date("2025-03-02T00:00:00Z");
        measurement1.value = 10.7;
        measurement2.value = 20.22;

        sensor.measurements = [measurement1, measurement2];
        measurement1.sensor = sensor;
        measurement2.sensor = sensor;

        mockNetworkFind.mockResolvedValue([network]);
        mockGatewayFind.mockResolvedValue([gateway]);
        mockSensorFind.mockResolvedValue([sensor]);
        mockMeasurementRetrieve.mockResolvedValue([measurement1, measurement2]);

        await expect(repo.getAllMeasurementsOfSensor(network.code, gateway.macAddress, sensor.macAddress, undefined,
            new Date("2026-01-01T00:00:00Z")))
            .resolves.toEqual([measurement1, measurement2]);
    });

    it("should retrieve all valid sensor macs of a network", async () => {
        const network1 = new NetworkDAO();
        const network2 = new NetworkDAO();
        const gateway1 = new GatewayDAO();
        const gateway2 = new GatewayDAO();
        const sensor1 = new SensorDAO();
        const sensor2 = new SensorDAO();
        const sensor3 = new SensorDAO();

        network1.code = "NET01";
        network2.code = "NET02";
        gateway1.macAddress = "00:11:22:33:44:55";
        gateway2.macAddress = "66:77:88:99:AA:BB";
        sensor1.macAddress = "AA:BB:CC:DD:EE:FF";
        sensor2.macAddress = "FF:EE:DD:CC:BB:AA";
        sensor3.macAddress = "11:22:33:44:55:66";

        network1.gateways = [gateway1];
        network2.gateways = [gateway2];
        gateway1.network = network1;
        gateway2.network = network2;
        gateway1.sensors = [sensor1,sensor2];
        gateway2.sensors = [sensor3];
        sensor1.gateway = gateway1;
        sensor2.gateway = gateway1;
        sensor3.gateway = gateway2;

        mockNetworkFind.mockResolvedValue([network1]);
        mockGatewayFind.mockResolvedValue([gateway1]);
        mockSensorFind.mockResolvedValue([sensor1,sensor2]);

      await expect(repo.getValidSensorMacs(network1.code, [sensor1.macAddress, sensor2.macAddress, sensor3.macAddress]))
          .resolves.toEqual([sensor1.macAddress, sensor2.macAddress]);
    });

    it("should throw NotFoundError if network does not exist when retrieving valid sensor macs", async () => {
        mockNetworkFind.mockResolvedValue([]);
        mockGatewayFind.mockResolvedValue([]);
        mockSensorFind.mockResolvedValue([]);

        await expect(repo.getValidSensorMacs("NET00", ["AA:BB:CC:DD:EE:FF"]))
            .rejects.toThrow(NotFoundError);
    });

    it("should retrieve all sensors of a network", async () => {
        const network = new NetworkDAO();
        const gateway1 = new GatewayDAO();
        const gateway2 = new GatewayDAO();
        const sensor1 = new SensorDAO();
        const sensor2 = new SensorDAO();
        const sensor3 = new SensorDAO();

        network.code = "NET01";
        gateway1.macAddress = "00:11:22:33:44:55";
        gateway2.macAddress = "66:77:88:99:AA:BB";
        sensor1.macAddress = "AA:BB:CC:DD:EE:FF";
        sensor2.macAddress = "FF:EE:DD:CC:BB:AA";
        sensor3.macAddress = "11:22:33:44:55:66";

        network.gateways = [gateway1,gateway2];
        gateway1.network = network;
        gateway2.network = network;
        gateway1.sensors = [sensor1,sensor2];
        gateway2.sensors = [sensor3];
        sensor1.gateway = gateway1;
        sensor2.gateway = gateway1;
        sensor3.gateway = gateway2;

        mockNetworkFind.mockResolvedValue([network]);
        mockGatewayFind.mockResolvedValue([gateway1,gateway2]);
        mockSensorFind.mockResolvedValue([sensor1,sensor2,sensor3]);

      await expect(repo.getValidSensorMacs(network.code, new Array<string>()))
          .resolves.toEqual([sensor1.macAddress, sensor2.macAddress, sensor3.macAddress]);
    });
    
});
