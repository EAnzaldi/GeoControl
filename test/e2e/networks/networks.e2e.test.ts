import request from "supertest";
import { app } from "@app";
import { generateToken } from "@services/authService";
import { beforeAllE2e, afterAllE2e, TEST_USERS } from "@test/e2e/lifecycle";
import e from "express";

// GET A NETWORK BY CODE /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\
describe("GET /network by code (e2e)", () => {
  let tokenAdmin: string;
  let tokenOperator: string;
  let tokenViewer: string;


  beforeAll(async () => {
    await beforeAllE2e();
    tokenAdmin = generateToken(TEST_USERS.admin);
    tokenOperator = generateToken(TEST_USERS.operator);
    tokenViewer = generateToken(TEST_USERS.viewer);
  });

  afterAll(async () => {
    await afterAllE2e();
  });

    it("get network by code: admin access", async () => {
        const res = await request(app)
        .get("/api/v1/networks/NET001")
        .set("Authorization", `Bearer ${tokenAdmin}`);
    
        expect(res.status).toBe(200);
        expect(res.body.code).toBe("NET001");
        expect(res.body.name).toBe("Network 1");
        expect(res.body.description).toBe("Network test - 1");
    });

    it("get network by code: operator access", async () => {
        const res = await request(app)
        .get("/api/v1/networks/NET001")
        .set("Authorization", `Bearer ${tokenOperator}`);
    
        expect(res.status).toBe(200);
        expect(res.body.code).toBe("NET001");
        expect(res.body.name).toBe("Network 1");
        expect(res.body.description).toBe("Network test - 1");
    });

    it("get network by code: viewer access", async () => {
        const res = await request(app)
        .get("/api/v1/networks/NET001")
        .set("Authorization", `Bearer ${tokenViewer}`);
    
        expect(res.status).toBe(200);
        expect(res.body.code).toBe("NET001");
        expect(res.body.name).toBe("Network 1");
        expect(res.body.description).toBe("Network test - 1");
    });

    it("get network by code: invalid token ERROR", async () => {
        const res = await request(app)
        .get("/api/v1/networks/NET001");
    
        expect(res.status).toBe(401);
    });

    it("get network by code: not found ERROR", async () => {
        const res = await request(app)
        .get("/api/v1/networks/NET999")
        .set("Authorization", `Bearer ${tokenAdmin}`);
    
        expect(res.status).toBe(404);
    });


});


// GET ALL NETWORKS /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\

describe("GET /networks (e2e)", () => {
  let tokenAdmin: string;
  let tokenOperator: string;
  let tokenViewer: string;


  beforeAll(async () => {
    await beforeAllE2e();
    tokenAdmin = generateToken(TEST_USERS.admin);
    tokenOperator = generateToken(TEST_USERS.operator);
    tokenViewer = generateToken(TEST_USERS.viewer);
  });

  afterAll(async () => {
    await afterAllE2e();
  });

    it("get all networks: admin access", async () => {
        const res = await request(app)
        .get("/api/v1/networks")
        .set("Authorization", `Bearer ${tokenAdmin}`);
    
        expect(res.status).toBe(200);
        expect(res.body.length).toBeGreaterThan(0);
    });

    it("get all networks: operator access", async () => {
        const res = await request(app)
        .get("/api/v1/networks")
        .set("Authorization", `Bearer ${tokenOperator}`);
    
        expect(res.status).toBe(200);
        expect(res.body.length).toBeGreaterThan(0);
    });

    it("get all networks: viewer access", async () => {
        const res = await request(app)
        .get("/api/v1/networks")
        .set("Authorization", `Bearer ${tokenViewer}`);
    
        expect(res.status).toBe(200);
        expect(res.body.length).toBeGreaterThan(0);
    });

    it("get all networks: no networks found (positive response, length 0)", async () => {
        //rimuoviiamo NET001, NET002 e NET003
        const resDelete = await request(app)
        .delete("/api/v1/networks/NET001")
        .set("Authorization", `Bearer ${tokenAdmin}`);
        expect(resDelete.status).toBe(204);
        const resDelete2 = await request(app)
        .delete("/api/v1/networks/NET002")
        .set("Authorization", `Bearer ${tokenAdmin}`);
        expect(resDelete2.status).toBe(204);
        const resDelete3 = await request(app)
        .delete("/api/v1/networks/NET003")
        .set("Authorization", `Bearer ${tokenAdmin}`);
        expect(resDelete3.status).toBe(204);


        const res = await request(app)
        .get("/api/v1/networks")
        .set("Authorization", `Bearer ${tokenAdmin}`);

        console.log("Risposta ricevuta:", res.body); // <-- stampa il body della risposta
    
        expect(res.status).toBe(200);
        expect(res.body.length).toBe(0);
    });

    it("get all networks: invalid token ERROR", async () => {
        const res = await request(app)
        .get("/api/v1/networks");
    
        expect(res.status).toBe(401);
    });
});

// CREATE A NETWORK /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\

describe("POST /networks (e2e)", () => {
  let tokenAdmin: string;
  let tokenOperator: string;
  let tokenViewer: string;


  beforeAll(async () => {
    await beforeAllE2e();
    tokenAdmin = generateToken(TEST_USERS.admin);
    tokenOperator = generateToken(TEST_USERS.operator);
    tokenViewer = generateToken(TEST_USERS.viewer);
  });

  afterAll(async () => {
    await afterAllE2e();
  });

    it("create network: admin access", async () => {
        const newNetwork = {
            code: "NET004",
            name: "Network 4",
            description: "Network test - 4"
        };

        const res = await request(app)
            .post("/api/v1/networks")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send(newNetwork);

        expect(res.status).toBe(201);
    });

    it("create network: operator access", async () => {
        const newNetwork = {
            code: "NET005",
            name: "Network 5",
            description: "Network test - 5"
        };

        const res = await request(app)
            .post("/api/v1/networks")
            .set("Authorization", `Bearer ${tokenOperator}`)
            .send(newNetwork);

        expect(res.status).toBe(201);
    });

    it("create network: missing fields ERROR", async () => {
        const newNetwork = {
            code: "NET008"
            // Missing name and description
        };

        const res = await request(app)
            .post("/api/v1/networks")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send(newNetwork);

        expect(res.status).toBe(400);
    });

    it("create network: invalid token ERROR", async () => {
        const newNetwork = {
            code: "NET007",
            name: "Network 7",
            description: "Network test - 7"
        };

        const res = await request(app)
            .post("/api/v1/networks")
            .send(newNetwork);

        expect(res.status).toBe(401);
    });

    it("create network: viewer access ERROR", async () => {
        const newNetwork = {
            code: "NET006",
            name: "Network 6",
            description: "Network test - 6"
        };

        const res = await request(app)
            .post("/api/v1/networks")
            .set("Authorization", `Bearer ${tokenViewer}`)
            .send(newNetwork);

        expect(res.status).toBe(403);
    });

    it("create network: duplicate code ERROR", async () => {
        const newNetwork = {
            code: "NET001", // Already exists
            name: "Duplicate Network",
            description: "This should fail"
        };

        const res = await request(app)
            .post("/api/v1/networks")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send(newNetwork);

        expect(res.status).toBe(409);
    });
});   

// UPDATE A NETWORK /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\

describe("PATCH /networks/:code (e2e)", () => {
  let tokenAdmin: string;
  let tokenOperator: string;
  let tokenViewer: string;

  beforeAll(async () => {
    await beforeAllE2e();
    tokenAdmin = generateToken(TEST_USERS.admin);
    tokenOperator = generateToken(TEST_USERS.operator);
    tokenViewer = generateToken(TEST_USERS.viewer);
  });

  afterAll(async () => {
    await afterAllE2e();
  });

    it("update network: amdin", async () => {
    const res = await request(app)
      .patch("/api/v1/networks/NET001")
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send({
        code: "NET001",
        name: "Updated Network",
        description: "Updated Description"
      });

    expect(res.status).toBe(204);
  });

    it("update network: operator access", async () => {
    const res = await request(app)
      .patch("/api/v1/networks/NET001")
      .set("Authorization", `Bearer ${tokenOperator}`)
      .send({
        code: "NET001",
        name: "Updated Network",
        description: "Updated Description"
      });

    expect(res.status).toBe(204);
    });

    it("update network: missing fields ERROR", async () => {
        const updatedNetwork = {
            // Missing name and description
        };

        const res = await request(app)
            .patch("/api/v1/networks/NET001")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send(updatedNetwork);

        expect(res.status).toBe(400);
    });

    it("update network: invalid data ERROR", async () => {
        const updatedNetwork = {
            code: "NET001", // Valid code
            name: "", // Invalid name
            description: "This should fail"
        };

        const res = await request(app)
            .patch("/api/v1/networks/NET001")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send(updatedNetwork);

        expect(res.status).toBe(400);
    });

    it("update network: invalid token ERROR", async () => {
        const updatedNetwork = {
            name: "Invalid Token Network",
            description: "This should fail"
        };

        const res = await request(app)
            .patch("/api/v1/networks/NET001")
            .send(updatedNetwork);

        expect(res.status).toBe(401);
    });

    it("update network: viewer access ERROR", async () => {
    const res = await request(app)
      .patch("/api/v1/networks/NET001")
      .set("Authorization", `Bearer ${tokenViewer}`)
      .send({
        code: "NET001",
        name: "Updated Network",
        description: "Updated Description"
      });

    expect(res.status).toBe(403);
    });


    it("update network: not found ERROR", async () => {
        const updatedNetwork = {
            code: "NET999", // Nonexistent network
            name: "Nonexistent Network",
            description: "This should fail"
        };

        const res = await request(app)
            .patch("/api/v1/networks/NET999")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send(updatedNetwork);

        expect(res.status).toBe(404);
    });

    it("update network: duplicate code ERROR", async () => {
        const updatedNetwork = {
            code: "NET002", // Already exists
            name: "Duplicate Network",
            description: "This should fail"
        };

        const res = await request(app)
            .patch("/api/v1/networks/NET001")
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send(updatedNetwork);

        expect(res.status).toBe(409);
    });
});

// DELETE A NETWORK /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\

describe("DELETE /networks/:networkCode (e2e)", () => {
  let tokenAdmin: string;
  let tokenOperator: string;
  let tokenViewer: string;

  beforeAll(async () => {
    await beforeAllE2e();
    tokenAdmin = generateToken(TEST_USERS.admin);
    tokenOperator = generateToken(TEST_USERS.operator);
    tokenViewer = generateToken(TEST_USERS.viewer);
  }
  );
  afterAll(async () => {
    await afterAllE2e();
  });

    it("delete network: admin access", async () => {
        const res = await request(app)
        .delete("/api/v1/networks/NET001")
        .set("Authorization", `Bearer ${tokenAdmin}`);
    
        expect(res.status).toBe(204);
    });

    it("delete network: operator access", async () => {
        const res = await request(app)
        .delete("/api/v1/networks/NET002")
        .set("Authorization", `Bearer ${tokenOperator}`);
    
        expect(res.status).toBe(204);
    });

    it("delete network: invalid token ERROR", async () => {
        const res = await request(app)
        .delete("/api/v1/networks/NET004");
    
        expect(res.status).toBe(401);
    });

    it("delete network: viewer access ERROR", async () => {
        const res = await request(app)
        .delete("/api/v1/networks/NET003")
        .set("Authorization", `Bearer ${tokenViewer}`);
    
        expect(res.status).toBe(403);
    });

    it("delete network: not found ERROR", async () => {
        const res = await request(app)
        .delete("/api/v1/networks/NET999")
        .set("Authorization", `Bearer ${tokenAdmin}`);
    
        expect(res.status).toBe(404);
    });

});