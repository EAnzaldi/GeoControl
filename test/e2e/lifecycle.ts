import {initializeTestDataSource, closeTestDataSource} from "@test/setup/test-datasource";
import {UserRepository} from "@repositories/UserRepository";
import {UserType} from "@models/UserType";
import {NetworkRepository} from "@repositories/NetworkRepository";
import {GatewayRepository} from "@repositories/GatewayRepository";
import {SensorRepository} from "@repositories/SensorRepository";
import {MeasurementRepository} from "@repositories/MeasurementRepository";

export const TEST_USERS = {
    admin: {username: "admin", password: "adminpass", type: UserType.Admin},
    operator: {username: "operator", password: "operatorpass", type: UserType.Operator},
    viewer: {username: "viewer", password: "viewerpass", type: UserType.Viewer}
};

export const TEST_NETWORKS = {
    network1: {code: "NET001", name: "Network 1", description: "Network test - 1"},
    network2: {code: "NET002", name: "Network 2", description: "Network test - 2"},
    network3: {code: "NET003", name: "Network 3", description: "Network test - 3"}
}

export const TEST_GATEWAYS = {
    gateway1: {macAddress: "00:11:22:33:44", name: "Gateway 1", description: "Gateway test - 1", networkCode: "NET001"},
    gateway2: {macAddress: "01:12:23:34:45", name: "Gateway 2", description: "Gateway test - 2", networkCode: "NET001"},
    gateway3: {macAddress: "02:13:24:35:46", name: "Gateway 3", description: "Gateway test - 3", networkCode: "NET002"},
};

export const TEST_SENSORS = {
    sensor1: {macAddress: "11:11:22:22:00", name: "Sensor 1", description: "Sensor test - 1", variable:"temperature 1", unit:"c", networkCode:"NET001", gatewayMac: "00:11:22:33:44"},
    sensor2: {macAddress: "22:22:33:33:00", name: "Sensor 2", description: "Sensor test - 2", variable:"temperature 2", unit:"c", networkCode:"NET001", gatewayMac: "00:11:22:33:44" },
    sensor3: {macAddress: "33:33:44:44:00", name: "Sensor 3", description: "Sensor test - 3", variable:"temperature 3", unit:"c", networkCode:"NET001", gatewayMac: "00:11:22:33:44"},
};

export const TEST_MEASUREMENT = {
    measurement1: {createdAt: new Date("2023-10-01T10:00:00Z"), value: 25.0},
    measurement2: {createdAt: new Date("2023-10-01T11:00:00Z"), value: 26.0},
    measurement3: {createdAt: new Date("2023-11-01T10:30:00Z"), value: 24.5},
    measurement4: {createdAt: new Date("2023-11-01T11:30:00Z"), value: 25.0},
    measurement5: {createdAt: new Date("2023-12-01T10:15:00Z"), value: 23.5},
    measurement6: {createdAt: new Date("2023-12-01T11:15:00Z"), value: 27.0},
    measurement7: {createdAt: new Date("2023-12-01T12:15:00Z"), value: 100.0},
};

export const TEST_MEASUREMENTS = {
    measurements1: {networkCode: "NET001", gatewayMac: "00:11:22:33:44", sensorMac: "11:11:22:22:00",
                    measurements: [
                        TEST_MEASUREMENT.measurement1, TEST_MEASUREMENT.measurement2, TEST_MEASUREMENT.measurement3,
                        TEST_MEASUREMENT.measurement4, TEST_MEASUREMENT.measurement5, TEST_MEASUREMENT.measurement6,
                        TEST_MEASUREMENT.measurement7]}
};

export async function beforeAllE2e() {
    await initializeTestDataSource();

    // Create test users
    const repoUser = new UserRepository();
    await repoUser.createUser(
        TEST_USERS.admin.username,
        TEST_USERS.admin.password,
        TEST_USERS.admin.type
    );
    await repoUser.createUser(
        TEST_USERS.operator.username,
        TEST_USERS.operator.password,
        TEST_USERS.operator.type
    );
    await repoUser.createUser(
        TEST_USERS.viewer.username,
        TEST_USERS.viewer.password,
        TEST_USERS.viewer.type
    );


    // Create test networks
    const repoNetwork = new NetworkRepository();
    await repoNetwork.createNetwork(
        TEST_NETWORKS.network1.code,
        TEST_NETWORKS.network1.name,
        TEST_NETWORKS.network1.description
    );
    await repoNetwork.createNetwork(
        TEST_NETWORKS.network2.code,
        TEST_NETWORKS.network2.name,
        TEST_NETWORKS.network2.description
    );
    await repoNetwork.createNetwork(
        TEST_NETWORKS.network3.code,
        TEST_NETWORKS.network3.name,
        TEST_NETWORKS.network3.description
    );

    // Create test gateways
    const repoGateway = new GatewayRepository();
    await repoGateway.createGateway(
        TEST_GATEWAYS.gateway1.macAddress,
        TEST_GATEWAYS.gateway1.name,
        TEST_GATEWAYS.gateway1.description,
        TEST_GATEWAYS.gateway1.networkCode
    );
    await repoGateway.createGateway(
        TEST_GATEWAYS.gateway2.macAddress,
        TEST_GATEWAYS.gateway2.name,
        TEST_GATEWAYS.gateway2.description,
        TEST_GATEWAYS.gateway2.networkCode
    );
    await repoGateway.createGateway(
        TEST_GATEWAYS.gateway3.macAddress,
        TEST_GATEWAYS.gateway3.name,
        TEST_GATEWAYS.gateway3.description,
        TEST_GATEWAYS.gateway3.networkCode
    );

      // Create test sensors
    const repoSensor = new SensorRepository();
    await repoSensor.createSensor(
        TEST_SENSORS.sensor1.macAddress,
        TEST_SENSORS.sensor1.name,
        TEST_SENSORS.sensor1.description,
        TEST_SENSORS.sensor1.variable,
        TEST_SENSORS.sensor1.unit,
        TEST_SENSORS.sensor1.networkCode,
        TEST_SENSORS.sensor1.gatewayMac,
    );
     await repoSensor.createSensor(
        TEST_SENSORS.sensor2.macAddress,
        TEST_SENSORS.sensor2.name,
        TEST_SENSORS.sensor2.description,
        TEST_SENSORS.sensor2.variable,
        TEST_SENSORS.sensor2.unit,
        TEST_SENSORS.sensor2.networkCode,
        TEST_SENSORS.sensor2.gatewayMac,
    );
     await repoSensor.createSensor(
        TEST_SENSORS.sensor3.macAddress,
        TEST_SENSORS.sensor3.name,
        TEST_SENSORS.sensor3.description,
        TEST_SENSORS.sensor3.variable,
        TEST_SENSORS.sensor3.unit,
        TEST_SENSORS.sensor3.networkCode,
        TEST_SENSORS.sensor3.gatewayMac,
    );

    // Create test measurements
    const repoMeasurement = new MeasurementRepository();
    await repoMeasurement.storeMeasurements(
        TEST_MEASUREMENTS.measurements1.networkCode,
        TEST_MEASUREMENTS.measurements1.gatewayMac,
        TEST_MEASUREMENTS.measurements1.sensorMac,
        new Map(TEST_MEASUREMENTS.measurements1.measurements.map(m => [m.createdAt, m.value]))
    );
   
}

export async function afterAllE2e() {
    await closeTestDataSource();
}