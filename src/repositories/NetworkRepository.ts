import {NetworkDAO} from "@dao/NetworkDAO";
import {Repository, UpdateResult} from "typeorm";
import {AppDataSource} from "@database";
import {findOrThrowNotFound, throwConflictIfFound} from "@utils";
import {BadRequestError} from "@errors/BadRequestError";

export class NetworkRepository {
    private repo: Repository<NetworkDAO>;

    constructor() {
        this.repo = AppDataSource.getRepository(NetworkDAO);
    }

    getAllNetworks(): Promise<NetworkDAO[]> {
        return this.repo.find({relations: ['gateways', 'gateways.sensors']});
    }

    async getNetworkByCode(code: string): Promise<NetworkDAO> {
        return findOrThrowNotFound(
            await this.repo.find({where: {code}, relations: ['gateways', 'gateways.sensors']}),
            () => true,
            `Network with code '${code}' not found`
        )
    }

    async createNetwork(code: string, name: string, description: string): Promise<NetworkDAO> {
        if (!code?.trim())
            throw new BadRequestError("Code cannot be empty");
        if (!name?.trim())
            throw new BadRequestError("Name cannot be empty");
        if (!description?.trim())
            throw new BadRequestError("Description cannot be empty");

        throwConflictIfFound(
            await this.repo.find({where: {code}}),
            () => true,
            `Network with code '${code}' already exists`
        )

        return this.repo.save({
            code,
            name,
            description
        })
    }

    async updateNetwork(currentCode: string, code: string, name: string, description: string): Promise<UpdateResult> {
        if (!code?.trim())
            throw new BadRequestError("Code cannot be empty");
        if (!name?.trim())
            throw new BadRequestError("Name cannot be empty");
        if (!description?.trim())
            throw new BadRequestError("Description cannot be empty");

        findOrThrowNotFound(
            await this.repo.find({where: {code: currentCode}}),
            () => true,
            `Network with code '${currentCode}' not found`
        )

        if (currentCode !== code) {
            throwConflictIfFound(
                await this.repo.find({where: {code}}),
                () => true,
                `Network with code '${code}' already exists`
            )

        }

        return this.repo.update(
            {code: currentCode},
            {
                code,
                name,
                description
            }
        )
    }

    async deleteNetwork(code: string): Promise<void> {
        await this.repo.remove(await this.getNetworkByCode(code));
    }
}