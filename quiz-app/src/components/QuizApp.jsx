import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Award, Settings, Play } from 'lucide-react';
import { questions } from '../data/questions';

const QuizApp = () => {
  const [showSettings, setShowSettings] = useState(true);
  const [startRange, setStartRange] = useState(1);
  const [endRange, setEndRange] = useState(questions.length);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const startQuiz = () => {
    const start = Math.max(1, Math.min(startRange, questions.length));
    const end = Math.max(start, Math.min(endRange, questions.length));
    
    const filtered = questions.slice(start - 1, end);
    setFilteredQuestions(filtered);
    setShowSettings(false);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnswers([]);
    setQuizCompleted(false);
  };

  const handleAnswerSelect = (index) => {
    if (selectedAnswer === null) {
      setSelectedAnswer(index);
      setShowResult(true);
      
      const isCorrect = index === filteredQuestions[currentQuestion].correctAnswer;
      if (isCorrect) {
        setScore(score + 1);
      }
      
      setAnswers([...answers, {
        questionId: filteredQuestions[currentQuestion].id,
        selected: index,
        correct: filteredQuestions[currentQuestion].correctAnswer,
        isCorrect
      }]);
    }
  };

  const handleNext = () => {
    if (currentQuestion < filteredQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestart = () => {
    setShowSettings(true);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnswers([]);
    setQuizCompleted(false);
  };

  // Settings Screen
  if (showSettings) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8 flex items-center justify-center">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="text-center mb-8">
              <Settings className="w-16 h-16 mx-auto text-blue-500 mb-4" />
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Quiz Settings</h2>
              <p className="text-gray-600">Select the range of questions</p>
            </div>

            <div className="space-y-6 mb-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Question
                </label>
                <input
                  type="number"
                  min="1"
                  max={questions.length}
                  value={startRange}
                  onChange={(e) => setStartRange(parseInt(e.target.value) || 1)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none text-gray-800"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Question
                </label>
                <input
                  type="number"
                  min={startRange}
                  max={questions.length}
                  value={endRange}
                  onChange={(e) => setEndRange(parseInt(e.target.value) || questions.length)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none text-gray-800"
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Total questions available:</span> {questions.length}
                </p>
                <p className="text-sm text-gray-700 mt-1">
                  <span className="font-semibold">Questions selected:</span> {Math.max(0, Math.min(endRange, questions.length) - Math.max(1, Math.min(startRange, questions.length)) + 1)}
                </p>
              </div>
            </div>

            <button
              onClick={startQuiz}
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5" />
              Start Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Results Screen
  if (quizCompleted) {
    const percentage = ((score / filteredQuestions.length) * 100).toFixed(0);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="text-center mb-8">
              <Award className="w-20 h-20 mx-auto text-yellow-500 mb-4" />
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Quiz Completed!</h2>
              <p className="text-gray-600">Here are your results</p>
            </div>

            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-6 mb-8 text-white">
              <div className="text-center">
                <p className="text-lg mb-2">Your Score</p>
                <p className="text-5xl font-bold">{score}/{filteredQuestions.length}</p>
                <p className="text-2xl mt-2">{percentage}%</p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Review Answers:</h3>
              {filteredQuestions.map((q, idx) => {
                const answer = answers[idx];
                return (
                  <div key={q.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start gap-3 mb-2">
                      {answer.isCorrect ? (
                        <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                      )}
                      <div className="flex-1">
                        <p className="font-medium text-gray-800 mb-2">Q{idx + 1}: {q.question}</p>
                        <p className="text-sm text-gray-600">
                          Your answer: <span className={answer.isCorrect ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
                            {q.options[answer.selected]}
                          </span>
                        </p>
                        {!answer.isCorrect && (
                          <p className="text-sm text-gray-600 mt-1">
                            Correct answer: <span className="text-green-600 font-medium">
                              {q.options[answer.correct]}
                            </span>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={handleRestart}
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              New Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Screen
  const question = filteredQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / filteredQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto flex gap-6 items-start">
        {/* Main Quiz Card */}
        <div className="flex-1 bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6 text-white">
            <h1 className="text-2xl font-bold mb-2">Quiz Practice</h1>
            <div className="flex justify-between items-center text-sm">
              <span>Question {currentQuestion + 1} of {filteredQuestions.length}</span>
              <span>Score: {score}/{filteredQuestions.length}</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="h-2 bg-gray-200">
            <div 
              className="h-full bg-gradient-to-r from-green-400 to-blue-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Question */}
          <div className="p-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              {question.question}
            </h2>

            {/* Options */}
            <div className="space-y-3 mb-6">
              {question.options.map((option, index) => {
                let optionClass = 'border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50';
                
                if (showResult) {
                  if (index === question.correctAnswer) {
                    optionClass = 'border-2 border-green-500 bg-green-50';
                  } else if (index === selectedAnswer && selectedAnswer !== question.correctAnswer) {
                    optionClass = 'border-2 border-red-500 bg-red-50';
                  } else {
                    optionClass = 'border-2 border-gray-200 bg-gray-50';
                  }
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={selectedAnswer !== null}
                    className={`w-full text-left p-4 rounded-lg transition-all duration-200 ${optionClass} ${
                      selectedAnswer === null ? 'cursor-pointer' : 'cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-semibold text-gray-700">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="flex-1 text-gray-800">{option}</span>
                      {showResult && index === question.correctAnswer && (
                        <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                      )}
                      {showResult && index === selectedAnswer && selectedAnswer !== question.correctAnswer && (
                        <XCircle className="w-6 h-6 text-red-500 flex-shrink-0" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {showResult && (
              <div className={`p-4 rounded-lg ${
                selectedAnswer === question.correctAnswer 
                  ? 'bg-green-50 border border-green-200' 
                  : 'bg-blue-50 border border-blue-200'
              }`}>
                <p className="font-semibold text-gray-800 mb-2">
                  {selectedAnswer === question.correctAnswer ? '✓ Correct!' : 'ℹ Explanation:'}
                </p>
                <p className="text-gray-700">{question.explanation}</p>
              </div>
            )}
          </div>
        </div>

        {/* Next Button - Fixed on Right Side */}
        {showResult && (
          <div className="w-48 flex-shrink-0 sticky top-8">
            <button
              onClick={handleNext}
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              {currentQuestion < filteredQuestions.length - 1 ? 'Next Question →' : 'View Results'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizApp;