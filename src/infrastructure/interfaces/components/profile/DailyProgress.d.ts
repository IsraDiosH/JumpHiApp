export interface DailyProgressType  {
    minutesWeek: number,
    timeActive : boolean,
    percentTimePerDay: Array<{
        percent: number,
        label: string
    }>
}