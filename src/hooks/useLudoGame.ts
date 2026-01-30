import { useState, useCallback } from 'react';
import type { GameState, Player, PlayerColor, GamePiece } from '../types/game';

const TOTAL_POSITIONS = 52;
const PIECES_PER_PLAYER = 4;

export const useLudoGame = () => {
  const [gameState, setGameState] = useState<GameState>(() => {
    const players: Player[] = [
      { id: '1', name: 'Player 1', color: 'red', pieces: [], isActive: true },
      { id: '2', name: 'Player 2', color: 'blue', pieces: [], isActive: false },
      { id: '3', name: 'Player 3', color: 'green', pieces: [], isActive: false },
      { id: '4', name: 'Player 4', color: 'yellow', pieces: [], isActive: false },
    ];

    // Initialize pieces for each player
    players.forEach((player) => {
      for (let i = 0; i < PIECES_PER_PLAYER; i++) {
        player.pieces.push({
          id: `${player.color}-${i}`,
          color: player.color,
          position: -1, // -1 means in home area
          status: 'home',
        });
      }
    });

    return {
      players,
      currentPlayerIndex: 0,
      diceValue: null,
      gameStatus: 'playing',
      winner: null,
      lastRoll: null,
    };
  });

  const rollDice = useCallback(() => {
    const diceValue = Math.floor(Math.random() * 6) + 1;
    setGameState((prev) => ({
      ...prev,
      diceValue,
      lastRoll: diceValue,
    }));
    return diceValue;
  }, []);

  const getStartPosition = (color: PlayerColor): number => {
    switch (color) {
      case 'red': return 0;
      case 'blue': return 13;
      case 'green': return 26;
      case 'yellow': return 39;
      default: return 0;
    }
  };

  const canMovePiece = (piece: GamePiece, diceValue: number): boolean => {
    // Can move from home if rolled 6
    if (piece.status === 'home' && diceValue === 6) {
      return true;
    }
    // Can move active pieces
    if (piece.status === 'active' && piece.position >= 0) {
      return true;
    }
    return false;
  };

  const movePiece = useCallback((pieceId: string) => {
    if (!gameState.diceValue) return;

    setGameState((prev) => {
      const newState = { ...prev };
      const currentPlayer = newState.players[newState.currentPlayerIndex];
      const piece = currentPlayer.pieces.find(p => p.id === pieceId);
      
      if (!piece || !canMovePiece(piece, newState.diceValue!)) {
        return prev;
      }

      if (piece.status === 'home' && newState.diceValue === 6) {
        // Move piece from home to start position
        piece.position = getStartPosition(piece.color);
        piece.status = 'active';
      } else if (piece.status === 'active') {
        // Move piece forward
        const newPosition = (piece.position + newState.diceValue!) % TOTAL_POSITIONS;
        piece.position = newPosition;
        
        // Check if piece reached finish area
        if (newPosition === getStartPosition(piece.color) - 1 || newPosition === TOTAL_POSITIONS - 1) {
          piece.status = 'finished';
        }
      }

      // Check for win condition
      const finishedPieces = currentPlayer.pieces.filter(p => p.status === 'finished').length;
      if (finishedPieces === PIECES_PER_PLAYER) {
        newState.gameStatus = 'finished';
        newState.winner = currentPlayer.color;
        return newState;
      }

      // Switch to next player (unless rolled 6)
      if (newState.diceValue !== 6) {
        newState.currentPlayerIndex = (newState.currentPlayerIndex + 1) % newState.players.length;
        newState.players.forEach((player, index) => {
          player.isActive = index === newState.currentPlayerIndex;
        });
      }

      newState.diceValue = null;
      return newState;
    });
  }, [gameState.diceValue]);

  const resetGame = useCallback(() => {
    setGameState((prev) => {
      const newPlayers = prev.players.map((player, index) => ({
        ...player,
        isActive: index === 0,
        pieces: player.pieces.map((_, pieceIndex) => ({
          id: `${player.color}-${pieceIndex}`,
          color: player.color,
          position: -1,
          status: 'home' as const,
        })),
      }));

      return {
        players: newPlayers,
        currentPlayerIndex: 0,
        diceValue: null,
        gameStatus: 'playing',
        winner: null,
        lastRoll: null,
      };
    });
  }, []);

  return {
    gameState,
    rollDice,
    movePiece,
    resetGame,
    canMovePiece,
  };
};