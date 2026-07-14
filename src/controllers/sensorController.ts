import {Sensor as SensorDTO} from "@dto/Sensor";
import {SensorRepository} from "@repositories/SensorRepository";
import {mapSensorDAOToDTO} from "@services/mapperService";

export async function getAllSensors(networkCode: string, gatewayMac: string): Promise<SensorDTO[]> {
    const sensorRepo = new SensorRepository();
    const sensors = await sensorRepo.getAllSensors(networkCode, gatewayMac);
    return sensors.map(mapSensorDAOToDTO);
  }

  export async function getSensor(networkCode: string, gatewayMac: string, sensorMac: string): Promise<SensorDTO> {
    const sensorRepo = new SensorRepository();
    const sensor = await sensorRepo.getSensor(networkCode, gatewayMac, sensorMac);
    return mapSensorDAOToDTO(sensor);
  }
  
  export async function createSensor(sensorDTO: SensorDTO, networkCode:string, gatewayMac: string): Promise<void> {
    const sensorRepo = new SensorRepository();
    const sensor=await sensorRepo.createSensor(
        sensorDTO.macAddress,
        sensorDTO.name,
        sensorDTO.description,
        sensorDTO.variable,
        sensorDTO.unit,
        networkCode,
        gatewayMac
    );
  }

  export async function updateSensor(networkCode: string, gatewayMac: string, sensorMac: string, sensorDTO: SensorDTO): Promise<void> {
    const sensorRepo = new SensorRepository();
    await sensorRepo.updateSensor(
        networkCode,
        gatewayMac,
        sensorMac,
        sensorDTO.macAddress,
        sensorDTO.name,
        sensorDTO.description,
        sensorDTO.variable,
        sensorDTO.unit,
    );
  } 

  export async function deleteSensor(networkCode: string, gatewayMac: string, sensorMac: string): Promise<void> {
    const sensorRepo = new SensorRepository();
    await sensorRepo.deleteSensor(networkCode, gatewayMac, sensorMac);
  }