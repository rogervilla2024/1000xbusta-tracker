import React, { useState, useMemo } from 'react';

/**
 * Beginner-Friendly Tools - 1000x Busta
 * Simple, educational tools for crash game newcomers
 */
export function BeginnerFriendlyTools({ rtp = 96 }) {
  const [step, setStep] = useState(1);
  const [betAmount, setBetAmount] = useState(1);
  const [targetMultiplier, setTargetMultiplier] = useState(2.0);
  const [quizAnswers, setQuizAnswers] = useState({});

  // Beginner tutorial steps
  const tutorialSteps = [
    {
      title: 'What is a Crash Game?',
      content: 'A crash game is a gambling game where a multiplier starts at 1x and increases. You must cash out before it "crashes" (goes to 0). If you cash out in time, you win your bet × multiplier.',
      icon: '📈'
    },
    {
      title: 'How RTP Works',
      content: '1000x Busta has 96% RTP. This means for every $100 wagered, the casino keeps $4 on average. You will lose money over time - this is mathematically guaranteed.',
      icon: '📊'
    },
    {
      title: 'The House Always Wins',
      content: 'There is NO strategy to beat crash games. Each round is random. Past results don\'t affect future rounds. Anyone claiming otherwise is lying or selling a scam.',
      icon: '🏠'
    },
    {
      title: 'Safe Playing Tips',
      content: 'Only bet what you can afford to lose. Set a loss limit before playing. Take breaks. Never chase losses. Remember: this is entertainment, not income.',
      icon: '🛡️'
    }
  ];

  // Beginner quiz
  const quizQuestions = [
    {
      id: 1,
      question: 'Can past crash results predict future crashes?',
      options: ['Yes, patterns exist', 'No, each round is random'],
      correct: 1
    },
    {
      id: 2,
      question: 'What does 96% RTP mean?',
      options: ['You win 96% of the time', 'Casino keeps 4% of all bets on average'],
      correct: 1
    },
    {
      id: 3,
      question: 'Are "crash predictors" legitimate?',
      options: ['Yes, they use AI', 'No, they are all scams'],
      correct: 1
    },
    {
      id: 4,
      question: 'What\'s the safest betting strategy?',
      options: ['Martingale (double after loss)', 'Only bet what you can afford to lose'],
      correct: 1
    }
  ];

  const calculations = useMemo(() => {
    const winProbability = ((rtp / 100) / targetMultiplier) * 100;
    const potentialWin = betAmount * (targetMultiplier - 1);
    const expectedValue = (winProbability / 100) * potentialWin - ((1 - winProbability / 100) * betAmount);
    const houseEdge = 100 - rtp;

    return {
      winProbability,
      potentialWin,
      expectedValue,
      houseEdge,
      lossPer100Bets: betAmount * 100 * (houseEdge / 100)
    };
  }, [targetMultiplier, betAmount, rtp]);

  const quizScore = useMemo(() => {
    let correct = 0;
    quizQuestions.forEach(q => {
      if (quizAnswers[q.id] === q.correct) correct++;
    });
    return { correct, total: quizQuestions.length };
  }, [quizAnswers]);

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span className="text-2xl">🎓</span>
        Beginner-Friendly Tools
        <span className="text-xs bg-green-600 text-white px-2 py-1 rounded ml-2">1000x BUSTA</span>
      </h3>

      {/* Welcome Banner */}
      <div className="bg-green-900/30 border border-green-600/50 rounded-lg p-4 mb-6">
        <h4 className="text-green-400 font-bold">New to Crash Games?</h4>
        <p className="text-gray-300 text-sm mt-1">
          This tool will teach you everything you need to know about crash games -
          including the important stuff other sites won't tell you.
        </p>
      </div>

      {/* Tutorial Steps */}
      <div className="bg-gray-900 rounded-lg p-4 mb-6">
        <h4 className="text-white font-medium mb-3">Learn the Basics (Step {step}/4)</h4>

        <div className="bg-gray-800 rounded-lg p-4 mb-4">
          <div className="flex items-start gap-3">
            <span className="text-3xl">{tutorialSteps[step - 1].icon}</span>
            <div>
              <h5 className="text-white font-bold">{tutorialSteps[step - 1].title}</h5>
              <p className="text-gray-300 mt-2">{tutorialSteps[step - 1].content}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:text-gray-500 text-white rounded"
          >
            ← Previous
          </button>
          <div className="flex-1 flex justify-center gap-2">
            {[1, 2, 3, 4].map(s => (
              <button
                key={s}
                onClick={() => setStep(s)}
                className={`w-8 h-8 rounded-full ${s === step ? 'bg-green-600' : 'bg-gray-700'} text-white`}
              >
                {s}
              </button>
            ))}
          </div>
          <button
            onClick={() => setStep(Math.min(4, step + 1))}
            disabled={step === 4}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-800 disabled:text-gray-500 text-white rounded"
          >
            Next →
          </button>
        </div>
      </div>

      {/* Simple Calculator */}
      <div className="bg-gray-900 rounded-lg p-4 mb-6">
        <h4 className="text-white font-medium mb-3">Simple Probability Calculator</h4>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-400 text-xs mb-1">Bet Amount ($)</label>
            <input
              type="number"
              value={betAmount}
              onChange={(e) => setBetAmount(parseFloat(e.target.value) || 1)}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-gray-400 text-xs mb-1">Cash Out At</label>
            <input
              type="number"
              step="0.1"
              value={targetMultiplier}
              onChange={(e) => setTargetMultiplier(parseFloat(e.target.value) || 1.1)}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white"
            />
          </div>
        </div>

        {/* Results in plain language */}
        <div className="space-y-3">
          <div className="bg-blue-900/30 border border-blue-600/50 rounded p-3">
            <p className="text-blue-400">
              <strong>Win Chance:</strong> {calculations.winProbability.toFixed(1)}%
            </p>
            <p className="text-gray-400 text-sm">
              About {Math.round(calculations.winProbability)} out of 100 rounds will reach {targetMultiplier}x
            </p>
          </div>

          <div className="bg-green-900/30 border border-green-600/50 rounded p-3">
            <p className="text-green-400">
              <strong>If You Win:</strong> +${calculations.potentialWin.toFixed(2)}
            </p>
            <p className="text-gray-400 text-sm">
              Your ${betAmount} bet becomes ${(betAmount * targetMultiplier).toFixed(2)}
            </p>
          </div>

          <div className="bg-red-900/30 border border-red-600/50 rounded p-3">
            <p className="text-red-400">
              <strong>If You Lose:</strong> -${betAmount.toFixed(2)}
            </p>
            <p className="text-gray-400 text-sm">
              You lose your entire bet ({(100 - calculations.winProbability).toFixed(1)}% of the time)
            </p>
          </div>

          <div className="bg-yellow-900/30 border border-yellow-600/50 rounded p-3">
            <p className="text-yellow-400">
              <strong>Long-Term Result:</strong> LOSS
            </p>
            <p className="text-gray-400 text-sm">
              Over 100 bets of ${betAmount}, you'll lose ~${calculations.lossPer100Bets.toFixed(2)} on average
            </p>
          </div>
        </div>
      </div>

      {/* Knowledge Quiz */}
      <div className="bg-gray-900 rounded-lg p-4 mb-6">
        <h4 className="text-white font-medium mb-3">
          Test Your Knowledge
          {Object.keys(quizAnswers).length === quizQuestions.length && (
            <span className={`ml-2 text-sm ${quizScore.correct === quizScore.total ? 'text-green-400' : 'text-yellow-400'}`}>
              ({quizScore.correct}/{quizScore.total} correct)
            </span>
          )}
        </h4>

        <div className="space-y-4">
          {quizQuestions.map((q, idx) => (
            <div key={q.id} className="bg-gray-800 rounded-lg p-3">
              <p className="text-white font-medium mb-2">{idx + 1}. {q.question}</p>
              <div className="flex flex-wrap gap-2">
                {q.options.map((opt, optIdx) => {
                  const isSelected = quizAnswers[q.id] === optIdx;
                  const isCorrect = optIdx === q.correct;
                  const showResult = quizAnswers[q.id] !== undefined;

                  return (
                    <button
                      key={optIdx}
                      onClick={() => setQuizAnswers(prev => ({ ...prev, [q.id]: optIdx }))}
                      className={`px-4 py-2 rounded text-sm transition-all ${
                        showResult
                          ? isCorrect
                            ? 'bg-green-600 text-white'
                            : isSelected
                              ? 'bg-red-600 text-white'
                              : 'bg-gray-700 text-gray-400'
                          : isSelected
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Warning Section */}
      <div className="bg-red-900/30 border-2 border-red-500 rounded-lg p-4">
        <h4 className="text-red-400 font-bold mb-2">⚠️ Important Warnings</h4>
        <ul className="space-y-2 text-sm text-gray-300">
          <li className="flex items-start gap-2">
            <span className="text-red-400">•</span>
            Gambling is mathematically designed for you to lose money over time
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-400">•</span>
            Never gamble with money you can't afford to lose
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-400">•</span>
            There is no winning strategy - anyone selling one is a scammer
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-400">•</span>
            If gambling stops being fun, stop playing and seek help
          </li>
        </ul>
        <div className="mt-4 p-2 bg-gray-800 rounded text-center">
          <p className="text-gray-400 text-xs">
            Gambling Helpline: <strong className="text-white">1-800-522-4700</strong> (US)
          </p>
        </div>
      </div>
    </div>
  );
}

export default BeginnerFriendlyTools;
