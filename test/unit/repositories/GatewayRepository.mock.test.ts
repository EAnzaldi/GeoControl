import {GatewayRepository} from "@repositories/GatewayRepository";
import {GatewayDAO} from "@dao/GatewayDAO";
import {NetworkDAO} from "@dao/NetworkDAO";
import {NotFoundError} from "@errors/NotFoundError";
import {ConflictError} from "@errors/ConflictError";
import {SensorDAO} from "@dao/SensorDAO";

const mockGatewayFind = jest.fn();
const mockGatewaySave = jest.fn();
const mockGatewayRemove = jest.fn();
const mockGatewayUpdate = jest.fn();
const mockNetworkFind = jest.fn();
const mockSensorFind = jest.fn();

jest.mock("@database", () => ({
    AppDataSource: {
        getRepository: (entity: any) => {
            if (entity.name === 'NetworkDAO') {
                return {find: mockNetworkFind};
            }
            if (entity.name === 'GatewayDAO') {
                return {
                    find: mockGatewayFind,
                    save: mockGatewaySave,
                    remove: mockGatewayRemove,
                    update: mockGatewayUpdate
                };
            }
            if (entity.name === 'SensorDAO') {
                return {find: mockSensorFind};
            }
            return {};
        }
    }
}));

describe("GatewayRepository (mocked DB)", () => {
    const gatewayRepo = new GatewayRepository();

    beforeEach(() => {
        jest.resetAllMocks();
    });

    it("should return all gateways by network code", async () => {
        const net = new NetworkDAO();
        const gat1 = new GatewayDAO()
        const gat2 = new GatewayDAO()
        net.code = "NET01";
        net.gateways = [gat1, gat2];
        gat1.network = net;
        gat2.network = net;
        gat1.macAddress = "DE:AD:BE:EF:00:01";
        gat2.macAddress = "DE:AD:BE:EF:00:02";

        mockNetworkFind.mockResolvedValue([net]);
        mockGatewayFind.mockResolvedValue([gat1, gat2]);

        await expect(gatewayRepo.getAllGateways("NET01"))
            .resolves
            .toStrictEqual([gat1, gat2])
    });

    it("should throw 'NotFoundError' if Network code does not exist", async () => {
        mockNetworkFind.mockResolvedValue([]);

        await expect(gatewayRepo.getAllGateways("NET00"))
            .rejects
            .toThrow(NotFoundError);
    });

    it("should return an empty array if no gateways are found", async () => {
        const net = new NetworkDAO();
        net.code = "NET01";
        mockNetworkFind.mockResolvedValue([net])
        mockGatewayFind.mockResolvedValue([]);

        await expect(gatewayRepo.getAllGateways("NET01"))
            .resolves
            .toStrictEqual([]);
    })

    it('creates a gateway successfully when all inputs are valid', async () => {
        const mockNetwork = new NetworkDAO();
        const mockGateway = new GatewayDAO();
        mockNetwork.code = "NET01";
        mockGateway.macAddress = "00:11:22:33:44:55";
        mockNetwork.gateways = [];
        mockGateway.network = mockNetwork;

        mockNetworkFind.mockResolvedValueOnce([mockNetwork]);
        mockGatewayFind.mockResolvedValueOnce([]);
        mockGatewaySave.mockResolvedValueOnce(mockGateway);
        mockSensorFind.mockResolvedValueOnce([])

        await expect(
            gatewayRepo.createGateway(
                '00:11:22:33:44:55',
                'Gateway 1',
                'Test Gateway',
                'NET01'
            )
        ).resolves.toStrictEqual(mockGateway);
    });

    it('create throws an error if the network code does not exist', async () => {
        mockNetworkFind.mockResolvedValue([]);

        await expect(
            gatewayRepo.createGateway(
                '00:11:22:33:44:55',
                'Gateway 1',
                'Test Gateway',
                'invalidCode'
            )
        ).rejects.
        toThrow(NotFoundError);
    });
    
    it('throws an error if the macAddress is empty', async () => {
        await expect(
            gatewayRepo.createGateway(
                '',
                'Gateway 1',
                'Test Gateway',
                'network1'
            )
        ).rejects.toThrow('macAddress cannot be empty');
    });

    it('throws an error if the name is empty', async () => {
        await expect(
            gatewayRepo.createGateway(
                '00:11:22:33:44:55',
                '',
                'Test Gateway',
                'network1'
            )
        ).rejects.toThrow('Name cannot be empty');
    });

    it('throws an error if the description is empty', async () => {
        await expect(
            gatewayRepo.createGateway(
                '00:11:22:33:44:55',
                'Gateway 1',
                '',
                'network1'
            )
        ).rejects.toThrow('Description cannot be empty');
    });

    it('throws an error if a gateway with the same macAddress already exists', async () => {
        const mockNetwork = new NetworkDAO()
        const mockGateway = new GatewayDAO()
        mockNetwork.code = "NET01";
        mockGateway.macAddress = "00:11:22:33:44:55";
        mockNetwork.gateways=[mockGateway]
        mockGateway.network = mockNetwork;

        mockNetworkFind.mockResolvedValue([mockNetwork]);
        mockGatewayFind.mockResolvedValue([mockGateway]);

        await expect(
            gatewayRepo.createGateway(
                '00:11:22:33:44:55',
                'Gateway 1',
                'Test Gateway',
                'net1'
            )
        ).rejects.toThrow(ConflictError);

    });

    it('throws ConflictError if a sensor with the same macAddress already exists', async () => {
        const mockNetwork = new NetworkDAO();
        const mockSensor = new SensorDAO();
        mockNetwork.code = "NET01";
        mockSensor.macAddress = "00:11:22:33:44:55";

        mockNetworkFind.mockResolvedValue([mockNetwork]);
        mockGatewayFind.mockResolvedValue([]);
        mockSensorFind.mockResolvedValue([mockSensor]);

        await expect(
            gatewayRepo.createGateway(
                '00:11:22:33:44:55',
                'Gateway 1',
                'Test Gateway',
                'NET01'
            )
        ).rejects.toThrow(ConflictError);
    });

    it("updates a gateway successfully when all inputs are valid", async () => {
        const mockNetwork = new NetworkDAO();
        const mockGateway = new GatewayDAO();
        mockNetwork.code = "NET01";
        mockGateway.macAddress = "00:11:22:33:44:55";
        mockNetwork.gateways = [mockGateway];
        mockGateway.network = mockNetwork;

        mockGatewayFind.mockResolvedValueOnce([mockGateway]); // Find the gateway to update
        mockGatewayFind.mockResolvedValueOnce([]); // No conflict with new macAddress
        mockSensorFind.mockResolvedValue([]) // No sensors with the new macAddress
        mockGatewayUpdate.mockResolvedValue({ affected: 1 });

        await expect(
            gatewayRepo.updateGateway(
                "NET01",
                "00:11:22:33:44:55",
                "00:11:22:33:44:56",
                "Updated Gateway",
                "Updated Description"
            )
        ).resolves.toEqual({ affected: 1 });
    });

    it('throws an error if macAddress is empty', async () => {
        await expect(
            gatewayRepo.updateGateway(
                'network1',
                'old-mac',
                '',
                'Updated Gateway',
                'Updated Description'
            )
        ).rejects.toThrow('macAddress cannot be empty');
    });

    it('throws an error if name is empty', async () => {
        await expect(
            gatewayRepo.updateGateway(
                'network1',
                'old-mac',
                'new-mac',
                '',
                'Updated Description'
            )
        ).rejects.toThrow('Name cannot be empty');
    });

    it('throws an error if description is empty', async () => {
        await expect(
            gatewayRepo.updateGateway(
                'network1',
                'old-mac',
                'new-mac',
                'Updated Gateway',
                ''
            )
        ).rejects.toThrow('Description cannot be empty');
    });

    it("throws NotFoundError if the gateway to update does not exist", async () => {
        mockGatewayFind.mockResolvedValue([]); // Gateway not found

        await expect(
            gatewayRepo.updateGateway(
                "NET01",
                "00:11:22:33:44:55",
                "00:11:22:33:44:56",
                "Updated Gateway",
                "Updated Description"
            )
        ).rejects.toThrow(NotFoundError);
    });

    it("throws ConflictError if the new macAddress already exists", async () => {
        const mockNetwork = new NetworkDAO();
        const existingGateway = new GatewayDAO();
        const conflictingGateway = new GatewayDAO();
        mockNetwork.code = "NET01";
        existingGateway.macAddress = "00:11:22:33:44:55";
        conflictingGateway.macAddress = "00:11:22:33:44:56";
        mockNetwork.gateways = [existingGateway, conflictingGateway];
        existingGateway.network = mockNetwork;
        conflictingGateway.network = mockNetwork;

        mockGatewayFind.mockResolvedValueOnce([existingGateway]); // Find the gateway to update
        mockGatewayFind.mockResolvedValueOnce([conflictingGateway]); // Conflict with new macAddress

        await expect(
            gatewayRepo.updateGateway(
                "NET01",
                "00:11:22:33:44:55",
                "00:11:22:33:44:56",
                "Updated Gateway",
                "Updated Description"
            )
        ).rejects.toThrow(ConflictError);
    });

    it("throws ConflictError if a sensor with the new macAddress already exists", async () => {
        const mockNetwork = new NetworkDAO();
        const mockGateway = new GatewayDAO();
        const mockSensor = new SensorDAO();
        mockNetwork.code = "NET01";
        mockGateway.macAddress = "00:11:22:33:44:55";
        mockSensor.macAddress = "00:11:22:33:44:56";
        mockNetwork.gateways = [mockGateway];
        mockGateway.network = mockNetwork;

        mockGatewayFind.mockResolvedValueOnce([mockGateway]); // Find the gateway to update
        mockGatewayFind.mockResolvedValueOnce([])
        mockSensorFind.mockResolvedValueOnce([mockSensor]); // Conflict with sensor

        await expect(
            gatewayRepo.updateGateway(
                "NET01",
                "00:11:22:33:44:55",
                "00:11:22:33:44:56",
                "Updated Gateway",
                "Updated Description"
            )
        ).rejects.toThrow(ConflictError);
    });

    it("returns the gateway when it exists in the specified network", async () => {
        const mockNetwork = new NetworkDAO();
        const mockGateway = new GatewayDAO();
        mockNetwork.code = "NET01";
        mockGateway.macAddress = "00:11:22:33:44:55";
        mockGateway.network = mockNetwork;

        mockGatewayFind.mockResolvedValue([mockGateway]);

        await expect(
            gatewayRepo.getGateway("NET01", "00:11:22:33:44:55")
        ).resolves.toEqual(mockGateway);
    });

    it("throws NotFoundError when the gateway does not exist in the specified network", async () => {
        mockGatewayFind.mockResolvedValue([]);

        await expect(
            gatewayRepo.getGateway("NET01", "00:11:22:33:44:55")
        ).rejects.toThrow(NotFoundError);
    });

    it("deletes a gateway successfully when it exists in the specified network", async () => {
        const mockGateway = new GatewayDAO();
        mockGateway.macAddress = "00:11:22:33:44:55";

        mockGatewayFind.mockResolvedValue([mockGateway]);
        mockGatewayRemove.mockResolvedValue(mockGateway);

        await expect(
            gatewayRepo.deleteGateway("NET01", "00:11:22:33:44:55")
        ).resolves.toBeUndefined();
    });

    it("throws NotFoundError when trying to delete a gateway that does not exist", async () => {
        mockGatewayFind.mockResolvedValue([]);

        await expect(
            gatewayRepo.deleteGateway("NET01", "00:11:22:33:44:55")
        ).rejects.toThrow(NotFoundError);
    });



})