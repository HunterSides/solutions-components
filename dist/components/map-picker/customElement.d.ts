/// <reference types="../../index.d.ts" />
import { IBeforeMapChange, IMapInfo } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class MapPicker extends LitElement {
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /** IMapInfo[]: array of map infos (name and id) */
    mapInfos: IMapInfo[];
    /** boolean: when true map list will shown in half width. */
    isMapLayout?: boolean;
    setMapByID(id: string, skipEditCheck?: boolean): Promise<void>;
    /** Closes the list */
    close(): Promise<void>;
    /** Expands the list */
    toggle(mapListExpanded: boolean): Promise<void>;
    /** Emitted before a new map is loaded */
    readonly beforeMapInfoChange: TargetedEvent<this, IBeforeMapChange>;
    /** Emitted when a new map is loaded */
    readonly mapInfoChange: TargetedEvent<this, IMapInfo>;
}
