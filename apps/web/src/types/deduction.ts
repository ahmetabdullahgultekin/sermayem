import type {DeductionFrequency, DeductionType} from "./enums";

export interface Deduction {
    id: number;
    name: string;
    type: DeductionType;
    frequency: DeductionFrequency;
    amount: number; // Eğer type % ise 0–100 arası, değilse TL
    active: boolean;
    createdAt?: Date;
}