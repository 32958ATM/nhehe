import { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/hungYenData';

export function QuizSection() {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  const total = QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIdx];
  const progressPercent = Math.round(((currentQuestionIdx + 1) / total) * 100);
  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correct;

  const handleSelectAnswer = (idx: number) => {
    if (hasAnswered) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correct) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIdx < total - 1) {
      setCurrentQuestionIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIdx(0);
    setQuizScore(0);
    setSelectedOption(null);
    setIsFinished(false);
  };

  const getResultSummary = () => {
    if (quizScore === total) {
      return {
        title: `Tuyệt đối ${total}/${total} – Đại Sứ Thổ Địa Hưng Yên!`,
        desc: 'Bạn am hiểu sâu sắc về lịch sử Phố Hiến và đặc sản quê nhãn. Xứng đáng là hướng dẫn viên du lịch tài ba!',
      };
    }
    if (quizScore >= 3) {
      return {
        title: `Rất tốt! Bạn đạt ${quizScore}/${total} điểm`,
        desc: 'Bạn đã nắm được những nét đặc sắc nhất của du lịch và ẩm thực Hưng Yên. Hãy khám phá thêm các thẻ địa điểm phía trên nhé!',
      };
    }
    return {
      title: `Bạn đạt ${quizScore}/${total} điểm`,
      desc: 'Đừng lo! Hãy lướt lên phần Khám phá và Góc Ẩm thực để tìm hiểu thêm về vùng đất Phố Hiến rồi thử lại nhé!',
    };
  };

  const resultSummary = getResultSummary();

  return (
    <section
      id="quiz-section"
      className="py-16 md:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="bg-emerald-900 px-6 py-7 sm:px-10 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-800">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-300 mb-1.5">
              <Award className="w-4 h-4" />
              Mini-Game Kiến Thức
            </span>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold">
              Thử Tài Thổ Địa Hưng Yên
            </h2>
            <p className="text-emerald-100/90 text-sm mt-1">
              Trả lời 5 câu hỏi nhanh để nhận danh hiệu Đại sứ Du lịch nhí!
            </p>
          </div>
          <div className="bg-emerald-950/60 px-5 py-3 rounded-xl border border-emerald-700/60 text-center shrink-0">
            <span className="block text-xs uppercase tracking-wider text-emerald-200">
              Điểm của bạn
            </span>
            <span className="font-mono tabular-nums text-2xl font-bold text-amber-300">
              {quizScore} / {total}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-10">
          <div className="mb-7">
            <div className="flex justify-between text-xs font-semibold text-stone-500 mb-2">
              <span className="font-mono tabular-nums">
                Câu hỏi {isFinished ? total : currentQuestionIdx + 1} / {total}
              </span>
              <span className="font-mono tabular-nums">
                {isFinished ? 100 : progressPercent}%
              </span>
            </div>
            <div className="w-full bg-stone-100 rounded-full h-2 overflow-hidden">
              <div
                className="bg-emerald-700 h-2 rounded-full transition-all duration-300"
                style={{ width: `${isFinished ? 100 : progressPercent}%` }}
              />
            </div>
          </div>

          {!isFinished ? (
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-stone-900 mb-6 leading-snug">
                {currentQuestion.question}
              </h3>

              <div className="space-y-3">
                {currentQuestion.options.map((opt, idx) => {
                  const isThisCorrect = idx === currentQuestion.correct;
                  const isThisSelected = idx === selectedOption;

                  let stateClasses =
                    'border-stone-200 hover:border-emerald-600 hover:bg-emerald-50/50 text-stone-800';
                  if (hasAnswered) {
                    if (isThisCorrect) {
                      stateClasses =
                        'border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold';
                    } else if (isThisSelected) {
                      stateClasses =
                        'border-red-500 bg-red-50 text-red-950';
                    } else {
                      stateClasses =
                        'border-stone-200 opacity-60 text-stone-500';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectAnswer(idx)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center justify-between gap-3 ${stateClasses}`}
                    >
                      <span>
                        <strong className="text-emerald-800 mr-2 font-mono">
                          {String.fromCharCode(65 + idx)}.
                        </strong>
                        {opt}
                      </span>
                      {hasAnswered && isThisCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                      )}
                      {hasAnswered && isThisSelected && !isThisCorrect && (
                        <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <div
                  className={`mt-6 p-4 rounded-xl text-sm leading-relaxed border flex items-start gap-2.5 ${
                    isCorrect
                      ? 'bg-emerald-50 text-emerald-950 border-emerald-200'
                      : 'bg-amber-50 text-amber-950 border-amber-200'
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <strong className="mr-1.5">
                      {isCorrect ? 'Chúc mừng!' : 'Chưa chính xác!'}
                    </strong>
                    <span>{currentQuestion.explanation}</span>
                  </div>
                </div>
              )}

              {hasAnswered && (
                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-6 py-3 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>
                      {currentQuestionIdx < total - 1
                        ? 'Câu tiếp theo'
                        : 'Xem kết quả'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-8 h-8" />
              </div>
              <h3 className="font-editorial text-2xl font-bold text-stone-900 mb-2">
                {resultSummary.title}
              </h3>
              <p className="text-stone-600 max-w-md mx-auto mb-6 leading-relaxed">
                {resultSummary.desc}
              </p>
              <button
                type="button"
                onClick={handleRestart}
                className="px-6 py-3 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Chơi lại từ đầu</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
