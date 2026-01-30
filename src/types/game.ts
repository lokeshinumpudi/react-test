export type PlayerColor = 'red' | 'blue' | 'green' | 'yellow';

export type GamePieceStatus = 'home' | 'active' | 'safe' | 'finished';

export interface GamePiece {
  id: string;
  color: PlayerColor;
  position: number;
  status: GamePieceStatus;
}

export interface Player {
  id: string;
  name: string;
  color: PlayerColor;
  pieces: GamePiece[];
  isActive: boolean;
}

export interface GameState {
  players: Player[];
  currentPlayerIndex: number;
  diceValue: number | null;
  gameStatus: 'waiting' | 'playing' | 'finished';
  winner: PlayerColor | null;
  lastRoll: number | null;
}

export interface BoardPosition {
  id: number;
  type: 'normal' | 'safe' | 'home' | 'start';
  color?: PlayerColor;
  occupiedBy?: GamePiece[];
}