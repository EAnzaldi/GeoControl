import {Gateway as GatewayDTO} from "@dto/Gateway";
import {GatewayRepository} from "@repositories/GatewayRepository";
import {mapGatewayDAOToDTO} from "@services/mapperService";

export async function getAllGateways(networkCode: string): Promise<GatewayDTO[]> {
    const gatewayRepo = new GatewayRepository();
    const gateways = await gatewayRepo.getAllGateways(networkCode);
    return gateways.map(mapGatewayDAOToDTO);
  }
  
  export async function getGateway(networkCode: string, gatewayMac: string): Promise<GatewayDTO> {
    const gatewayRepo = new GatewayRepository();
    const gateway = await gatewayRepo.getGateway(networkCode, gatewayMac);
    return mapGatewayDAOToDTO(gateway);
  }
  
  export async function createGateway(gatewayDTO: GatewayDTO, networkCode:string): Promise<void> {
    const gatewayRepo = new GatewayRepository();
    const gateway=await gatewayRepo.createGateway(gatewayDTO.macAddress, gatewayDTO.name, gatewayDTO.description, networkCode);
  }
 
  export async function deleteGateway(networkCode: string, gatewayMac: string): Promise<void> {
    const gatewayRepo = new GatewayRepository();
    await gatewayRepo.deleteGateway(networkCode, gatewayMac);
  }

  export async function updateGateway(networkCode: string, gatewayMac:string, gatewayDTO: GatewayDTO): Promise<void> {
    const gatewayRepo = new GatewayRepository();
    await gatewayRepo.updateGateway(networkCode, gatewayMac,gatewayDTO.macAddress, gatewayDTO.name, gatewayDTO.description);
}