import {Column, Entity, ManyToOne, OneToMany, PrimaryColumn} from "typeorm";
import {SensorDAO} from "@models/dao/SensorDAO";
import {NetworkDAO} from "@dao/NetworkDAO";

@Entity("gateways")
export class GatewayDAO {
    @PrimaryColumn({nullable: false})
    macAddress: string;

    @Column({nullable: false})
    name: string;

    @Column({nullable: false})
    description: string;

    @OneToMany(() => SensorDAO, (sensors) => sensors.gateway, {cascade: true})
    sensors: SensorDAO[];

    @ManyToOne(() => NetworkDAO, (network) => network.gateways, {onDelete: "CASCADE", onUpdate: "CASCADE"})
    network: NetworkDAO;
}