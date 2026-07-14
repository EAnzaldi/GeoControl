import { NetworkDAO } from "@models/dao/NetworkDAO";
import { ConflictError } from "@models/errors/ConflictError";
import { NotFoundError } from "@models/errors/NotFoundError";
import { NetworkRepository } from "@repositories/NetworkRepository";
import {BadRequestError} from "@errors/BadRequestError";

const mockFind = jest.fn();
const mockSave = jest.fn();
const mockRemove = jest.fn();
const mockUpdate = jest.fn();

jest.mock("@database", () => ({
  AppDataSource: {
    getRepository: () => ({
      find: mockFind,
      save: mockSave,
      remove: mockRemove,
      update: mockUpdate
    })
  }
}));

describe("NetworkRepository (mocked DB)", () => {
  const repo = new NetworkRepository();

  beforeEach(() => {
    jest.resetAllMocks();
  });

  //Retrieve a single network tests /\/\/\/\/\/\/\//\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\
  it("should return network by code", async () => {
    const existingNetwork = new NetworkDAO();       // Creo un nuovo oggetto NetworkDAO
    existingNetwork.code = "NET00";                 // Assegno il codice

    mockFind.mockResolvedValue([existingNetwork]);  // Simulo la risposta del mock

    await expect(repo.getNetworkByCode("NET00"))    // Chiamo il metodo da testare
        .resolves                                   // Verifico che venga restituito un valore
        .toBe(existingNetwork);                    // Controllo che il valore restituito sia quello atteso
  });

  it("should throw 'NotFoundError' if Network code does not exist", async () => {
    mockFind.mockResolvedValue([]);

    await expect(repo.getNetworkByCode("NET00"))
        .rejects
        .toThrow(NotFoundError);
  });


  //Retrieve all networks tests /\/\/\/\/\/\/\//\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\
  it("should get all networks", async () => {
    const network1 = new NetworkDAO();
    network1.code = "NET00";
    const network2 = new NetworkDAO();
    network2.code = "NET01";
    mockFind.mockResolvedValue([network1, network2]);

    await expect(repo.getAllNetworks())
        .resolves
        .toHaveLength(2);

    /* Metodo alternativo per verificare il risultato (salvo su variabile e poi verifico)
    const result = await repo.getAllNetworks();
    expect(result).toHaveLength(2);*/
  });

  //Create a network tests /\/\/\/\/\/\/\//\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\
  it("should create a new network", async () => {

    const savedNetwork = new NetworkDAO();
    savedNetwork.code = "NET01";
    savedNetwork.name = "Test Network";
    savedNetwork.description = "Test description";

    mockFind.mockResolvedValueOnce([]); // Simulo che non esista già una rete con quel codice, serve perché createNetwork fa un find prima di salvare
    mockSave.mockResolvedValue(savedNetwork);

    //Per leggibilità, creo una variabile per il risultato e poi faccio gli expect
    const result = await repo.createNetwork(
      "NET01",
      "Test Network",
      "Test description"
    );

    expect(result).toBeInstanceOf(NetworkDAO);
    expect(result).toBe(savedNetwork);
    expect(mockSave).toHaveBeenCalledWith({
      code: "NET01",
      name: "Test Network",
      description: "Test description"
    });
  });

  it("should throw 'ConflictError' if Network code already exists", async () => {
    const existingNetwork = new NetworkDAO();
    existingNetwork.code = "NET01";
    mockFind.mockResolvedValue([existingNetwork]);

    await expect(repo.createNetwork("NET01", "Test Network", "Test description"))
      .rejects
      .toThrow(ConflictError);
  });

    it("should throw 'BadRequestError' if code is empty", async () => {
        await expect(repo.createNetwork("", "Test Network", "Test description"))
        .rejects
        .toThrow(BadRequestError);
    });

    it("should throw 'BadRequestError' if name is empty", async () => {
        await expect(repo.createNetwork("NET01", "", "Test description"))
        .rejects
        .toThrow(BadRequestError);
    });

    it("should throw 'BadRequestError' if description is empty", async () => {
        await expect(repo.createNetwork("NET01", "Test Network", ""))
        .rejects
        .toThrow(BadRequestError);
    });


  //Update a network tests /\/\/\/\/\/\/\//\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\
  it("should update a network", async () => {

    const existingNetwork = {
      code: "NET001",
      name: "Old Network",
      description: "Old description"
    };
    mockFind.mockResolvedValueOnce([existingNetwork]); // Simulo che esista già una rete con il codice NET001
    mockFind.mockResolvedValueOnce([]);                // Simulo che non esista già una rete con il nuovo codice
    mockUpdate.mockResolvedValue([]);
    
    await repo.updateNetwork(
      "NET001",
      "NET002",
      "New Network",
      "New description"
    );
        expect(mockFind).toHaveBeenCalledWith({
      where: { code: "NET001" }    });
    expect(mockUpdate).toHaveBeenCalledWith(
      { code: "NET001"} ,
      {
        code: "NET002",
        name: "New Network",
        description: "New description"
      }
    );
  });

  //variante di updateNetwork in cui non si specificano i parametri name e description
  it("should not update a network with only code", async () => {
    const existingNetwork = {
      code: "NET001",
      name: "Old Network",
      description: "Old description"
    };

    mockFind.mockResolvedValueOnce([]);                // Simulo che non esista già una rete con il nuovo codice  
    mockFind.mockResolvedValueOnce([existingNetwork]); // Simulo che esista già una rete con il codice NET001
    mockUpdate.mockResolvedValue([]);

    await expect(repo.updateNetwork(
      "NET001",
      "NET002",
      undefined,
      undefined
    )).rejects
        .toThrow(BadRequestError);

  });

    it("should throw 'BadRequestError' if code is empty", async () => {
        await expect(repo.updateNetwork("NET001", "", "New Network", "New description"))
        .rejects
        .toThrow(BadRequestError);
    });

    it("should throw 'BadRequestError' if name is empty", async () => {
        await expect(repo.updateNetwork("NET001", "NET002", "", "New description"))
        .rejects
        .toThrow(BadRequestError);
    })

    it("should throw 'BadRequestError' if description is empty", async () => {
        await expect(repo.updateNetwork("NET001", "NET002", "New Network", ""))
        .rejects
        .toThrow(BadRequestError);
    })

  it("should throw 'NotFoundError' if  'Old' Network code is not found", async () => {
    mockFind.mockResolvedValueOnce([]);
    mockFind.mockResolvedValueOnce([]);

    await expect(repo.updateNetwork("NET001", "NET002", "New Network", "New description"))
      .rejects
      .toThrow(NotFoundError);
  });

  it("should throw 'ConflictError' if 'New' Network code is already used", async () => {
    const existingNetwork = new NetworkDAO();
    existingNetwork.code = "NET002";
    mockFind.mockResolvedValueOnce([existingNetwork]);
    mockFind.mockResolvedValueOnce([existingNetwork]);

    await expect(repo.updateNetwork("NET001", "NET002", "New Network", "New description"))
      .rejects
      .toThrow(ConflictError);
  });


  //Delete a network tests /\/\/\/\/\/\/\//\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\
  it("should delete a network", async () => {
    const network = new NetworkDAO();
    network.code = "NET01";
    mockFind.mockResolvedValue([network]);
    mockRemove.mockResolvedValue(undefined);

    await repo.deleteNetwork("NET01");

    expect(mockRemove).toHaveBeenCalledWith(network);
  });

  it("should throw 'NotFoundError' if Network code does not exist", async () => {
    mockFind.mockResolvedValue([]);

    await expect(repo.deleteNetwork("NET01"))
      .rejects
      .toThrow(NotFoundError);
  });


});