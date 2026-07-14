import request from "supertest";
import { app } from "@app";
import { generateToken } from "@services/authService";
import { beforeAllE2e, afterAllE2e, TEST_USERS } from "@test/e2e/lifecycle";

//GET A USER BY USERNAME /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\

describe("GET /user by username (e2e)", () => {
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

  it("success to get user by username - admin 200", async () => {
    const res = await request(app)
      .get("/api/v1/users/admin")
      .set("Authorization", `Bearer ${tokenAdmin}`);

    expect(res.status).toBe(200);
    expect(res.body.username).toBe("admin");
    expect(res.body.type).toBe("admin");
  });

  it("failure to get user without authorization - admin 401", async () => {
    const res = await request(app)
      .get("/api/v1/users/admin")
      .set("Authorization", "");

    expect(res.status).toBe(401);
    expect(res.body.message).toBe("Authorization header required");
  });

  it("failure to get user by username - operator 403", async () => {
    const res = await request(app)
      .get("/api/v1/users/operator")
      .set("Authorization", `Bearer ${tokenOperator}`);

    expect(res.status).toBe(403);
    expect(res.body.message).toBe("Forbidden: Insufficient rights");

  });

  it("failure to get user by username - viewer 403", async () => {
    const res = await request(app)
      .get("/api/v1/users/viewer")
      .set("Authorization", `Bearer ${tokenViewer}`);

    expect(res.status).toBe(403);
    expect(res.body.message).toBe("Forbidden: Insufficient rights");
  });

  it("failure to get non-existing user by username - admin 404", async () => {
    const res = await request(app)
      .get("/api/v1/users/nonexistinguser")
      .set("Authorization", `Bearer ${tokenAdmin}`);

    expect(res.status).toBe(404);
    expect(res.body.message).toBe("User with username 'nonexistinguser' not found");
  });
});

//GET ALL USERS  /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\

describe("GET /users (e2e)", () => {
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

  it("success to get all users 200", async () => {
    const res = await request(app)
      .get("/api/v1/users")
      .set("Authorization", `Bearer ${tokenAdmin}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(3);

    const usernames = res.body.map((u: any) => u.username).sort();
    const types = res.body.map((u: any) => u.type).sort();

    expect(usernames).toEqual(["admin", "operator", "viewer"]);
    expect(types).toEqual(["admin", "operator", "viewer"]);
  });

    it("failure to get all users without authorization - admin 401", async () => {
    const res = await request(app)
      .get("/api/v1/users")
      .set("Authorization", "");

    expect(res.status).toBe(401);
    expect(res.body.message).toBe("Authorization header required");
  });

  it("failure to get all users - operator 403", async () => {
    const res = await request(app)
      .get("/api/v1/users")
      .set("Authorization", `Bearer ${tokenOperator}`);

    expect(res.status).toBe(403);
    expect(res.body.message).toBe("Forbidden: Insufficient rights");
  });

  it("failure to get all users - viewer 403", async () => {
    const res = await request(app)
      .get("/api/v1/users")
      .set("Authorization", `Bearer ${tokenViewer}`);

    expect(res.status).toBe(403);
    expect(res.body.message).toBe("Forbidden: Insufficient rights");
  });
});

//CREATE A USER /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\

describe("POST /users (e2e)", () => {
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

  it("success to create user without verification - admin 201", async () => {
    const newUser = {
      username: "newAdmin",
      password: "password123",
      type: "operator"
    };
    const res = await request(app)
      .post("/api/v1/users")
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send(newUser);
    expect(res.status).toBe(201);
    expect(res.body).toEqual({});
  });

    it("success to create user with verification - admin 201", async () => {
    const newUser = {
      username: "newOperator",
      password: "password123",
      type: "operator",
    };
    const res = await request(app)
      .post("/api/v1/users")
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send(newUser);
    expect(res.status).toBe(201);
    expect(res.body).toEqual({});
    // Verify the user was created
    const getUserRes = await request(app)
      .get(`/api/v1/users/${newUser.username}`)
      .set("Authorization", `Bearer ${tokenAdmin}`);
    expect(getUserRes.status).toBe(200);
    expect(getUserRes.body.username).toBe(newUser.username);
    expect(getUserRes.body.type).toBe(newUser.type);
  });

  it("failure to create user with invalid input - admin 400", async () => {
    const newUser = {
      username: "newuser",
      password: "password123"
    };
    const res = await request(app)
      .post("/api/v1/users")
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send(newUser);
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("request/body must have required property 'type'");
  });

  it("failure to create user without authorization - admin 401", async () => {
    const newUser = {
      username: "newuser",
      password: "password123",
      type: "operator"
    };
    const res = await request(app)
      .post("/api/v1/users")
      .set("Authorization", "")
      .send(newUser);
    expect(res.status).toBe(401);
    expect(res.body.message).toBe("Authorization header required");
  });

  it("failure to create user - operator 403", async () => {
    const newUser = {
      username: "newOperator2",
      password: "password123",
      type: "operator"
    };
    const res = await request(app)
      .post("/api/v1/users")
      .set("Authorization", `Bearer ${tokenOperator}`)
      .send(newUser);
    expect(res.status).toBe(403);
    expect(res.body.message).toBe("Forbidden: Insufficient rights");
  });

  it("failure to create user - viewer 403", async () => {
    const newUser = {
      username: "newViewer2",
      password: "password123",
      type: "viewer"
    };
    const res = await request(app)
      .post("/api/v1/users")
      .set("Authorization", `Bearer ${tokenViewer}`)
      .send(newUser);
    expect(res.status).toBe(403);
    expect(res.body.message).toBe("Forbidden: Insufficient rights");
  });

  it("failure to create user with existing username - admin 409", async () => {
    const newUser = {
      username: "newVieweruser",
      password: "password123",
      type: "viewer"
    };
    //create the user first
    const res = await request(app)
      .post("/api/v1/users")
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send(newUser);
    expect(res.status).toBe(201);

    // Try to create the same user again
    const res2 = await request(app)
      .post("/api/v1/users")
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send(newUser);
    expect(res2.status).toBe(409);
    expect(res2.body.message).toBe("User with username 'newVieweruser' already exists");
  });
});

//DELETE A USER /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\

describe("DELETE /users/:username (e2e)", () => {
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

    it("success to delete user - admin 204", async () => {
      const newUser = {
      username: "newuser",
      password: "password123",
      type: "operator"
    };
    const res1 = await request(app)
      .post("/api/v1/users")
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send(newUser);
    expect(res1.status).toBe(201);
    expect(res1.body).toEqual({});

    const res2 = await request(app)
      .delete("/api/v1/users/newuser")
      .set("Authorization", `Bearer ${tokenAdmin}`);

    expect(res2.status).toBe(204);
  });

    it("failure to delete user without authorization - admin 401", async () => {
    const res = await request(app)
      .delete("/api/v1/users/newuser")
      .set("Authorization", "");

    expect(res.status).toBe(401);
    expect(res.body.message).toBe("Authorization header required");
  });

  it("failure to delete user - operator 403", async () => {
    const res = await request(app)
      .delete("/api/v1/users/newuser")
      .set("Authorization", `Bearer ${tokenOperator}`);

    expect(res.status).toBe(403);
    expect(res.body.message).toBe("Forbidden: Insufficient rights");
  });

  it("failure to delete user - viewer 403", async () => {
    const res = await request(app)
      .delete("/api/v1/users/newuser")
      .set("Authorization", `Bearer ${tokenViewer}`);

    expect(res.status).toBe(403);
    expect(res.body.message).toBe("Forbidden: Insufficient rights");
  });

  it("failure to delete non-existing user - admin 404", async () => {
    const res = await request(app)
      .delete("/api/v1/users/nonexistinguser")
      .set("Authorization", `Bearer ${tokenAdmin}`);

    expect(res.status).toBe(404);
    expect(res.body.message).toBe("User with username 'nonexistinguser' not found");
  });
});