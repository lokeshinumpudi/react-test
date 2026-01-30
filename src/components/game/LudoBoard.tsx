import React from 'react';
import type { GameState, GamePiece, PlayerColor } from '../../types/game';

interface LudoBoardProps {
  gameState: GameState;
  onPieceClick: (pieceId: string) => void;
  canMovePiece: (piece: GamePiece, diceValue: number) => boolean;
}

export const LudoBoard = ({ gameState, onPieceClick, canMovePiece }: LudoBoardProps) => {
  const getBoardPosition = (position: number) => {
    // Calculate CSS grid position based on Ludo board layout
    const positions = [
      // Red starting area (top-left)
      [2, 7], [3, 7], [4, 7], [5, 7], [6, 7], [6, 8],
      // Red to Blue path
      [6, 9], [6, 10], [6, 11], [6, 12], [5, 12], [4, 12], [3, 12], [2, 12], [1, 12],
      // Blue starting area (top-right)
      [1, 11], [1, 10], [1, 9], [1, 8], [1, 7], [2, 7],
      // Blue to Green path  
      [3, 7], [4, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7], [11, 7], [12, 7],
      // Green starting area (bottom-right)
      [12, 8], [12, 9], [12, 10], [12, 11], [12, 12], [11, 12],
      // Green to Yellow path
      [10, 12], [9, 12], [8, 12], [7, 12], [7, 11], [7, 10], [7, 9], [7, 8], [7, 7], [7, 6],
      // Yellow starting area (bottom-left)
      [8, 6], [9, 6], [10, 6], [11, 6], [12, 6], [12, 7],
    ];
    
    return positions[position] || [7, 7]; // Default to center
  };

  const renderHomeArea = (color: PlayerColor) => {
    const player = gameState.players.find(p => p.color === color);
    if (!player) return null;

    const homePieces = player.pieces.filter(piece => piece.status === 'home');
    
    const homePositions = {
      red: { gridArea: '2 / 2 / 6 / 6' },
      blue: { gridArea: '2 / 9 / 6 / 13' },
      green: { gridArea: '9 / 9 / 13 / 13' },
      yellow: { gridArea: '9 / 2 / 13 / 6' },
    };

    return (
      <div 
        className={`home-area home-${color}`} 
        style={{ ...homePositions[color], position: 'relative' }}
      >
        {homePieces.map((piece, index) => (
          <div
            key={piece.id}
            className={`game-piece piece-${color} ${canMovePiece(piece, gameState.diceValue || 0) ? 'moveable' : ''}`}
            style={{
              position: 'absolute',
              top: `${Math.floor(index / 2) * 50}%`,
              left: `${(index % 2) * 50}%`,
            }}
            onClick={() => onPieceClick(piece.id)}
          >
            {color[0].toUpperCase()}
          </div>
        ))}
      </div>
    );
  };

  const renderBoardPieces = () => {
    const activePieces: React.ReactElement[] = [];
    
    gameState.players.forEach(player => {
      player.pieces.forEach(piece => {
        if (piece.status === 'active' && piece.position >= 0) {
          const [row, col] = getBoardPosition(piece.position);
          activePieces.push(
            <div
              key={piece.id}
              className={`game-piece piece-${piece.color} ${canMovePiece(piece, gameState.diceValue || 0) ? 'moveable' : ''}`}
              style={{
                gridRow: row,
                gridColumn: col,
              }}
              onClick={() => onPieceClick(piece.id)}
            >
              {piece.color[0].toUpperCase()}
            </div>
          );
        }
      });
    });
    
    return activePieces;
  };

  return (
    <div className="ludo-board">
      {/* Home areas */}
      {renderHomeArea('red')}
      {renderHomeArea('blue')}
      {renderHomeArea('green')}
      {renderHomeArea('yellow')}
      
      {/* Board path squares */}
      {Array.from({ length: 52 }).map((_, index) => {
        const [row, col] = getBoardPosition(index);
        const isStartSquare = index % 13 === 0;
        const startColor = ['red', 'blue', 'green', 'yellow'][Math.floor(index / 13)];
        
        return (
          <div
            key={index}
            className={`board-square ${isStartSquare ? `start-square start-${startColor}` : ''}`}
            style={{
              gridRow: row,
              gridColumn: col,
            }}
          />
        );
      })}
      
      {/* Active pieces on board */}
      {renderBoardPieces()}
      
      {/* Center area */}
      <div className="center-area" style={{ gridArea: '7 / 7 / 8 / 8' }}>
        🎯
      </div>
    </div>
  );
};