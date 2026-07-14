import {Column, Entity, ManyToOne, OneToMany, PrimaryColumn} from "typeorm";
import {GatewayDAO} from "@dao/GatewayDAO";
import {MeasurementDAO} from "./MeasurementDAO";  

@Entity("sensor")
export class SensorDAO {
    @PrimaryColumn({nullable: false})
    macAddress: string;

    @Column({nullable: true})
    name: string;

    @Column({nullable: true})
    description: string;

    @Column({nullable: true})
    variable: string;

    @Column({nullable: true})
    unit: string;

    @ManyToOne(() => GatewayDAO, (gateway) => gateway.sensors, {onDelete: "CASCADE", onUpdate: "CASCADE"})
    gateway: GatewayDAO;

    @OneToMany(() => MeasurementDAO, (measurement) => measurement.sensor, {cascade: true})
    measurements: MeasurementDAO[]; // <altra tabella> : <DAO altra tabella>
}
