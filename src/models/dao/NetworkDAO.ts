import {Column, Entity, OneToMany, PrimaryColumn} from "typeorm";
import {GatewayDAO} from "@dao/GatewayDAO";

@Entity("networks")
export class NetworkDAO {
    @PrimaryColumn({nullable: false})
    code: string;

    @Column({nullable: false})
    name: string;

    @Column({nullable: false})
    description: string;

    @OneToMany(() => GatewayDAO, (gateway) => gateway.network, {cascade: true})
    gateways: GatewayDAO[];
}