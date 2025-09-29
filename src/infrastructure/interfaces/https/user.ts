import { ResponseHTTP } from "./responses";


export type ReturnDeleteFCMToken = {
    data?: string
} & ResponseHTTP


export type ReturnUpdateUser = {
    data?: string | undefined
} & ResponseHTTP

export interface Subscription {
    active: boolean;
    activeIn: string | null;
    expiresIn: string | null;
    name: string;
    productIdentifier: string;
    customerId: string;
}

export interface BodySize {
    cm: number;
    kg: number;
    lb: number;
    ft: number;
    in: number;
    ms: string;
}

export interface UserInfo {
    _id: string;
    email: string;
    name: string;
    photo: string;
    username: string;
    // Campos adicionales que podrías necesitar
    subscription?: Subscription;
    bodySize?: BodySize;
    newsteller?: boolean;
    birthday?: string;
    gendre?: string;
    location?: string;
    equipment?: string;
    watchedVideos?: number;
    gems?: number;
    bio?: string;
    timeToTrain?: number;
    hardHand?: string;
    position?: string;
    favoriteTeams?: string[];
    // ... otros campos que necesites
}


export type ReturnFeedData = {
    data?: FeedData
} & ResponseHTTP

export type VideoHome = {
    duration: number
    dificulty: string
    home_thumb: string
    choronometer: boolean
    premiumContent: boolean
    _id: string
    title: string
    cover: string
    file: string
    plan: string
    views: number
}

export type CategoryHome = {
    _id: string
    title: string
    cover: string
    plans: number
    videos: number
}

export type MediaVideo = {
    _id: string
    title: string
    description: string
    file: string
    home_thumb: string
}

export type Product = {
    _id: string
    title: string
    description: string
    brand: string
    photo: string
}

export type RandomVideoFeedData = {
    description: string
    enabled: boolean
    difficulty: string
    skillsRequired: Array<any>
    _id: string
    title: string
    cover: string
    videos: number
    duration: number
    category: string
    createdAt: string
    updatedAt: string
}

export type FeedData = {
    randomVideo: RandomVideoFeedData
    jumpAi: Array<VideoHome>
    categories: Array<CategoryHome>
    topTen: Array<VideoHome>
    positionPreferred: Array<VideoHome>
    products: Array<Product>
    mediaVideos: MediaVideo
}

export type ReturnPlanApiCall = {
    data?: PlanDetail
} & ResponseHTTP;

export type PlanDetail = {
    plan: Plan
    oldConfig: OldConfig
    videos: Array<VideoPlanList>
}

export type Plan = {
    enabled: boolean
    difficulty: string
    skillsRequired: Array<any>
    _id: string
    title: string
    cover: string
    videos: number
    duration: number
    category: string
    createdAt: string
    updatedAt: string
    description: string
    thumbnail_gif: string
}

export type OldConfig = {
    activeVideos: number
    suscription: boolean
}

export type VideoPlanList = {
    index: number
    premiumContent: boolean
    _id: string
    title: string
    dificulty: string
    cover: string
    file: string
    plan: string
    trainer: string
    views: number
    createdAt: string
    updatedAt: string
    duration: number
    home_thumb: string
    tags: Array<string>
    choronometer: boolean
    viewed: boolean
    chronometer?: boolean
}

