import { DailyProgressType } from "../components/profile/DailyProgress";
import { RecentPlanType } from "../components/profile/RecentPlant";
import { SkillRatingType } from "../components/profile/SkillRatingType";
import { AvatarList, BannerItem, CategoryPopulatity } from "./application";
import { Leaderboard } from "./leaderboard";
import { UserInfo } from "./user";
import { CategoryWithPlans} from "./leaderboard";
import {  KickType } from "./kicks";
import { ShoeItemProps } from "../components/kicks/itemShoes";
import { Video } from "react-native-image-crop-picker";
import { VideoCardProps } from "../../../presentation/components/media/VideoCard";

export interface ResponseHTTP {
    status: number;
    error?: string;
}

export interface ResponseGetAvatarList extends ResponseHTTP {
    data?: Array<AvatarList>;
}

export interface ResponseGetBannerCarrousel extends ResponseHTTP {
    data?: Array<BannerItem>;
}

export interface ResponseGetLeaderboard extends ResponseHTTP {
    data?: Array<Leaderboard>;
}

export interface ResponseGetUser extends ResponseHTTP {
    data?: UserInfo;
}

export interface ResponseGetDailyProgress extends ResponseHTTP {
    data?: DailyProgressType;
}

export interface ResponseGetSkillRating extends ResponseHTTP {
    data?: Array<SkillRatingType>;
}

export interface ResponseGetRecentPLans extends ResponseHTTP {
    data?: Array<RecentPlanType>;
}

export interface ResponseGetSectionedCategories extends ResponseHTTP {
    data?: Array<CategoryWithPlans>;
}

export interface ResponseGetKicks extends ResponseHTTP {
    data?: Array<ShoeItemProps>;
}

export interface ResponseGetKick extends ResponseHTTP {
    data?: ShoeItemProps;   
}

export interface ResponseGetMedia extends ResponseHTTP {
    data?: Array<VideoCardProps>;
}

export interface ResponseGetCategoryPopulatity extends ResponseHTTP {
    data?: CategoryPopulatity;
}

export interface responseRegisterFinishVideo extends ResponseHTTP {
    data?: {
        message: string;    
    };
}