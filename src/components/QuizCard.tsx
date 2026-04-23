type Props = {
  question: string;
  options: string[];
  onAnswer: (option: string) => void;
  current: number;
  total: number;
};

export default function QuizCard({
  question,
  options,
  onAnswer,
  current,
  total,
}: Props) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md w-96">
      <h2 className="text-lg font-semibold mb-4">{question}</h2>

      <div className="space-y-2">
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => onAnswer(opt)}
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
          >
            {opt}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm text-gray-500">
        Question {current} / {total}
      </p>
    </div>
  );
}