export interface userLeaderboard {
    _id: string;
    name: string;
    email: string;
    photo: string;
}

export interface Leaderboard {
    views: number;
    owner: userLeaderboard;
}

export type PlanItem = {
    description: string
    enabled: boolean
    difficulty: string
    skillsRequired: Array<string>
    _id: string
    title: string
    cover: string
    videos: number
    duration: number
    category: string
    createdAt: string
    updatedAt: string
    freeContent: boolean
}

export interface CategoryWithPlans {
    _id: string
    title: string
    cover: string,
    plans: Array<PlanItem>
}