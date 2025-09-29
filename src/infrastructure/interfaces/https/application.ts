import { CategoryEntity } from "../../entities/home.entity";
import { PlanItem } from "./leaderboard";
import { VideoHome } from "./user";

export type AvatarList = {
    id: string;
    image: string;
}

export type BannerItem = {
    _id: string,
    title: string,
    link: string,
    external_link: boolean,
    image: string,
    index: number,
    createdAt: string,
    updatedAt: string,
}

export type CategoryPopulatity = {
    category: CategoryEntity;
    plans: Array<PlanItem>;
    mostPopularVideos: Array<VideoHome>;
}