import {Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn} from "typeorm";
import { SensorDAO } from "./SensorDAO";

@Entity("measurement")
export class MeasurementDAO {
    @PrimaryGeneratedColumn()
    id: bigint;
/*
    @Column({nullable: false,
        type: "text",
        transformer: {
            to: (value: Date) => value,toISOString().split('.')[0] + 'Z', // Rimuove i millisecondi
            from: (value: string) => new Date(value)
        }}
    )
    createdAt: Date;*/

    @Column({type: 'text',nullable: false,
             transformer: {
             to: (value: Date) => value.toISOString().split('.')[0] + 'Z',
             from: (value: string) => new Date(value),}})
    createdAt: Date;

    @Column({nullable: false, type: "double"})
    value: number;

    @Column({nullable: true})
    isOutlier: boolean;

    @Column({nullable: false})
    sensorMacAddress: string;

    @ManyToOne(() => SensorDAO, (sensor) => sensor.measurements, {onDelete: "CASCADE", onUpdate: "CASCADE"})
    @JoinColumn({name: "sensorMacAddress", referencedColumnName: "macAddress"})
    sensor: SensorDAO; // <altra tabella> : <DAO altra tabella>
}