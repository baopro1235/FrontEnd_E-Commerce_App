export type RoomZoneKey = "mainWall" | "accentWall" | "ceiling";

export type ColorTone = "neutral" | "warm" | "cool" | "pastel";

export type ColorToneFilter = "all" | ColorTone;

export interface PaintColor {
    id: string;
    code: string;
    name: string;
    hex: string;
    tone: ColorTone;
    description: string;
}

export type RoomZoneColors = Record<RoomZoneKey, PaintColor>;

export interface ColorComboPreset {
    id: string;
    name: string;
    style: string;
    description: string;
    colors: {
        mainWallId: string;
        accentWallId: string;
        ceilingId: string;
    };
}