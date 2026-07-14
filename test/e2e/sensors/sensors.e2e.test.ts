import {afterAllE2e, beforeAllE2e, TEST_USERS} from "@test/e2e/lifecycle";
import {app} from "@app";
import request from "supertest";
import {generateToken} from "@services/authService";
import {Sensor} from "@dto/Sensor";

//GET ALL SENSORS---------------------------------------------------------------------------------------------------
describe("GET /networks/{networkCode}/gateways/{gatewayMac}/sensors} (e2e)", () => {
    let token: string;

    beforeAll(async () => {
        await beforeAllE2e();
        token = generateToken(TEST_USERS.viewer);
    })

    afterAll(async () => {
        await afterAllE2e();
    });

    it("get all sensors for network NET001 and gateway 00:11:22:33:44", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors")
            .set("Authorization", `Bearer ${token}`);

        expect(res.status).toBe(200);
        expect(res.body.length).toBe(3);
        const macAddress = res.body.map((s: Sensor) => s.macAddress).sort();
        const names = res.body.map((s: Sensor) => s.name).sort();

        expect(names).toEqual(["Sensor 1", "Sensor 2", "Sensor 3"]);
        expect(macAddress).toEqual(["11:11:22:22:00", "22:22:33:33:00", "33:33:44:44:00"]);
    });

    it("get all sensors: error 401 without token", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors");

        expect(res.status).toBe(401);
    });

    it("get all sensors: error 404 for network/gateway not found", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET7/gateways/00:11:22:33:44/sensors")
            .set("Authorization", `Bearer ${token}`);

        expect(res.status).toBe(404);
    });
});
// GET SENSOR-----------------------------------------------------------------------------------------------------------
describe("GET /networks/{networkCode}/gateways/{gatewayMac}/sensors/{sensorMac} (e2e)", () => {
    let token: string;

    beforeAll(async () => {
        await beforeAllE2e();
        token = generateToken(TEST_USERS.viewer);
    })

    afterAll(async () => {
        await afterAllE2e();
    });

    it("get sensor by networkCode, gatewayMac, sensorMac", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00")
            .set("Authorization", `Bearer ${token}`);

        expect(res.status).toBe(200);
        expect(res.body.name).toBe("Sensor 1");
    });

    it("get sensor by networkCode, gatewayMac, sensorMac: error 401 without token", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/1:11:22:22:00");

        expect(res.status).toBe(401);
    })

    it("get sensor but netowrk/gateway/sensor don't exist: error 404", async () => {
        const res = await request(app)
            .get("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/1:11:22:22:99")
            .set("Authorization", `Bearer ${token}`);

        expect(res.status).toBe(404);
    })
})

// CREATE SENSOR-------------------------------------------------------------------------------------------------
describe("POST /networks/{networkCode}/gateways/{gatewayMac}/sensors (e2e)", () => {
    let token: string;

    beforeAll(async () => {
        await beforeAllE2e();
        token = generateToken(TEST_USERS.admin);
    });

    afterAll(async () => {
        await afterAllE2e();
    });

    it("create sensor", async () => {
        const newSensor = {
            macAddress: "44:44:44:44:00",
            name: "Sensor 4",
            description: "Sensor test - 4",
            variable: "temperature",
            unit:"c",
            networkCode: "NET001",
            gatewayMac: "00:11:22:33:44"
        };

        const res = await request(app)
            .post("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors")
            .set("Authorization", `Bearer ${token}`)
            .send(newSensor);

        expect(res.status).toBe(201);
    });
    it("create sensor: error 401 without token", async () => {
        const newSensor = {
            macAddress: "44:44:44:44:00",
            name: "Sensor 4",
            description: "Sensor test - 4",
            variable: "temperature",
            unit:"c",
            networkCode: "NET001",
            gatewayMac: "00:11:22:33:44"
        };

        const res = await request(app)
            .post("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors")
            .send(newSensor);

        expect(res.status).toBe(401);
    });

    it("create sensor with viewer is not possible: error 403", async () => {
        token = generateToken(TEST_USERS.viewer);
        const newSensor = {
            macAddress: "44:44:44:44:00",
            name: "Sensor 4",
            description: "Sensor test - 4",
            variable: "temperature",
            unit:"c",
            networkCode: "NET001",
            gatewayMac: "00:11:22:33:44"
        };
        const res = await request(app)
            .post("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors")
            .set("Authorization", `Bearer ${token}`)
            .send(newSensor);

        expect(res.status).toBe(403);
    });

    it("create sensor: error 400 invalid request", async () => {
        token = generateToken(TEST_USERS.admin);
        const newSensor = {
            macAddress: "",
            name: "Sensor 4",
            description: "Sensor test - 4",
            variable: "temperature",
            unit:"c",
            networkCode: "NET001",
            gatewayMac: "00:11:22:33:44"
        };

        const res = await request(app)
            .post("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors")
            .set("Authorization", `Bearer ${token}`)
            .send(newSensor);

        expect(res.status).toBe(400);
    });

    it("create sensor: error 404 for non-existing network/gateway", async () => {
        token = generateToken(TEST_USERS.admin);
        const newSensor = {
            macAddress: "44:44:44:44:00",
            name: "Sensor 4",
            description: "Sensor test - 4",
            variable: "temperature",
            unit:"c",
            networkCode: "NET001",
            gatewayMac: "00:11:22:33:44"
        };
        const res = await request(app)
            .post("/api/v1/networks/NET999/gateways/00:11:22:33:44/sensors")
            .set("Authorization", `Bearer ${token}`)
            .send(newSensor);

        expect(res.status).toBe(404);
    });

    
    it("create sensor: error 409 sensorMac already exist", async () => {
        const newSensor = {
            macAddress: "33:33:44:44:00",
            name: "Sensor 4",
            description: "Sensor test - 4",
            variable: "temperature",
            unit:"c",
            networkCode: "NET001",
            gatewayMac: "00:11:22:33:44"
        };

        const res = await request(app)
            .post("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors")
            .set("Authorization", `Bearer ${token}`)
            .send(newSensor);

        expect(res.status).toBe(409);
    });
})
//UPDATE SENSOR-----------------------------------------------------------------------------------------------
describe("PATCH /networks/{networkCode}/gateways/{gatewayMac}/sensors/{sensorMac} (e2e)", () => {
    let token: string;

    beforeAll(async () => {
        await beforeAllE2e();
        token = generateToken(TEST_USERS.admin);
    });

    afterAll(async () => {
        await afterAllE2e();
    });

    it("update sensor", async () => {
        const updatedSensor = {
            networkCode: "NET001",
            gatewayMac: "00:11:22:33:44",
            macAddress: "11:11:22:22:00",
            name: "Update Sensor 3",
            description: "Update Sensor test - 3",
            variable: "temperature",
            unit:"c"
        };
        const res = await request(app)
            .patch("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00")
            .set("Authorization", `Bearer ${token}`)
            .send(updatedSensor);

        expect(res.status).toBe(204);
    });

    it("update sensor: error 401 without token", async () => {
         const updatedSensor = {
            networkCode: "NET001",
            gatewayMac: "00:11:22:33:44",
            macAddress: "33:33:44:44:00",
            name: "Update Sensor 3",
            description: "Update Sensor test - 3",
            variable: "temperature",
            unit:"c"
        };
        const res = await request(app)
            .patch("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/33:33:44:44:00")
            .send(updatedSensor);

        expect(res.status).toBe(401);
    });

    it("update sensor with viewer is not possible: error 403", async () => {
        token = generateToken(TEST_USERS.viewer);
         const updatedSensor = {
            networkCode: "NET001",
            gatewayMac: "00:11:22:33:44",
            macAddress: "33:33:44:44:00",
            name: "Update Sensor 3",
            description: "Update Sensor test - 3",
            variable: "temperature",
            unit:"c"
        };
        const res = await request(app)
            .patch("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/33:33:44:44:00")
            .set("Authorization", `Bearer ${token}`)
            .send(updatedSensor);

        expect(res.status).toBe(403);
    });

    it("update sensor but network/gateway/sensor don't exist: error 404", async () => {
        token = generateToken(TEST_USERS.admin);
        const updatedSensor = {
            networkCode: "NET001",
            gatewayMac: "00:11:22:33:44",
            macAddress: "33:33:44:44:00",
            name: "Update Sensor 3",
            description: "Update Sensor test - 3",
            variable: "temperature",
            unit:"c"
        };

        const res = await request(app)
            .patch("/api/v1/networks/NET001/gateways/GW999/33:33:44:44:00")
            .set("Authorization", `Bearer ${token}`)
            .send(updatedSensor);

        expect(res.status).toBe(404);
    })

    it("update sensor: error 409 sensorMac already exist", async () => {
        token = generateToken(TEST_USERS.admin);
        const updatedSensor = {
            networkCode: "NET001",
            gatewayMac: "00:11:22:33:44",
            macAddress: "00:11:22:33:44",
            name: "Update Sensor 3",
            description: "Update Sensor test - 3",
            variable: "temperature",
            unit:"c"
        };

        const res = await request(app)
            .patch("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00")
            .set("Authorization", `Bearer ${token}`)
            .send(updatedSensor);

        expect(res.status).toBe(409);
    });
});

// DELETE SENSOR-------------------------------------------------------------------------------------

describe("DELETE /networks/{networkCode}/gateways/{gatewayMac}/sensors/{sensorMac} (e2e)", () => {
    let token: string;

    beforeAll(async () => {
        await beforeAllE2e();
        token = generateToken(TEST_USERS.admin);
    });

    afterAll(async () => {
        await afterAllE2e();
    });

    it("delete sensor", async () => {
        const res = await request(app)
            .delete("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00")
            .set("Authorization", `Bearer ${token}`);

        expect(res.status).toBe(204);
    });

    it("delete sensor: error 401 without token", async () => {
        const res = await request(app)
            .delete("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00");

        expect(res.status).toBe(401);
    });

    it("delete sensor: error 403 for viewer", async () => {
        token = generateToken(TEST_USERS.viewer);
        const res = await request(app)
            .delete("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:22:22:00")
            .set("Authorization", `Bearer ${token}`);

        expect(res.status).toBe(403);
    });

    it("delete sensor but network/gateway/sensor don't exist: : error 404", async () => {
        token = generateToken(TEST_USERS.admin);
        const res = await request(app)
            .delete("/api/v1/networks/NET001/gateways/00:11:22:33:44/sensors/11:11:00:00:00")
            .set("Authorization", `Bearer ${token}`);

        expect(res.status).toBe(404);
    });


})


