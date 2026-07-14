import {GatewayRepository} from "@repositories/GatewayRepository";
import {createGateway, deleteGateway, getAllGateways, getGateway, updateGateway} from "@controllers/gatewayController";
import {NotFoundError} from "@errors/NotFoundError";
import {GatewayDAO} from "@dao/GatewayDAO";
import {NetworkDAO} from "@dao/NetworkDAO";
import {Gateway} from "@dto/Gateway";

jest.mock("@repositories/GatewayRepository")

describe("GatewayController integration", () => {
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

    it("get Gateway: mapperService integration", async () => {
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

        const expectedDTO: Gateway = {
            macAddress: fakeGatewayDAO.macAddress,
            name: fakeGatewayDAO.name,
            description: fakeGatewayDAO.description
        };

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGateway: jest.fn().mockResolvedValue(fakeGatewayDAO)
        }));

        const result = await getGateway("NET00", "00:00:00:00:00:01");

        expect(result).toEqual(expectedDTO);
    })

    it("get Gateway: repository integration", async () => {

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGateway: jest.fn().mockResolvedValue(fakeGatewayDAO)
        }));

        const result = await getGateway("NET00", "00:00:00:00:00:01");

        expect(result).toEqual({
            macAddress: fakeGatewayDAO.macAddress,
            name: fakeGatewayDAO.name,
            description: fakeGatewayDAO.description
        });
    })

    it("get Gateway: repository throws NotFoundError", async () => {
        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGateway: jest.fn().mockRejectedValue(new NotFoundError("Gateway not found"))
        }));

        await expect(getGateway("NET00", "00:00:00:00:00:01")).rejects.toThrow(NotFoundError);
    })

    it("create Gateway: repository integration", async () => {
        const fakeGatewayDTO: Gateway = {
            macAddress: "00:00:00:00:00:01",
            name: "Test Gateway",
            description: "Test Description",
            sensors: []
        };

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            createGateway: jest.fn().mockResolvedValue(fakeGatewayDAO)
        }));

        await expect(createGateway(fakeGatewayDTO, "NET00")).resolves.toBeUndefined()
    })

    it("get All Gateways: repository integration", async () => {

        const fakeGatewayDTO: Gateway = {
            macAddress: "00:00:00:00:00:01",
            name: "Test Gateway",
            description: "Test Description"
        };
        const fakeGatewayDAOs: GatewayDAO[] = [fakeGatewayDAO];

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getAllGateways: jest.fn().mockResolvedValue(fakeGatewayDAOs)
        }));

        const result = await getAllGateways("NET00");


        expect(result).toEqual([fakeGatewayDTO]);
    })

    it("delete Gateway: repository integration", async () => {
        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            deleteGateway: jest.fn().mockResolvedValue(undefined)
        }));

        await expect(deleteGateway("NET00", "00:00:00:00:00:01")).resolves.toBeUndefined();
    })

    it("update Gateway: repository integration", async () => {
        const fakeGatewayDTO: Gateway = {
            macAddress: "00:00:00:00:00:01",
            name: "Updated Gateway",
            description: "Updated Description"
        };

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            updateGateway: jest.fn().mockResolvedValue(undefined)
        }));

        await expect(updateGateway("NET00", "00:00:00:00:00:01", fakeGatewayDTO)).resolves.toBeUndefined();
    })






})