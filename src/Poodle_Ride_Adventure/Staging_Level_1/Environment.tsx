import React from 'react';
import { GameState } from '../Logic/GameLogic';
export * from '../Manor';
import { drawFoyer as drawManorFoyer } from '../Manor/1st_Floor/Foyer';
import { drawGarden as drawManorGarden, drawWindowViews as drawManorWindowViews } from '../Manor/Garden';

export function drawFoyer(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  drawManorFoyer(ctx, width, height, state, time);
}

export function drawGarden(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  drawManorGarden(ctx, width, height, state, time);
}

export function drawWindowViews(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number, cstDate: Date) {
  drawManorWindowViews(ctx, width, height, state, time, cstDate);
}

