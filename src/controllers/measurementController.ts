import { Measurements as MeasurementsDTO } from "@dto/Measurements";
import { Measurement as MeasurementDTO } from "@dto/Measurement";
import { Stats as StatsDTO } from "@dto/Stats";
import { MeasurementRepository } from "@repositories/MeasurementRepository";
import { createStatsDTO, mapMeasurementDAOToDTO } from "@services/mapperService";
import { computeStats , dateParse, getOutliers, groupMeasurements } from "@services/measurementService";
import { createMeasurementsDTO } from "@services/mapperService";

// Funzione per calcolare le statistiche e gli outliers delle misurazioni
export async function storeMeasurements(
  networkCode: string, 
  gatewayMacAddress: string, 
  sensorMacAddress: string, 
  measurements: MeasurementDTO[]): Promise<void> {
  const measurementRepo = new MeasurementRepository();
  const dateValueMap = new Map<Date, number>();
  measurements.forEach((m) => {
  dateValueMap.set(m.createdAt, m.value);
  });
  await measurementRepo.storeMeasurements(networkCode, gatewayMacAddress, sensorMacAddress, dateValueMap);
}

/// Funzione per ottenere le misurazioni di un sensore
export async function getAllMeasurementsOfSensor(
  networkCode: string, 
  gatewayMacAddress: string,
  sensorMacAddress: string,
  startDate?: string,
  endDate?: string): Promise<MeasurementsDTO> {
  const measurementRepo = new MeasurementRepository();
  const startDateParsed = startDate ? dateParse(startDate) : undefined;
  const endDateParsed = endDate ? dateParse(endDate) : undefined;
  const measurementArray = (await measurementRepo.getAllMeasurementsOfSensor(networkCode, gatewayMacAddress, sensorMacAddress, startDateParsed, endDateParsed)).map(mapMeasurementDAOToDTO);
  const measurements = await computeStats(measurementArray, sensorMacAddress, startDateParsed, endDateParsed); 
  return measurements;
}

/// Funzione per ottenere le misurazioni di tutti i sensori di un gateway
export async function getAllStatsOfSensor(
  networkCode: string, 
  gatewayMacAddress: string,
  sensorMacAddress: string,
  startDate?: string,
  endDate?: string): Promise<StatsDTO> {
  const measurementRepo = new MeasurementRepository();
  const startDateParsed = startDate ? dateParse(startDate) : undefined;
  const endDateParsed = endDate ? dateParse(endDate) : undefined;
  const measurementArray = (await measurementRepo.getAllMeasurementsOfSensor(networkCode, gatewayMacAddress, sensorMacAddress, startDateParsed, endDateParsed)).map(mapMeasurementDAOToDTO);
  const measurements = await computeStats(measurementArray, sensorMacAddress, startDateParsed, endDateParsed); 
  if (!measurements.stats) {
    return createStatsDTO(null, null, 0, 0, 0, 0);
  }
  return measurements.stats;
}

/// Funzione per ottenere le misurazioni di tutti i sensori di un gateway
export async function getAllOutliersOfSensor(
  networkCode: string, 
  gatewayMacAddress: string,
  sensorMacAddress: string,
  startDate?: string,
  endDate?: string): Promise<MeasurementsDTO> {
  const measurementRepo = new MeasurementRepository();
  const startDateParsed = startDate ? dateParse(startDate) : undefined;
  const endDateParsed = endDate ? dateParse(endDate) : undefined;
  const measurementArray = (await measurementRepo.getAllMeasurementsOfSensor(networkCode, gatewayMacAddress, sensorMacAddress, startDateParsed, endDateParsed)).map(mapMeasurementDAOToDTO);
  const measurements = await computeStats(measurementArray, sensorMacAddress, startDateParsed, endDateParsed);
  const outliers = await getOutliers(measurements); 
  return createMeasurementsDTO(sensorMacAddress, measurements.stats, outliers.measurements);
}

/// Funzione per ottenere le misurazioni di tutti i sensori di una rete
export async function getAllMeasurementsOfNetwork( 
  networkCode: string, 
  sensorMacs?: string[],
  startDate?: string,
  
  endDate?: string): Promise<MeasurementsDTO[]> {
  const measurementRepo = new MeasurementRepository();
  const startDateParsed = startDate ? dateParse(startDate) : undefined;
  const endDateParsed = endDate ? dateParse(endDate) : undefined;
  const measurementDAOArray = await measurementRepo.getAllMeasurementsOfNetwork(
    networkCode,
    sensorMacs,
    startDateParsed,
    endDateParsed
  );
    const existingMacs = await measurementRepo.getValidSensorMacs(networkCode, sensorMacs);
    const groupedMeasurements = await groupMeasurements(measurementDAOArray, existingMacs, sensorMacs, startDateParsed, endDateParsed);

  return groupedMeasurements;
}

/// Funzione per ottenere le misurazioni di tutti i sensori di una rete, con statistiche e outliers
export async function getAllNetworkStats(
  networkCode: string, 
  sensorMacs?: string[],
  startDate?: string,
  endDate?: string): Promise<MeasurementsDTO[]> {
  const measurementRepo = new MeasurementRepository();
  const startDateParsed = startDate ? dateParse(startDate) : undefined;
  const endDateParsed = endDate ? dateParse(endDate) : undefined;
  const measurementDAOArray = await measurementRepo.getAllMeasurementsOfNetwork(
    networkCode,
    sensorMacs,
    startDateParsed,
    endDateParsed
  );
    const existingMacs = await measurementRepo.getValidSensorMacs(networkCode, sensorMacs);
    const groupedMeasurements = await groupMeasurements(measurementDAOArray, existingMacs, sensorMacs, startDateParsed, endDateParsed);


    const stats : MeasurementsDTO[] = [];
    for (const measurement of groupedMeasurements) {
      stats.push(createMeasurementsDTO(measurement.sensorMacAddress, measurement.stats, null));
    }

  return stats;
}

/// Funzione per ottenere gli outliers di tutti i sensori di una rete
export async function getAllOutliersOfNetwork(
  networkCode: string, 
  sensorMacs?: string[],
  startDate?: string,
  endDate?: string): Promise<MeasurementsDTO[]> {
  const startDateParsed = startDate ? dateParse(startDate) : undefined;
  const endDateParsed = endDate ? dateParse(endDate) : undefined;
  const measurementRepo = new MeasurementRepository();
  const measurementDAOArray = await measurementRepo.getAllMeasurementsOfNetwork(
    networkCode,
    sensorMacs,
    startDateParsed,
    endDateParsed
  );
  const existingMacs = await measurementRepo.getValidSensorMacs(networkCode, sensorMacs);
  const groupedMeasurements = await groupMeasurements(measurementDAOArray, existingMacs, sensorMacs, startDateParsed, endDateParsed);


    const outliers : MeasurementsDTO[] = [];
    for (const measurement of groupedMeasurements) {
      outliers.push(createMeasurementsDTO(measurement.sensorMacAddress, measurement.stats, (await getOutliers(measurement)).measurements));
    }
  
  return outliers;
}


