import request from "supertest";
import { app } from "@app";
import * as authService from "@services/authService";
import * as userController from "@controllers/userController";
import { UserType } from "@models/UserType";
import { User as UserDTO } from "@dto/User";
import { UnauthorizedError } from "@models/errors/UnauthorizedError";
import { InsufficientRightsError } from "@models/errors/InsufficientRightsError";
import { NotFoundError } from "@models/errors/NotFoundError";
import { ConflictError } from "@models/errors/ConflictError";
import { InternalServerError } from "express-openapi-validator/dist/openapi.validator";
import { BadRequestError } from "@models/errors/BadRequestError";

jest.mock("@services/authService");
jest.mock("@controllers/userController");

describe("UserRoutes integration", () => {
  const token = "Bearer faketoken";

  afterEach(() => {
    jest.clearAllMocks();
  });

  // GET ALL USERS------------------------------------------------------------------------------
  it("success to get all users: 200", async () => {
    const mockUsers: UserDTO[] = [
      { username: "admin", type: UserType.Admin },
      { username: "viewer", type: UserType.Viewer }
    ];

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (userController.getAllUsers as jest.Mock).mockResolvedValue(mockUsers);

    const response = await request(app)
      .get("/api/v1/users")
      .set("Authorization", token);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockUsers);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin
    ]);
    expect(userController.getAllUsers).toHaveBeenCalled();
  });

  it("failure to get all users: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .get("/api/v1/users")
      .set("Authorization", "Bearer invalid");

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });

  it("failure to get all users: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });

    const response = await request(app)
      .get("/api/v1/users")
      .set("Authorization", token);

    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
  });

  it("failure to get all user: 500 InternalServerError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (userController.getAllUsers as jest.Mock).mockImplementation(() => {
      throw new InternalServerError({message:"Internal server error"});
    });

    const response = await request(app)
      .get("/api/v1/users")
      .set("Authorization", token);

    expect(response.status).toBe(500);
    expect(response.body.message).toMatch(/Internal server error/);
    expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin]);
    expect(userController.getAllUsers).toHaveBeenCalled();
  });


  // GET SPECIFIC USER------------------------------------------------------------------------------------------
  it("success to get specific user: 200", async () => {
    const mockUser: UserDTO = { username: "testUser", type: UserType.Viewer };
    const username = "testUser";

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (userController.getUser as jest.Mock).mockResolvedValue(mockUser);

    const response = await request(app)
      .get(`/api/v1/users/${username}`)
      .set("Authorization", token);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockUser);
    expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin]);
    expect(userController.getUser).toHaveBeenCalledWith(username);
  });

  it("failure to get specific user: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: Invalid token format");
    });

    const response = await request(app)
      .get("/api/v1/users/testUser")
      .set("Authorization", "Bearer invalid");

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });

  it("failure to get specific user: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });

    const response = await request(app)
      .get("/api/v1/users/testUser")
      .set("Authorization", token);

    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
  });

  it("failure to get specific user: 404 NotFoundError", async () => {
    const username = "nonExistentUser";

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (userController.getUser as jest.Mock).mockImplementation(() => {
      throw new NotFoundError("Entity not found");
    });

    const response = await request(app)
      .get(`/api/v1/users/${username}`)
      .set("Authorization", token);

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Entity not found/);
    expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin]);
    expect(userController.getUser).toHaveBeenCalledWith(username);
  });
  
  it("failure to get user: 500 InternalServerError", async () => {
    const username = "testUser";

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (userController.getUser as jest.Mock).mockImplementation(() => {
      throw new InternalServerError({message:"Internal server error"});
    });

    const response = await request(app)
      .get(`/api/v1/users/${username}`)
      .set("Authorization", token);

    expect(response.status).toBe(500);
    expect(response.body.message).toMatch(/Internal server error/);
    expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin]);
    expect(userController.getUser).toHaveBeenCalledWith(username);
  });
  // CREATE USER-----------------------------------------------------------------------------------------

  it("success to create user: 200", async () => {
    const userData = {
      username: "newUser",
      password: "pass123",
      type: UserType.Viewer
    };

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (userController.createUser as jest.Mock).mockResolvedValue(undefined);

    const response = await request(app)
      .post("/api/v1/users")
      .set("Authorization", token)
      .send(userData);

    expect(response.status).toBe(201);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin
    ]);
    expect(userController.createUser).toHaveBeenCalledWith(userData);
  });

  it("failure to create user: 400 BadRequestError - missing required field", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (userController.createUser as jest.Mock).mockImplementation(() => {
      throw new BadRequestError("'/body/password' must have required property 'password'");
    });

    const response = await request(app)
      .post("/api/v1/users")
      .set("Authorization", token)
      .send({
        username: "newUser",
        // password missing
        type: UserType.Viewer
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toMatch(/must have required property/);
  });

  it("failure to create user: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: Invalid token format");
    });

    const response = await request(app)
      .post("/api/v1/users")
      .set("Authorization", "Bearer invalid")
      .send({
        username: "newUser",
        password: "pass123",
        type: UserType.Viewer
      });

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });

  it("failure to create user: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });

    const response = await request(app)
      .post("/api/v1/users")
      .set("Authorization", token)
      .send({
        username: "newUser",
        password: "pass123",
        type: UserType.Viewer
      });

    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
  });

  it("failure to create user: 409 ConflictError - username already exists", async () => {
    const userData = {
      username: "existingUser",
      password: "pass123",
      type: UserType.Viewer
    };

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (userController.createUser as jest.Mock).mockImplementation(() => {
      throw new ConflictError("User with username 'existingUser' already exists");
    });

    const response = await request(app)
      .post("/api/v1/users")
      .set("Authorization", token)
      .send(userData);

    expect(response.status).toBe(409);
    expect(response.body.message).toMatch(/already exists/);
    expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin]);
    expect(userController.createUser).toHaveBeenCalledWith(userData);
  });

   it("failure to create user: 500 InternalServerError", async () => {
    const userData = {
      username: "existingUser",
      password: "pass123",
      type: UserType.Viewer
    };

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (userController.createUser as jest.Mock).mockImplementation(() => {
      throw new InternalServerError({message:"Internal server error"});
    });

    const response = await request(app)
      .post("/api/v1/users")
      .set("Authorization", token)
      .send(userData);

    expect(response.status).toBe(500);
    expect(response.body.message).toMatch(/Internal server error/);
    expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin]);
    expect(userController.createUser).toHaveBeenCalledWith(userData);
  });

  //DELETE USER-----------------------------------------------------------------------------------------------------
  it("success to delete user: 200", async () => {
    const username = "userToDelete";

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (userController.deleteUser as jest.Mock).mockResolvedValue(undefined);

    const response = await request(app)
      .delete(`/api/v1/users/${username}`)
      .set("Authorization", token);

    expect(response.status).toBe(204);
    expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin]);
    expect(userController.deleteUser).toHaveBeenCalledWith(username);
  });

  it("failure to delete user: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: Invalid token format");
    });

    const response = await request(app)
      .delete("/api/v1/users/testUser")
      .set("Authorization", "Bearer invalid");

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });

  it("failure to delete user: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });

    const response = await request(app)
      .delete("/api/v1/users/testUser")
      .set("Authorization", token);

    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
  });

  it("failure to delete user: 404 NotFoundError", async () => {
    const username = "nonExistentUser";

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (userController.deleteUser as jest.Mock).mockImplementation(() => {
      throw new NotFoundError("Entity not found");
    });

    const response = await request(app)
      .delete(`/api/v1/users/${username}`)
      .set("Authorization", token);

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Entity not found/);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin
    ]);
    expect(userController.deleteUser).toHaveBeenCalledWith(username);
  });

  it("failure to delete user: 500 InternalServerError", async () => {
    const username = "testUser";

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (userController.deleteUser as jest.Mock).mockImplementation(() => {
      throw new InternalServerError({message:"Internal server error"});
    });

    const response = await request(app)
      .delete(`/api/v1/users/${username}`)
      .set("Authorization", token);

    expect(response.status).toBe(500);
    expect(response.body.message).toMatch(/Internal server error/);
    expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin]);
    expect(userController.deleteUser).toHaveBeenCalledWith(username);
  });

});




