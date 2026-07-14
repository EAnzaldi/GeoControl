import {AppDataSource} from "@database";
import {Repository, UpdateResult} from "typeorm";
import {GatewayDAO} from "@dao/GatewayDAO";
import {NetworkDAO} from "@dao/NetworkDAO";
import {findOrThrowNotFound, throwConflictIfFound} from "@utils";
import {SensorDAO} from "@dao/SensorDAO";
import {BadRequestError} from "@errors/BadRequestError";


export class GatewayRepository {
    private repo: Repository<GatewayDAO>;
    private networkRepo: Repository<NetworkDAO>;
    private sensorRepo: Repository<SensorDAO>;

    constructor() {
        this.repo = AppDataSource.getRepository(GatewayDAO);
        this.networkRepo = AppDataSource.getRepository(NetworkDAO);
        this.sensorRepo = AppDataSource.getRepository(SensorDAO);
    }

 async getAllGateways(networkCode: string): Promise<GatewayDAO[]> {
    findOrThrowNotFound(
      await this.networkRepo.find({ where: { code : networkCode } }),
      () => true,
      `Network with code '${networkCode}' not found`
    );
    return this.repo.find({
        where: { network: { code: networkCode }},
        relations: ['sensors'], 
      });
  }

    async createGateway(
        macAddress: string,
        name: string,
        description: string,
        networkCode: string
    ): Promise<GatewayDAO> {
        if (!macAddress?.trim())
            throw new BadRequestError("macAddress cannot be empty");
        if (!name?.trim())
            throw new BadRequestError("Name cannot be empty");
        if (!description?.trim())
            throw new BadRequestError("Description cannot be empty");

        const network = findOrThrowNotFound(
            await this.networkRepo.find({where: {code: networkCode}}),
            () => true,
            `Network with code '${networkCode}' not found`
        );

        throwConflictIfFound(
            await this.repo.find({where: {macAddress: macAddress}}),
            () => true,
            `Gateway with macAddress '${macAddress}' already exists`
        );

        throwConflictIfFound(
            await this.sensorRepo.find({where: {macAddress: macAddress}}),
            () => true,
            `Sensor with macAddress '${macAddress}' already exists`
        )

        return this.repo.save({
            macAddress,
            name,
            description,
            network,
        });
    }

    async updateGateway(
        networkCode: string,
        gatewayMac: string,
        macAddress: string,
        name: string,
        description: string
    ): Promise<UpdateResult> {
        if (!macAddress?.trim())
            throw new BadRequestError("macAddress cannot be empty");
        if (!name?.trim())
            throw new BadRequestError("Name cannot be empty");
        if (!description?.trim())
            throw new BadRequestError("Description cannot be empty");

        findOrThrowNotFound(
            await this.repo.find({
                where: {macAddress: gatewayMac, network: {code: networkCode}},
            }),
            () => true,
            `Gateway with macAddress '${gatewayMac}' in network '${networkCode}' not found`
        );

        if (gatewayMac != macAddress) {
            throwConflictIfFound(
                await this.repo.find({where: {macAddress}}),
                () => true,
                `Gateway with macAddress '${macAddress}' already exists`
            );
        }

        throwConflictIfFound(
            await this.sensorRepo.find({where: {macAddress}}),
            () => true,
            `Sensor with macAddress '${macAddress}' already exists`
        )
        return this.repo.update(
            {macAddress: gatewayMac, network: {code: networkCode}},
            {
                macAddress,
                name,
                description,
            }
        );
    }


    async getGateway(networkCode: string, gatewayMac: string): Promise<GatewayDAO> {
        return findOrThrowNotFound(
            await this.repo.find({
                where: {macAddress: gatewayMac, network: {code: networkCode}},
                relations: ['sensors'],
            }),
            () => true,
            `Gateway with macAddress '${gatewayMac}' in network '${networkCode}' not found`
        );
    }

    async deleteGateway(networkCode: string, gatewayMac: string): Promise<void> {
        await this.repo.remove(await this.getGateway(networkCode, gatewayMac));
    }
}




  