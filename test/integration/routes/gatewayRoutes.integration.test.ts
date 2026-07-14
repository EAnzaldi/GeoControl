import {Gateway} from "@dto/Gateway";
import * as authService from "@services/authService";
import * as gatewayController from "@controllers/gatewayController";
import {UnauthorizedError} from "@errors/UnauthorizedError";
import request from "supertest";
import {app} from "@app";
import {NotFoundError} from "@errors/NotFoundError";
import {ConflictError} from "@errors/ConflictError";
import {BadRequestError} from "@errors/BadRequestError";

jest.mock("@services/authService");
jest.mock("@controllers/gatewayController");

describe("Gateway Routes Integration Tests", () => {
    const token = "Bearer faketoken";

    const mockGateways: Gateway[] = [{
        macAddress: "00:11:22:33:44:55",
        name: "Test Gateway",
        description: "this is a test gateway",
        sensors: []
    },
    {
        macAddress: "66:77:88:99:AA:BB",
        name: "Another Gateway",
        description: "this is another test gateway",
        sensors: []
    }];

    afterEach(() => {
        jest.clearAllMocks();
    });

    it("should get all gateways", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.getAllGateways as jest.Mock).mockResolvedValue(mockGateways);


        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways")
            .set("Authorization", token);

        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockGateways);
    });

    it ("should throw 401 if user is not authenticated", async () => {
        (authService.processToken as jest.Mock).mockImplementation(() => {
            throw new UnauthorizedError("Unauthorized: No token provided");
        });
        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways");

        expect(response.status).toBe(401);
    })

    it("should throw 404 when getting gateways for a non-existent network", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.getAllGateways as jest.Mock).mockRejectedValue(new NotFoundError("Network not found"));

        const response = await request(app)
            .get("/api/v1/networks/NET01/gateways")
            .set("Authorization", token);

        expect(response.status).toBe(404);
    });

    it("should create a new gateway", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.createGateway as jest.Mock).mockResolvedValue([]);

        const newGateway: Gateway = {
            macAddress: "00:11:22:33:44:66",
            name: "New Gateway",
            description: "This is a new gateway",
            sensors: []
        };

        const response = await request(app)
            .post("/api/v1/networks/NET00/gateways")
            .set("Authorization", token)
            .send(newGateway);

        expect(response.status).toBe(201);
    });

    it("should throw 400 when creating a gateway with invalid data", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.createGateway as jest.Mock).mockRejectedValue(new BadRequestError("Bad Request: Invalid data"));

        const newGateway: Gateway = {
            macAddress: "00:11:22:33:44:66",
            name: "", // Invalid name
            description: "This is a new gateway",
            sensors: []
        };

        const response = await request(app)
            .post("/api/v1/networks/NET00/gateways")
            .set("Authorization", token)
            .send(newGateway);

        expect(response.status).toBe(400);
    })

    it("should throw 401 when creating a gateway without authentication", async () => {
        (authService.processToken as jest.Mock).mockImplementation(() => {
            throw new UnauthorizedError("Unauthorized: No token provided");
        });

        const newGateway: Gateway = {
            macAddress: "00:11:22:33:44:66",
            name: "New Gateway",
            description: "This is a new gateway",
            sensors: []
        };

        const response = await request(app)
            .post("/api/v1/networks/NET00/gateways")
            .send(newGateway);

        expect(response.status).toBe(401);
    });

    it("should throw 404 when creating a gateway with non-existent network code", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.createGateway as jest.Mock).mockRejectedValue(new NotFoundError("Network not found"));

        const newGateway: Gateway = {
            macAddress: "00:11:22:33:44:66",
            name: "New Gateway",
            description: "This is a new gateway",
            sensors: []
        };

        const response = await request(app)
            .post("/api/v1/networks/NET01/gateways")
            .set("Authorization", token)
            .send(newGateway);

        expect(response.status).toBe(404);
    })

    it("should throw 409 when creating a gateway with an existing MAC address", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.createGateway as jest.Mock).mockRejectedValue(new ConflictError("Gateway with this MAC address already exists"));

        const newGateway: Gateway = {
            macAddress: "00:11:22:33:44:55",
            name: "Duplicate Gateway",
            description: "This gateway already exists",
            sensors: []
        };

        const response = await request(app)
            .post("/api/v1/networks/NET00/gateways")
            .set("Authorization", token)
            .send(newGateway);

        expect(response.status).toBe(409);
    })

    it("should get a specific gateway", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.getGateway as jest.Mock).mockResolvedValue(mockGateways[0]);

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/00:11:22:33:44:55")
            .set("Authorization", token);

        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockGateways[0]);
    });

    it("should throw 404 when getting a non-existent gateway", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.getGateway as jest.Mock).mockRejectedValue(new NotFoundError("Gateway not found"));

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/00:11:22:33:44:66")
            .set("Authorization", token);

        expect(response.status).toBe(404);
    });

    it("should throw 401 when getting a gateway without authentication", async () => {
        (authService.processToken as jest.Mock).mockImplementation(() => {
            throw new UnauthorizedError("Unauthorized: No token provided");
        });

        const response = await request(app)
            .get("/api/v1/networks/NET00/gateways/00:11:22:33:44:55");

        expect(response.status).toBe(401);
    })

    it("should update a gateway", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.updateGateway as jest.Mock).mockResolvedValue([]);

        const updatedGateway: Gateway = {
            macAddress: "00:11:22:33:44:55",
            name: "Updated Gateway",
            description: "This is an updated gateway",
            sensors: []
        };

        const response = await request(app)
            .patch("/api/v1/networks/NET00/gateways/00:11:22:33:44:55")
            .set("Authorization", token)
            .send(updatedGateway);

        expect(response.status).toBe(204);
    });

    it("should throw 404 when updating a non-existent gateway", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.updateGateway as jest.Mock).mockRejectedValue(new NotFoundError("Gateway not found"));

        const updatedGateway: Gateway = {
            macAddress: "00:11:22:33:44:66",
            name: "Updated Gateway",
            description: "This is an updated gateway",
            sensors: []
        };

        const response = await request(app)
            .patch("/api/v1/networks/NET00/gateways/00:11:22:33:44:66")
            .set("Authorization", token)
            .send(updatedGateway);

        expect(response.status).toBe(404);
    });

    it("should throw 401 when updating a gateway without authentication", async () => {
        (authService.processToken as jest.Mock).mockImplementation(() => {
            throw new UnauthorizedError("Unauthorized: No token provided");
        });

        const updatedGateway: Gateway = {
            macAddress: "00:11:22:33:44:55",
            name: "Updated Gateway",
            description: "This is an updated gateway",
            sensors: []
        };

        const response = await request(app)
            .patch("/api/v1/networks/NET00/gateways/00:11:22:33:44:55")
            .send(updatedGateway);

        expect(response.status).toBe(401);
    });

    it("should throw 409 when updating a gateway with an existing MAC address", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.updateGateway as jest.Mock).mockRejectedValue(new ConflictError("Gateway with this MAC address already exists"));

        const updatedGateway: Gateway = {
            macAddress: "00:11:22:33:44:55",
            name: "Updated Gateway",
            description: "This is an updated gateway",
            sensors: []
        };

        const response = await request(app)
            .patch("/api/v1/networks/NET00/gateways/00:11:22:33:44:55")
            .set("Authorization", token)
            .send(updatedGateway);

        expect(response.status).toBe(409);
    })

    it("should throw 400 when updating a gateway with invalid data", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.updateGateway as jest.Mock).mockRejectedValue(new BadRequestError("Bad Request: Invalid data"));

        const updatedGateway: Gateway = {
            macAddress: "00:11:22:33:44:55",
            name: "", // Invalid name
            description: "This is an updated gateway",
            sensors: []
        };

        const response = await request(app)
            .patch("/api/v1/networks/NET00/gateways/00:11:22:33:44:55")
            .set("Authorization", token)
            .send(updatedGateway);

        expect(response.status).toBe(400);
    })


    it("should delete a gateway", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.deleteGateway as jest.Mock).mockResolvedValue([]);

        const response = await request(app)
            .delete("/api/v1/networks/NET00/gateways/00:11:22:33:44:55")
            .set("Authorization", token);

        expect(response.status).toBe(204);
    });

    it("should throw 404 when deleting a non-existent gateway", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.deleteGateway as jest.Mock).mockRejectedValue(new NotFoundError("Gateway not found"));

        const response = await request(app)
            .delete("/api/v1/networks/NET00/gateways/00:11:22:33:44:66")
            .set("Authorization", token);

        expect(response.status).toBe(404);
    });

    it("should throw 401 when deleting a gateway without authentication", async () => {
        (authService.processToken as jest.Mock).mockImplementation(() => {
            throw new UnauthorizedError("Unauthorized: No token provided");
        });

        const response = await request(app)
            .delete("/api/v1/networks/NET00/gateways/00:11:22:33:44:55");

        expect(response.status).toBe(401);
    });



});