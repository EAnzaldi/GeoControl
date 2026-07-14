import { SensorDAO } from "@dao/SensorDAO";
import { GatewayDAO } from "@dao/GatewayDAO";
import { NetworkDAO } from "@dao/NetworkDAO";
import { ConflictError } from "@models/errors/ConflictError";
import { NotFoundError } from "@models/errors/NotFoundError";
import { SensorRepository } from "@repositories/SensorRepository";
import { BadRequestError } from "@models/errors/BadRequestError";

const mockNetworkFindOne = jest.fn();
const mockNetworkFind = jest.fn();
const mockGatewayFind = jest.fn();
const mockFind = jest.fn();
const mockSave = jest.fn();
const mockRemove = jest.fn();
const mockUpdate = jest.fn();

jest.mock("@database", () => ({
    AppDataSource: {
      getRepository: (entity: any) => {
          if (entity.name === 'NetworkDAO') {
              return {
                find: mockNetworkFind,
                findOne: mockNetworkFindOne };
          }
          if (entity.name === 'GatewayDAO') {
              return {find: mockGatewayFind};
          }
          if (entity.name === 'SensorDAO') {
              return {
                  find: mockFind,
                  save: mockSave,
                  remove: mockRemove,
                  update: mockUpdate
              };
          }
          return {};
      }
  }
}));

describe("SensorRepository (mocked DB)", () => {
  const repo = new SensorRepository();

  beforeEach(() => {
    jest.resetAllMocks();
  });

    it("should return all sensors by gatewayMac and networkCode", async () => {
         const net = new NetworkDAO();
         const gateway = new GatewayDAO();
         const sensor1 = new SensorDAO();
         const sensor2 = new SensorDAO();

         net.code = "NET01";
         gateway.macAddress = "DE:AD:BE:EF:00:01";
         sensor1.macAddress = "71:B1:CE:01:C6:A9";
         sensor2.macAddress = "61:B1:CE:01:C6:B9";
         net.gateways = [gateway];
         gateway.network = net;
         gateway.sensors = [sensor1, sensor2];
         sensor1.gateway = gateway;
         sensor2.gateway = gateway;
         
         mockNetworkFind.mockResolvedValue([net]); 
         mockGatewayFind.mockResolvedValue([gateway]);
         mockFind.mockResolvedValue([sensor1,sensor2]);
       
        await expect(repo.getAllSensors("NET01","DE:AD:BE:EF:00:01"))
        .resolves
        .toHaveLength(2);
     });

    it("should throw 'NotFoundError' if NetworkCode/GatewayMac are not found", async () => {
          mockNetworkFind.mockResolvedValue([]);
  
          await expect(repo.getAllSensors("NET01","DE:AD:BE:EF:00:01"))
              .rejects
              .toThrow(NotFoundError);
      });

    it("should return an empty array if no sensors are found", async () => {
        const net = new NetworkDAO();
        const gateway = new GatewayDAO();
        net.code = "NET01";
        gateway.macAddress = "DE:AD:BE:EF:00:01";
        net.gateways = [gateway];
        gateway.network = net;
        mockNetworkFind.mockResolvedValue([net])
        mockGatewayFind.mockResolvedValue([gateway]);
        mockFind.mockResolvedValue([]);

        await expect(repo.getAllSensors("NET01","DE:AD:BE:EF:00:01"))
            .resolves
            .toStrictEqual([]);
    });

    it('creates a sensor successfully when all inputs are valid', async () => {
        const savedNet = new NetworkDAO();
        const savedGateway = new GatewayDAO();
        const savedSensor = new SensorDAO();
        savedNet.code = "NET01";
        savedGateway.macAddress = "00:11:22:33:44:55";
        savedSensor.macAddress = "00:11:22:33:44:66";
        savedSensor.name = "Sensor 1";
        savedSensor.description = "Test sensor";
        savedSensor.variable = "temperature";
        savedSensor.unit = "c";

        savedNet.gateways=[savedGateway];
        savedGateway.network = savedNet;
        savedGateway.sensors=[];
        savedSensor.gateway=savedGateway;

        mockNetworkFindOne.mockResolvedValue(savedNet);
        mockFind.mockResolvedValue([]);
        mockGatewayFind.mockResolvedValue([]);
        mockSave.mockResolvedValue(savedSensor);

        const result = await repo.createSensor(
            "00:11:22:33:44:66",
            "Sensor 1",
            "Test sensor",
            "temperature",
            "c",
            "NET01",
            "00:11:22:33:44:55"
        );
        
            expect(result).toBeInstanceOf(SensorDAO);
            expect(result).toBe(savedSensor);
            expect(mockSave).toHaveBeenCalledWith(expect.objectContaining({
              macAddress: "00:11:22:33:44:66",
              name: "Sensor 1",
              description: "Test sensor",
              variable: "temperature",
              unit: "c"
            }));
            
    });

    
    it('throws an NotFoundError if the networkCode does not exist', async () => {
        mockNetworkFindOne.mockResolvedValue(undefined);    

        await expect(
            repo.createSensor(
                '00:11:22:33:44:55',
                'Sensor 1',
                'Test sensor',
                'temperature',
                'c',
                'net0222',
                '00:11:11:11:11:11'
            )
        ).rejects.
        toThrow(NotFoundError); 
    });
    
    it('throws an NotFoundError if the gatewayMac does not exist', async () => {
       
        const savedNet = new NetworkDAO();
        const savedGateway = new GatewayDAO();
        savedNet.code = "NET01";
        savedGateway.macAddress = "00:11:22:33:44:55";
        savedNet.gateways=[savedGateway];
        savedGateway.network = savedNet;
       
        mockNetworkFindOne.mockResolvedValue(savedNet);    
        mockGatewayFind.mockResolvedValue([]);

        await expect(
            repo.createSensor(
                '00:11:22:33:44:55',
                'Sensor 1',
                'Test sensor',
                'temperature',
                'c',
                'net01',
                '00:11:22:33:44:11'
            )
        ).rejects.
        toThrow(NotFoundError);
    });

    it('throws ConflictError if a sensor with the same macAddress already exists', async () => {
        const savedNet = new NetworkDAO();
        const savedGateway = new GatewayDAO();
        const savedSensor = new SensorDAO();
        const savedSensor2 = new SensorDAO();
        savedNet.code = "NET01";
        savedGateway.macAddress = "00:11:22:33:44:55";
        savedSensor.macAddress = "00:11:22:33:44:66";
        savedSensor2.macAddress = "00:11:22:33:44:66"
        savedSensor2.name = "Sensor 2";
        savedSensor2.description = "Test sensor 2";
        savedSensor2.variable = "temperature";
        savedSensor2.unit = "c";


        savedNet.gateways=[savedGateway];
        savedGateway.network = savedNet;
        savedGateway.sensors=[savedSensor];
        savedSensor.gateway=savedGateway;
        savedSensor2.gateway=savedGateway;

        mockNetworkFindOne.mockResolvedValue(savedNet);
        mockFind.mockResolvedValue([savedSensor2]);
        mockGatewayFind.mockResolvedValue([]);
        mockSave.mockResolvedValue([]);

        await expect(
            repo.createSensor(
                "00:11:22:33:44:66",
                "Sensor 1",
                "Test sensor",
                "temperature",
                "c",
                "NET01",
                "00:11:22:33:44:55"
            )
        ).rejects.toThrow(ConflictError);
    });
    
    it('throws ConflictError if a gateway with the same macAddress already exists', async () => {
        const savedNet = new NetworkDAO();
        const savedGateway = new GatewayDAO();
        const savedSensor = new SensorDAO();

        savedNet.code = "NET01";
        savedGateway.macAddress = "00:11:22:33:44:66";
        savedSensor.macAddress = "00:11:22:33:44:66"
        savedSensor.name = "Sensor 2";
        savedSensor.description = "Test sensor 2";
        savedSensor.variable = "temperature";
        savedSensor.unit = "c";

        savedNet.gateways=[savedGateway];
        savedGateway.network = savedNet;
        savedGateway.sensors=[];
        savedSensor.gateway=savedGateway;
       
        mockNetworkFindOne.mockResolvedValue(savedNet);
        mockFind.mockResolvedValue([]);
        mockGatewayFind.mockResolvedValue([savedGateway]);
        mockSave.mockResolvedValue([]);

        await expect(
            repo.createSensor(
                "00:11:22:33:44:66",
                "Sensor 1",
                "Test sensor",
                "temperature",
                "c",
                "NET01",
                "00:11:22:33:44:66"
            )
        ).rejects.toThrow(ConflictError);
        
    });
    
    it("throws BadRequestError if macAddress is empty", async () => {
    await expect(
      repo.createSensor(
        "",
        "Sensor 1",
        "Test sensor",
        "temperature",
        "c",
        "NET01",
        "00:11:22:33:44:66"
      )
    ).rejects.toThrow(BadRequestError);
  });

    it("throws BadRequestError if name is empty", async () => {
    await expect(
      repo.createSensor(
        "00:11:22:33:44:66",
        "",
        "Test sensor",
        "temperature",
        "c",
        "NET01",
        "00:11:22:33:44:66"
      )
    ).rejects.toThrow(BadRequestError);
  });

    it("throws BadRequestError if description is empty", async () => {
    await expect(
      repo.createSensor(
        "00:11:22:33:44:66",
        "Sensor 1",
        "",
        "temperature",
        "c",
        "NET01",
        "00:11:22:33:44:66"
      )
    ).rejects.toThrow(BadRequestError);
  });

    it("throws BadRequestError if variable is empty", async () => {
    await expect(
      repo.createSensor(
        "00:11:22:33:44:66",
        "Sensor 1",
        "Test sensor",
        "",
        "c",
        "NET01",
        "00:11:22:33:44:66"
      )
    ).rejects.toThrow(BadRequestError);
  });

    it("throws BadRequestError if unit is empty", async () => {
    await expect(
      repo.createSensor(
        "00:11:22:33:44:66",
        "Sensor 1",
        "Test sensor",
        "temperature",
        "",
        "NET01",
        "00:11:22:33:44:66"
      )
    ).rejects.toThrow(BadRequestError);
  });

    it("should return a specific sensor by gatewayMac and networkCode", async () => {
         const net = new NetworkDAO();
         const gateway = new GatewayDAO();
         const sensor1 = new SensorDAO();

         net.code = "NET01";
         gateway.macAddress = "DE:AD:BE:EF:00:01";
         sensor1.macAddress = "71:B1:CE:01:C6:A9";
         net.gateways = [gateway];
         gateway.network = net;
         gateway.sensors = [sensor1];
         sensor1.gateway = gateway;
         
         mockFind.mockResolvedValue([sensor1]);
        const result = await repo.getSensor("NET01", "DE:AD:BE:EF:00:01", "71:B1:CE:01:C6:A9");
        expect(result).toBeInstanceOf(SensorDAO);
        expect(result).toBe(sensor1); 
     });

    it("throws an NotFoundError if the networkCode/gatewayMac/sensorMac does not exist", async () => {
         mockFind.mockResolvedValue([]);
        await expect (repo.getSensor("NET01", "DE:AD:BE:EF:00:01", "71:B1:CE:01:C6:A9")
    ).rejects.toThrow(NotFoundError)
         
     });
  
    it("deletes a sensor successfully when it exists in the specified network", async () => {
            const mockSensor = new SensorDAO();
            mockSensor.macAddress = "00:11:22:33:44:66";

            mockFind.mockResolvedValue([mockSensor]);
            mockRemove.mockResolvedValue(mockSensor);
            await expect(
                repo.deleteSensor("NET01", "00:11:22:33:44:55", "00:11:22:33:44:66")
            ).resolves.toBeUndefined();
        });
    
    it("throws NotFoundError when trying to delete a sensor but networkCode/gatewayMac/sensorMac don't exist", async () => {
            mockFind.mockResolvedValue([]);
            await expect(
                repo.deleteSensor("NET01", "00:11:22:33:44:55","00:11:22:33:44:66")
            ).rejects.toThrow(NotFoundError);
        });

  
  
    it("updates a sensor successfully when all inputs are valid", async () => {
         const mockNetwork = new NetworkDAO();
         const mockGateway = new GatewayDAO();
         const mockSensor = new SensorDAO();
         mockNetwork.code = "NET01";
         mockGateway.macAddress = "00:11:22:33:44:55";
         mockSensor.macAddress = "00:11:22:33:44:60";
         mockSensor.description = "Old Test sensor";
         mockSensor.name = "Old Sensor 1";
         mockSensor.variable = "Old temperature";
         mockSensor.unit="Old c"
         mockNetwork.gateways = [mockGateway];
         mockGateway.network = mockNetwork;
         mockGateway.sensors = [mockSensor];
         mockSensor.gateway = mockGateway;
 
        
         mockFind.mockResolvedValueOnce([mockSensor]);
         mockFind.mockResolvedValueOnce([]);
         mockGatewayFind.mockResolvedValueOnce([]);
         mockUpdate.mockResolvedValue({ affected: 1 });
 
         await expect(
             repo.updateSensor(
                 "NET01",
                 "00:11:22:33:44:55",
                 "00:11:22:33:44:60",
                 "New",
                 "New",
                 "New",
                 "New",
                 "New"
             )
         ).resolves.toEqual({ affected: 1 });
     });
    
     it("throws NotFoundError when we want update a sensor but the networkCode/gatewayMac/sensorMac is not Found", async () => {
        const mockNetwork = new NetworkDAO();
         const mockGateway = new GatewayDAO();
         const mockSensor = new SensorDAO();
         mockNetwork.code = "NET01";
         mockGateway.macAddress = "00:11:22:33:44:55";
         mockSensor.macAddress = "00:11:22:33:44:60";
         mockSensor.description = "Old Test sensor";
         mockSensor.name = "Old Sensor 1";
         mockSensor.variable = "Old temperature";
         mockSensor.unit="Old c"
         mockNetwork.gateways = [mockGateway];
         mockGateway.network = mockNetwork;
         mockGateway.sensors = [mockSensor];
         mockSensor.gateway = mockGateway;
         mockFind.mockResolvedValue([]) 
       
         await expect(
             repo.updateSensor(
                 "NET05",
                 "00:00:11:33:44:55",
                 "00:11:22:33:44:60",
                 "New",
                 "New",
                 "New",
                 "New",
                 "New"
             )
         ).rejects.toThrow(NotFoundError);
     });

    it("throws ConflictError when we want update a sensor but the sensorMac already exist", async () => {
        mockFind.mockResolvedValueOnce([new SensorDAO()]);
        mockFind.mockResolvedValueOnce([]);
        mockGatewayFind.mockResolvedValueOnce([new GatewayDAO()])
       await expect(
             repo.updateSensor(
                 "NET01",
                 "00:11:22:33:44:55",
                 "00:11:22:33:44:60",
                 "New",
                 "New",
                 "New",
                 "New",
                 "New"
             )
         ).rejects.toThrow(ConflictError);
     });

     it("throws ConflictError when we want update a sensor but the sensorMac already exist", async () => {
        mockFind.mockResolvedValueOnce([new SensorDAO()]);
        mockFind.mockResolvedValueOnce([new SensorDAO()]);
       await expect(
             repo.updateSensor(
                 "NET01",
                 "00:11:22:33:44:55",
                 "00:11:22:33:44:60",
                 "New",
                 "New",
                 "New",
                 "New",
                 "New"
             )
         ).rejects.toThrow(ConflictError);
     });

    it("throws BadRequestError if macAddress is empty", async () => {
    await expect(
      repo.updateSensor(
        "NET01",
        "00:11:22:33:44:55",
        "00:11:22:33:44:60",
        "", 
        "name",                  
        "desc",
        "var",
        "unit"
      )
    ).rejects.toThrow(BadRequestError);
  });

    it("throws BadRequestError if name is empty", async () => {
    await expect(
      repo.updateSensor(
        "NET01",
        "00:11:22:33:44:55",
        "00:11:22:33:44:60",
        "00:11:22:33:44:60", 
        "",                  
        "desc",
        "var",
        "unit"
      )
    ).rejects.toThrow(BadRequestError);
  });

    it("throws BadRequestError if description is empty", async () => {
    await expect(
      repo.updateSensor(
        "NET01",
        "00:11:22:33:44:55",
        "00:11:22:33:44:60",
        "00:11:22:33:44:60",
        "name",
        "   ",              
        "var",
        "unit"
      )
    ).rejects.toThrow(BadRequestError);
  });

    it("throws BadRequestError if variable is empty", async () => {
    await expect(
      repo.updateSensor(
        "NET01",
        "00:11:22:33:44:55",
        "00:11:22:33:44:60",
        "00:11:22:33:44:60",
        "name",
        "desc",
        "",
        "unit"
      )
    ).rejects.toThrow(BadRequestError);
  });

    it("throws BadRequestError if unit is empty", async () => {
    await expect(
      repo.updateSensor(
        "NET01",
        "00:11:22:33:44:55",
        "00:11:22:33:44:60",
        "00:11:22:33:44:60",
        "name",
        "desc",
        "var",
        ""
      )
    ).rejects.toThrow(BadRequestError);
  });

});