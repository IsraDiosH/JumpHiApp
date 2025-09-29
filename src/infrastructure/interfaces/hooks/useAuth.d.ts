type messageLoginWithProvider = 'new-user' | 'logged' | 'cancelled'

export type returnLoginWithProvider = {
    message: messageLoginWithProvider
    error: string | null
}