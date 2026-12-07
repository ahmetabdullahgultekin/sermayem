import type {Title, UserRole} from "./enums";

export interface User {
    id: string | number;
    email: string;
    fullName: string;
    name?: string; // Backward compatibility
    title: Title;
    showTitlePublicly: boolean;
    phoneNumber?: string;
    city: string;
    district: string;
    hospital: string;
    department: string;
    role: UserRole;
    groupId: number;
    emailVerified: boolean;
    createdAt?: Date;
    updatedAt?: Date;
    // Additional properties for UI compatibility
    isOnline?: boolean;
    lastActive?: string;
    shiftsThisMonth?: number;
    earnings?: number;
}