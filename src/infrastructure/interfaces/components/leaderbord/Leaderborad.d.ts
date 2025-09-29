export type OwnerLeaderboard = {
    _id: string,
    email: string,
    name: string,
    photo: string,
}

export type ItemListLeaderboard = {
    owner: OwnerLeaderboard,
    views: number
}

export type ItemLeaderboardProp = {
    item: ItemList,
    index: number
}

export type PeriodLeaderboard = 'actual' | 'last';