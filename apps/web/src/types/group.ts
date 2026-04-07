export interface GroupSettings {
    totalFundAmount: number;
    totalShiftHours: number;
    globalShiftSettingId: number; // Seçilen global shift şablonu
    createdAt?: Date;
}

export interface Group {
    id: number;
    name: string;
    city: string;
    district: string;
    hospital: string;
    ownerUid: string; // Başhekim
    settings: GroupSettings;
    createdAt?: Date;
}
