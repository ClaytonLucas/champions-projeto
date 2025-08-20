import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-model";
import * as PlayerRepository from "../repositories/player-repository"
import { noContent, ok, badRequest, created } from "../utils/http-helper"

export const getPlayerService = async () => { 
    const data = await PlayerRepository.findAllPlayers();
    let response = null;
    if(!data) {
        response = await noContent();
    } else {
        response = await ok(data);
    }
    
    return response;
 }

 export const getPlayerByIdService = async (id: number) => {
    const player = await PlayerRepository.findPlayerById(Number(id));
    let response = null;
    if(!player) {
        response = await noContent();
    } else {
        response = await ok(player);
    }

    return response;
 }

 export const createPlayerService = async (player: PlayerModel) => {
    let response = null;
    if(Object.keys(player).length > 0){
        await PlayerRepository.insertPlayer(player);
        response = await created();
    } else {
        response = badRequest("Player data is required");
    }

    return response;
 }

 export const deletePlayerService = async (id: number) => {
    let response = null;
    await PlayerRepository.deleteOnePlayer(id);
    response = ok({ message: "Player deleted successfully" });
    return response;
 }

 export const updatePlayerService = async (id: number, statistics: StatisticsModel) => {
    let response = null;
    const player = await PlayerRepository.findPlayerById(id);
    if (!player) {
        response = await noContent();
    } else {
        await PlayerRepository.findAndModifyPlayer(id, statistics);
        response = await ok({ message: "Player updated successfully" });
    }
    return response;
 }
