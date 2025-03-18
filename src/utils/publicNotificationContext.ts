import { createContext } from "@lit/context";
import { IManagedLayers } from './interfaces';

export const managedLayersContext = createContext<IManagedLayers>("managed layers");
export const managedTablesContext = createContext<IManagedLayers>("managed tables");