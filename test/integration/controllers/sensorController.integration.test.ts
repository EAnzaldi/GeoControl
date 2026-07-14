import {SensorRepository} from "@repositories/SensorRepository";
import {createSensor, deleteSensor, getAllSensors, getSensor, updateSensor} from "@controllers/sensorController";
import {NotFoundError} from "@errors/NotFoundError";
import {SensorDAO} from "@dao/SensorDAO";
import {GatewayDAO} from "@dao/GatewayDAO";
import {NetworkDAO} from "@dao/NetworkDAO";
import {Sensor} from "@dto/Sensor";
import { ConflictError } from "@models/errors/ConflictError";

jest.mock("@repositories/SensorRepository")

describe("SensorController integration", () => {
    const fakeNetworkDAO: NetworkDAO = {
        code: "NET00",
        name: "Test Network",
        description: "Test Description",
        gateways: []
    }

    const fakeGatewayDAO: GatewayDAO = {
        macAddress: "00:00:00:00:00:01",
        name: "Test Gateway",
        description: "Test Description",
        network: fakeNetworkDAO,
        sensors: []
    }
    
    const fakeSensorDAO: SensorDAO = {
        macAddress: "00:11:22:33:44:55",
        name: "Test Sensor",
        description: "Test Description",
        variable: "temperature",
        unit: "C",
        gateway: fakeGatewayDAO,
        measurements:[]
    
    };

    it("get Sensor: mapperService integration", async () => {
        const fakeNetworkDAO: NetworkDAO = {
            code: "NET00",
            name: "Test Network",
            description: "Test Description",
            gateways: []
        }

        const fakeGatewayDAO: GatewayDAO = {
            macAddress: "00:00:00:00:00:01",
            name: "Test Gateway",
            description: "Test Description",
            network: fakeNetworkDAO,
            sensors: []
        };

        const fakeSensorDAO: SensorDAO = {
            macAddress: "00:11:22:33:44:55",
            name: "Test Sensor",
            description: "Test Description",
            variable: "temperature",
            unit: "C",
            gateway: fakeGatewayDAO,
            measurements:[]
        };

        const expectedDTO: Sensor = {
            macAddress: fakeSensorDAO.macAddress,
            name: fakeSensorDAO.name,
            description: fakeSensorDAO.description,
            variable: fakeSensorDAO.variable,
            unit: fakeSensorDAO.unit
        };

        (SensorRepository as jest.Mock).mockImplementation(() => ({
            getSensor: jest.fn().mockResolvedValue(fakeSensorDAO)
        }));

        const result = await getSensor("NET00", "00:00:00:00:00:01",  "00:11:22:33:44:55");

        expect(result).toEqual(expectedDTO);
    })

// GET SENSOR------------------------------------------------------------------------------------------------------------
    it("get Sensor: repository integration", async () => {

        (SensorRepository as jest.Mock).mockImplementation(() => ({
            getSensor: jest.fn().mockResolvedValue(fakeSensorDAO)
        }));

        const result = await getSensor("NET00", "00:00:00:00:00:01",  "00:11:22:33:44:55");

        expect(result).toEqual({
            macAddress: fakeSensorDAO.macAddress,
            name: fakeSensorDAO.name,
            description: fakeSensorDAO.description,
            variable: fakeSensorDAO.variable,
            unit: fakeSensorDAO.unit
        });
    })

    it("get Sensor: repository throws NotFoundError", async () => {
        (SensorRepository as jest.Mock).mockImplementation(() => ({
            getSensor: jest.fn().mockRejectedValue(new NotFoundError("Network/Gateway/Sensor not found"))
        }));

        await expect(getSensor("NET00", "00:00:00:00:00:01","00:11:22:33:44:55")).rejects.toThrow(NotFoundError);
    })

// CREATE SENSOR--------------------------------------------------------------------------------------------------------------
    it("create Sensor: repository integration", async () => {
        const fakeSensorDTO: Sensor = {
            macAddress: "00:11:22:33:44:55",
            name: "Test Sensor",
            description: "Test Description",
            variable: "temperature",
            unit: "C",
        };

        (SensorRepository as jest.Mock).mockImplementation(() => ({
            createSensor: jest.fn().mockResolvedValue(fakeSensorDAO)
        }));

        await expect(createSensor(fakeSensorDTO, "NET00", "00:00:00:00:00:01" )).resolves.toBeUndefined()
    })

    it("create Sensor: repository throws ConflictError", async () => {
         const fakeSensorDTO: Sensor = {
            macAddress: "00:11:22:33:44:55",
            name: "Test Sensor",
            description: "Test Description",
            variable: "temperature",
            unit: "C",
        };
        (SensorRepository as jest.Mock).mockImplementation(() => ({
            createSensor: jest.fn().mockRejectedValue(new ConflictError("Sensor mac address already in use"))
        }));
        await expect(createSensor(fakeSensorDTO, "NET00", "00:00:00:00:00:01")).rejects.toThrow(ConflictError);
});

    it("create Sensor: repository throws NotFoundError", async () => {
         const fakeSensorDTO: Sensor = {
            macAddress: "00:11:22:33:44:55",
            name: "Test Sensor",
            description: "Test Description",
            variable: "temperature",
            unit: "C",
        };
        (SensorRepository as jest.Mock).mockImplementation(() => ({
            createSensor: jest.fn().mockRejectedValue(new NotFoundError("Network/Gateway not found"))
        }));
        await expect(createSensor(fakeSensorDTO, "NET00", "00:00:00:00:00:01")).rejects.toThrow(NotFoundError);
});

// GET ALL SENSORS-----------------------------------------------------------------------------------------------------------------------------
    it("get All Sensors: repository integration", async () => {

        const fakeSensorDTO: Sensor = {
            macAddress: "00:11:22:33:44:55",
            name: "Test Sensor",
            description: "Test Description",
            variable: "temperature",
            unit: "C",
        };
        const fakeSensorDAOs: SensorDAO[] = [fakeSensorDAO];

        (SensorRepository as jest.Mock).mockImplementation(() => ({
            getAllSensors: jest.fn().mockResolvedValue(fakeSensorDAOs)
        }));

        const result = await getAllSensors("NET00", "00:00:00:00:00:01");


        expect(result).toEqual([fakeSensorDTO]);
    });

    it("get All Sensors: repository integration with empty array", async () => {
            const fakeSensorDAOs: SensorDAO[] = [];
    
            (SensorRepository as jest.Mock).mockImplementation(() => ({
                getAllSensors: jest.fn().mockResolvedValue(fakeSensorDAOs)
            }));
    
            const result = await getAllSensors("NET00", "00:00:00:00:00:01");
    
            expect(result).toEqual([]);
        });

    it("get All Sensors: repository throws NotFoundError", async () => {
            (SensorRepository as jest.Mock).mockImplementation(() => ({
                getAllSensors: jest.fn().mockRejectedValue(new NotFoundError("Network/Gateway not found"))
            }));
    
            await expect(getAllSensors("NET00", "00:00:00:00:00:01")).rejects.toThrow(NotFoundError);
        });


// DELETE SENSOR------------------------------------------------------------------------------------------------------------------------------------------
    it("delete Sensor: repository integration", async () => {
        (SensorRepository as jest.Mock).mockImplementation(() => ({
            deleteSensor: jest.fn().mockResolvedValue(undefined)
        }));

        await expect(deleteSensor("NET00", "00:00:00:00:00:01", "00:11:22:33:44:55")).resolves.toBeUndefined();
    })

    it("delete Sensor: repository throws NotFoundError", async () => {
            (SensorRepository as jest.Mock).mockImplementation(() => ({
                deleteSensor: jest.fn().mockRejectedValue(new NotFoundError("Network/Gateway/Sensor not found"))
            }));
    
            await expect(deleteSensor("NET00","00:00:00:00:00:01","00:11:22:33:44:55")).rejects.toThrow(NotFoundError);
        });
    
// UPDATE SENSOR--------------------------------------------------------------------------------------------------------------------------------------------
    it("update Sensor: repository integration", async () => {
        const fakeSensorDTO: Sensor = {
            macAddress: "11:11:22:33:44:55",
            name: "Updated Sensor",
            description: "Updated description",
            variable: "Updated variable",
            unit: "Updated unit"

        };

        (SensorRepository as jest.Mock).mockImplementation(() => ({
            updateSensor: jest.fn().mockResolvedValue(undefined)
        }));

        await expect(updateSensor("NET00", "00:00:00:00:00:01","00:11:22:33:44:55", fakeSensorDTO)).resolves.toBeUndefined();
    });

     it("update Sensor: repository throws NotFoundError", async () => {
        const fakeSensorDTO: Sensor = {
            macAddress: "11:11:22:33:44:55",
            name: "Updated Sensor",
            description: "Updated description",
            variable: "Updated variable",
            unit: "Updated unit"

        };

        (SensorRepository as jest.Mock).mockImplementation(() => ({
            updateSensor: jest.fn().mockRejectedValue(new NotFoundError("Network/Gateway/Sensor not found"))
        }));

        await expect(updateSensor("NET00", "00:00:00:00:00:01","00:11:22:33:44:55", fakeSensorDTO)).rejects.toThrow(NotFoundError);
    });

    
     it("update Sensor: repository throws ConflictError", async () => {
        const fakeSensorDTO: Sensor = {
            macAddress: "11:11:22:33:44:55",
            name: "Updated Sensor",
            description: "Updated description",
            variable: "Updated variable",
            unit: "Updated unit"

        };

        (SensorRepository as jest.Mock).mockImplementation(() => ({
            updateSensor: jest.fn().mockRejectedValue(new ConflictError("Sensor mac address already in use"))
        }));

        await expect(updateSensor("NET00", "00:00:00:00:00:01","00:11:22:33:44:55", fakeSensorDTO)).rejects.toThrow(ConflictError);
    });



})