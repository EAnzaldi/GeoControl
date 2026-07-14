import * as networkController from "@controllers/networkController";
import { NetworkDAO } from "@dao/NetworkDAO";
import { NetworkRepository } from "@repositories/NetworkRepository";
import { NotFoundError } from "@models/errors/NotFoundError";
import { ConflictError } from "@models/errors/ConflictError";
import { mock } from "node:test";

jest.mock("@repositories/NetworkRepository");

describe("NetworkController integration", () => {

    //Retrieve a single network tests /\/\/\/\/\/\/\//\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\
    
    it("get Network: mapperService integration", async () => {
        const fakeNetworkDAO: NetworkDAO = {
            code: "NET00",
            name: "Test Network",
            description: "Test Description",
            gateways: []
        };

        const expectedDTO = {
            code: fakeNetworkDAO.code,
            name: fakeNetworkDAO.name,
            description: fakeNetworkDAO.description
        };

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            //getNetworkByCode: è una funzione mockata, impostata per restituire fakeNetworkDAO ogni volta che viene chiamata
            getNetworkByCode: jest.fn().mockResolvedValue(fakeNetworkDAO) //funzione del repository mockata (qui richiamiamo la funzione del repository!)
        }));

        const result = await networkController.getNetwork("NET00"); //qui richiamiamo la funzione del controller!

        expect(result).toEqual({
            code: expectedDTO.code,
            name: expectedDTO.name,
            description: expectedDTO.description
        });
    });

    it("get Network: repository integration", async () => {
        const fakeNetworkDAO: NetworkDAO = {
            code: "NET00",
            name: "Test Network",
            description: "Test Description",
            gateways: []
        };

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(fakeNetworkDAO)
        }));

        const result = await networkController.getNetwork("NET00");

        expect(result).toEqual({
            code: fakeNetworkDAO.code,
            name: fakeNetworkDAO.name,
            description: fakeNetworkDAO.description
        });
    });

    it("get Network: repository throws NotFoundError", async () => {
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockRejectedValue(new NotFoundError("Network not found"))
        }));

        await expect(networkController.getNetwork("NET00")).rejects.toThrow(NotFoundError);
    });


//Retrieve all networks tests /\/\/\/\/\/\/\//\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\

it("get all networks: repository integration", async () => {
        const fakeNetworkDAOs: NetworkDAO[] = [
            {
                code: "NET00",
                name: "Test Network 1",
                description: "Test Description 1",
                gateways: []
            },
            {
                code: "NET01",
                name: "Test Network 2",
                description: "Test Description 2",
                gateways: []
            }
        ];

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getAllNetworks: jest.fn().mockResolvedValue(fakeNetworkDAOs)
        }));

        const result = await networkController.getAllNetworks();

        expect(result).toEqual(fakeNetworkDAOs.map(network => ({
            code: network.code,
            name: network.name,
            description: network.description
        })));
    });

    it("get all networks: repository integration with empty array", async () => {
        const fakeNetworkDAOs: NetworkDAO[] = [];

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getAllNetworks: jest.fn().mockResolvedValue(fakeNetworkDAOs)
        }));

        const result = await networkController.getAllNetworks();

        expect(result).toEqual([]);
    });

    it("get all networks: repository throws NotFoundError", async () => {
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getAllNetworks: jest.fn().mockRejectedValue(new NotFoundError("No networks found"))
        }));

        await expect(networkController.getAllNetworks()).rejects.toThrow(NotFoundError);
    });


    //Create a network tests /\/\/\/\/\/\/\//\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\
    it("create Network: repository integration", async () => {
        const fakeNetworkDTO = {
            code: "NET00",
            name: "Test Network",
            description: "Test Description"
        };

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            createNetwork: jest.fn().mockResolvedValue(fakeNetworkDTO)
        }));

        await expect(networkController.createNetwork(fakeNetworkDTO)).resolves.toBeUndefined();
    });

    // test per creazione di una rete senza specificare nome e description
    it("create Network: repository integration without name and description", async () => {
        const fakeNetworkDTO = {
            code: "NET00"
        };

        const mockCreateNetwork = jest.fn().mockResolvedValue(fakeNetworkDTO);
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            createNetwork: mockCreateNetwork
        }));

        await networkController.createNetwork(fakeNetworkDTO);
        
        expect(mockCreateNetwork).toHaveBeenCalledWith(
             "NET00",
             undefined,
             undefined
    );
    });

    it("create Network: repository throws ConflictError", async () => {
        const fakeNetworkDTO = {
            code: "NET00",
            name: "Test Network",
            description: "Test Description"
        };

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            createNetwork: jest.fn().mockRejectedValue(new ConflictError("Network already exists"))
        }));

        await expect(networkController.createNetwork(fakeNetworkDTO)).rejects.toThrow(ConflictError);
    });

  //Update a network tests /\/\/\/\/\/\/\//\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\

    it("update Network: repository integration", async () => {
        const fakeNetworkDTO = {
            code: "NET00",
            name: "Test Network",
            description: "Test Description"
        };

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            updateNetwork: jest.fn().mockResolvedValue(fakeNetworkDTO)
        }));

        await expect(networkController.updateNetwork("NET00", fakeNetworkDTO)).resolves.toBeUndefined();
    });

    it("update Network: repository throws NotFoundError", async () => {
        const fakeNetworkDTO = {
            code: "NET00",
            name: "Test Network",
            description: "Test Description"
        };

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            updateNetwork: jest.fn().mockRejectedValue(new NotFoundError("Network not found"))
        }));

        await expect(networkController.updateNetwork("NET00", fakeNetworkDTO)).rejects.toThrow(NotFoundError);
    });

  // Delete a network tests /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\

    it("delete Network: repository integration", async () => {
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            deleteNetwork: jest.fn().mockResolvedValue(undefined)
        }));

        await expect(networkController.deleteNetwork("NET00")).resolves.toBeUndefined();
    });

    it("delete Network: repository throws NotFoundError", async () => {
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            deleteNetwork: jest.fn().mockRejectedValue(new NotFoundError("Network not found"))
        }));

        await expect(networkController.deleteNetwork("NET00")).rejects.toThrow(NotFoundError);
    });

});

