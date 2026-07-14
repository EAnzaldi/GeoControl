import {afterAllE2e, beforeAllE2e, TEST_USERS} from "@test/e2e/lifecycle";
import {app} from "@app";
import request from "supertest";
import {generateToken} from "@services/authService";
import {Gateway} from "@dto/Gateway";

describe("GET /networks/{networkCode}/gateways (e2e)", () => {
    let token: string;

    beforeAll(async () => {
        await beforeAllE2e();
        token = generateToken(TEST_USERS.viewer);
    })

    afterAll(async () => {
        await afterAllE2e();
    });

    it("get all gateways for network NET001", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways")
            .set("Authorization", `Bearer ${token}`);

        expect(res.status).toBe(200);
        expect(res.body.length).toBe(2);

        const names = res.body.map((g: Gateway) => g.name).sort();

        expect(names).toEqual(["Gateway 1", "Gateway 2"]);
    });

    it("get all gateways should throw 401 without token", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways");

        expect(res.status).toBe(401);
    })

    it("get all gateways for non existing network should throw 404", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET999/gateways")
            .set("Authorization", `Bearer ${token}`);

        expect(res.status).toBe(404);
    })
})

describe("GET /networks/{networkCode}/gateways/{gatewayId} (e2e)", () => {
    let token: string;

    beforeAll(async () => {
        await beforeAllE2e();
        token = generateToken(TEST_USERS.viewer);
    })

    afterAll(async () => {
        await afterAllE2e();
    });

    it("get gateway by id", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44")
            .set("Authorization", `Bearer ${token}`);

        expect(res.status).toBe(200);
        expect(res.body.name).toBe("Gateway 1");
    });

    it("get gateway by id should throw 401 without token", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/GW001");

        expect(res.status).toBe(401);
    })

    it("get non existing gateway should throw 404", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/GW999")
            .set("Authorization", `Bearer ${token}`);

        expect(res.status).toBe(404);
    })
})

describe("POST /networks/{networkCode}/gateways (e2e)", () => {
    let token: string;

    beforeAll(async () => {
        await beforeAllE2e();
        token = generateToken(TEST_USERS.admin);
    });

    afterAll(async () => {
        await afterAllE2e();
    });

    it("create new gateway", async () => {
        const newGateway = {
            macAddress: "03:14:25:36:47",
            name: "Gateway 4",
            description: "Gateway test - 4",
            networkCode: "NET001"
        };

        const res = await request(app)
            .post("/api/v1/networks/NET001/gateways")
            .set("Authorization", `Bearer ${token}`)
            .send(newGateway);

        expect(res.status).toBe(201);
    });
    it("create gateway should throw 401 without token", async () => {
        const newGateway = {
            macAddress: "03:14:25:36:47",
            name: "Gateway 4",
            description: "Gateway test - 4",
            networkCode: "NET001"
        };

        const res = await request(app)
            .post("/api/v1/networks/NET001/gateways")
            .send(newGateway);

        expect(res.status).toBe(401);
    });

    it("create gateway should throw 403 for viewer", async () => {
        token = generateToken(TEST_USERS.viewer);
        const newGateway = {
            macAddress: "03:14:25:36:47",
            name: "Gateway 4",
            description: "Gateway test - 4",
            networkCode: "NET001"
        };

        const res = await request(app)
            .post("/api/v1/networks/NET001/gateways")
            .set("Authorization", `Bearer ${token}`)
            .send(newGateway);

        expect(res.status).toBe(403);
    });

    it("create gateway should throw 400 for invalid request", async () => {
        token = generateToken(TEST_USERS.admin);
        const newGateway = {
            macAddress: "invalid-mac",
            name: "Gateway 4",
            networkCode: "NET001"
        };

        const res = await request(app)
            .post("/api/v1/networks/NET001/gateways")
            .set("Authorization", `Bearer ${token}`)
            .send(newGateway);

        expect(res.status).toBe(400);
    });

    it("create gateway should throw 404 for non-existing network", async () => {
        token = generateToken(TEST_USERS.admin);
        const newGateway = {
            macAddress: "03:14:25:36:47",
            name: "Gateway 4",
            description: "Gateway test - 4",
            networkCode: "NET999"
        };

        const res = await request(app)
            .post("/api/v1/networks/NET999/gateways")
            .set("Authorization", `Bearer ${token}`)
            .send(newGateway);

        expect(res.status).toBe(404);
    });
})

describe("PATCH /networks/{networkCode}/gateways/{gatewayId} (e2e)", () => {
    let token: string;

    beforeAll(async () => {
        await beforeAllE2e();
        token = generateToken(TEST_USERS.admin);
    });

    afterAll(async () => {
        await afterAllE2e();
    });

    it("update existing gateway", async () => {
        const updatedGateway = {
            macAddress: "00:11:22:33:44",
            name: "Updated Gateway 1",
            description: "Updated description for Gateway 1"
        };

        const res = await request(app)
            .patch("/api/v1/networks/NET001/gateways/00:11:22:33:44")
            .set("Authorization", `Bearer ${token}`)
            .send(updatedGateway);

        expect(res.status).toBe(204);
    });

    it("update gateway should throw 401 without token", async () => {
        const updatedGateway = {
            name: "Updated Gateway 1",
            description: "Updated description for Gateway 1"
        };

        const res = await request(app)
            .patch("/api/v1/networks/NET001/gateways/00:11:22:33:44")
            .send(updatedGateway);

        expect(res.status).toBe(401);
    });

    it("update gateway should throw 403 for viewer", async () => {
        token = generateToken(TEST_USERS.viewer);
        const updatedGateway = {
            name: "Updated Gateway 1",
            description: "Updated description for Gateway 1"
        };

        const res = await request(app)
            .patch("/api/v1/networks/NET001/gateways/00:11:22:33:44")
            .set("Authorization", `Bearer ${token}`)
            .send(updatedGateway);

        expect(res.status).toBe(403);
    });

    it("update non-existing gateway should throw 404", async () => {
        token = generateToken(TEST_USERS.admin);
        const updatedGateway = {
            macAddress: "00:11:22:33:44",
            name: "Non-existing Gateway",
            description: "This gateway does not exist"
        };

        const res = await request(app)
            .patch("/api/v1/networks/NET001/gateways/GW999")
            .set("Authorization", `Bearer ${token}`)
            .send(updatedGateway);

        expect(res.status).toBe(404);
    })

    it("update gateway with existing macAddress should throw 409", async () => {
        token = generateToken(TEST_USERS.admin);
        const updatedGateway = {
            macAddress: "01:12:23:34:45", // This macAddress already exists
            name: "Updated Gateway 1",
            description: "Updated description for Gateway 1"
        };

        const res = await request(app)
            .patch("/api/v1/networks/NET001/gateways/00:11:22:33:44")
            .set("Authorization", `Bearer ${token}`)
            .send(updatedGateway);

        expect(res.status).toBe(409);
    });
});

describe("DELETE /networks/{networkCode}/gateways/{gatewayId} (e2e)", () => {
    let token: string;

    beforeAll(async () => {
        await beforeAllE2e();
        token = generateToken(TEST_USERS.admin);
    });

    afterAll(async () => {
        await afterAllE2e();
    });

    it("delete existing gateway", async () => {
        const res = await request(app)
            .delete("/api/v1/networks/NET001/gateways/00:11:22:33:44")
            .set("Authorization", `Bearer ${token}`);

        expect(res.status).toBe(204);
    });

    it("delete gateway should throw 401 without token", async () => {
        const res = await request(app)
            .delete("/api/v1/networks/NET001/gateways/00:11:22:33:44");

        expect(res.status).toBe(401);
    });

    it("delete gateway should throw 403 for viewer", async () => {
        token = generateToken(TEST_USERS.viewer);
        const res = await request(app)
            .delete("/api/v1/networks/NET001/gateways/00:11:22:33:44")
            .set("Authorization", `Bearer ${token}`);

        expect(res.status).toBe(403);
    });

    it("delete non-existing gateway should throw 404", async () => {
        token = generateToken(TEST_USERS.admin);
        const res = await request(app)
            .delete("/api/v1/networks/NET001/gateways/GW999")
            .set("Authorization", `Bearer ${token}`);

        expect(res.status).toBe(404);
    });


})

