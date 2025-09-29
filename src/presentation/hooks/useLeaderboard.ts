/**
 * 
 * Hook para manejar la autenticacion de la aplicacion en todas sus etapas
 * 
 * @returns 
 */

import { useEffect, useState } from "react"
import { Leaderboard } from "../../infrastructure/interfaces/https/leaderboard"
import { getLeaderboard } from "../../actions/application/application";
import { Alert } from "react-native";


export const useLeaderboard = () => {
    const [leaderboard, setLeaderboard] = useState<Leaderboard[]>([]);



    return {
        leaderboard
    }
}