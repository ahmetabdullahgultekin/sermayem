import type {Title, UserRole} from "./enums";

export interface UserProfile {
    uid: string;
    email: string;
    fullName: string;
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
}