import { LudoBoard } from './LudoBoard';
import { Dice } from './Dice';
import { useLudoGame } from '../../hooks/useLudoGame';
import type { PlayerColor } from '../../types/game';

export const LudoGame = () => {
  const { gameState, rollDice, movePiece, resetGame, canMovePiece } = useLudoGame();

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];

  const getPlayerColorName = (color: PlayerColor) => {
    return color.charAt(0).toUpperCase() + color.slice(1);
  };

  const canRollDice = () => {
    return gameState.diceValue === null && gameState.gameStatus === 'playing';
  };

  const getMovablePieces = () => {
    if (!gameState.diceValue) return [];
    return currentPlayer.pieces.filter(piece => 
      canMovePiece(piece, gameState.diceValue!)
    );
  };

  return (
    <div className="ludo-game">
      <div className="game-header">
        <h2>Loop Health Ludo Game</h2>
        
        {gameState.gameStatus === 'finished' && gameState.winner && (
          <div className="game-winner">
            🎉 {getPlayerColorName(gameState.winner)} Player Wins! 🎉
          </div>
        )}
        
        {gameState.gameStatus === 'playing' && (
          <div className="current-player">
            Current Player: 
            <span className={`player-indicator player-${currentPlayer.color}`}>
              {getPlayerColorName(currentPlayer.color)}
            </span>
          </div>
        )}
      </div>

      <div className="game-content">
        <div className="game-board-container">
          <LudoBoard 
            gameState={gameState}
            onPieceClick={movePiece}
            canMovePiece={canMovePiece}
          />
        </div>

        <div className="game-controls">
          <div className="dice-section">
            <h3>Roll the Dice</h3>
            <Dice 
              value={gameState.diceValue}
              onRoll={rollDice}
              disabled={!canRollDice()}
            />
            {gameState.lastRoll && (
              <div className="last-roll">
                Last Roll: {gameState.lastRoll}
              </div>
            )}
          </div>

          {gameState.diceValue && (
            <div className="move-instructions">
              <h4>Your Turn!</h4>
              <p>You rolled a {gameState.diceValue}!</p>
              {getMovablePieces().length > 0 ? (
                <p>Click on a highlighted piece to move it.</p>
              ) : (
                <p>No pieces can be moved. Your turn is over.</p>
              )}
            </div>
          )}

          <div className="player-status">
            <h4>Players</h4>
            {gameState.players.map((player) => (
              <div 
                key={player.id} 
                className={`player-status-item ${player.isActive ? 'active' : ''}`}
              >
                <span className={`player-dot player-${player.color}`}></span>
                <span className="player-name">{getPlayerColorName(player.color)}</span>
                <span className="piece-count">
                  Home: {player.pieces.filter(p => p.status === 'home').length} |
                  Active: {player.pieces.filter(p => p.status === 'active').length} |
                  Finished: {player.pieces.filter(p => p.status === 'finished').length}
                </span>
              </div>
            ))}
          </div>

          <button 
            className="reset-button"
            onClick={resetGame}
          >
            🔄 New Game
          </button>
        </div>
      </div>
    </div>
  );
};