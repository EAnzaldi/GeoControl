import request from "supertest";
import { app } from "@app";
import * as authService from "@services/authService";
import { Sensor as SensorDTO } from "@dto/Sensor";
import * as sensorController from "@controllers/sensorController";
import { UnauthorizedError } from "@models/errors/UnauthorizedError";
import { InsufficientRightsError } from "@models/errors/InsufficientRightsError";
import { UserType } from "@models/UserType";
import { NotFoundError } from "@models/errors/NotFoundError";
import {BadRequestError} from "@errors/BadRequestError";
import { ConflictError } from "@models/errors/ConflictError";
import { InternalServerError } from "express-openapi-validator/dist/openapi.validator";


jest.mock("@services/authService");
jest.mock("@controllers/sensorController");

describe("SensorRoutes integration", () => {
  const token = "Bearer faketoken";

  afterEach(() => {
    jest.clearAllMocks();
  });

  //GET SENSOR----------------------------------------------------
  it("get sensor by networkCode, gatewayMac, sensorMac", async () => {
    const mockSensor: SensorDTO = { 
      macAddress: "00:00:11:11:22:22", 
      name: "Sensor 1", 
      description:"test Sensor 1", 
      variable:"temperature", 
      unit:"c" };

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.getSensor as jest.Mock).mockResolvedValue(mockSensor);

    const response = await request(app)
      .get("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors/00:00:11:11:22:22")
      .set("Authorization", token);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockSensor);
    expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin, UserType.Operator, UserType.Viewer]);
    expect(sensorController.getSensor).toHaveBeenCalledWith("NET00","55:55:11:11:22:22","00:00:11:11:22:22" );
  });

  it("get sensor by networkCode, gatewayMac, sensorMac: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .get("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors/00:00:11:11:22:22")
      .set("Authorization", "Bearer invalid");

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });

 
  it("get sensor by networkCode, gatewayMac, sensorMac but Network/Gateway/Sensor are not found: 404 NotFoundError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.getSensor as jest.Mock).mockImplementation(() => {
      throw new NotFoundError("Entity not found");
    });

    const response = await request(app)
      .get("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors/00:00:11:11:22:22")
      .set("Authorization", token);

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Entity not found/);
  });

  it("get sensor by networkCode, GatewayMac, SensorMac: 500 InternalServerError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.getSensor as jest.Mock).mockImplementation(() => {
      throw new InternalServerError({message:"Internal Server Error"});
    });

    const response = await request(app)
      .get("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors/00:00:11:11:22:22")
      .set("Authorization", token);

    expect(response.status).toBe(500);
    expect(response.body.message).toMatch(/Internal Server Error/);
  });

  //GET ALL SENSORS----------------------------------------------------------------------------------------

  it("get all sensors", async () => {
    const mockSensors: SensorDTO[] = [
      { macAddress: "00:00:11:11:22:22", 
        name: "Sensor 1", 
        description:"test Sensor 1", 
        variable:"temperature", 
        unit:"c"  },

      { macAddress: "00:00:11:11:22:33", 
        name: "Sensor 2",
        description:"test Sensor 2", 
        variable:"temperature", 
        unit:"c" }
    ];

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.getAllSensors as jest.Mock).mockResolvedValue(mockSensors);

    const response = await request(app)
      .get("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors")
      .set("Authorization", token);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockSensors);
    expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Viewer, UserType.Admin, UserType.Operator]);
    expect(sensorController.getAllSensors).toHaveBeenCalled();
  });

  it("get all sensors: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .get("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors")
      .set("Authorization", "Bearer invalid");

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });
    
  it("get all sensors but Network/Gateway are not found: 404 NotFoundError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.getAllSensors as jest.Mock).mockImplementation(() => {
      throw new NotFoundError("Entity not found");
    });

    const response = await request(app)
      .get("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors")
      .set("Authorization", token);

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Entity not found/);
  });

  it("get all sensors: 500 InternalServerError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.getAllSensors as jest.Mock).mockImplementation(() => {
      throw new InternalServerError({message:"Internal Server Error"});
    });

    const response = await request(app)
      .get("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors")
      .set("Authorization", token);

    expect(response.status).toBe(500);
    expect(response.body.message).toMatch(/Internal Server Error/);
  });


  //CREATE SENSOR------------------------------------------------------------------------------------

  it("create sensor", async () => {
    const mockSensor: SensorDTO = { 
      macAddress: "00:00:11:11:22:22", 
      name: "Sensor 1",
      description:"test Sensor 1", 
      variable:"temperature", 
      unit:"c"  
    };

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.createSensor as jest.Mock).mockResolvedValue(mockSensor);

    const response = await request(app)
      .post("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors")
      .set("Authorization", token)
      .send(mockSensor);

    expect(response.status).toBe(201);
    expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin, UserType.Operator]);
  });

   it("create sensor: 400 	Invalid input data", async () => {
      const mockSensor: SensorDTO = { 
      macAddress: "00:00:11:11:22:22", 
      name: "Sensor 1",
       description:"", 
       variable:"temperature", 
       unit:"c"  
    };
    
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.createSensor as jest.Mock).mockRejectedValue(new BadRequestError("Bad Request: Invalid data"));
      
    const response = await request(app)
        .post("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors")
        .set("Authorization", token)
        .send(mockSensor);

        expect(response.status).toBe(400);
    })

  it("create sensor: 401 UnauthorizedError", async () => {
    const mockSensor: SensorDTO = { 
      macAddress: "00:00:11:11:22:22", 
      name: "Sensor 1",
      description:"test Sensor 1", 
      variable:"temperature", 
      unit:"c"  
    };
    (authService.processToken as jest.Mock).mockRejectedValue(new UnauthorizedError("Unauthorized: No token provided"));

    const response = await request(app)
      .post("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors")
      .set("Authorization", "Bearer invalid")
      .send(mockSensor);

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);

  });

  it("create sensor: 403 InsufficientRightsError", async () => {
    const mockSensor: SensorDTO = { 
      macAddress: "00:00:11:11:22:22", 
      name: "Sensor 1",
      description:"test Sensor 1", 
      variable:"temperature", 
      unit:"c"  
    };
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });
    
    const response = await request(app)
      .post("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors")
      .set("Authorization", token)
      .send(mockSensor);

    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
  });

  it("create sensor but Network/Gateway are not found: 404 NotFoundError", async () => {
    const mockSensor: SensorDTO = { 
      macAddress: "00:00:11:11:22:22", 
      name: "Sensor 1",
      description:"test Sensor 1", 
      variable:"temperature", 
      unit:"c"  
    };
   (authService.processToken as jest.Mock).mockResolvedValue(undefined);
   (sensorController.createSensor as jest.Mock).mockRejectedValue(new NotFoundError("Entity not found"));

    const response = await request(app)
      .post("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors")
      .set("Authorization", token)
      .send(mockSensor);

    expect(response.status).toBe(404);
    
  });
  
  it("create sensor but sensor mac address already in use: 409 ConflictError", async () => {
    const mockSensor: SensorDTO = { 
      macAddress: "00:00:11:11:22:22", 
      name: "Sensor 1",
      description:"test Sensor 1", 
      variable:"temperature", 
      unit:"c"  
    };
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.createSensor as jest.Mock).mockImplementation(() => {
      throw new ConflictError("Conflict Error");
    });

    const response = await request(app)
      .post("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors")
      .set("Authorization", token)
      .send(mockSensor);

    expect(response.status).toBe(409);
    expect(response.body.message).toMatch(/Conflict Error/);
  });

  it("create a network: 500 InternalServerError", async () => {
    const mockSensor: SensorDTO = { 
      macAddress: "00:00:11:11:22:22", 
      name: "Sensor 1",
      description:"test Sensor 1", 
      variable:"temperature", 
      unit:"c"  
    };
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.createSensor as jest.Mock).mockImplementation(() => {
      throw new InternalServerError({message:"Internal server error"});
    });

    const response = await request(app)
      .post("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors")
      .set("Authorization", token)
      .send(mockSensor);

    expect(response.status).toBe(500);
    expect(response.body.message).toMatch(/Internal server error/);
  });


 //UPDATE SENSOR---------------------------------------------------------------------------------------------------------

 it("update sensor", async () => {
    const UpdateMockSensor: SensorDTO = { 
      macAddress: "00:00:11:11:22:22", 
      name: "Update Sensor 1",
      description:"Update test Sensor 1", 
      variable:"temperature", 
      unit:"c"  
    };

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.updateSensor as jest.Mock).mockResolvedValue(undefined);

    const response = await request(app)
      .patch("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors/00:00:11:11:22:22")
      .set("Authorization", token)
      .send(UpdateMockSensor);

    expect(response.status).toBe(204);
    expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin, UserType.Operator]);
    expect(sensorController.updateSensor).toHaveBeenCalledWith("NET00", "55:55:11:11:22:22", "00:00:11:11:22:22",UpdateMockSensor);
  });

  it("update sensor: 400 	Invalid input data", async () => {
      const UpdateMockSensor: SensorDTO = { 
      macAddress: "00:00:11:11:22:22", 
      name: "Sensor 1",
      description:"", 
      variable:"temperature", 
      unit:"c"  
    };
    
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.updateSensor as jest.Mock).mockImplementation(() => {
      throw new BadRequestError("Bad Request : Invalid data");
    });
      
    const response = await request(app)
        .patch("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors/00:00:11:11:22:22")
        .set("Authorization", token)
        .send(UpdateMockSensor);

        expect(response.status).toBe(400);
        expect(response.body.message).toMatch(/Invalid data/);
    })

  it("update sensor: 401 UnauthorizedError", async () => {
     const UpdateMockSensor: SensorDTO = { 
      macAddress: "00:00:11:11:22:22", 
      name: "Update Sensor 1",
      description:"Update test Sensor 1", 
      variable:"temperature", 
      unit:"c"  
    };
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .patch("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors/00:00:11:11:22:22")
      .set("Authorization", "Bearer invalid")
      .send(UpdateMockSensor);

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });

  it("update sensor: 403 InsufficientRightsError", async () => {
     const UpdateMockSensor: SensorDTO = { 
      macAddress: "00:00:11:11:22:22", 
      name: "Update Sensor 1",
      description:"Update test Sensor 1", 
      variable:"temperature", 
      unit:"c"  
    };
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });

    const response = await request(app)
      .patch("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors/00:00:11:11:22:22")
      .set("Authorization", token)
      .send(UpdateMockSensor);

    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
  });

  it("update sensor but Network/Gateway/Sensor are not found: 404 NotFoundError", async () => {
    const UpdateMockSensor: SensorDTO = { 
      macAddress: "00:00:11:11:22:22", 
      name: "Update Sensor 1",
      description:"Update test Sensor 1", 
      variable:"temperature", 
      unit:"c"  
    };
   (authService.processToken as jest.Mock).mockResolvedValue(undefined);
   (sensorController.updateSensor as jest.Mock).mockRejectedValue(new NotFoundError("Entity not found"));

    const response = await request(app)
      .patch("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors/00:00:11:11:22:22")
      .set("Authorization", token)
      .send(UpdateMockSensor);

    expect(response.status).toBe(404);
     });

  it("update sensor but sensor mac address already in use: 409 ConflictError", async () => {
    const UpdateMockSensor: SensorDTO = { 
      macAddress: "00:00:11:11:22:22", 
      name: "Update Sensor 1",
      description:"Update test Sensor 1", 
      variable:"temperature", 
      unit:"c"  
    };
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.updateSensor as jest.Mock).mockImplementation(() => {
      throw new ConflictError("Conflict Error");
    });

    const response = await request(app)
      .patch("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors/00:00:11:11:22:22")
      .set("Authorization", token)
      .send(UpdateMockSensor);

    expect(response.status).toBe(409);
    expect(response.body.message).toMatch(/Conflict Error/);
 
  });
  it("update sensor: 500 InternalServerError", async () => {
    const UpdateMockSensor: SensorDTO = { 
      macAddress: "00:00:11:11:22:22", 
      name: "Update Sensor 1",
      description:"Update test Sensor 1", 
      variable:"temperature", 
      unit:"c"  
    };
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.updateSensor as jest.Mock).mockImplementation(() => {
      throw new InternalServerError({message:"Internal Server Error"});
    });

    const response = await request(app)
      .patch("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors/00:00:11:11:22:22")
      .set("Authorization", token)
      .send(UpdateMockSensor);

    expect(response.status).toBe(500);
    expect(response.body.message).toMatch(/Internal Server Error/);
  });

  //DELETE SENSOR---------------------------------------------------------------------------------------------------

  it("delete sensor", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.deleteSensor as jest.Mock).mockResolvedValue(undefined);

    const response = await request(app)
      .delete("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors/00:00:11:11:22:22")
      .set("Authorization", token);

    expect(response.status).toBe(204);
    expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin, UserType.Operator]);
    expect(sensorController.deleteSensor).toHaveBeenCalledWith("NET00","55:55:11:11:22:22","00:00:11:11:22:22");
  });

  it("delete sensor: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .delete("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors/00:00:11:11:22:22")
      .set("Authorization", "Bearer invalid");

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });

  it("delete sensor: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });

    const response = await request(app)
      .delete("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors/00:00:11:11:22:22")
      .set("Authorization", token);

    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
  });

  it("delete sensor but Network/Gateway/Sensor are not found: 404 NotFoundError", async () => {
   (authService.processToken as jest.Mock).mockResolvedValue(undefined);
   (sensorController.deleteSensor as jest.Mock).mockImplementation(() => {
      throw new NotFoundError("Entity not found");
    });

    const response = await request(app)
      .delete("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors/00:00:11:11:22:22")
      .set("Authorization", token)

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Entity not found/);
     });

  it("delete sensor: 500 InternalServerError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.deleteSensor as jest.Mock).mockImplementation(() => {
      throw new InternalServerError({message:"Internal Server Error"});
    });

    const response = await request(app)
      .delete("/api/v1/networks/NET00/gateways/55:55:11:11:22:22/sensors/00:00:11:11:22:22")
      .set("Authorization", token);

    expect(response.status).toBe(500);
    expect(response.body.message).toMatch(/Internal Server Error/);
  });

});
