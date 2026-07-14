import {NetworkDAO} from "@dao/NetworkDAO";
import {GatewayDAO} from "@dao/GatewayDAO";
import {SensorDAO} from "@dao/SensorDAO";
import {Repository, UpdateResult} from "typeorm";
import {AppDataSource} from "@database";
import {findOrThrowNotFound, throwConflictIfFound} from "@utils";
import { NotFoundError } from "@models/errors/NotFoundError";
import { BadRequestError } from "@models/errors/BadRequestError";

export class SensorRepository {
  private repo: Repository<SensorDAO>;
  private gatewayRepo: Repository<GatewayDAO>;
  private networkRepo: Repository<NetworkDAO>;

  constructor() {
    this.repo = AppDataSource.getRepository(SensorDAO);
    this.gatewayRepo = AppDataSource.getRepository(GatewayDAO);
    this.networkRepo = AppDataSource.getRepository(NetworkDAO);
}

 async getAllSensors(networkCode: string, gatewayMac: string): Promise<SensorDAO[]> {
    findOrThrowNotFound(await this.networkRepo.find({
          where: { code: networkCode } } ),
        () => true,
        `Network with code '${networkCode}' not found`
    );
    findOrThrowNotFound(await this.gatewayRepo.find({
          where: { macAddress: gatewayMac } } ),
        () => true,
        `Gateway with code '${gatewayMac}' not found`
    );
    return this.repo.find({
      where: { gateway : {macAddress: gatewayMac, network: { code: networkCode } } },
      relations: ['measurements']
    });
}

  async createSensor(
    macAddress: string,
    name: string,
    description: string,
    variable: string,
    unit: string,
    networkCode: string,
    gatewayMac: string,
  ): Promise<SensorDAO> {
     if (!macAddress?.trim())
            throw new BadRequestError("macAddress cannot be empty");
     if (!name?.trim())
        throw new BadRequestError("Name cannot be empty");
     if (!description?.trim())
        throw new BadRequestError("Description cannot be empty");
     if (!variable?.trim())
        throw new BadRequestError("Variable cannot be empty");
     if (!unit?.trim())
        throw new BadRequestError("Unit cannot be empty");

    const network = await this.networkRepo.findOne({ where: { code: networkCode }, relations: ['gateways'] });
    if (!network) {
      throw new NotFoundError(`Network with code '${networkCode}' not found`);
    }
    const gateway = network.gateways.find(gw => gw.macAddress === gatewayMac);
    if (!gateway) {
      throw new NotFoundError(`Gateway with Mac '${gatewayMac}' not found`);
    }
    throwConflictIfFound(
      await this.repo.find({ where: { macAddress } }),
      () => true,
      `Sensor with macAddress '${macAddress}' already exists`
    );
    throwConflictIfFound(
      await this.gatewayRepo.find({ where: { macAddress: macAddress } }),
      () => true,
      `Gateway with macAddress '${macAddress}' already exists`
    );
    return this.repo.save({
      macAddress,
      name,
      description,
      variable,
      unit,
      network, 
      gateway
    });
  }

  async updateSensor(
      networkCode: string,
      gatewayMac: string,
      sensorMac: string,
      macAddress: string,
      name: string,
      description: string,
      variable: string,
      unit: string
    ): Promise<UpdateResult> {
       if (!macAddress?.trim())
            throw new BadRequestError("macAddress cannot be empty");
       if (!name?.trim())
            throw new BadRequestError("Name cannot be empty");
       if (!description?.trim())
            throw new BadRequestError("Description cannot be empty");
      if (!variable?.trim())
            throw new BadRequestError("Variable cannot be empty");
      if (!unit?.trim())
            throw new BadRequestError("Unit cannot be empty");
      findOrThrowNotFound(
        await this.repo.find({
          where: { macAddress: sensorMac, gateway : {macAddress: gatewayMac, network: { code: networkCode } } },
        }),
        () => true,
        `Sensor with macAddress '${sensorMac}', with gateway '${gatewayMac}', in network '${networkCode}' not found`
      );
      if(sensorMac != macAddress){
      throwConflictIfFound(
          await this.repo.find({where: {macAddress}}),
          () => true,
          `Sensor with macAddress '${macAddress}' already exists`
      );
        throwConflictIfFound(
        await this.gatewayRepo.find({ where: { macAddress: macAddress } }),
        () => true,
        `Gateway with macAddress '${macAddress}' already exists`
      );
    }
      return this.repo.update(
        { macAddress: sensorMac, gateway : {macAddress: gatewayMac, network: { code: networkCode } } },
        {
          macAddress,
          name,
          description,
          variable,
          unit
        }
      );
    }
  

  async getSensor(networkCode: string, gatewayMac: string, sensorMac: string): Promise<SensorDAO> {
      return findOrThrowNotFound(
        await this.repo.find({
          where: { macAddress: sensorMac, gateway : {macAddress: gatewayMac, network: { code: networkCode } } },
          relations: ['measurements'], 
        }),
        () => true,
        `Sensor with macAddress '${sensorMac}', with gateway '${gatewayMac}', in network '${networkCode}' not found`
      );
    }

  async deleteSensor(networkCode: string, gatewayMac: string, sensorMac: string): Promise<void> {
    await this.repo.remove(await this.getSensor(networkCode, gatewayMac, sensorMac));
    }
  }