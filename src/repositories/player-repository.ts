import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-model";

const database: PlayerModel[] = [
    {
        id: 1,
        name: "Cristiano Ronaldo", 
        club: "Al Nassr",
        nationality: "Portugal",
        position: "Forward",
        statistics: {
            overall: 90,
            Pace: 89,
            Shooting: 93,
            Passing: 87,
            Dribbling: 91,
            Defending: 35,
            Physical: 81
        }
    },
    {
        id: 2,
        name: "Lionel Messi",
        club: "Inter Miami",
        nationality: "Argentina",
        position: "Forward",
        statistics: {
            overall: 91,
            Pace: 87,
            Shooting: 92,
            Passing: 90,
            Dribbling: 95,
            Defending: 38,
            Physical: 65
        }
    },
    {
        id: 3,
        name: "Neymar Jr",
        club: "Al Hilal",
        nationality: "Brazil",
        position: "Forward",
        statistics: {
            overall: 91,
            Pace: 89,
            Shooting: 93,
            Passing: 87,
            Dribbling: 91,
            Defending: 35,
            Physical: 81
        }
    },
    {
        id: 4,
        name: "Kylian Mbappe",
        club: "Paris Saint-Germain",
        nationality: "France",
        position: "Forward",
        statistics: {
            overall: 91,
            Pace: 89,
            Shooting: 93,
            Passing: 87,
            Dribbling: 91,
            Defending: 35,
            Physical: 81
        }
    },
    {
        id: 5,
        name: "Alisson Becker",
        club: "Liverpool",
        nationality: "Brazil",
        position: "Goalkeeper",
        statistics: {
            overall: 89,
            Pace: 84,
            Shooting: 70,
            Passing: 86,
            Dribbling: 82,
            Defending: 90,
            Physical: 90
        }
    },
    // {
    //     id: 6,
    //     name: "Manuel Neuer",
    //     club: "Al Nassr",
    //     nationality: "Germany",
    //     position: "Goalkeeper",
    //     statistics: {
    //         overall: 90,
    //         Pace: 60,
    //         Shooting: 50,
    //         Passing: 85,
    //         Dribbling: 70,
    //         Defending: 90,
    //         Physical: 90
    //     }
    // }
];

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
    return database;
}

export const findPlayerById = async (id: number): Promise<PlayerModel | null> => {
    const player = database.find(player => player.id === id);
    return player || null;
}

export const insertPlayer = async (player: PlayerModel) => {
    database.push(player);
}

export const deleteOnePlayer = async (id: number) => {
    const index = database.findIndex(player => player.id === id);
    if (index !== -1) {
        database.splice(index, 1);
    }
}

export const findAndModifyPlayer = async (id: number, statistics: StatisticsModel):Promise<PlayerModel | null> => {

    const playerIndex = database.findIndex(player => player.id === id);
    if (playerIndex !== -1) {
        database[playerIndex].statistics = statistics;
    }

    return database[playerIndex];
}